import { Color, Data3DTexture, Euler, LinearFilter, PerspectiveCamera, Quaternion, RGBAFormat, Vector3, type Texture, type WebGLRenderer } from 'three';
import type { Assets } from '../core/assets';
import type { Input } from '../core/input';
import { clamp, damp, lerp, smooth } from '../core/math';
import { U } from '../gfx/common';
import { makeNoise } from '../gfx/clouds';
import { Falcon } from '../gfx/falcon';
import type { Pipeline } from '../gfx/pipeline';
import { Drift } from '../gfx/snow';
import { Air } from '../world/air';
import { Dress } from '../world/dress';
import { Falls } from '../world/falls';
import { Hoard } from '../world/gold';
import { Fire, POOL } from '../world/fire';
import { Glow } from '../world/glow';
import { Hit } from '../world/hit';
import type { Beast, Grip, Hold } from '../life/kin';
import { Bats } from '../life/bats';
import { Faces } from '../life/faces';
import { Monkeys } from '../life/monkeys';
import { Snake } from '../life/snake';
import { HEARTLIGHT, Worms } from '../life/worms';
import { placed } from '../world/kit';
import { Lava } from '../world/lava';
import { Lights } from '../world/lights';
import { built, LIT, Palace } from '../world/palace';
import { LAKE, LOOK, PALACE, PLACES, THROAT, WATER, WAYS } from '../world/plan';
import { keep, Rock, unpack } from '../world/rock';
import { Things } from '../world/things';
import { UU } from '../world/under';
import { Water } from '../world/water';
import { Zones } from '../world/zones';
import { Finds } from './finds';
import type { Flight } from './flight';
import { Lamp } from './lamp';
import { Places } from './places';
import type { Sound } from './sound';

