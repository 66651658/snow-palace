import { Color, Data3DTexture, DoubleSide, Euler, GLSL3, LinearFilter, Mesh, PerspectiveCamera, PlaneGeometry, Quaternion, RawShaderMaterial, RGBAFormat, Vector3, type Texture, type WebGLRenderer } from 'three';
import type { Assets } from '../core/assets';
import type { Input } from '../core/input';
import { clamp, damp, lerp, smooth } from '../core/math';
import { GLSL, U } from '../gfx/common';
import { makeNoise } from '../gfx/clouds';
import { Falcon } from '../gfx/falcon';
import type { Pipeline } from '../gfx/pipeline';
import { Drift } from '../gfx/snow';
import { Crystals } from '../world/crystal';
import { Air, THROAT } from '../world/air';
import { Child } from '../world/child';
import { Fire } from '../world/fire';
import { Flock } from '../world/flock';
import { Giant } from '../world/giant';
import { Glow } from '../world/glow';
import { Hoard } from '../world/gold';
import { Hearts, type Heart } from '../world/hearts';
import { Hit } from '../world/hit';
import { Lamps } from '../world/lamps';
import { placed } from '../world/kit';
import { LAVA, Lava } from '../world/lava';
import { Nav } from '../world/nav';
import { Nine } from '../world/nine';
import { LIT, Palace } from '../world/palace';
import { Path } from '../world/path';
import { ARMY, BED, BELLS, CHILD, DRAGONS, FACES, FIRE, GATE, GOLD, HALL, RIFT, ROOMS, STARS, TREE, WATER, WAYS, ZONES } from '../world/plan';
import { keep, Rock, unpack } from '../world/rock';
import { Things } from '../world/things';
import { Track } from '../world/track';
import { UU } from '../world/under';
import { Water } from '../world/water';
import { Zones } from '../world/zones';
import { March } from '../world/march';
import { Spirits } from '../world/spirits';
import type { Flight } from './flight';
import type { Sound } from './sound';
import { stir, Swing } from './stir';

