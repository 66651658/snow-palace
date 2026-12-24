import { Color, DoubleSide, Euler, GLSL3, Mesh, PerspectiveCamera, PlaneGeometry, Quaternion, RawShaderMaterial, Vector3, type Texture, type WebGLRenderer } from 'three';
import type { Assets } from '../core/assets';
import type { Input } from '../core/input';
import { clamp, damp, lerp, smooth } from '../core/math';
import { GLSL, U } from '../gfx/common';
import { makeNoise } from '../gfx/clouds';
import { Falcon } from '../gfx/falcon';
import type { Pipeline } from '../gfx/pipeline';
import { Drift } from '../gfx/snow';
import { Air, THROAT } from '../world/air';
import { Child } from '../world/child';
import { Fire } from '../world/fire';
import { Flock } from '../world/flock';
import { Giant } from '../world/giant';
import { Glow } from '../world/glow';
import { Hit } from '../world/hit';
import { placed } from '../world/kit';
import { Lights, type Light } from '../world/lights';
import { Nav } from '../world/nav';
import { LIT, Palace } from '../world/palace';
import { Path } from '../world/path';
import { GATE, inMoat, SITES, WATER } from '../world/plan';
import { keep, Rock, unpack } from '../world/rock';
import { Things } from '../world/things';
import { UU } from '../world/under';
import { Water } from '../world/water';
import type { Flight } from './flight';
import type { Sound } from './sound';

/** The way the great thing takes over the roofs: place, and which way its back points. */
const OPENING = [[262, -30, -20, 1, 0.2, 0], [236, 40, -40, 1, 0.3, 0], [205, 104, -56, 0.8, 0.8, 0], [150, 143, -64, 0.3, 1, 0], [92, 160, -66, 0, 1, 0], [30, 171, -58, 0, 1, 0.1], [-32, 163, -40, -0.2, 1, 0.2], [-92, 134, -14, -0.6, 1, 0.3], [-150, 96, 14, -0.7, 1, 0.3], [-196, 48, 26, -1, 0.5, 0], [-222, -6, 10, -1, 0.2, 0], [-240, -46, -40, -0.6, 1, 0], [-226, -62, -130, 0, 1, 0], [-160, -72, -224, 0, 1, 0], [-74, -96, -290, 0, 1, -0.3], [-20, -170, -330, 0, 0.6, -1], [10, -280, -350, 0, 0.2, -1], [24, -420, -372, 0, 0.1, -1]];
/** Where the bird sits: on the head of the beast at the corner of the roof. */
export const PERCH = new Vector3(57.3, 132.7, -63.3);
/** Air of different places: middle, reach, colour, thickness. */
const ZONES: { at: Vector3; r: number; c: Color; k: number }[] = [
  { at: new Vector3(-846, 18, 150), r: 330, c: new Color(0.0022, 0.0125, 0.0095), k: 0.0018 }, { at: new Vector3(720, 5, -44), r: 190, c: new Color(0.0030, 0.0080, 0.0120), k: 0.0014 },
  { at: new Vector3(588, -40, 668), r: 230, c: new Color(0.0120, 0.0068, 0.0026), k: 0.0016 }, { at: new Vector3(-548, 20, 676), r: 260, c: new Color(0.0100, 0.0045, 0.0032), k: 0.0016 },
  { at: new Vector3(0, -330, -620), r: 430, c: new Color(0.0055, 0.0060, 0.0125), k: 0.0020 }, { at: new Vector3(0, -660, -900), r: 260, c: new Color(0.0085, 0.0056, 0.0050), k: 0.0022 }];