/** Where the bird sits: on the head of the beast at the corner of the roof. */
export const PERCH = new Vector3(57.3, 132.7, -63.3);
export const FIRST = ['things.bin', 'more.bin', 'palace.bin', 'cave.bin', 'life.bin', 'stuff.webp', 'rock.webp', 'rock2.webp', 'snow2.webp', 'feather.webp', 'falcon.bin'];
const V = new Vector3(), W = new Vector3(), QA = new Quaternion(), E = new Euler(0, 0, 0, 'YXZ'), PALE = new Color(0.55, 0.72, 1), GOLDEN = new Color(1, 0.74, 0.36), BLUE = new Color(0.45, 0.9, 1), KEY = 'ytg-5', /** Seconds until its head is over the roof. */ SEEN = 6.5;
/** A light point that waits for somebody: what it wakes. */
interface Spark { p: Vector3; b: Beast; c: Color }
/** The mountain, and everything that lives in it. */
export class Realm {
  rock!: Rock; bird!: Falcon; air!: Air; drift!: Drift; palace!: Palace; hit!: Hit; things!: Things; dress!: Dress; lava!: Lava; hoard!: Hoard; falls!: Falls; fire!: Fire; glow!: Glow; zones!: Zones; lights!: Lights; water!: Water; tex!: Record<'rock' | 'rock2' | 'snow2', Texture>;
  phase: 'wait' | 'open' | 'free' = 'wait'; t = 0; T = 0; name = false; flown = 0; private hz = new Color(...LOOK[PALACE].air.slice(0, 3) as [number, number, number]); private thick = 0.0008; snd!: Sound;
  finds = new Finds(); lamp!: Lamp; places!: Places; swarm!: Worms; bats!: Bats; faces!: Faces; snake!: Snake; monkeys!: Monkeys; beasts: Beast[] = []; sparks: Spark[] = []; f!: Flight; cam!: PerspectiveCamera; inp!: Input; hold: Hold | null = null; claw = new Vector3(); built = built; private grips: Grip[] = []; private near: Grip | null = null; private burst = 9; private burstAt = new Vector3(); private saveIn = 0; private cryT = 9; private drops: { p: Vector3; v: Vector3; t: number }[] = []; /** A thing was found: for the mark on the map button. */ onFind: () => void = () => {};
  constructor(private r: WebGLRenderer, public pipe: Pipeline) {}
  get over() { return this.pipe.over; }
  async load(A: Assets) {
    const [thi, mor, pal, cave, lif, stuff, rock, rock2, snow, fTex, fBin] = await Promise.all([A.bytes('things.bin'), A.bytes('more.bin'), A.bytes('palace.bin'), A.bytes('cave.bin'), A.bytes('life.bin'), A.layers('stuff.webp'), A.tex('rock.webp', { repeat: true }), A.tex('rock2.webp', { repeat: true }), A.tex('snow2.webp', { repeat: true }), A.tex('feather.webp'), A.bytes('falcon.bin')]);
    this.tex = { rock, rock2, snow2: snow }; const wait = () => new Promise((k) => setTimeout(k, 0)), sc = this.pipe.scene, ov = this.pipe.over; await makeNoise(this.r); UU.tStuff.value = stuff as any; await wait();
    const un = unpack(cave); { const a = un.air, x = new Data3DTexture(a.v, a.n[0], a.n[1], a.n[2]); x.format = RGBAFormat; x.minFilter = x.magFilter = LinearFilter; x.unpackAlignment = 1; x.needsUpdate = true; UU.tAir.value = x; UU.uAirN.value.set(a.n[0], a.n[1], a.n[2], 16); UU.uAirLo.value.fromArray(un.lo); }
    this.water = new Water(ov, this.pipe.back.tBack, un); const gone = (x: number, y: number, z: number) => this.water.drowned(x, y, z); this.rock = new Rock(un, { tRock: rock, tRock2: rock2, tSnow: snow }, gone); sc.add(this.rock.group); await wait(); this.palace = new Palace(pal); sc.add(this.palace.group);
    this.bird = new Falcon(fBin, fTex); this.bird.lampC.value = new Color(); sc.add(this.bird.root); await wait();
    this.hit = new Hit(); this.hit.quads(un.pos, keep(un.quads, un.pos, gone)); for (const p of this.palace.put) { const q = this.palace.parts.get(p[0] + '_far')!; this.hit.add(q.pos, q.index, placed(p)); } this.hit.done(); await wait();
    this.things = new Things([thi, mor, lif], this.hit, un); this.things.stand(); this.dress = new Dress(this.things); this.lava = new Lava(this.things); await wait(); this.hoard = new Hoard(this.things, this.hit); this.hit.done(); this.things.group.add(this.lava.group, this.hoard.group); this.falls = new Falls(ov, this.hit); this.hoardB = un.sight.ball(1300, -80, -60, 260); sc.add(this.things.group); await wait(); PERCH.copy(this.things.corner);
    this.air = new Air(ov); this.drift = new Drift(ov); this.fire = new Fire(ov, 5000, true); this.zones = new Zones(un); this.lights = new Lights(this.fire, this.zones, un.sight); this.stars(); await wait();
    this.lamp = new Lamp(this.things); this.lamp.onLand = (p, wet) => { if (wet) this.snd?.splash(0.6); else this.snd?.at('clink', p, 0.3, { rate: 0.9, wet: 0.7 }); }; this.fakes(); this.swarm = new Worms(this); await wait(); this.faces = new Faces(this); this.snake = new Snake(this); await wait(); this.bats = new Bats(this); this.monkeys = new Monkeys(this); await wait(); this.places = new Places(this); this.beasts = [this.swarm, this.monkeys, this.bats, this.faces, this.snake]; this.sparks = [{ p: HEARTLIGHT, b: this.swarm, c: BLUE }, { p: this.faces.first, b: this.faces, c: GOLDEN }, { p: this.snake.mark, b: this.snake, c: new Color(0.4, 1, 0.75) }];
    this.hoard.onCoins = (k, p) => { this.snd?.coins(k); this.finds.find('gold1', p); }; this.lights.onLamp = (_r, i, p) => { this.snd?.lamp(p, i); this.saveIn ||= 3; }; this.zones.onFire = (e) => this.snd?.catch(e); this.finds.onFind = (q, p) => { this.burst = 0; this.burstAt.copy(p); this.saveIn ||= 1; this.snd?.find(this.finds.n); this.onFind(); void q; };
  }
  /** Before there is a flight, the animals look at a bird that is not there yet. */
  private fakes() { this.f = { pos: PERCH.clone(), vel: new Vector3(), view: (o: Vector3) => o.set(0, 0, 1) } as unknown as Flight; this.cam = new PerspectiveCamera(); }
  /** Where one of the worms may sit on the serpent. */
  private seat = new Vector3(); private seatD = new Vector3(); snakeAt(i: number) { const s = this.snake; if (!s?.awake || i % 3 || !this.close) return null; return s.back(6 + (i % 270), this.seat, this.seatD) ? this.seat : null; }
  private close = false; private hoardB: number[] = []; private fell = 0;
  splash(p: Vector3, y: number) { for (let i = 0; i < 5; i++) { const q = this.drops.length < 160 ? { p: new Vector3(), v: new Vector3(), t: 0 } : this.drops.shift()!; q.p.set(p.x + (Math.random() - 0.5) * 3, y + 0.1, p.z + (Math.random() - 0.5) * 3); q.v.copy(this.f.vel).multiplyScalar(0.3).add(V.set((Math.random() - 0.5) * 6, 3 + 5 * Math.random(), (Math.random() - 0.5) * 6)); q.t = 0; this.drops.push(q); } if (Math.random() < 0.4) this.snd?.splash(0.3); }
  /** Worms of light on the rock: a sky of them under the palace, a few everywhere. */
  private stars() {
    const g = (this.glow = new Glow()), d = new Vector3(), o = new Vector3(); let k = 77; const R = () => ((k = (k * 16807) % 2147483647) / 2147483647), cast = (n: number, from: () => Vector3, up: number, f: (p: Vector3) => void) => { for (let i = 0; i < n; i++) { o.copy(from()); const a = R() * 6.283, y = lerp(up, 1, R()), c = Math.sqrt(1 - y * y); d.set(Math.cos(a) * c, y, Math.sin(a) * c); const l = this.hit.ray(o, d, 700); if (l < 690 && l > 6) f(o.addScaledVector(d, l - 0.5)); } };
    cast(7000, () => V.set(-10 + (R() - 0.5) * 640, -300 + R() * 60, 60 + (R() - 0.5) * 600), 0.0, (p) => { const big = R() < 0.018; big ? g.add(p, 2.0, 0.5, 3, 6) : g.add(p, 0.42 + 0.75 * R() ** 3, 0.3 + 0.6 * R(), 3.2 + 2 * R(), 6.5); });
    cast(1500, () => V.set(500 + (R() - 0.5) * 500, R() * 400, (R() - 0.5) * 500), -0.2, (p) => g.add(p, 0.6 + 1.2 * R() ** 4, 0.9, 2.6, 4.2)); for (const [i, w] of WAYS.entries()) if (w.kind === 0 || w.kind === 2) for (let j = 0; j < 160; j++) cast(1, () => { const q = w.p[Math.floor(R() * w.p.length)]; return V.set(q[0], q[1], q[2]); }, -0.3, (p) => g.add(p, 0.3 + 0.5 * R() ** 3, 0.4 + (i % 3) * 0.5, 3.6, 2.8)); g.done(this.pipe.over);
  }
  look() { this.pipe.clouds = false; this.pipe.shadows = true; U.uSunC.value.setRGB(0, 0, 0); U.uUp.value.setRGB(0.0070, 0.0115, 0.0180); U.uSide.value.setRGB(0, 0, 0); U.uLow.value.setRGB(0.0048, 0.0066, 0.0100); U.uTerm.value = -9999; U.uSun.value.set(-0.1, 0.98, -0.12).normalize(); U.uGlow.value.setRGB(0, 0, 0); U.uAir.value.set(0.0008, 0, 1e5, 0); U.uExpo.value = 1.15; U.uLampR.value = 190; this.lampLight(720); this.drift.wind.set(0.25, -0.9, 0.2); this.drift.amount.value = 0.16; this.drift.size.value = 1; const fx = this.pipe.fx; fx.uTeal.value = 0; fx.uBlur.value = 0; fx.uWhite.value = 0; fx.uShake.value.set(0, 0); this.fire.thin.value = 0.0007; }
  lampLight(k: number) { U.uLampC.value.setRGB(1, 0.66, 0.38).multiplyScalar(k); this.bird.lampC.value.setRGB(1, 0.6, 0.29).multiplyScalar(16); }
  begin(f: Flight) { this.f = f; this.hold = null; this.lamp.back(); this.phase = 'wait'; this.t = this.T = 0; this.name = false; this.flown = 0; this.zones.reset(); this.lights.reset(); this.look(); LIT.uLit.value.fill(0.35); UU.uWarmC.value.setRGB(1, 0.5, 0.19).multiplyScalar(0.35); f.pos.copy(PERCH).add(V.set(0, 1.5, 0)); f.vel.set(0, 0, 0); f.yaw = f.eyeYaw = 2.75; f.pitch = f.eyePitch = 0; f.guide.k = 0; f.open = (p) => this.back(p); this.crumbs = [PERCH.clone().setY(PERCH.y + 8)]; }
  /** The first time something huge goes over the roof where the falcon sits; whoever comes back is where they were. */
  start(snd: Sound) { this.t = 0; this.snd = snd; snd.hollow(); this.named = 1e9; if (this.known) { this.phase = 'free'; this.named = 0.6; return; } this.phase = 'open'; this.snake.pass(SEEN * 70); this.own = 0; }
  known = false; private named = 1e9; private own = 0; private growl = 0;
  /** On the head of the beast, upright, wings shut; its eyes go with what passes. */
  private perch(f: Flight, look: Vector3, dt: number) {
    const b = f.bird, t = this.t; f.pos.copy(PERCH).add(V.set(0, 0.32, 0)); b.root.position.copy(f.pos); E.set(0.92 + 0.012 * Math.sin(t * 1.9), f.yaw, 0.02 * Math.sin(t * 0.7)); b.root.quaternion.setFromEuler(E); this.perchQ.copy(b.root.quaternion); b.fold = 1; b.foldL = b.foldR = 0; b.power = b.load = b.flutter = b.tailRoll = 0; b.fan = 0.1; b.tailPitch = -0.1; b.raise = 0.1; b.hang = -0.92; const y = Math.atan2(-look.x, -look.z), p = Math.atan2(look.y, Math.hypot(look.x, look.z)), dy = clamp(Math.atan2(Math.sin(y - f.yaw), Math.cos(y - f.yaw)), -1.5, 1.5); b.headYaw = damp(b.headYaw, dy * 0.8, 4, dt); b.headPitch = damp(b.headPitch, -0.62 + clamp(p, -0.6, 1) * 0.8, 4, dt); b.headRoll = damp(b.headRoll, dy * 0.25, 3, dt); b.pose(); this.launch = 0;
  }
  /** Places it came by where there was room, the last at the end; who is held fast goes back there. */
  private crumbs: Vector3[] = []; private crumbT = 0;
  private crumb(dt: number, P: Vector3) { if ((this.crumbT -= dt) > 0) return; this.crumbT = 0.4; const l = this.crumbs, q = l[l.length - 1]; if (q && q.distanceToSquared(P) < 64) return; if (this.hit.near(P, 4) >= 4) { l.push(P.clone()); if (l.length > 48) l.shift(); } }
  private back(p: Vector3) { const l = this.crumbs, d = new Vector3(); for (let i = l.length - 1; i >= 0; i--) { const e = d.subVectors(l[i], p).length(); if (e > 7 && e < 220 && this.hit.ray(p, d.divideScalar(e), e) > e - 0.5) return l[i].clone(); } for (let i = l.length - 1; i >= 0; i--) if (l[i].distanceTo(p) > 7) return l[i].clone(); return PERCH.clone().setY(PERCH.y + 8); }
  private perchQ = new Quaternion(); private launch = 9;
  private opening(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera) {
    const t = this.t, s = this.snake, P = f.pos, look = inp.take(), b = this.seat, d = this.seatD, any = Math.abs(inp.fwd) + Math.abs(inp.side) + Math.abs(inp.rise) > 0.2 || inp.hit.cry || inp.hit.lamp;
    // How near the body is, and where to look: at the head as it comes, then after it
    let near = 1e9, at = 0; for (let i = 0; i < 290; i += 6) if (s.back(i, b, d)) { const l = b.distanceTo(P); if (l < near) { near = l; at = i; } } const k = smooth(170, 24, near); s.back(t < SEEN - 0.4 ? 2 : Math.max(0, Math.min(at - 26, 200)), b, d); b.sub(P); const yaw = Math.atan2(-b.x, -b.z), pitch = clamp(Math.atan2(b.y, Math.hypot(b.x, b.z)), -0.35, 0.62), e = smooth(0.8, 2.6, t) * (this.own > 0.05 ? 0 : 1), c = 1 - Math.exp(-2.1 * e * dt); this.own += Math.abs(look[0]) + Math.abs(look[1]); f.turn(dt, look); const dy = Math.atan2(Math.sin(yaw - f.eyeYaw), Math.cos(yaw - f.eyeYaw)); f.eyeYaw += clamp(dy * c, -1.5 * dt, 1.5 * dt); f.eyePitch += (pitch - 0.04 - f.eyePitch) * c;
    f.yaw = damp(f.yaw, 2.75 + clamp(Math.atan2(Math.sin(f.eyeYaw - 2.75), Math.cos(f.eyeYaw - 2.75)), -0.5, 0.5), 2, dt); f.vel.set(0, 0, 0); this.perch(f, b, dt); f.follow(cam, dt, this.hit); const q = this.pipe.fx.uShake.value; q.set(Math.sin(t * 61) + Math.sin(t * 37), Math.sin(t * 53 + 1) + Math.sin(t * 29)).multiplyScalar(0.0011 * k * k); this.drift.amount.value = 0.16 + 0.5 * k; this.snd.level('slide', 0.10 * smooth(0.4, 2, t) + 0.6 * k * k, 0.3, 0.55); this.snd.level('deep', 0.18 + 0.4 * k, 0.4); if (this.growl < 1 && t > SEEN - 1.6) { this.growl = 1; this.snd.play('dragon', 0.55, { rate: 0.42, wet: 1 }); } if (this.growl < 2 && t > SEEN - 0.2) { this.growl = 2; this.snd.play('boom', 0.5, { rate: 0.55, wet: 0.7 }); this.snd.play('gust', 0.6, { rate: 0.7 }); }
    this.lampLight(150 + 60 * k); this.live(dt); this.snd.under(0, P, 0); this.after(dt, f, cam); if (t > SEEN + 3.4 || (t > 1.2 && any)) { this.phase = 'free'; this.onWay?.(f.pos, f.view(W), true); this.named = this.t + (t > SEEN + 3 ? 0 : 0.8); q.set(0, 0); f.view(f.vel).multiplyScalar(7); f.vel.y = 6; this.snd.flap(1); }
  }
  /** What is kept from one time to the next. */
  save() { try { localStorage.setItem(KEY, JSON.stringify({ f: [...this.finds.got], a: this.beasts.map((b) => (b.awake ? 1 : 0)), z: this.zones.lit.map((q) => (q ? 1 : 0)), w: this.zones.long.map((_, i) => (this.zones.open(i) ? 1 : 0)), r: this.lights.state, p: this.places.state, n: [...this.noticed], m: this.chart?.() ?? '', at: this.f.pos.toArray().map(Math.round), to: [+this.f.eyeYaw.toFixed(2), +this.f.eyePitch.toFixed(2)] })); } catch { /* no storage */ } }
  /** Puts back what was found the last time. */
  restore() { try { const q = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (!q || !q.f) return false; this.known = true; this.finds.got = new Map(q.f); this.zones.settle(q.z.map(Boolean), q.w.map(Boolean)); this.lights.state = q.r; this.beasts.forEach((b, i) => { if (q.a[i]) b.wake?.(true); }); this.places.state = q.p; this.noticed = new Set(q.n ?? []); this.unroll?.(q.m); const p = V.fromArray(q.at); if (this.f && q.at.every(Number.isFinite) && this.hit.near(p, 4) > 3 && this.water.under(p.x, p.y, p.z) < p.y) { this.f.pos.copy(p); if (Array.isArray(q.to) && q.to.every(Number.isFinite)) { this.f.eyeYaw = this.f.yaw = q.to[0]; this.f.eyePitch = q.to[1]; } } return true; } catch { return false; } }
  /** Something small is worth keeping, but not at once. */
  keep() { this.saveIn ||= 15; }
  forget() { try { localStorage.removeItem(KEY); } catch { /* no storage */ } }
  noticed = new Set<string>(); chart: (() => string) | null = null; /** The map takes down where the bird is. */ onWay: ((p: Vector3, view: Vector3, wide?: boolean) => void) | null = null; unroll: ((s: string) => void) | null = null;
  /** The falcon calls: rock lights up for a moment, and everything that has ears answers in its own way. */
  private cry() { const p = this.f.pos; this.snd.cry(); this.cryT = 0; UU.uCry.value.set(p.x, p.y, p.z, 0); for (const b of this.beasts) b.heard?.(p); this.places.heard(p); }
  private hand() {
    if (this.hold) { const h = this.hold; this.hold = null; h.drop(this.f.vel); return; } const g = this.near; if (!g) return; this.hold = g.take(); this.near = null; this.snd.at('clink', g.p, 0.25, { rate: 1.3 });
  }
  update(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera, snd: Sound) {
    this.t += dt; this.T += dt; this.snd = snd; this.f = f; this.cam = cam; this.inp = inp; snd.ear(cam.position, f.eyeYaw); const P = f.pos; if (this.phase === 'wait') { this.pipe.fx.uFade.value = 1; if (!this.known) this.perch(f, W.set(-0.4, -0.1, 1), dt); else f.animate(dt, 0, 0); f.follow(cam, dt, this.hit, true); this.after(dt, f, cam); return; }
    this.pipe.fx.uFade.value = 0; this.name = this.t > this.named && this.t < this.named + 5.2; if (this.phase === 'open') { this.pipe.fx.uFade.value = smooth(1.6, 0, this.t); this.zones.find(P); this.zones.update(dt, P, 0); this.lights.update(dt, P, 0); this.opening(dt, f, inp, cam); return; } if (this.t > this.named) this.drift.amount.value = damp(this.drift.amount.value, 0.16, 0.6, dt); this.flown += dt; this.zones.find(P); const wet = this.water.under(P.x, P.y, P.z); f.low = wet + 1.6; f.high = Math.hypot(P.x - THROAT.x, P.z - THROAT.z) < 130 ? 985 : 9999; f.guide.k = 0; this.water.update(dt);
    if (inp.hit.cry) this.cry(); if (inp.hit.lamp) { this.lamp.press(f, this.hit); snd.at(this.lamp.away ? 'lampoff' : 'lampon', P, 0.25); } if (inp.hit.grab) this.hand(); const ride = this.hold?.ride, look = inp.take();
    if (ride) { f.turn(dt, look); const to = ride(dt); if (!to || inp.rise > 0.5) this.hand(); else f.carry(dt, W.copy(P).lerp(to, 1 - Math.exp(-14 * dt)), 6); } else { f.fly(dt, look, inp.fwd, inp.side, inp.rise, inp.fast, this.hit); this.crumb(dt, P); }
    f.animate(dt, ride ? 0.12 : clamp((inp.fast ? 0.8 : 0) + Math.max(0, f.pitch - 0.05) * 1.6 + f.hover + (this.launch < 1.2 ? 1 : 0)), ride ? 0.35 : 0); this.launch += dt; f.bird.hang = damp(f.bird.hang, 0, 5, dt); if (this.launch < 0.9) { const k = smooth(0, 0.9, this.launch), q = f.bird.root.quaternion; QA.copy(q); q.copy(this.perchQ).slerp(QA, k); f.bird.pose(); } f.follow(cam, dt, this.hit); this.claw.set(P.x, P.y - 1.0, P.z); if (this.hold?.carry && this.hold.carry(this.claw, dt)) this.hand();
    this.lamp.update(dt, f, this.hit, this.water); const n = this.lamp.away ? 9 : this.hit.near(P, 18); this.lampLight(lerp(170, 760, smooth(2, 18, n)) * (0.95 + 0.05 * Math.sin(this.T * 11) * Math.sin(this.T * 7.3)) * (this.lamp.away ? 1.5 : 1)); this.zones.update(dt, P, f.speed); this.lights.update(dt, P, f.speed); this.live(dt); snd.under(f.speed, P, 0); this.after(dt, f, cam); if (this.saveIn > 0 && (this.saveIn -= dt) <= 0) this.save();
  }
  /** Everything that moves by itself. */
  private live(dt: number) {
    const P = this.f.pos; this.close = false; if (this.snake.awake && this.swarm.awake) { for (let i = 10; i < 280 && !this.close; i += 30) if (this.snake.back(i, V, W) && V.distanceTo(this.swarm.c) < 70) this.close = true; if (this.close && P.distanceTo(this.swarm.c) < 150) this.finds.find('snake3', this.swarm.c); }
    for (const b of this.beasts) b.update(dt); this.places.update(dt); { const H = this.hoard; H.update(dt, P, this.f.vel, Math.hypot(this.cam.position.x - 1300, this.cam.position.z + 60) < 1500 && this.rock.cave.sight.sees(this.hoardB)); if (H.fire.distanceTo(P) < 27) this.finds.find('gold2', H.fire); } this.torrents(dt, P); for (const s of this.sparks) if (!s.b.awake) { const d = s.p.distanceTo(P); if (d < 9 || this.lamp.p.distanceTo(s.p) < 7) s.b.wake?.(); }
    // What could be taken hold of from here
    this.near = null; if (!this.hold) { const o = this.grips; o.length = 0; for (const b of this.beasts) b.grips?.(o); this.places.grips(o); let best = 1; for (const g of o) { const d = Math.min(g.p.distanceTo(P), g.p.distanceTo(this.claw)) / (g.r + 1.5); if (d < best) { best = d; this.near = g; } } }
    this.onWay?.(P, this.f.view(W)); for (const s of this.sparks) if (!s.b.awake && !this.noticed.has(s.b.id) && s.p.distanceTo(P) < 420) { V.copy(s.p).sub(P); const l = V.length(); if (this.hit.ray(P, V.divideScalar(l), l) > l - 4) { this.noticed.add(s.b.id); this.saveIn ||= 3; } }
    this.cryT += dt; UU.uCry.value.w = this.cryT * 105; const k = smooth(2.6, 0.2, this.cryT); UU.uCryC.value.setRGB(0.55, 0.75, 1).multiplyScalar(k * 1.5); this.burst += dt; for (const q of this.drops) { q.t += dt; q.v.y -= 18 * dt; q.p.addScaledVector(q.v, dt); }
  }
  /** The falling water: its noise, and what it does to one who flies through it. */
  private torrents(dt: number, P: Vector3) {
    let d = 1e9; this.fell -= dt; for (const s of this.falls.streams) { let b = 0, bd = 1e9; for (let i = 0; i < s.pts.length; i += 2) { const q = s.pts[i].distanceToSquared(P); if (q < bd) { bd = q; b = i; } } bd = Math.sqrt(bd); d = Math.min(d, Math.max(0, bd - s.wide * 0.5)); if (bd < s.wide * 0.6 && this.fell < 0) { V.copy(P).sub(s.pts[b]); if (Math.abs(V.dot(s.out)) < 2.6) { this.fell = 0.12; this.splash(P, P.y); if (Math.random() < 0.3) this.snd.splash(0.5); } } }
    this.snd.level('slide', 0.34 * smooth(330, 14, d), 0.5, 1.5); if (this.falls.nook.distanceTo(P) < 11) this.finds.find('palace3', this.falls.nook);
  }
  after(dt: number, f: Flight, cam: PerspectiveCamera) {
    const e = cam.position; if (this.phase !== 'free') this.zones.find(e); const w = this.zones.way, q = LOOK[w < 0 ? this.zones.room : PLACES.length + w].air, m = 1 - Math.exp(-1.3 * dt); this.hz.r += (q[0] - this.hz.r) * m; this.hz.g += (q[1] - this.hz.g) * m; this.hz.b += (q[2] - this.hz.b) * m; this.thick += (q[3] - this.thick) * m; U.uHaze.value.copy(this.hz); U.uAir.value.x = this.thick;
    { const P = f.pos, l = this.things.lit, [z, a] = l.at(P.x, P.y, P.z), k = l.air(P.x, P.y, P.z, V) * this.zones.burns(z, a) * 0.28, c = this.zones.col[z], C = f.bird.roomC.value, u = 1 - Math.exp(-5 * dt); C.r += (c.r * k - C.r) * u; C.g += (c.g * k - C.g) * u; C.b += (c.b * k - C.b) * u; f.bird.roomD.value.lerp(V, u).normalize(); }
    { const p = POOL.value; if (e.y > WATER && e.y < WATER + 320 && Math.hypot(e.x - 10, e.z - 40) < 700) p.set(10, WATER, 40, 452); else if (e.y > LAKE && e.y < WATER - 50 && Math.hypot(e.x + 10, e.z - 60) < 700) p.set(-10, LAKE, 60, 440); else p.y = -9999; }
    U.uLamp.value.copy(this.lamp.away ? this.lamp.p : f.bird.lamp); const F = this.fire; F.begin(); this.show(F, e); this.lights.draw(this.T, e); this.lights.embers(this.T, e); this.lava.update(this.T, F, this.lights, e); F.end(); this.lights.shine(); void damp;
  }
  /** The animals, the lamp, and the small signs in the air. */
  private show(F: Fire, e: Vector3) {
    const t = this.T; for (const b of this.beasts) b.draw?.(e); this.places.draw(e); this.lamp.draw(F, t, e); const P = this.f.pos; if (this.lamp.away) this.lights.glow(P.x, P.y + 2.5, P.z, 26, 5, PALE, e);
    for (const s of this.sparks) if (!s.b.awake) { const d = s.p.distanceTo(e), k = 0.75 + 0.25 * Math.sin(t * 2.1 + s.p.x), u = 1 + d / 70, r = (t * 0.45) % 1; if (d > 1400) continue; F.put(s.p, 0.8 * u, s.c, 7 * k); F.put(s.p, 3.4 * u, s.c, 0.8 * k); F.put(s.p, 8 * u, s.c, 0.13 * k); F.put(s.p, (2 + 5 * r) * Math.min(u, 3), s.c, 0.9 * (1 - r), 2); this.lights.glow(s.p.x, s.p.y, s.p.z, 50, 60 * k, s.c, e); for (let i = 0; i < 6; i++) { const a = t * 1.2 + i * 1.05; V.set(s.p.x + Math.cos(a) * 1.7, s.p.y + Math.sin(t * 1.7 + i) * 0.8, s.p.z + Math.sin(a) * 1.7); F.put(V, 0.16, s.c, 6); } }
    this.falls.draw(F, t, e); { const n = this.falls.nook, o = this.falls.nookOut; V.copy(n).addScaledVector(o, 1.7); V.y += 1.3; F.put(V, 1.4, GOLDEN, 2.4, 0); F.put(V, 6, GOLDEN, 0.14); this.lights.glow(V.x, V.y, V.z, 60, 90, GOLDEN, e); }
    if (this.hoard.group.visible) { const q = this.hoard.fire, d = q.distanceTo(e); if (d < 900) { for (let i = 0; i < 7; i++) { const a = i * 1.047, r = i ? 7 : 0; V.set(q.x + Math.cos(a) * r, q.y + (i ? 5 : 8), q.z + Math.sin(a) * r); F.put(V, (i ? 34 : 56) * (0.9 + 0.1 * Math.sin(t * 3 + i)), GOLDEN, 2.4, 0); } V.copy(q); V.y += 6; F.put(V, 46, GOLDEN, 0.13); this.lights.glow(q.x, q.y + 9, q.z, 210, 2600 * (0.94 + 0.06 * Math.sin(t * 7) * Math.sin(t * 4.3)), GOLDEN, e); for (let i = 0; i < 40; i++) { const u = (t * (0.05 + 0.04 * ((i * 0.37) % 1)) + i * 0.618) % 1, a = i * 2.4 + u * 5; V.set(q.x + Math.cos(a) * (3 + 16 * u), q.y + 4 + 80 * u, q.z + Math.sin(a) * (3 + 16 * u)); F.put(V, 0.28, GOLDEN, 7 * (1 - u)); } } }
    if (this.near && !this.hold) { const g = this.near, k = 0.6 + 0.4 * Math.sin(t * 6); F.put(g.p, 1.5 + 0.12 * k, GOLDEN, 0.8 + 0.5 * k, 2); }
    if (this.burst < 3) { const u = this.burst / 3; for (let i = 0; i < 46; i++) { const a = i * 2.4, y = 1 - (2 * (i + 0.5)) / 46, r = Math.sqrt(1 - y * y), l = (1 - (1 - u) ** 3) * (5 + 5 * ((i * 0.37) % 1)); V.set(P.x + Math.cos(a) * r * l, P.y + y * l + u * 1.5, P.z + Math.sin(a) * r * l); F.put(V, 0.16, GOLDEN, 7 * (1 - u) ** 1.5); } F.put(P, 1.2 + 2.6 * u, GOLDEN, 0.28 * (1 - u), 2); }
    for (const q of this.drops) if (q.t < 0.9) F.put(q.p, 0.10, PALE, 2.2 * (1 - q.t));
  }
  *warm(f: Flight, cam: PerspectiveCamera) { for (const p of PLACES) { cam.position.fromArray(p.h); cam.lookAt(0, 0, 0); cam.updateMatrixWorld(); this.after(0.016, f, cam); yield; } }
  /** After the camera's matrices are known: what can be seen from here at all. */
  draw(cam: PerspectiveCamera, dt: number) { const e = cam.position, s = this.rock.cave.sight; if (s.look(e)) this.rock.see(s); this.rock.fine(e); this.palace.update(e, false); this.things.update(cam, dt); this.dress.update(e); this.drift.update(dt); }
}