/** The rough way the great thing takes over the roofs: place, and which way its back points. What it treads on is felt out by Track. */
const OPENING = [[210, -40, -60, 1, 0.6, 0], [170, 20, -76, 1, 0.6, 0], [120, 70, -88, 0.7, 1, 0], [88, 112, -92, 0.6, 1, 0], [58, 150, -92, 0.3, 1, 0], [30, 162, -92, 0, 1, 0], [-10, 162, -92, 0, 1, 0], [-48, 158, -88, 0, 1, 0], [-74, 124, -74, -0.7, 1, 0], [-100, 84, -40, -0.6, 1, 0.3], [-140, 30, 0, -0.8, 1, 0.3], [-190, -30, 10, -1, 0.7, 0], [-215, -52, -60, -0.6, 1, 0], [-170, -66, -190, 0, 1, 0], [-80, -90, -285, 0, 1, -0.3], [-20, -170, -330, 0, 0.6, -1], [10, -280, -350, 0, 0.2, -1], [24, -420, -372, 0, 0.1, -1]];
/** Where the bird sits: on the head of the beast at the corner of the roof. */
export const PERCH = new Vector3(57.3, 132.7, -63.3);
/** How many great lamps must burn before the gate gives way; the one over the last bed, right before it, must be among them. */
export const NEED = 9;
/** The air of every zone: colour and thickness. */
const AIR: Record<number, [number, number, number, number]> = { [HALL]: [0.0045, 0.0085, 0.0150, 0.0016], [ARMY]: [0.0075, 0.0052, 0.0040, 0.0016], [GOLD]: [0.0130, 0.0072, 0.0024, 0.0013], [BELLS]: [0.0030, 0.0085, 0.0170, 0.0015], [CHILD]: [0.0030, 0.0080, 0.0120, 0.0014], [TREE]: [0.0050, 0.0072, 0.0068, 0.0017], [RIFT]: [0.0055, 0.0060, 0.0125, 0.0020], [FIRE]: [0.0230, 0.0062, 0.0020, 0.0022], [DRAGONS]: [0.0040, 0.0085, 0.0060, 0.0018], [STARS]: [0.0022, 0.0125, 0.0095, 0.0018], [FACES]: [0.0090, 0.0060, 0.0040, 0.0016], [BED]: [0.0085, 0.0056, 0.0050, 0.0022] };
const GOLDEN = new Color(1, 0.62, 0.26), V = new Vector3(), W = new Vector3(), H = new Vector3(), QA = new Quaternion(), QB = new Quaternion(), E = new Euler(0, 0, 0, 'YXZ'), KEY = 'ytg-3', R = ROOMS.length;
export const FIRST = ['things.bin', 'more.bin', 'palace.bin', 'cave.bin', 'child.bin', 'stuff.webp', 'rock.webp', 'rock2.webp', 'snow2.webp', 'feather.webp', 'falcon.bin', 'track.bin'];
/** Inside the mountain: the palace nobody has lit for a thousand years. */
export class Hollow {
  rock!: Rock; bird!: Falcon; air!: Air; drift!: Drift; palace!: Palace; giant!: Giant; hit!: Hit; things!: Things; fire!: Fire; glow!: Glow; nav!: Nav; zones!: Zones; hearts!: Hearts; child = new Child(); water!: Water; flock!: Flock; hoard!: Hoard; lamps!: Lamps; crystals!: Crystals; lava!: Lava; nine!: Nine; spirits!: Spirits; march!: March; private swings: Swing[] = []; /** How often the heart in the ice still answers. */ beats = 0; private lavaB: number[] = []; private nineB: number[] = []; private hoardB: number[] = [];
  phase: 'wait' | 'open' | 'free' | 'white' = 'wait'; t = 0; T = 0; done = false; /** How the name should show now. */ name = false; /** Seconds the player has flown. */ flown = 0;
  private idle = 0; private gateK = 0; private gateOn = false; private gateT = 0; private sheet!: Mesh; private river!: Path; private roam = 40; private roamV = 34; private perchQ = new Quaternion(); private launch = 9; private lampK = 1; private flare = 0; private rumble = 0; private again = false; private quiet = 0; private own = 0; private cried = 9; private crySpeed = 150; private skim = 0; private hz = new Color(0.0045, 0.0085, 0.0150); private thick = 0.0016; private win = new Array<number>(9).fill(0); private saveIn = 0;
  constructor(private r: WebGLRenderer, private pipe: Pipeline) {}
  async load(A: Assets) {
    const [thi, mor, pal, cave, chi, stuff, rock, rock2, snow, fTex, fBin, trk] = await Promise.all([A.bytes('things.bin'), A.bytes('more.bin'), A.bytes('palace.bin'), A.bytes('cave.bin'), A.bytes('child.bin'), A.layers('stuff.webp'), A.tex('rock.webp', { repeat: true }), A.tex('rock2.webp', { repeat: true }), A.tex('snow2.webp', { repeat: true }), A.tex('feather.webp'), A.bytes('falcon.bin'), A.bytes('track.bin')]);
    this.tex = { rock, rock2, snow2: snow }; const wait = () => new Promise((k) => setTimeout(k, 0)), sc = this.pipe.scene, ov = this.pipe.over; await makeNoise(this.r); UU.tStuff.value = stuff as any; await wait();
    const un = unpack(cave); { const a = un.air, x = new Data3DTexture(a.v, a.n[0], a.n[1], a.n[2]); x.format = RGBAFormat; x.minFilter = x.magFilter = LinearFilter; x.unpackAlignment = 1; x.needsUpdate = true; UU.tAir.value = x; UU.uAirN.value.set(a.n[0], a.n[1], a.n[2], 16); UU.uAirLo.value.fromArray(un.lo); } this.water = new Water(ov, this.pipe.back.tBack, un); const gone = (x: number, y: number, z: number) => (y < WATER - 5 && y > -145 && this.water.at(x, z)) || Child.mouth(x, y, z); this.rock = new Rock(un, { tRock: rock, tRock2: rock2, tSnow: snow }, gone); sc.add(this.rock.group); await wait(); this.palace = new Palace(pal); sc.add(this.palace.group); await this.child.load(chi); sc.add(this.child.ice.group);
    this.bird = new Falcon(fBin, fTex); this.bird.lampC.value = new Color(); sc.add(this.bird.root); await wait();
    this.hit = new Hit(); this.hit.quads(un.pos, keep(un.quads, un.pos, gone)); for (const p of this.palace.put) { const q = this.palace.parts.get(p[0] + '_far')!; this.hit.add(q.pos, q.index, placed(p)); } this.child.solid(this.hit); this.hit.done(); this.child.join(this.hit); this.hit.done(); await wait();
    this.things = new Things(thi, mor, this.hit, un); this.things.stand(this.child.at(-1.5, 8.5, -186)); this.hoard = new Hoard(this.things, this.hit); this.things.group.add(this.hoard.group); this.things.hearts[GOLD] = new Vector3(600, 19, 735); this.things.big[GOLD] = 3; this.hoardB = un.sight.ball(600, -20, 735, 150); this.hoard.onCoins = (k) => this.snd?.coins(k); this.crystals = new Crystals(this.things); this.crystals.onChime = (p, k) => this.snd?.chime(p, k); this.lava = new Lava(this.things); this.things.group.add(this.lava.group); this.lavaB = un.sight.ball(LAVA.x, LAVA.y + 20, LAVA.z, 165); this.nineB = un.sight.ball(-770, -370, -430, 60); this.nine = new Nine(this.things, this.things.hearts[DRAGONS]); this.nine.onGrind = (k) => this.snd?.grind(k); this.nine.onLid = () => this.snd?.door(); this.hit.done(); sc.add(this.things.group); await wait(); PERCH.copy(this.things.corner); this.giant = new Giant(this.things.parts); sc.add(this.giant.group);
    this.air = new Air(ov); this.drift = new Drift(ov); this.fire = new Fire(ov, 4200); this.zones = new Zones(un); this.hearts = new Hearts(this.fire, this.zones, un.sight); ROOMS.forEach((r, i) => this.hearts.heart(i, this.things.hearts[i] ?? new Vector3().fromArray(r.h), this.things.big[i] ?? 1)); this.lamps = new Lamps(this.things, this.hearts, this.water); this.nav = new Nav(this.hit, (p) => p.y < WATER + 8 && p.y > -200 && this.water.at(p.x, p.z), (w) => (w.a === HALL && w.b === CHILD ? Child.way() : [])); await wait(); this.spirits = new Spirits(this.fire, this.hearts); this.spirits.sees = (a, b) => { const l = a.distanceTo(b); return this.hit.ray(a, W.copy(b).sub(a).divideScalar(l || 1), l) >= l - 1.5; }; this.spirits.onWing = (p) => this.snd?.wing(p); this.swings = [new Swing(this.things.crowds.bell, 15, false, (p, k) => this.snd?.bell(p, k)), new Swing(this.lamps.lanterns, 11, true)]; { const T = this.things, w: Vector3[] = []; for (let z = -396; z >= -1016; z -= 10) { const u = smooth(-720, -800, z), x = (z > -640 ? 34 * Math.sin((z + 300) / 150) : -25.5) * (1 - u); let y = 0; for (const [a, b] of [[-7, -5], [0, -5], [7, -5], [-7, 5], [0, 5], [7, 5]]) y += T.floor(x + a, Math.max(-975, z + b), -640) / 6; w.push(new Vector3(x, y + 0.6, z)); } this.march = new March(ov, T.parts.get('soldier1_mid') ?? T.parts.get('soldier1')!, w); } this.iceB = un.sight.ball(760, 8, -48, 22); un.sight.share(757, 5, -48, 75, [[757, 5, -90], [757, 5, -6], [764, 4, -100], [764, 4, 4], [785, 0, -170], [838, 10, 130]]); this.flock = new Flock(this.things.group, this.things.parts.get('fly')!, this.things.parts.get('fly_far') ?? this.things.parts.get('fly')!); this.stars(ov); [this.over, this.ringWay, this.riftWay] = trk.byteLength > 99 ? Track.load(trk) : this.ways();
    // The light behind the gate
    this.sheet = new Mesh(new PlaneGeometry(82, 102), new RawShaderMaterial({ glslVersion: GLSL3, side: DoubleSide, uniforms: { ...U, uK: this.sheetK }, vertexShader: `${GLSL}\nin vec3 position; out vec3 vP; void main(){ vP = position + vec3(${GATE.x}., ${GATE.y + 51}., ${GATE.z - 5}.); gl_Position = uVP * vec4(vP, 1.); }`,
      // Not a wall of light but the outside: the last sun over a sea of clouds
      fragmentShader: `${GLSL}\nin vec3 vP; out vec4 o; uniform sampler3D tN3; uniform float uK; void main(){ vec3 d = normalize(vP - uCam), s = normalize(vec3(.05, .075, -1.)); float e = d.y, c = max(0., dot(d, s)); vec3 col = mix(vec3(4.6, 2.3, .85), vec3(1.0, 1.05, 1.35), smoothstep(-.02, .42, e)); float n = texture(tN3, vec3(d.xy * vec2(1.5, 4.5), uTime * .006)).a; col = mix(col, vec3(6., 3.0, 1.3), smoothstep(.45, .75, n) * smoothstep(.0, .12, e) * .7);
        if (e < .015) { float t = 1. / (.03 - e); vec2 q = d.xz * t; float m = texture(tN3, vec3(q * .16 + vec2(0., -uTime * .01), .3)).a * .65 + texture(tN3, vec3(q * .47, uTime * .01)).a * .35; vec3 sea = mix(vec3(.75, .50, .55), vec3(5.4, 2.9, 1.35), smoothstep(.34, .66, m)); col = mix(col, sea, smoothstep(.015, -.05, e)); }
        col += vec3(7.5, 4.2, 1.7) * pow(c, 18.) + vec3(60., 40., 20.) * smoothstep(.9988, .9996, c); o = vec4(col * uK, 1.); }` })); this.sheet.frustumCulled = false; this.sheet.visible = false; sc.add(this.sheet);
    this.river = this.stream(new Vector3(0, 60, 160)); this.hearts.onLight = (h) => this.light(h); this.hearts.onLamp = (r, i, p) => { this.snd?.lamp(p, i); this.idle = 0; this.lamps.on(r, i); this.saveIn ||= 2; }; this.hearts.onRow = () => { this.snd?.row(); this.flare = Math.max(this.flare, 0.6); }; this.zones.onFire = (e) => this.snd?.catch(e); this.zones.onThrough = () => { this.saveIn ||= 1; };
  }
  tex!: Record<'rock' | 'rock2' | 'snow2', Texture>; private sheetK = { value: 0 }; private snd!: Sound;
  /** Worms of light on the rock: a sky of them in the west, a few everywhere. */
  private stars(ov: Pipeline['over']) {
    const g = (this.glow = new Glow()), d = new Vector3(), o = new Vector3(); let k = 77; const R = () => ((k = (k * 16807) % 2147483647) / 2147483647), cast = (n: number, from: () => Vector3, up: number, f: (p: Vector3) => void) => { for (let i = 0; i < n; i++) { o.copy(from()); const a = R() * 6.283, y = lerp(up, 1, R()), c = Math.sqrt(1 - y * y); d.set(Math.cos(a) * c, y, Math.sin(a) * c); const l = this.hit.ray(o, d, 700); if (l < 690 && l > 6) f(o.addScaledVector(d, l - 0.5)); } };
    cast(4600, () => V.set(-850 + (R() - 0.5) * 190, 12 + R() * 30, 150 + (R() - 0.5) * 150), -0.35, (p) => { const big = R() < 0.018; big ? g.add(p, 2.0, 5, 0.5, 0.2) : g.add(p, 0.42 + 0.75 * R() ** 3, 0.4 + 1.0 * R(), 6.5, 3.2 + 2.6 * R()); });
    cast(900, () => V.set((R() - 0.5) * 300, 120 + R() * 120, 30 + (R() - 0.5) * 300), -0.1, (p) => { if (p.y > 90) g.add(p, 0.5 + 0.9 * R() ** 4, 0.9, 2.6, 4.2); });
    cast(620, () => V.set(34 * Math.sin(-480 / 150), -150 - R() * 440, -380 - R() * 540), -0.6, (p) => g.add(p, 0.35 + 0.6 * R() ** 3, 0.7, 2.0, 4.0)); for (const [i, w] of WAYS.entries()) if (w.kind === 0) { const n = 140; for (let j = 0; j < n; j++) cast(1, () => { const q = w.p[Math.floor(R() * w.p.length)]; return V.set(q[0], q[1], q[2]); }, -0.3, (p) => g.add(p, 0.3 + 0.5 * R() ** 3, 0.4 + (i % 3) * 0.5, 3.6, 2.8)); } g.done(ov);
  }
  /** Where the great thing goes when it is not over the roofs. */
  ways() {
    const make = (n: number, f: (i: number) => [Vector3, Vector3]) => { const P: Vector3[] = [], N: Vector3[] = [], L: number[] = [], O: [Vector3, Vector3][] = []; for (let i = 0; i < n; i++) { const [o, d] = f(i); O.push([o, d]); L.push(Math.min(560, this.hit.ray(o, d, 600))); } for (let k = 0; k < 3; k++) for (let i = 1; i < n - 1; i++) L[i] = Math.min(L[i], (L[i - 1] + L[i + 1]) / 2 + 6); for (let i = 0; i < n; i++) { P.push(O[i][0].clone().addScaledVector(O[i][1], L[i] - 5)); N.push(O[i][1].clone().negate()); } return Track.make(this.hit, P, N); };
    const over = Track.make(this.hit, OPENING.map((p) => new Vector3(p[0], p[1], p[2])), OPENING.map((p) => new Vector3(p[3], p[4], p[5])));
    const ring = make(34, (i) => { const a = 2.6 - i * 0.165; return [new Vector3(0, 166 + 66 * Math.sin(i * 0.42), 30), new Vector3(Math.sin(a), 0, Math.cos(a))]; }); const rift = make(18, (i) => { const z = -330 - i * 37; return [new Vector3(34 * Math.sin((z + 300) / 150), -150 - i * 25, z), new Vector3(i < 9 ? 1 : Math.cos((i - 8) * 0.35), 0.0, 0.0).normalize()]; }); return [over, ring, rift];
  }
  private over!: Track; private ringWay!: Track; private riftWay!: Track;
  look() { this.pipe.clouds = false; this.pipe.shadows = true; U.uSunC.value.setRGB(0, 0, 0); U.uUp.value.setRGB(0.0070, 0.0115, 0.0180); U.uSide.value.setRGB(0, 0, 0); U.uLow.value.setRGB(0.0048, 0.0066, 0.0100); U.uTerm.value = -9999; U.uSun.value.set(-0.1, 0.98, -0.12).normalize(); U.uGlow.value.setRGB(0, 0, 0); U.uAir.value.set(0.0016, -72, 190, 0); U.uExpo.value = 1.15; U.uLampR.value = 170; this.lampLight(720); this.drift.wind.set(0.25, -0.5, 0.2); this.drift.amount.value = 0.16; this.drift.size.value = 1; const fx = this.pipe.fx; fx.uTeal.value = 0; fx.uBlur.value = 0; fx.uWhite.value = 0; fx.uShake.value.set(0, 0); }
  lampLight(k: number) { U.uLampC.value.setRGB(1, 0.66, 0.38).multiplyScalar(k); this.bird.lampC.value.setRGB(1, 0.6, 0.29).multiplyScalar(16); }
  show(on: boolean) { if (on) this.fire.thin.value = 0.0011; for (const g of [this.rock.group, this.palace.group, this.things.group, this.child.ice.group, this.giant.group]) g.visible = on; for (const m of [this.air.mesh, this.water.mesh, this.fire.mesh, this.glow.mesh]) m.visible = on; this.sheet.visible = on && this.gateK > 0; }
  /** The windows of the palace: every room that burns elsewhere wakes some of them. */
  private windows(dt: number) { const n = this.zones.rooms; let sum = 0; for (let i = 0; i < 9; i++) { const on = this.zones.lit[HALL] && i < Math.ceil((n * 9) / R) ? 1 : 0; this.win[i] = dt < 0 ? on : on ? Math.min(1, this.win[i] + dt * 0.4) : 0; LIT.uLit.value[i] = this.win[i]; sum += this.win[i]; } UU.uWarmC.value.setRGB(1, 0.5, 0.19).multiplyScalar(sum / 9); this.air.uni.uPal.value = 0.05; }