const BASE = new Color(0.0045, 0.0085, 0.0150), GOLD = new Color(1, 0.62, 0.26), V = new Vector3(), W = new Vector3(), H = new Vector3(), QA = new Quaternion(), QB = new Quaternion(), E = new Euler(0, 0, 0, 'YXZ'), KEY = 'ytg-2';
type Cut = { kind: 'light' | 'gate'; t: number; n: number; l: Light | null; eye: Vector3; at: Vector3; rang: boolean };
export const FIRST = ['things.bin', 'giant.bin', 'palace.bin', 'cave.bin', 'child.bin', 'stuff.webp', 'rock.webp', 'rock2.webp', 'snow2.webp', 'feather.webp', 'falcon.bin'];
/** From which side the eye looks at each group of windows when it lights up. */
const SIDE = [0.5, -0.55, 0.45, -0.7, 0.75, -0.35, 0.6, -0.5, 0.02];
/** Inside the mountain: the palace nobody has lit for a thousand years. */
export class Hollow {
  rock!: Rock; bird!: Falcon; air!: Air; drift!: Drift; palace!: Palace; giant!: Giant; hit!: Hit; things!: Things; fire!: Fire; glow!: Glow; nav!: Nav; lights!: Lights; child = new Child(); water!: Water; flock!: Flock;
  phase: 'wait' | 'open' | 'free' | 'white' = 'wait'; t = 0; T = 0; done = false; /** How the name should show now. */ name = false; /** Seconds the player has flown. */ flown = 0;
  private won = 0; private win = new Array<number>(9).fill(0); private idle = 0; private pend: { l: Light; t: number } | null = null; private cut: Cut | null = null; private mids: Vector3[] = []; private gateK = 0; private gateOn = false; private sheet!: Mesh; private river!: Path; private trail: Path | null = null; private trailAt = 0; private roam = 40; private roamV = 34; private ringWay!: [Path, Vector3[]]; private riftWay!: [Path, Vector3[]]; private perchQ = new Quaternion(); private launch = 9; private lampK = 1; private flare = 0; private rumble = 0; private again = false; private low = -9999; private quiet = 0; private own = 0;
  constructor(private r: WebGLRenderer, private pipe: Pipeline) {}
  async load(A: Assets) {
    const [thi, gia, pal, cave, chi, stuff, rock, rock2, snow, fTex, fBin] = await Promise.all([A.bytes('things.bin'), A.bytes('giant.bin'), A.bytes('palace.bin'), A.bytes('cave.bin'), A.bytes('child.bin'), A.layers('stuff.webp'), A.tex('rock.webp', { repeat: true }), A.tex('rock2.webp', { repeat: true }), A.tex('snow2.webp', { repeat: true }), A.tex('feather.webp'), A.bytes('falcon.bin')]);
    this.tex = { rock, rock2, snow2: snow }; const wait = () => new Promise((k) => setTimeout(k, 0)), sc = this.pipe.scene, ov = this.pipe.over; await makeNoise(this.r); UU.tStuff.value = stuff as any; await wait();
    const un = unpack(cave), gone = (x: number, y: number, z: number) => (y < WATER - 5 && y > -145 && inMoat(x, z)) || Child.mouth(x, y, z); this.rock = new Rock(un, { tRock: rock, tRock2: rock2, tSnow: snow }, gone); sc.add(this.rock.group); await wait(); this.palace = new Palace(pal); sc.add(this.palace.group); await this.child.load(chi); sc.add(this.child.ice.group);
    this.bird = new Falcon(fBin, fTex); this.bird.lampC.value = new Color(); sc.add(this.bird.root); this.giant = new Giant(gia); sc.add(this.giant.group); await wait();
    this.hit = new Hit(2100000); this.hit.quads(un.pos, keep(un.quads, un.pos, gone)); for (const p of this.palace.put) { const q = this.palace.parts.get(p[0] + '_far')!; this.hit.add(q.pos, q.index, placed(p)); } this.child.solid(this.hit); this.hit.done(); await wait();
    this.things = new Things(thi, gia, this.hit); this.things.stand(gia); this.hit.done(); sc.add(this.things.group); await wait(); PERCH.copy(this.things.corner); this.things.bowls.child = this.child.at(-1.5, 8.5, -186);
    this.air = new Air(ov); this.water = new Water(ov, this.pipe.back.tBack); this.drift = new Drift(ov); this.fire = new Fire(ov, 2800); { const s = SITES.find((s) => s.name === 'child')!; s.way = [...s.way.filter((p) => p[0] < 556), ...Child.way()]; } this.nav = new Nav(this.hit, this.things.bowls, [[new Vector3(16, -600, -680), new Vector3(8, -640, -790), new Vector3(0, -655, -900), new Vector3(0, -655, -960)]]); await wait(); this.lights = new Lights(this.fire, this.nav, this.things.bowls, this.hit); this.flock = new Flock(this.things.group, this.things.parts.get('fly')!, this.things.parts.get('fly_far') ?? this.things.parts.get('fly')!); this.stars(ov); this.ways();
    // The light behind the gate
    this.sheet = new Mesh(new PlaneGeometry(82, 102), new RawShaderMaterial({ glslVersion: GLSL3, side: DoubleSide, uniforms: { ...U, uK: this.sheetK }, vertexShader: `${GLSL}\nin vec3 position; out vec3 vP; void main(){ vP = position + vec3(${GATE.x}., ${GATE.y + 51}., ${GATE.z - 5}.); gl_Position = uVP * vec4(vP, 1.); }`,
      // Not a wall of light but the outside: the last sun over a sea of clouds
      fragmentShader: `${GLSL}\nin vec3 vP; out vec4 o; uniform sampler3D tN3; uniform float uK; void main(){ vec3 d = normalize(vP - uCam), s = normalize(vec3(.05, .075, -1.)); float e = d.y, c = max(0., dot(d, s)); vec3 col = mix(vec3(4.6, 2.3, .85), vec3(1.0, 1.05, 1.35), smoothstep(-.02, .42, e)); float n = texture(tN3, vec3(d.xy * vec2(1.5, 4.5), uTime * .006)).a; col = mix(col, vec3(6., 3.0, 1.3), smoothstep(.45, .75, n) * smoothstep(.0, .12, e) * .7);
        if (e < .015) { float t = 1. / (.03 - e); vec2 q = d.xz * t; float m = texture(tN3, vec3(q * .16 + vec2(0., -uTime * .01), .3)).a * .65 + texture(tN3, vec3(q * .47, uTime * .01)).a * .35; vec3 sea = mix(vec3(.75, .50, .55), vec3(5.4, 2.9, 1.35), smoothstep(.34, .66, m)); col = mix(col, sea, smoothstep(.015, -.05, e)); }
        col += vec3(7.5, 4.2, 1.7) * pow(c, 18.) + vec3(60., 40., 20.) * smoothstep(.9988, .9996, c); o = vec4(col * uK, 1.); }` })); this.sheet.frustumCulled = false; this.sheet.visible = false; sc.add(this.sheet);
    for (let g = 0; g < 9; g++) { const all = this.palace.put.filter((p) => p[6] === g), twin = all.length < 4 && all.some((p) => Math.abs(p[1]) > 20), m = twin ? all.filter((p) => p[1] * SIDE[g] > 1) : all, c = new Vector3(); /* of two that stand left and right, the eye goes to one */ for (const p of m) c.add(V.set(p[1], p[2], p[3])); if (m.length) c.divideScalar(m.length); this.mids.push(c.add(V.set(0, 16, 0))); }
    this.river = new Path(this.nav.route(new Vector3(0, 90, -20), new Vector3(0, -655, -975)).p, 24); this.lights.onTake = (l) => this.take(l); this.lights.onHome = (l) => this.homed(l);
  }
  tex!: Record<'rock' | 'rock2' | 'snow2', Texture>; private sheetK = { value: 0 }; private snd!: Sound;
  /** Worms of light on the rock: a sky of them in the west, a few everywhere. */
  private stars(ov: Pipeline['over']) {
    const g = (this.glow = new Glow()), d = new Vector3(), o = new Vector3(); let k = 77; const R = () => ((k = (k * 16807) % 2147483647) / 2147483647), cast = (n: number, from: () => Vector3, up: number, f: (p: Vector3) => void) => { for (let i = 0; i < n; i++) { o.copy(from()); const a = R() * 6.283, y = lerp(up, 1, R()), c = Math.sqrt(1 - y * y); d.set(Math.cos(a) * c, y, Math.sin(a) * c); const l = this.hit.ray(o, d, 700); if (l < 690 && l > 6) f(o.addScaledVector(d, l - 0.5)); } };
    cast(4200, () => V.set(-846 + (R() - 0.5) * 190, 12 + R() * 30, 150 + (R() - 0.5) * 150), -0.35, (p) => { const big = R() < 0.018; big ? g.add(p, 2.0, 5, 0.5, 0.2) : g.add(p, 0.42 + 0.75 * R() ** 3, 0.4 + 1.0 * R(), 6.5, 3.2 + 2.6 * R()); });
    cast(900, () => V.set((R() - 0.5) * 300, 120 + R() * 120, 30 + (R() - 0.5) * 300), -0.1, (p) => { if (p.y > 90) g.add(p, 0.5 + 0.9 * R() ** 4, 0.9, 2.6, 4.2); });
    cast(620, () => V.set(34 * Math.sin((-480 - R() * 0) / 150), -150 - R() * 440, -380 - R() * 540), -0.6, (p) => g.add(p, 0.35 + 0.6 * R() ** 3, 0.7, 2.0, 4.0)); cast(260, () => V.set(-420 - R() * 260, 10, 90), -0.4, (p) => g.add(p, 0.35 + 0.5 * R() ** 3, 0.4, 5, 2.8)); g.done(ov);
  }
  /** Where the great thing goes when it is not over the roofs. */
  private ways() {
    const D = new Vector3(), make = (n: number, f: (i: number) => [Vector3, Vector3]) => { const P: Vector3[] = [], N: Vector3[] = [], L: number[] = [], O: [Vector3, Vector3][] = []; for (let i = 0; i < n; i++) { const [o, d] = f(i); O.push([o, d]); L.push(Math.min(560, this.hit.ray(o, d, 600))); } for (let k = 0; k < 3; k++) for (let i = 1; i < n - 1; i++) L[i] = Math.min(L[i], (L[i - 1] + L[i + 1]) / 2 + 6); for (let i = 0; i < n; i++) { P.push(O[i][0].clone().addScaledVector(O[i][1], L[i] - 8)); N.push(O[i][1].clone().negate().add(D.set(0, 0.25, 0)).normalize()); } return [new Path(P, 24), N] as [Path, Vector3[]]; };
    this.ringWay = make(34, (i) => { const a = 2.6 - i * 0.165; return [new Vector3(0, 60 + 95 * Math.sin(i * 0.42) + 60, 30), new Vector3(Math.sin(a), 0, Math.cos(a))]; }); this.riftWay = make(18, (i) => { const z = -330 - i * 37; return [new Vector3(34 * Math.sin((z + 300) / 150), -150 - i * 25, z), new Vector3(i < 9 ? 1 : Math.cos((i - 8) * 0.35), 0.0, 0.0).normalize()]; });
  }
  look() { this.pipe.clouds = false; this.pipe.shadows = true; U.uSunC.value.setRGB(0, 0, 0); U.uUp.value.setRGB(0.006, 0.010, 0.016); U.uSide.value.setRGB(0, 0, 0); U.uLow.value.setRGB(0.002, 0.003, 0.005); U.uTerm.value = -9999; U.uSun.value.set(-0.1, 0.98, -0.12).normalize(); U.uHaze.value.copy(BASE); U.uGlow.value.setRGB(0, 0, 0); U.uAir.value.set(0.0016, -72, 190, 0); U.uExpo.value = 1.15; U.uLampR.value = 170; this.lampLight(720); this.drift.wind.set(0.25, -0.5, 0.2); this.drift.amount.value = 0.16; this.drift.size.value = 1; const fx = this.pipe.fx; fx.uTeal.value = 0; fx.uBlur.value = 0; fx.uWhite.value = 0; fx.uShake.value.set(0, 0); }
  lampLight(k: number) { U.uLampC.value.setRGB(1, 0.66, 0.38).multiplyScalar(k); this.bird.lampC.value.setRGB(1, 0.6, 0.29).multiplyScalar(16); }
  show(on: boolean) { if (on) this.fire.thin.value = 0.0011; for (const g of [this.rock.group, this.palace.group, this.things.group, this.child.ice.group, this.giant.group]) g.visible = on; for (const m of [this.air.mesh, this.water.mesh, this.fire.mesh, this.glow.mesh]) m.visible = on; this.sheet.visible = on && this.gateK > 0; }
  /** 0 … 1 for every group of windows. */
  windows(k: number[]) { let sum = 0; for (let i = 0; i < 9; i++) { LIT.uLit.value[i] = k[i] ?? 0; sum += k[i] ?? 0; } UU.uWarmC.value.setRGB(1, 0.5, 0.19).multiplyScalar(sum / 9); this.air.uni.uPal.value = 0.05; }

  // --- what is remembered
  get saved() { try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null'); return s && s.g + s.s > 0 ? (s as { g: number; s: number; q: string }) : null; } catch { return null; } }
  private save() { try { let g = 0; for (const l of this.lights.great) if (l.state !== 'free') g |= 1 << l.i; const q = this.lights.small.map((l) => (l.state === 'free' ? '0' : '1')).join(''); localStorage.setItem(KEY, JSON.stringify({ g, s: q.split('1').length - 1, q })); } catch { /* no storage */ } }
  forget() { try { localStorage.removeItem(KEY); } catch { /* no storage */ } }

  /** On the roof, in the dark, before anything has happened. */
  begin(f: Flight) {
    this.phase = 'wait'; this.t = this.T = 0; this.done = this.name = false; this.flown = 0; this.lights.reset(); this.won = 0; this.win.fill(0); this.idle = 0; this.pend = this.cut = null; this.gate(0, false); this.look(); this.show(true); this.trail = null; this.roam = 70; this.launch = 9; this.own = 0; this.flare = 0; this.lampK = 1; this.again = false; this.pipe.heavy = 1; this.low = -9999; this.giant.set(new Path(OPENING.map((p) => new Vector3(p[0], p[1], p[2]))), OPENING.map((p) => new Vector3(p[3], p[4], p[5]))); this.giant.show(false);
    const s = this.saved; if (s) { this.again = true; for (const l of this.lights.great) if (s.g & (1 << l.i)) { this.lights.settle(l); this.won++; } this.lights.small.forEach((l, i) => { if (s.q[i] === '1') this.lights.settle(l); }); for (let i = 0; i < this.won; i++) this.win[i] = 1; if (this.won === 9) this.gate(1, true); } this.windows(this.win); f.open = (p) => this.nav.open(p); f.pos.copy(PERCH); f.vel.set(0, 0, 0); f.speed = 0; f.roll = 0; f.yaw = 2.75; f.pitch = 0; f.guide.k = 0; this.stage(0, f, null);
  }
  /** Something was touched: the first shot begins. */
  start(snd: Sound) { this.phase = 'open'; this.t = 0; this.snd = snd; }

  // --- the first shot
  private perch(f: Flight, t: number, look: Vector3) {
    const b = f.bird, breath = Math.sin(t * 1.9); b.root.position.copy(PERCH).add(V.set(0, 0.32, 0)); E.set(0.92 + 0.012 * breath, f.yaw, 0.02 * Math.sin(t * 0.7)); b.root.quaternion.setFromEuler(E); this.perchQ.copy(b.root.quaternion); b.fold = 1; b.foldL = b.foldR = 0; b.power = 0; b.load = 0; b.flutter = 0; b.fan = 0.1; b.tailPitch = -0.1; b.tailRoll = 0; b.raise = 0.1; b.hang = -0.92;
    H.copy(look).sub(b.root.position); const y = Math.atan2(-H.x, -H.z), p = Math.atan2(H.y, Math.hypot(H.x, H.z)), dy = clamp(Math.atan2(Math.sin(y - f.yaw), Math.cos(y - f.yaw)), -1.5, 1.5); b.headYaw = damp(b.headYaw, dy * 0.8, 4, 1 / 60); b.headPitch = damp(b.headPitch, -0.62 + clamp(p, -0.6, 1) * 0.8, 4, 1 / 60); b.headRoll = damp(b.headRoll, dy * 0.25, 3, 1 / 60); b.pose(); f.pos.copy(b.root.position);
  }
  /** The whole first shot, worked out from the time alone. */
  stage(t: number, f: Flight, cam: PerspectiveCamera | null) {
    const g = this.giant; g.s = 40 + 56 * t; g.show(t > 0 && !this.again && g.s - g.length < g.path.length); const out = W.set(PERCH.x - 60, PERCH.y + 4, PERCH.z + 22), k = this.again ? 0 : smooth(2.3, 4.2, t) * (1 - smooth(9.8, 12.2, t)); if (g.on) g.path.at(g.s - 26, H).lerp(out, 1 - k); else H.copy(out); const look = H.clone(); this.perch(f, t, look);
    if (cam) { const P = f.bird.root.position, far = smooth(9.2, 15.5, t); cam.position.set(P.x + lerp(3.7, 9.5, far), P.y + lerp(0.55, 4.6, far), P.z + lerp(1.9, 5.2, far)); cam.up.set(0, 1, 0); V.set(P.x - 30, P.y - 3.2 - 5 * far, P.z - 5 + 10 * far); V.sub(cam.position).normalize(); look.sub(cam.position).normalize(); V.lerp(look, k * 0.80).normalize().add(cam.position); cam.lookAt(V); cam.fov = lerp(54, 62, k); cam.rotateZ(-0.05 * k); }
  }
  private opening(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera, snd: Sound) {
    const t = this.t, fx = this.pipe.fx, short = this.again; fx.uFade.value = 1 - smooth(0.2, short ? 1.4 : 2.4, t); this.stage(t, f, cam); if (t <= dt * 1.5) snd.hollow(); const over = short ? 0 : smooth(1.0, 4.0, t) * (1 - smooth(8.0, 12.0, t)); this.rumble = over; snd.giant(over, clamp((f.pos.x - this.giant.head.x) / 120, -1, 1)); this.shake(over * 0.9); this.drift.amount.value = 0.16 + 0.6 * over; this.drift.wind.set(0.3, -0.5 - 3.4 * over, 0.3); this.lampLight(190 * (0.55 + 0.45 * smooth(0, 3, t)) * this.flick()); if (short && t < dt * 1.5) this.name = true;
    const say = short ? 0.6 : 10.6; if (!this.name && t > say) { this.name = true; snd.music(true); } if (this.name && t > say + 5.4) this.name = false; const go = short ? 1.6 : 11.8, wants = Math.hypot(inp.x, inp.y) > 0.25 || inp.beat; if ((t > go && wants) || t > go + 5) { this.phase = 'free'; this.t = 0; this.launch = 0; f.yaw = 2.75; f.pitch = -0.35; f.speed = 11; f.dir(f.vel).multiplyScalar(11); f.bird.raise = 0.1; f.pos.copy(PERCH).add(V.set(-0.8, 1.5, 0)); f.cam.dist = 4.9; f.cam.up = 1.3; f.cam.fov = 60; this.camFrom.copy(cam.position).sub(f.pos); this.camQ.copy(cam.quaternion); this.first = true; snd.flap(1); }
  }
  private camFrom = new Vector3(); private camQ = new Quaternion(); private first = false;
  private flick() { return 0.95 + 0.05 * Math.sin(this.T * 11) * Math.sin(this.T * 7.3); }
  private shake(k: number) { const a = 0.0030 * k; this.pipe.fx.uShake.value.set(a * Math.sin(this.T * 41) * Math.sin(this.T * 13), a * Math.sin(this.T * 37 + 1) * Math.sin(this.T * 9.1 + 2)); }

  // --- light
  private take(l: Light) { this.idle = 0; this.trail = null; this.flare = l.great ? 1 : 0.35; if (l.great) { this.snd?.great(this.won); this.pend = { l, t: 2.7 }; } else this.snd?.small(this.lights.small.filter((q) => q.state !== 'free').length); this.save(); }
  private homed(l: Light) { if (l.great && !this.cut) { this.won++; this.snd?.bell(this.won); } else if (!l.great) this.snd?.lantern(); }
  private toPalace(l: Light) { const n = Math.min(8, this.won), at = this.mids[n]; l.home.copy(at); const side = SIDE[n], big = n >= 7 ? 1.35 : 1, eye = new Vector3(); for (let k = 0; k < 9; k++) { eye.set(at.x + Math.sin(side) * 165 * big, Math.max(20, at.y + 22 + k * 9), at.z + Math.cos(side) * 165 * big); V.copy(at).sub(eye); const d = V.length(); if (this.hit.near(eye, 6) >= 6 && this.hit.ray(eye, V.divideScalar(d), d) > d * 0.62) break; } this.cut = { kind: 'light', t: 0, n, l, eye, at: at.clone(), rang: false }; }
  /** For a moment the eye is elsewhere: at the palace, or before the gate. */
  private aside(dt: number, f: Flight, cam: PerspectiveCamera, snd: Sound) {
    const c = this.cut!, fx = this.pipe.fx, was = c.t; c.t += dt; const last = c.kind === 'light' && c.n === 8, L = c.kind === 'gate' ? 8.2 : last ? 7.6 : 4.4, on = (x: number) => was < x && c.t >= x; fx.uFade.value = Math.max(1 - smooth(0.0, 0.35, c.t), smooth(L - 0.35, L, c.t)); this.shake(0);
    if (c.kind === 'light') { if (was === 0 && c.l) this.lights.hurry(c.l, W.copy(c.eye).add(V.set(-8, 7, -14))); W.copy(c.at).sub(c.eye); const back = c.t * (last ? 9 : 3); V.copy(W).normalize(); cam.position.copy(c.eye).addScaledVector(V, -back).add(H.set(0, back * 0.25, 0)); cam.up.set(0, 1, 0); cam.lookAt(c.at.x, c.at.y - 4, c.at.z); cam.fov = 58; if (!c.rang && (c.l!.state === 'home' || c.t > 2.2)) { c.rang = true; this.won = Math.max(this.won, c.n + 1); c.l!.state = 'home'; snd.bell(this.won); if (last) snd.awake(); } }
    else { const k = smooth(0.5, 7.5, c.t); cam.position.set(lerp(26, 8, k), lerp(-676, -668, k), lerp(-838, -862, k)); cam.up.set(0, 1, 0); cam.lookAt(0, lerp(-652, -656, k), -986); cam.fov = 58; if (on(0.3)) { snd.horn(); snd.gate(); } this.gateK = smooth(1.2, 7.4, c.t); this.shake(1.2 * smooth(0.8, 1.6, c.t) * (1 - smooth(5.5, 7.5, c.t))); this.drift.amount.value = 0.6; this.gate(this.gateK, true); }
    if (c.t >= L) { this.cut = null; if (last) this.cut = { kind: 'gate', t: 0, n: 9, l: null, eye: new Vector3(), at: new Vector3(), rang: false }; else { fx.uFade.value = 1; this.backIn = 0; f.follow(cam, 0, this.hit, true); this.drift.amount.value = 0.16; } this.pipe.cut(); }
  }
  private backIn = 9;
  private gate(k: number, on: boolean) { this.gateK = k; this.gateOn = on; this.things.open(k); this.hit.off = on ? this.things.gateHit : [-1, -1]; this.sheet.visible = k > 0; this.sheetK.value = smooth(0, 0.25, k); }

  // --- flying
  update(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera, snd: Sound) {
    this.t += dt; this.T += dt; this.snd = snd; const fx = this.pipe.fx;
    for (let i = 0; i < 9; i++) this.win[i] = i < this.won ? Math.min(1, this.win[i] + dt * 0.55) : 0; this.windows(this.win);
    if (this.phase === 'wait') { fx.uFade.value = 1; this.stage(0, f, cam); this.lampLight(120); this.after(dt, f, cam); return; }
    if (this.phase === 'open') { this.opening(dt, f, inp, cam, snd); this.lights.update(dt, this.T, null); this.after(dt, f, cam); return; }
    if (this.cut) { this.lights.update(dt, this.T, null); this.aside(dt, f, cam, snd); this.after(dt, f, cam); return; }
    const P = f.pos; this.flown += dt; this.backIn += dt; this.launch += dt; fx.uFade.value = 1 - smooth(0, 0.5, this.backIn); if (this.phase === 'free' && this.t > 4) this.name = false;
    // Over the water, and under the crater
    this.low = inMoat(P.x, P.z) && P.y > -110 ? WATER + 1.7 : -9999; f.low = this.low; f.high = Math.hypot(P.x - THROAT.x, P.z - THROAT.z) < 70 ? 430 : 460; f.guide.k = 0;
    // Whoever only watches at first sees the bird go to the nearest light by itself, and what comes of it. The first touch of the reins ends that
    if (Math.hypot(inp.x, inp.y) > 0.2) this.own += dt; if (this.own < 0.15 && this.launch > 0.8 && this.launch < 26 && this.won === 0 && !this.pend) { const l = this.lights.great[0]; if (l.state === 'free') { V.copy(l.p).sub(P); const d = V.length(); f.guide.yaw = Math.atan2(-V.x, -V.z); f.guide.pitch = clamp(Math.asin(V.y / Math.max(1, d)), -0.7, 0.5); f.guide.k = 0.85 * smooth(0.8, 2.2, this.launch); } }
    // … and then it circles the palace until somebody takes over
    else if (this.own < 0.15 && this.launch > 1 && !this.gateOn) { const x = P.x, z = P.z - 10, d = Math.max(1, Math.hypot(x, z)), out = clamp((250 - d) / 90, -0.9, 0.9), tx = -z / d + (x / d) * out, tz = x / d + (z / d) * out; f.guide.yaw = Math.atan2(-tx, -tz); f.guide.pitch = clamp((125 - P.y) / 90, -0.4, 0.4); f.guide.k = 0.7; }
    if (this.gateOn) { const d = Math.hypot(P.x - GATE.x, P.z - GATE.z); if (P.y < -560 && P.z < -800) { const k = smooth(190, 60, d); f.guide.yaw = Math.atan2(P.x - GATE.x, P.z - (GATE.z - 30)); f.guide.pitch = clamp((GATE.y + 48 - P.y) / 90, -0.4, 0.4); f.guide.k = 0.6 * k; } if (this.phase === 'free' && P.z < GATE.z + 14 && Math.abs(P.x) < 42 && P.y < GATE.y + 106) { this.phase = 'white'; this.t = 0; snd.white(); } }
    if (this.phase === 'white') { fx.uWhite.value = smooth(0, 1.1, this.t); f.guide.k = 1; f.guide.yaw = 0; f.guide.pitch = 0.05; if (this.t > 1.5) { this.done = true; return; } }
    const slow = inp.slow; f.roam(dt, inp.x, inp.y, inp.beat || this.launch < 0.8, slow, this.hit); this.shove(f); const work = clamp((inp.beat ? 1 : 0) + Math.max(0, f.pitch - 0.10) * 1.8 + (f.speed < 13 ? 0.55 : 0) + (this.launch < 1.1 ? 1 : 0)); f.bird.hang = damp(f.bird.hang, 0, 3, dt); f.animate(dt, work, 0);
    if (this.launch < 0.9) { const k = smooth(0, 0.9, this.launch); f.bird.root.quaternion.copy(QB.copy(this.perchQ).slerp(QA.copy(f.bird.root.quaternion), k)); f.bird.pose(); }
    f.follow(cam, dt, this.hit, this.first); this.first = false; if (this.launch < 2.2) { const k = 1 - smooth(0, 2.2, this.launch); V.copy(P).add(this.camFrom); cam.position.lerp(V, k); cam.quaternion.slerp(this.camQ, k); } if (this.low > -9000 && cam.position.y < WATER + 0.9) cam.position.y = WATER + 0.9;
    // How strong the lamp is: less where walls are close, more with every light found
    const n = this.hit.near(P, 18), want = lerp(170, 720 * (1 + 0.07 * this.won), smooth(2, 18, n)); this.lampK = damp(this.lampK, want, 2.2, dt); this.flare = damp(this.flare, 0, 1.1, dt); this.lampLight(this.lampK * this.flick() * (1 + 1.2 * this.flare)); f.bird.glow = 1 + 1.5 * this.flare;
    this.lights.update(dt, this.T, this.phase === 'free' ? P : null); if (this.pend && (this.pend.t -= dt) < 0) { const l = this.pend.l; this.pend = null; this.toPalace(l); }
    this.lead(dt, f); this.beast(dt, f, cam, snd); this.wings(dt, f, cam, snd); snd.under(f.speed, P, this.child.near); if (this.child.near > 0.3) { this.quiet -= dt; if (this.quiet < 0) { this.quiet = 1.9; this.child.pulse = 1; snd.heart(0.55 * this.child.near); } }
    this.after(dt, f, cam);
  }
  /** Nobody flies through the great thing. */
  private shove(f: Flight) { const g = this.giant; if (!g.on) return; const n = Math.ceil(g.length / 14); for (let i = 0; i <= n; i++) { g.path.at(g.s - (i / n) * g.length, V); const d = V.distanceTo(f.pos), r = 9.5; if (d < r && d > 0.01) f.pos.addScaledVector(W.copy(f.pos).sub(V).divideScalar(d), (r - d) * 0.5); } }
  /** When nothing has been found for a while, sparks leave the lamp and drift the right way. */
  private lead(dt: number, f: Flight) {
    if (this.gateOn || this.pend) return; this.idle += dt; if (this.idle < 38) return; this.trailAt -= dt; if (this.trailAt < 0 || !this.trail) { this.trailAt = 2.2; const b = this.lights.nearest(f.pos); this.trail = b ? new Path(b.p, 16) : null; } const p = this.trail; if (!p) return; const k = smooth(38, 44, this.idle) * (0.75 + 0.25 * smooth(80, 130, this.idle));
    // They set out ahead, where they can be seen, and then bend to where the light is, even if that lies behind
    let near = 0, best = 1e9; for (let q = 0; q < Math.min(140, p.length); q += 6) { const d = p.at(q, V).distanceToSquared(f.pos); if (d < best) { best = d; near = q; } } p.at(Math.min(p.length, near + 42), W).sub(f.pos); const far = W.length(); W.divideScalar(Math.max(1, far)); f.dir(H); const back = H.dot(W), side = H.z * W.x - H.x * W.z > 0 ? 1 : -1, reach = Math.min(46, Math.max(16, far));
    const A = f.bird.lamp, bx = H.x * 26, by = H.y * 26 + 1.5, bz = H.z * 26, q = smooth(0.35, -0.6, back) * 17 * side, ex = W.x * reach + H.z * q, ey = W.y * reach, ez = W.z * reach - H.x * q;
    for (let i = 0; i < 18; i++) { const u = (this.T * 0.30 + i / 18) % 1, v = 2 * u * (1 - u), w = u * u, a = i * 2.4 + this.T * 1.6, r = 0.15 + 1.2 * u; this.sparks.push([A.x + bx * v + ex * w + Math.cos(a) * r, A.y + by * v + ey * w + Math.sin(a * 1.3) * r * 0.7, A.z + bz * v + ez * w + Math.sin(a) * r, k * Math.min(1, u * 5) * (1 - u * u)]); }
  }
  private sparks: [number, number, number, number][] = [];
  /** Now and then it comes by again. */
  private beast(dt: number, f: Flight, cam: PerspectiveCamera, snd: Sound) {
    const g = this.giant, e = cam.position; if (!g.on) { this.rumble = damp(this.rumble, 0, 1, dt); this.roam -= dt; if (this.roam < 0) { const hall = Math.hypot(e.x, e.z - 30) < 470 && e.y > -110, rift = e.z < -300 && e.y < 0 && e.z > -900; if (!hall && !rift) this.roam = 6; else { const w = hall ? this.ringWay : this.riftWay; g.set(w[0], w[1], -4); this.roamV = hall ? 38 : 30; const seen = V.copy(w[0].at(20, W)).sub(e); if (seen.length() < 150) this.roam = 5; else g.show(true); } } }
    else { const quick = this.phase === 'free' && g.path !== this.ringWay[0] && g.path !== this.riftWay[0] ? 56 : this.roamV; g.s += quick * dt; let d = 9999; for (let i = 0; i < 6; i++) d = Math.min(d, g.path.at(g.s - (i / 5) * g.length, V).distanceTo(e)); this.rumble = damp(this.rumble, smooth(230, 30, d) * 0.9, 3, dt); if (g.s - g.length > g.path.length) { g.show(false); this.roam = 65 + 55 * Math.random(); } }
    snd.giant(this.rumble, clamp((g.head.x - e.x) / 160, -1, 1)); this.shake(this.rumble * 0.8); void f;
  }
  private wings(dt: number, f: Flight, cam: PerspectiveCamera, snd: Sound) {
    if (f.pos.z < -330 && f.pos.y < -150 && this.flock.mode === 'away') { this.wakeAt -= dt; if (this.wakeAt < 0) { this.wakeAt = 0.4; const c = this.things.roosts.map((m) => V.setFromMatrixPosition(m).clone()).filter((p) => p.distanceToSquared(f.pos) < 48 * 48); if (c.length > 1 && this.flock.wake(c)) snd.birds(); } } this.flock.update(dt, f.pos, cam.position);
  }
  private wakeAt = 0;
  /** In the ice every point is costly and the picture soft: there it is drawn a little coarser. Changes with some play, so that it does not flicker at the edge. */
  private coarse(x: number) { const h = this.pipe.heavy; return h < 1 ? (x < 566 ? 1 : h) : x > 580 ? 0.76 : 1; }
  /** Everything that follows from where the eye now is. */
  private after(dt: number, f: Flight, cam: PerspectiveCamera) {
    const e = cam.position, a = U.uAir.value, hz = U.uHaze.value; hz.copy(BASE); let k = 0.0016; for (const z of ZONES) { const w = smooth(z.r, z.r * 0.45, e.distanceTo(z.at)); if (w > 0) { hz.lerp(z.c, w); k = lerp(k, z.k, w); } } a.x = k; a.y = e.y < -110 ? Math.max(-706, e.y - 60) : WATER; a.z = 190; const all = this.won / 9; hz.r += 0.0050 * all * smooth(-140, 0, e.y); hz.g += 0.0022 * all * smooth(-140, 0, e.y);
    if (this.gateOn) { const g = this.gateK * smooth(700, 100, Math.hypot(e.x, e.y + 660, e.z + 986)); hz.r += 0.030 * g; hz.g += 0.017 * g; hz.b += 0.007 * g; }
    U.uLamp.value.copy(f.bird.lamp); this.pipe.heavy = this.coarse(e.x); const wet = e.y > WATER && e.z > -420 && e.z < 800 && Math.abs(e.x) < 560; this.water.mesh.visible = wet; this.palace.update(e, wet); this.things.update(cam, dt, false, wet); if (this.giant.on) this.giant.update(e); this.air.uni.uShaft.value = e.y < -330 || Math.abs(e.x) > 560 || e.z > 560 ? 0 : 1;
    const F = this.fire; F.begin(); this.lights.draw(this.T, e); for (const s of this.sparks) { F.put(V.set(s[0], s[1], s[2]), 0.13, GOLD, 9 * s[3]); F.put(V, 0.7, GOLD, 0.35 * s[3]); }; this.sparks.length = 0; if (this.gateOn) this.flow(e); if (this.gateK > 0) { this.lights.glow(0, GATE.y + 30, GATE.z + 26, 330, 9000 * this.gateK, GOLD, e); this.lights.glow(0, GATE.y + 70, GATE.z + 40, 330, 7000 * this.gateK, GOLD, e); }
    F.end(); this.lights.shine();
  }
  /** Everything that was gathered streams out through the gate. */
  private flow(e: Vector3) {
    const R = this.river, gap = 1.25, n = Math.floor(R.length / gap), far = 330 * 330; let s0 = this.T * 34;
    for (let i = 0; i < n; i++) { const s = (i * gap + s0) % R.length; if (i % 40 === 0) { R.at(s, V); if (V.distanceToSquared(e) > 480 * 480) { i += 39; continue; } }
      R.at(s, V); const d = V.distanceToSquared(e); if (d > far) continue; const h = (i * 0.618034) % 1, q = (i * 0.754878) % 1, a = i * 2.4 + this.T * (0.5 + 0.7 * q), r = 1 + 8 * h * h + 1.6 * Math.sin(s * 0.045 + i); V.x += Math.cos(a) * r; V.y += Math.sin(a) * r * 0.7; V.z += Math.sin(a * 0.7) * r;
      const big = i % 11 === 0, k = 1 - d / far; this.fire.put(V, big ? 1.0 : 0.26 + 0.34 * q, GOLD, (big ? 9 : 7) * k); if (big) { this.fire.put(V, 5.5, GOLD, 0.30 * k); if (i % 33 === 0) this.lights.glow(V.x, V.y, V.z, 60, 90, GOLD, e); } }
  }
  /** Runs once behind the dark: everything that can be seen is drawn, so that nothing has to be made ready in flight. */
  *warm(f: Flight, cam: PerspectiveCamera) { const eyes: [Vector3, Vector3][] = [[new Vector3(0, 60, 330), new Vector3(0, 90, 0)], [new Vector3(0, -38, 470), new Vector3(0, -30, 620)], [new Vector3(740, 5, -44), new Vector3(800, 12, -44)], [new Vector3(0, -640, -650), new Vector3(0, -660, -980)], [new Vector3(560, -60, 640), new Vector3(598, -80, 678)], [new Vector3(-30, -330, -470), new Vector3(-30, -340, -640)]]; this.giant.show(true); this.gate(1, true); this.flock.wake([new Vector3(-30, -330, -500)]); for (const [e, t] of eyes) { cam.position.copy(e); cam.up.set(0, 1, 0); cam.lookAt(t); cam.updateMatrixWorld(); this.flock.update(0.016, e, e); this.things.update(cam, 1, true, true); this.after(0.016, f, cam); this.child.update(0.016, e, 1, 1); yield; } this.gate(0, false); this.flock.mode = 'away'; this.flock.update(0, PERCH, PERCH); this.giant.show(false); }
  /** After the camera's matrices are known. */
  draw(cam: PerspectiveCamera, dt: number) { this.drift.update(dt); const l = this.lights.great[4]; this.child.update(dt, cam.position, l.state === 'free' ? 0.30 : 1, this.flick(), l.state === 'free' ? l.p : null); }
}