  private get enough() { return this.zones.rooms >= NEED && this.zones.lit[BED]; }
  get gateOpen() { return this.gateOn; }

  // --- what is remembered
  get saved() { try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null'); return s && s.r > 0 ? (s as { r: number; w: number; s: string }) : null; } catch { return null; } }
  private ward = 1; /** Where it was a moment ago and had room. */ crumbs = [PERCH.clone()];
  /** Out of a tight corner: back the way it came, no further than need be. */
  private back(p: Vector3) { const c = this.crumbs; for (let i = c.length - 1; i >= 0; i--) if (c[i].distanceTo(p) > 1.5 && this.nav.see(p, c[i])) return c[i]; return c[c.length - 1]; }
  private save() { try { let r = 0, w = 0; this.zones.lit.forEach((k, i) => (r |= k ? 1 << i : 0)); WAYS.forEach((_, i) => (w |= this.zones.open(i) ? 1 << i : 0)); localStorage.setItem(KEY, JSON.stringify({ r, w, s: this.hearts.state })); } catch { /* no storage */ } }
  forget() { try { localStorage.removeItem(KEY); } catch { /* no storage */ } }

  /** On the roof, in the dark, before anything has happened. */
  begin(f: Flight) {
    this.phase = 'wait'; this.t = this.T = 0; this.done = this.name = false; this.flown = 0; this.zones.reset(); this.hearts.reset(); this.idle = 0; this.spirits.clear(); this.guideIn = 0; this.beats = 0; this.glow.wake.value.w = -999; this.gate(0, false); this.gateT = 0; this.look(); this.show(true); this.roam = 70; this.sights = null; this.seen = 0; this.launch = 9; this.own = 0; this.flare = 0; this.lampK = 1; this.again = false; this.pipe.heavy = 1; this.cried = 9; UU.uCryC.value.setRGB(0, 0, 0); this.giant.set(this.over); this.giant.show(false);
    const s = this.saved; if (s) { this.again = true; this.zones.settle(ROOMS.map((_, i) => !!(s.r & (1 << i))), WAYS.map((_, i) => !!(s.w & (1 << i)))); this.zones.lit.forEach((k, i) => k && this.hearts.settle(i)); this.hearts.state = s.s ?? ''; if (this.enough) { this.gate(1, true); this.gateT = 99; this.river = this.stream(PERCH); this.riverT = 99; } } this.lamps.sync(); this.nine.settle(this.zones.lit[DRAGONS]); this.windows(-1); f.open = (p) => this.back(p); this.crumbs = [PERCH.clone()]; f.pos.copy(PERCH); f.vel.set(0, 0, 0); f.speed = 0; f.roll = 0; f.yaw = f.eyeYaw = 2.75; f.pitch = f.eyePitch = 0; f.guide.k = 0; this.stage(0, f, null);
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
    const g = this.giant; g.s = 40 + 56 * t; g.show(t > 0 && !this.again && g.s - g.length < g.track.length); const out = W.set(PERCH.x - 60, PERCH.y + 4, PERCH.z + 22), k = this.again ? 0 : smooth(2.3, 4.2, t) * (1 - smooth(9.8, 12.2, t)); if (g.on) g.track.at(g.s - 26, H).lerp(out, 1 - k); else H.copy(out); const look = H.clone(); this.perch(f, t, look);
    if (cam) { const P = f.bird.root.position, far = smooth(9.2, 15.5, t); cam.position.set(P.x + lerp(3.2, 7.2, far), P.y + lerp(1.35, 5.5, far), P.z + lerp(0.9, 6.0, far)); cam.up.set(0, 1, 0); V.set(P.x - 30, P.y - 3.2 - 5 * far, P.z - 5 + 10 * far); V.sub(cam.position).normalize(); look.sub(cam.position).normalize(); V.lerp(look, k * 0.80).normalize().add(cam.position); cam.lookAt(V); cam.fov = lerp(54, 62, k); cam.rotateZ(-0.05 * k); }
  }
  private opening(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera, snd: Sound) {
    const t = this.t, fx = this.pipe.fx, short = this.again; inp.take(); fx.uFade.value = 1 - smooth(0.2, short ? 1.4 : 2.4, t); this.stage(t, f, cam); if (t <= dt * 1.5) snd.hollow(); const over = short ? 0 : smooth(1.0, 4.0, t) * (1 - smooth(8.0, 12.0, t)); this.rumble = over; snd.giant(over, clamp((f.pos.x - this.giant.head.x) / 120, -1, 1)); this.shake(over * 0.9); this.drift.amount.value = 0.16 + 0.6 * over; this.drift.wind.set(0.3, -0.5 - 3.4 * over, 0.3); this.lampLight(190 * (0.55 + 0.45 * smooth(0, 3, t)) * this.flick()); if (short && t < dt * 1.5) this.name = true;
    const say = short ? 0.6 : 9.4; if (!this.name && t > say) { this.name = true; snd.music(true); } if (this.name && t > say + 5.4) this.name = false; const go = short ? 1.6 : 10.6, wants = Math.abs(inp.fwd) + Math.abs(inp.side) + Math.abs(inp.rise) > 0.25 || inp.fast; if ((t > go && wants) || t > go + 4.2) { this.phase = 'free'; this.t = 0; this.launch = 0; this.guideIn = 2.5; f.yaw = f.eyeYaw = 2.75; f.pitch = 0; f.eyePitch = -0.30; f.speed = 13; f.view(f.vel).multiplyScalar(13); f.bird.raise = 0.1; f.pos.copy(PERCH).add(V.set(-0.8, 1.5, 0)); f.cam.dist = 5.6; f.cam.up = 1.35; f.cam.fov = 62; this.camFrom.copy(cam.position).sub(f.pos); this.camQ.copy(cam.quaternion); this.first = true; snd.flap(1); }
  }
  private camFrom = new Vector3(); private camQ = new Quaternion(); private first = false;
  private flick() { return 0.95 + 0.05 * Math.sin(this.T * 11) * Math.sin(this.T * 7.3); }
  private shake(k: number) { const a = 0.0030 * k; this.pipe.fx.uShake.value.set(a * Math.sin(this.T * 41) * Math.sin(this.T * 13), a * Math.sin(this.T * 37 + 1) * Math.sin(this.T * 9.1 + 2)); }
  private jolt = 0;

  // --- what a lamp, and what a cry, sets off
  private light(h: Heart) { this.idle = 0; this.spirits.dismiss(); this.flare = 1.4; this.jolt = 1; this.snd?.great(this.zones.rooms); this.ring(h.at, h.c, 2.6, 85); this.saveIn = 0.2; this.quake = 1; this.event(h.i); if (this.enough && !this.gateOn) this.gateIn = 4.5; }
  private event(i: number) { stir(this, i); this.guideIn = 5.5; }
  private quake = 0; private gateIn = 0;
  private ring(p: Vector3, c: Color, k: number, v: number) { UU.uCry.value.set(p.x, p.y, p.z, 0); this.cryC.copy(c).multiplyScalar(k); this.cried = 0; this.crySpeed = v; }
  private cryC = new Color();
  private cry(f: Flight, snd: Sound) { if (this.cried < 0.55 && this.crySpeed > 100) return; snd.cry(); if (this.cried > 1.2 || this.crySpeed > 100) this.ring(f.pos, V2.setRGB(0.55, 0.85, 1.15), 1.0, 150); this.hearts.call(f.pos, 42); if (f.pos.y < -150 && f.pos.z < -330) this.wakeAt = 0; }
  private gate(k: number, on: boolean) { this.gateK = k; this.gateOn = on; this.things.open(k); this.hit.off = on && k > 0.5 ? this.things.gateHit : [-1, -1]; this.sheet.visible = k > 0; this.sheetK.value = smooth(0, 0.25, k); }

  // --- flying
  update(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera, snd: Sound) {
    this.t += dt; this.T += dt; this.snd = snd; const fx = this.pipe.fx; this.windows(dt); snd.ear(cam.position, f.eyeYaw);
    if (this.phase === 'wait') { fx.uFade.value = 1; this.stage(0, f, cam); this.lampLight(120); this.after(dt, f, cam); return; }
    if (this.phase === 'open') { this.opening(dt, f, inp, cam, snd); this.hearts.update(dt, null, 0); this.zones.update(dt, null, 0); this.after(dt, f, cam); return; }
    const P = f.pos; this.flown += dt; this.launch += dt; fx.uFade.value = 0; if (this.phase === 'free' && this.t > 4) this.name = false; this.zones.find(P);
    // Should it ever get behind the rock, where nothing is, it is fetched back to where it last had walls on all sides
    if ((this.ward -= dt) < 0) { this.ward = 0.5; if (this.phase === 'free') { let n = 0; for (const [x, y, z] of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]]) if (this.hit.ray(P, V.set(x, y, z), 2500) > 2499) n++; const c = this.crumbs; if (n > 2) f.rescue(c[c.length - 1]); else if (!n && this.hit.near(P, 3) >= 3 && c[c.length - 1].distanceTo(P) > 3) { c.push(P.clone()); if (c.length > 12) c.shift(); } } }
    const wet = P.y < 0 && P.y > -110 && this.water.at(P.x, P.z); f.low = wet ? WATER + 1.6 : Math.hypot(P.x - LAVA.x, P.z - LAVA.z) < LAVA.r && P.y < LAVA.y + 60 ? LAVA.y + 5 : -9999; f.high = Math.hypot(P.x - THROAT.x, P.z - THROAT.z) < 70 ? 430 : 460; f.guide.k = 0;
    if (wet) { const h = P.y - WATER; this.skim -= dt; if (h < 5.5 && this.skim < 0) { this.skim = 0.13; const v = f.view(V); this.water.touch(P.x + v.x * 2, P.z + v.z * 2, clamp((5.5 - h) / 4) * clamp(f.speed / 22, 0.15, 1)); if (h < 3 && f.speed > 14) snd.splash(clamp(f.speed / 50)); } } this.water.update(dt);
    // Whoever only watches at first sees the bird go to the nearest light by itself, and what comes of it. The first touch of the reins ends that
    if (Math.abs(inp.fwd) + Math.abs(inp.side) + Math.abs(inp.rise) > 0.2 || inp.fast || inp.used.look > 0.35) this.own += dt; const alone = this.own < 0.12; if (alone && this.launch > 0.8 && this.zones.room === HALL) { this.sights ??= this.tour(P); const w = this.sights, near = w.nearest(P, this.seen, 40); this.seen = near; if (near > w.length - 30) this.seen = this.loopAt; w.at(this.seen + 17, V).sub(P); const l = V.length(); f.guide.yaw = Math.atan2(-V.x, -V.z); f.guide.pitch = clamp(Math.asin(V.y / Math.max(1e-3, l)), -0.8, 0.7); f.guide.k = 0.92 * smooth(0.8, 2.2, this.launch); }
    if (this.gateOn && this.gateK > 0.6) { const d = Math.hypot(P.x - GATE.x, P.z - GATE.z); if (d < 95 && P.y < -560) { f.guide.yaw = Math.atan2(P.x - GATE.x, P.z - (GATE.z - 30)); f.guide.pitch = clamp((GATE.y + 48 - P.y) / 90, -0.4, 0.4); f.guide.k = 0.7 * smooth(95, 40, d); } if (this.phase === 'free' && P.z < GATE.z + 14 && Math.abs(P.x) < 42 && P.y < GATE.y + 106) { this.phase = 'white'; this.t = 0; snd.white(); } }
    if (this.phase === 'white') { fx.uWhite.value = smooth(0, 1.1, this.t); f.guide.k = 1; f.guide.yaw = 0; f.guide.pitch = 0.05; if (this.t > 1.5) { this.done = true; return; } }
    if (inp.hit.cry && this.phase === 'free') this.cry(f, snd); f.fly(dt, inp.take(), inp.fwd, inp.side, inp.rise, inp.fast, this.hit); this.shove(f); const work = clamp((inp.fast ? 0.8 : 0) + Math.max(0, f.pitch - 0.05) * 1.6 + f.hover + (this.launch < 1.1 ? 1 : 0)); f.animate(dt, work, 0);
    if (this.launch < 0.9) { const k = smooth(0, 0.9, this.launch); f.bird.root.quaternion.copy(QB.copy(this.perchQ).slerp(QA.copy(f.bird.root.quaternion), k)); f.bird.pose(); }
    f.follow(cam, dt, this.hit, this.first); this.first = false; if (this.launch < 2.2) { const k = 1 - smooth(0, 2.2, this.launch); V.copy(P).add(this.camFrom); cam.position.lerp(V, k); cam.quaternion.slerp(this.camQ, k); } if (wet && cam.position.y < WATER + 0.9) cam.position.y = WATER + 0.9;
    // How strong the lamp is: less where walls are close
    const n = this.hit.near(P, 18), want = lerp(170, 720 * (1 + 0.05 * this.zones.rooms), smooth(2, 18, n)); this.lampK = damp(this.lampK, want, 2.2, dt); this.flare = damp(this.flare, 0, 1.1, dt); this.lampLight(this.lampK * this.flick() * (1 + 1.2 * this.flare)); f.bird.glow = 1 + 1.5 * this.flare;
    this.hearts.update(dt, this.phase === 'free' ? P : null, f.speed); this.zones.update(dt, P, f.speed); this.doors(dt, snd, f); this.lead(dt, f); this.beast(dt, f, cam, snd); this.wings(dt, f, cam, snd); for (const q of this.swings) q.update(dt, P, f.speed); if (this.beats > 0 && (this.beatIn -= dt) < 0) { this.beatIn = 1.5; this.beats--; this.child.pulse = 1; snd.heart(0.9); this.ring(this.hearts.great[CHILD].at, this.zones.col[CHILD], 2.2, 34); } snd.under(f.speed, P, this.child.near); if (this.child.near > 0.3) { this.quiet -= dt; if (this.quiet < 0) { this.quiet = 1.9; this.child.pulse = 1; snd.heart(0.55 * this.child.near); } }
    if (this.saveIn > 0 && (this.saveIn -= dt) <= 0) this.save(); this.after(dt, f, cam);
  }
  private sights: Path | null = null; private seen = 0; private loopAt = 0;
  /** The round the bird makes when nobody steers: to the first lamp, then past what there is to see. */
  private tour(P: Vector3) { const at = [P.clone(), this.hearts.great[HALL].at, V.set(0, 122, 20).clone(), new Vector3(120, 95, 150), new Vector3(0, 40, 235), new Vector3(-165, 70, 120), new Vector3(-150, 120, -40), new Vector3(0, 150, 60), new Vector3(120, 95, 150)], p: Vector3[] = []; let first = 0; at.forEach((q, i) => { if (!i) return; if (this.zones.lit[HALL] && i === 1) return; const r = this.nav.route(at[i - 1], q).p; p.push(...(p.length ? r.slice(1) : r)); if (i === 3) first = p.length - 1; }); const w = new Path(p, 9); this.seen = 0; this.loopAt = w.nearest(p[first], 0, w.length * 0.6); return w; }
  /** The gate gives way once enough lamps burn; nobody has to watch it. */
  private doors(dt: number, snd: Sound, f: Flight) { if (this.gateOn) this.course(dt, f.pos); if (this.gateIn > 0 && (this.gateIn -= dt) <= 0) { this.gateIn = 0; this.gateOn = true; this.gateT = 0; this.river = this.stream(f.pos); this.riverT = -1.5; this.riverIn = 6; snd.horn(); snd.gate(); snd.awake(); this.quake = 2.4; } if (this.gateOn && this.gateK < 1) { this.gateT += dt; this.gate(smooth(0.5, 9, this.gateT), true); } }
  /** Nobody flies through the great thing. */
  private shove(f: Flight) { if (this.zones.room === DRAGONS) this.nine.shove(f.pos); const g = this.giant; if (!g.on) return; const n = Math.ceil(g.length / 14); for (let i = 0; i <= n; i++) { g.track.at(g.s - (i / n) * g.length, V); const d = V.distanceTo(f.pos), r = 9.5; if (d < r && d > 0.01) f.pos.addScaledVector(W.copy(f.pos).sub(V).divideScalar(d), (r - d) * 0.5); } }
  private guideIn = 0; private inAt = new Vector3(); private wasWay = -1;
  /** Which great lamp to go to next: the nearest on foot, but rather not back the way one came. */
  next(P: Vector3) { const { dist } = this.nav.from(P); let b = -1, d = Infinity, way: Vector3[] = []; for (const h of this.hearts.great) if (!h.lit) { const l = dist[this.nav.heart[h.i]]; if (l + (h.i === BED ? 3000 : 0) > d) continue; const r = this.nav.route(P, h.at); let k = r.d; if (this.zones.way < 0 && r.p.some((q, i) => i < 14 && q.distanceTo(this.inAt) < 45)) k += 420; if (h.i === BED) k += 3000; if (k < d) { d = k; b = h.i; way = r.p; } } return b < 0 ? null : { i: b, p: way }; }
  /** A bird of light sets out from the lamp to the next one, never farther ahead than one can follow. Whoever flies elsewhere is left in peace for a while. */
  private lead(dt: number, f: Flight) {
    const w = this.zones.way; if (w < 0 && this.wasWay >= 0) this.inAt.copy(f.pos); this.wasWay = w; if (this.gateOn) { if (this.spirits.guide) this.spirits.dismiss(); return; } if (this.spirits.guide) { this.idle = 0; return; } this.idle += dt; const from = this.guideIn > 0 && (this.guideIn -= dt) <= 0, lost = this.idle > 38; if (!from && !lost) return;
    this.idle = 0; const n = this.next(f.pos); if (!n) return; const h = this.hearts.great, near = h.find((q) => q.lit && q.t < 12); f.view(H); const l = Math.min(26, this.hit.ray(f.pos, H, 30) - 3), a = near && near.at.distanceTo(f.pos) < 90 && from ? near.at.clone().setY(near.at.y + 6) : f.pos.clone().addScaledVector(H, Math.max(3, l)), p = this.nav.route(a, h[n.i].at).p; this.spirits.fly(p, { v: 34, c: GOLDEN, size: 1.5, guide: true });
  }
  private beatIn = 0; private sparks: [number, number, number, number][] = [];
  /** Now and then it comes by again. */
  private beast(dt: number, f: Flight, cam: PerspectiveCamera, snd: Sound) {
    const g = this.giant, e = cam.position; if (!g.on) { this.rumble = damp(this.rumble, 0, 1, dt); this.roam -= dt; if (this.roam < 0) { const hall = this.zones.room === HALL && this.zones.way < 0, rift = this.zones.room === RIFT; if (!hall && !rift) this.roam = 6; else { const w = hall ? this.ringWay : this.riftWay; g.set(w, -4); this.roamV = hall ? 38 : 30; const seen = V.copy(w.at(20, W)).sub(e); if (seen.length() < 150) this.roam = 5; else g.show(true); } } }
    else { const quick = this.phase === 'free' && g.track === this.over ? 56 : this.roamV; g.s += quick * dt; let d = 9999; for (let i = 0; i < 6; i++) d = Math.min(d, g.track.at(g.s - (i / 5) * g.length, V).distanceTo(e)); this.rumble = damp(this.rumble, smooth(230, 30, d) * 0.9, 3, dt); if (g.s - g.length > g.track.length) { g.show(false); this.roam = 65 + 55 * Math.random(); } }
    this.quake = damp(this.quake, 0, 0.9, dt); this.jolt = damp(this.jolt, 0, 3, dt); snd.giant(this.rumble, clamp((g.head.x - e.x) / 160, -1, 1)); this.shake(this.rumble * 0.8 + this.quake * 0.9 + this.jolt * 1.6 + f.bump * 2.2); f.bump = damp(f.bump, 0, 5, dt);
  }
  private wings(dt: number, f: Flight, cam: PerspectiveCamera, snd: Sound) {
    if (f.pos.z < -330 && f.pos.y < -150 && this.flock.mode === 'away') { this.wakeAt -= dt; if (this.wakeAt < 0) { this.wakeAt = 0.4; const c = this.things.roosts.map((m) => V.setFromMatrixPosition(m).clone()).filter((p) => p.distanceToSquared(f.pos) < 48 * 48); if (c.length > 1 && this.flock.wake(c)) snd.birds(); } } this.flock.update(dt, f.pos, cam.position);
  }
  private wakeAt = 0;
  /** Everything that follows from where the eye now is. */
  private after(dt: number, f: Flight, cam: PerspectiveCamera) {
    const e = cam.position, a = U.uAir.value, hz = U.uHaze.value; if (this.zones.way < 0 || this.phase !== 'free') this.zones.find(e); const w = this.zones.way, q = AIR[this.zones.room], one = w < 0 ? q : ([0, 1, 2, 3].map((i) => (AIR[WAYS[w].a][i] + AIR[WAYS[w].b][i]) / 2) as typeof q), lit = this.zones.lit[this.zones.room] ? 1.7 : 1, m = 1 - Math.exp(-1.6 * dt); this.hz.r += (one[0] * lit - this.hz.r) * m; this.hz.g += (one[1] * lit - this.hz.g) * m; this.hz.b += (one[2] - this.hz.b) * m; this.thick += (one[3] - this.thick) * m; hz.copy(this.hz); a.x = this.thick; a.y = e.y < -110 ? Math.max(-706, e.y - 60) : WATER; a.z = 190;
    if (this.gateK > 0) { const g = this.gateK * smooth(700, 100, Math.hypot(e.x, e.y + 660, e.z + 986)); hz.r += 0.030 * g; hz.g += 0.017 * g; hz.b += 0.007 * g; }
    this.cried += dt; { const c = UU.uCry.value; c.w = this.cried * this.crySpeed; const k = this.crySpeed > 100 ? smooth(1.7, 0.2, this.cried) : smooth(6, 0.5, this.cried); UU.uCryC.value.copy(this.cryC).multiplyScalar(k * k); if (k <= 0) UU.uCryC.value.setRGB(0, 0, 0); }
    { const P = f.pos, l = this.things.lit, [z, q] = l.at(P.x, P.y, P.z), k = l.air(P.x, P.y, P.z, V) * this.zones.burns(z, q) * 0.28, c = this.zones.col[z], C = f.bird.roomC.value, u = 1 - Math.exp(-5 * dt); C.r += (c.r * k - C.r) * u; C.g += (c.g * k - C.g) * u; C.b += (c.b * k - C.b) * u; f.bird.roomD.value.lerp(V, u).normalize(); }
    { const q = UU.uWatch.value, on = this.zones.lit[ARMY] ? 1 : 0, u = 1 - Math.exp(-0.7 * dt); q.x += ((on ? 150 : 32) - q.x) * u; q.y += ((on ? 1 : 0.45) - q.y) * u; q.z += ((on ? 260 : 46) - q.z) * u; }
    U.uLamp.value.copy(f.bird.lamp); this.fp.copy(f.pos); this.fv.copy(f.vel); if (this.giant.on) { const g = this.giant, h = g.head, l = this.things.lit, [z, q] = l.at(h.x, h.y, h.z), k = l.air(h.x, h.y, h.z, V) * this.zones.burns(z, q), c = this.zones.col[z], C = g.room.value, u = 1 - Math.exp(-3 * dt); C.r += (c.r * k - C.r) * u; C.g += (c.g * k - C.g) * u; C.b += (c.b * k - C.b) * u; g.roomD.value.lerp(V, u).normalize(); g.update(e, dt); } this.air.uni.uShaft.value = this.zones.room === HALL || e.y > -40 && Math.hypot(e.x, e.z) < 560 ? 1 : 0;
    const F = this.fire; F.begin(); this.hearts.draw(this.T, e); this.hearts.embers(this.T, e); for (const s of this.sparks) { F.put(V.set(s[0], s[1], s[2]), 0.13, GOLDEN, 9 * s[3]); F.put(V, 0.7, GOLDEN, 0.35 * s[3]); } this.sparks.length = 0; { const s = this.rock.cave.sight; this.lava.update(this.T, this.all || s.sees(this.lavaB), F, this.hearts, e); this.nine.update(dt, this.T, this.all || s.sees(this.nineB), F, this.hearts, e); } this.spirits.update(dt, f.pos, e); { const q = this.glow.wake.value; if (q.w > -900) q.w += dt * 62; } { const m = this.march, k = this.gateOn ? smooth(2, 9, this.gateT) : 0; m.k.value = k; m.mesh.visible = k > 0 && e.z < -300 && e.y < -330; if (m.mesh.visible) m.mist(this.T, F, e); } if (this.gateOn) this.flow(e); if (this.gateK > 0) { this.hearts.glow(0, GATE.y + 30, GATE.z + 26, 330, 9000 * this.gateK, GOLDEN, e); this.hearts.glow(0, GATE.y + 70, GATE.z + 40, 330, 7000 * this.gateK, GOLDEN, e); }
    F.end(); this.hearts.shine();
  }
  private stream(P: Vector3) { return new Path(this.nav.route(P, new Vector3(0, -655, -975)).p, 24); }
  private riverT = 0; private riverIn = 0;
  /** The stream begins wherever the falcon is; whoever leaves it behind finds it again. */
  private course(dt: number, P: Vector3) { this.riverT += dt; if ((this.riverIn -= dt) > 0) return; this.riverIn = 4; const R = this.river, s = R.nearest(P, 0, R.length); if (R.at(s, V).distanceTo(P) > 130 && this.riverT > 8) { this.river = this.stream(P); this.riverT = 0; } }
  /** Light streams from the palace down to the gate: whoever sees it knows where to go. */
  private flow(e: Vector3) {
    const R = this.river, gap = 1.25, n = Math.floor(R.length / gap), far = 330 * 330, k0 = smooth(0.5, 4, this.riverT); let s0 = this.T * 34;
    for (let i = 0; i < n; i++) { const s = (i * gap + s0) % R.length; if (i % 40 === 0) { R.at(s, V); if (V.distanceToSquared(e) > 480 * 480) { i += 39; continue; } }
      R.at(s, V); const d = V.distanceToSquared(e); if (d > far) continue; const h = (i * 0.618034) % 1, q = (i * 0.754878) % 1, a = i * 2.4 + this.T * (0.5 + 0.7 * q), r = 1 + 8 * h * h + 1.6 * Math.sin(s * 0.045 + i); V.x += Math.cos(a) * r; V.y += Math.sin(a) * r * 0.7; V.z += Math.sin(a * 0.7) * r;
      const big = i % 11 === 0, k = (1 - d / far) * k0; this.fire.put(V, big ? 1.0 : 0.26 + 0.34 * q, GOLDEN, (big ? 9 : 7) * k); if (big) { this.fire.put(V, 5.5, GOLDEN, 0.30 * k); if (i % 33 === 0) this.hearts.glow(V.x, V.y, V.z, 60, 90 * k0, GOLDEN, e); } }
  }
  /** Runs once behind the dark: everything that can be seen is drawn, so that nothing has to be made ready in flight. */
  *warm(f: Flight, cam: PerspectiveCamera) { this.giant.show(true); this.gate(1, true); this.march.k.value = 1; this.march.mesh.visible = true; this.flock.wake([new Vector3(-30, -330, -500)]); this.all = true; for (let i = 0; i < R; i++) { const h = this.hearts.great[i].at; cam.position.copy(h).add(V.set(20, 18, 34)); cam.up.set(0, 1, 0); cam.lookAt(h); cam.updateMatrixWorld(); this.flock.update(0.016, cam.position, cam.position); this.after(0.016, f, cam); this.child.update(0.016, cam.position, 1, 1); yield; } this.all = false; this.gate(0, false); this.flock.mode = 'away'; this.flock.update(0, PERCH, PERCH); this.giant.show(false); }
  private fp = new Vector3(); private fv = new Vector3(); private all = false; private iceB: number[] = [];
  /** After the camera's matrices are known: what can be seen from here at all. */
  draw(cam: PerspectiveCamera, dt: number) {
    const e = cam.position, s = this.rock.cave.sight; if (s.look(e)) this.rock.see(s); const hall = this.all || Math.hypot(e.x, e.z) < 620; this.palace.group.visible = hall; if (hall) this.palace.update(e, false); this.things.update(cam, dt, this.all); this.hoard.update(dt, this.fp, this.fv, this.all || s.sees(this.hoardB)); this.crystals.update(dt, this.fp, this.fv.length()); this.water.mesh.visible = e.y > WATER; this.drift.update(dt); const h = this.hearts.great[CHILD]; this.child.update(dt, e, h.lit ? 1 : 0.30, this.flick(), h.at, this.all || (e.x > 470 && Math.abs(e.z + 44) < 60) || s.sees(this.iceB)); void ZONES;
  }
}
const V2 = new Color();
