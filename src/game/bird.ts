import { Group, Mesh, Quaternion, Vector3 } from 'three';
import { clamp, damp, lerp, rng } from '../core/math';
import { ink } from '../render/ink';
import { U } from '../render/shared';
import { sculpt, Shape, type C3 } from '../build/shape';
import { Prims } from '../world/prims';

/** What a bird is coloured like. */
export interface Plumage { white: C3; grey: C3; horn: C3; yellow: C3; bars: number; size: number; face?: 'owl' | 'mask'; neck?: number }
/** The lamp hangs so near that it would burn one side white and leave the back black: less of it, and a soft fill from behind the eye. */
const FILL = `{ float rim = pow(1. - max(dot(n, v), 0.), 2.5); glow += alb * (uMoonCol * (.34 + .9 * rim * (.4 + .6 * n.y)) * uAir.w + uLampCol * vec3(.05, .055, .07) + uFog * (.55 + 1.5 * rim)); }`;
export const FALCON: Plumage = { white: [0.8, 0.8, 0.82], grey: [0.2, 0.21, 0.25], horn: [0.05, 0.05, 0.06], yellow: [0.62, 0.4, 0.08], bars: 1, size: 1.35 };
let WHITE: C3 = FALCON.white, GREY: C3 = FALCON.grey, HORN: C3 = FALCON.horn, YELLOW: C3 = FALCON.yellow, BARS = 1;

/** One feather lying in the wing's plane, from (x, z) towards angle a (0 = back, + = outwards). */
function feather(s: Shape, x: number, y: number, z: number, a: number, len: number, w: number, seed: number, dark: number) {
  const ca = Math.sin(a), sa = Math.cos(a);
  s.sheet((u, t) => {
    const k = (u - 0.5) * 2, wide = w * (0.55 + 0.75 * t) * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 0.72) / 0.28) ** 2.2)) + 0.002;
    const across = k * wide, along = t * len;
    return [x + ca * along + sa * across, y - 0.028 * k * k - 0.05 * t * t * len + seed * 0.003, z + sa * along - ca * across];
  }, 2, 6, (u, t) => {
    const bar = 0.5 + 0.5 * Math.sin(t * len * 34 + seed * 2.1);
    const d = clamp((t > 0.8 ? 0.75 : 0) * dark + (bar > 0.72 ? 0.62 * BARS : 0) * dark * (0.35 + 0.65 * t));
    return [lerp(WHITE[0], GREY[0], d), lerp(WHITE[1], GREY[1], d), lerp(WHITE[2], GREY[2], d)];
  }, { flip: true, j: (u, t) => [t * len, 0, u, 0] });
}

/** The white falcon with a lamp on its foot. It faces -z. */
export class Bird {
  root = new Group();
  private body = new Group();
  private L!: ReturnType<Bird['wing']>; private R!: ReturnType<Bird['wing']>; private feet!: Mesh;
  private tail: Group;
  private head: Group;
  lamp = new Group();
  private fold = new Group();
  private flap = 0; private rate = 0; private tuck = 0; private spread = 0; private bank = 0;
  /** The lamp swings on its cord. */
  private bob = new Vector3(0, -1, 0); private bobV = new Vector3();
  flame = { value: 1 };
  hue = { value: 0 };
  size = 1.35;

  constructor(o: Plumage = FALCON) {
    WHITE = o.white; GREY = o.grey; HORN = o.horn; YELLOW = o.yellow; BARS = o.bars; this.size = o.size; this.L = this.wing(1); this.R = this.wing(-1); const nk = o.neck ?? 0;
    const scales = /* glsl */ `float sc(vec2 q, out float tip, out float shaft){ float row = floor(q.y); q.x += .5 * mod(row, 2.); vec2 f = vec2(fract(q.x) - .5, fract(q.y)); float id = hash1(vec2(floor(q.x), row)); float e = f.y - (1. - 1.7 * f.x * f.x * 1.6); tip = smoothstep(.06, -.12, e); shaft = smoothstep(.13, .05, abs(f.x)) * smoothstep(.42, .62, f.y) * smoothstep(1., .86, f.y) * step(.3, id); return mix(.74, 1.08, smoothstep(.1, .85, f.y)) * mix(.7, 1., tip) * (.94 + .12 * id); }`;
    const bars = o.bars.toFixed(2);
    const mat = ink({ double: true, wrap: 0.6, gloss: 0.08, lines: 0.5, lamp: 0.36, decl: scales.replace(/hash1/g, 'h1_').replace('float sc', 'float h1_(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\nfloat sc'), frag: `{ float tip = 1., sh = 0., k = 1.; vec3 dark = vec3(${o.grey.map((v) => v.toFixed(3)).join(',')});
      if (vJ.x < -.5) { // the body: rows of small feathers, each with a dark arrow
        vec2 q = vec2(atan(op.x, op.y) * 5.73, op.z * 21.); k = sc(q, tip, sh); float up = smoothstep(-.3, .5, op.y * 6.); sh *= .85 * ${bars}; alb = mix(alb, dark, sh * smoothstep(-.42, -.2, op.z)); n = normalize(n + vec3(0., 0., (tip - .5) * .3)); }
      else if (vJ.x > 1.5) { // the folded wing
        float a = vJ.y, t = vJ.z; if (t < .46) { k = sc(vec2(a * 8., t * 26.), tip, sh); alb = mix(alb, dark, (sh * .9 + (1. - tip) * .16) * ${bars}); } else { float f = a * 8. + (t - .46) * 3.2; float r = fract(f); k = mix(.62, 1.05, smoothstep(0., .3, r)); float b = smoothstep(.4, .6, fract(t * 19. + r * .5)) * smoothstep(.1, .5, r); alb = mix(alb, dark, (b * .34 + smoothstep(.86, 1., t) * .7) * ${bars}); n = normalize(n + vec3((r - .5) * .4, 0., 0.)); } }
      else { alb *= .86 + .28 * texture(uN3, op * 1.9).r; }
      if (vJ.x < -.5) k = mix(1., k, smoothstep(-.44, -.2, op.z)); alb *= k; }` + FILL });
    const p = new Prims(); p.k = 0.07; p.c = WHITE; const BJ = [-1, 0, 0, 0] as const;
    p.cone([0, 0, -0.14], [0, 0.03, 0.34], 0.162, 0.08, { j: BJ }).cone([0, 0.03, 0.2], [0, 0.045, 0.56], 0.085, 0.035, { j: BJ });
    p.egg([0, 0.045, -0.02], [0.14, 0.118, 0.26], { j: BJ });
    p.cone([-0.07, -0.09, 0.1], [-0.075, -0.17, 0.17], 0.056, 0.026, { j: BJ }).cone([0.07, -0.09, 0.1], [0.075, -0.17, 0.17], 0.056, 0.026, { j: BJ });
    p.cone([0, 0.03, -0.22], [0, 0.085 + nk * 0.1, -0.36 - nk], nk ? 0.1 : 0.122, nk ? 0.055 : 0.094, { j: BJ });
    this.body.add(new Mesh(sculpt(p, 0.028), mat));
    // Wings laid along the back
    const fw = new Shape(); for (const e of [-1, 1]) fw.sheet((a, t) => { const z = lerp(-0.24, 0.72, t), w = lerp(2.05, 0.42, t ** 1.25) * (0.55 + 0.45 * Math.min(1, t * 7)), f = a * w - 0.1 * t, r = lerp(0.192, 0.075, clamp((t - 0.08) * 1.12) ** 0.9) * (0.8 + 0.2 * Math.min(1, t * 9)) + 0.012 * Math.sin(a * 3.1); return [e * (Math.sin(f) * r + 0.004), 0.025 + Math.cos(f) * r * 0.98 + 0.018 * t, z]; }, 14, 26, WHITE, { flip: e > 0, j: (a, t) => [2, a, t, 0] });
    this.fold.add(new Mesh(fw.geo(), mat)); this.fold.visible = false; this.body.add(this.fold);
    const h = new Prims(); h.k = 0.04; h.c = WHITE;
    h.egg([0, -0.055, 0.05], [0.094, 0.1, 0.1], { k: 0.06 }).egg([0, -0.11, 0.075], [0.088, 0.08, 0.1], { k: 0.06 });
    h.egg([0, 0.004, 0], [0.098, 0.094, 0.118]).egg([0, 0.05, -0.04], [0.07, 0.04, 0.08]).cone([0, 0.0, -0.07], [0, -0.008, -0.112], 0.05, 0.038);
    for (const e of [-1, 1]) h.cone([e * 0.062, 0.05, -0.098], [e * 0.088, 0.05, -0.02], 0.015, 0.012, { c: WHITE, k: 0.02 }).cone([e * 0.082, -0.005, -0.055], [e * 0.08, -0.07, -0.02], 0.016, 0.01, { c: GREY, k: 0.02 }).egg([e * 0.088, 0.02, -0.055], [0.02, 0.024, 0.03], { cut: true, k: 0.012 });
    h.cone([0, 0.0, 0.03], [0, -0.04, 0.12], nk ? 0.07 : 0.092, nk ? 0.055 : 0.1);
    if (o.face === 'owl') { h.egg([0, 0.0, -0.05], [0.14, 0.135, 0.09], { c: WHITE, k: 0.03 }); for (const e of [-1, 1]) h.ball([e * 0.058, 0.022, -0.125], 0.034, { c: [0.9, 0.62, 0.05], k: 0.004 }).ball([e * 0.058, 0.022, -0.146], 0.018, { c: [0.01, 0.01, 0.01], k: 0.002 }); }
    if (o.face === 'mask') { const w: C3 = [0.72, 0.72, 0.68]; h.egg([0, -0.01, -0.1], [0.13, 0.17, 0.05], { c: w, k: 0.01 }); for (const e of [-1, 1]) h.egg([e * 0.05, 0.03, -0.147], [0.03, 0.013, 0.012], { c: [0.01, 0.01, 0.01], k: 0.003 }).cone([e * 0.055, 0.01, -0.15], [e * 0.062, -0.12, -0.125], 0.006, 0.009, { c: [0.35, 0.02, 0.02], k: 0.002 }); h.egg([0, -0.1, -0.142], [0.035, 0.014, 0.012], { c: [0.01, 0.01, 0.01], k: 0.003 }); }
    this.head = new Group(); this.head.position.set(0, 0.125 + nk * 0.1, -0.42 - nk);
    this.head.add(new Mesh(sculpt(h, 0.012), ink({ wrap: 0.6, gloss: 0.06, lines: 0.5, lamp: 0.36, frag: `{ float st = texture(uN3, vec3(op.x * 7., op.y * 7., op.z * 1.6)).g; alb *= .84 + .3 * st; alb = mix(alb, vec3(${o.grey.map((v) => v.toFixed(3)).join(',')}), smoothstep(.6, .74, st) * smoothstep(-.03, .05, op.z) * smoothstep(-.05, .04, op.y) * .55 * ${bars}); }` + FILL })));
    // Eyes and beak are hard and shine
    const f = new Shape(), ball = (x: number, y: number, z: number, r: number, c: C3, g = 0) => f.lathe(x, y, z, Array.from({ length: 9 }, (_, i) => [Math.sin((i / 8) * Math.PI) * r, -Math.cos((i / 8) * Math.PI) * r] as const), 14, c, g);
    if (!o.face) { for (const e of [-1, 1]) { f.push((m) => m.makeRotationZ(-e * 1.35).setPosition(e * 0.079, 0.02, -0.06)); f.sheet((a, t) => { const q = a * 6.2832, k = t * 6.2832; return [Math.cos(q) * (0.0245 + Math.cos(k) * 0.0055), Math.sin(k) * 0.0055 + 0.004, Math.sin(q) * (0.0245 + Math.cos(k) * 0.0055)]; }, 16, 6, YELLOW, { flip: true }); f.pop(); ball(e * 0.0755, 0.02, -0.06, 0.0245, [0.012, 0.008, 0.006]); }
      const L = nk ? 1.7 : 1; f.tube([[0, 0.0, -0.085, 0.036], [0, 0.003, -0.115, 0.034], [0, -0.0, -0.13 - 0.004 * L, 0.03]], 12, YELLOW); f.tube([[0, 0.0, -0.13 - 0.002 * L, 0.0295], [0, -0.004, -0.13 - 0.026 * L, 0.024], [0, nk ? -0.008 : -0.02, -0.13 - 0.046 * L, 0.0155], [0, nk ? -0.012 : -0.045, -0.13 - 0.053 * L, 0.003]], 12, HORN); f.tube([[0, -0.022, -0.1, 0.022], [0, -0.026, -0.13 - 0.02 * L, 0.014], [0, -0.024, -0.13 - 0.034 * L, 0.004]], 9, HORN); }
    this.head.add(new Mesh(f.geo(), ink({ gloss: 0.85, wrap: 0.2 })));
    this.body.add(this.head);
    const feet = new Shape();
    for (const s of [-1, 1]) {
      feet.tube([[0.075 * s, -0.19, 0.19, 0.017], [0.07 * s, -0.25, 0.25, 0.013], [0.06 * s, -0.27, 0.3, 0.012]], 5, YELLOW);
      for (const a of [-0.5, 0, 0.5]) feet.tube([[0.06 * s, -0.27, 0.3, 0.011], [(0.06 + a * 0.05) * s, -0.3, 0.35, 0.009], [(0.06 + a * 0.07) * s, -0.325, 0.345, 0.004]], 4, YELLOW);
    }
    this.feet = new Mesh(feet.geo(), ink({ gloss: 0.3 })); this.feet.position.set(0, -0.19, 0.19); this.feet.geometry.translate(0, 0.19, -0.19); this.body.add(this.feet);
    // Tail
    this.tail = new Group(); this.tail.position.set(0, 0.04, 0.48);
    const t = new Shape(); for (let i = 0; i < 12; i++) { const k = (i - 5.5) / 5.5; feather(t, k * 0.05, 0.012 - Math.abs(k) * 0.012, 0, k * 0.24, 0.52 - Math.abs(k) * 0.06, 0.04, i % 3, 0.9); }
    this.tail.add(new Mesh(t.geo(), mat)); this.body.add(this.tail);
    this.root.add(this.body); this.body.add(this.L.root, this.R.root);
    for (const w of [this.L, this.R]) { w.inner.material = mat; w.outer.material = mat; }
    this.makeLamp();
    this.root.scale.setScalar(this.size);
  }

  private wing(s: 1 | -1) {
    const inner = new Shape(), outer = new Shape();
    const F = (g: Shape, x: number, y: number, z: number, a: number, l: number, w: number, k: number, d: number) => feather(g, x * s, y, z, a * s, l, w * s, k, d);
    // Arm: secondaries, tertials, and two rows of small feathers that cover their roots
    for (let i = 0; i < 13; i++) { const t = i / 12; F(inner, 0.02 + t * 0.62, 0, 0.05 - 0.1 * Math.sin(t * 2.4), lerp(-0.12, 0.2, t), lerp(0.36, 0.44, t), 0.046, i % 3, 0.8); }
    for (let i = 0; i < 12; i++) { const t = i / 11; F(inner, 0.02 + t * 0.62, 0.02, -0.01 - 0.1 * Math.sin(t * 2.4), lerp(-0.1, 0.18, t), 0.23, 0.045, i % 3, 0.55); }
    for (let i = 0; i < 11; i++) { const t = i / 10; F(inner, 0.02 + t * 0.62, 0.036, -0.06 - 0.1 * Math.sin(t * 2.4), 0.1, 0.13, 0.044, i % 2, 0.3); }
    inner.tube([[0, 0.01, 0, 0.058], [0.2 * s, 0.02, -0.07, 0.046], [0.42 * s, 0.022, -0.13, 0.036], [0.65 * s, 0.015, -0.085, 0.03]], 7, WHITE);
    // Hand: the ten long ones
    for (let i = 0; i < 10; i++) { const t = i / 9; F(outer, 0.02 + t * 0.2, -0.004 * i, 0.02 - t * 0.02, lerp(0.24, 1.22, t ** 0.85), lerp(0.46, 0.84, Math.sin(t * 2.0) * 0.98), 0.043, i % 3, 1); }
    for (let i = 0; i < 8; i++) { const t = i / 7; F(outer, 0.02 + t * 0.2, 0.02, -0.02 - t * 0.02, lerp(0.24, 1.15, t), lerp(0.24, 0.32, t), 0.042, i % 3, 0.6); }
    outer.tube([[0, 0.012, 0, 0.032], [0.12 * s, 0.01, -0.03, 0.026], [0.26 * s, 0.0, -0.02, 0.012]], 6, WHITE);
    const root = new Group(), hand = new Group();
    root.position.set(0.12 * s, 0.07, -0.1); hand.position.set(0.64 * s, 0.012, -0.08);
    const a = new Mesh(inner.geo()), b = new Mesh(outer.geo());
    root.add(a, hand); hand.add(b);
    return { root, hand, inner: a, outer: b, s };
  }

  private makeLamp() {
    const s = new Shape(), brass: C3 = [0.42, 0.26, 0.09];
    s.cyl(0, -0.125, 0, 0.07, 0.078, 0.02, 6, brass, 0, 0, true); s.cyl(0, 0.045, 0, 0.09, 0.05, 0.028, 6, brass, 0, 0, true); s.cyl(0, 0.073, 0, 0.05, 0.012, 0.03, 6, brass, 0, 0, true);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; s.tube([[Math.cos(a) * 0.072, -0.11, Math.sin(a) * 0.072, 0.007], [Math.cos(a) * 0.078, -0.03, Math.sin(a) * 0.078, 0.006], [Math.cos(a) * 0.07, 0.05, Math.sin(a) * 0.07, 0.007]], 4, brass); }
    s.tube([[0, 0.1, 0, 0.008], [0.018, 0.122, 0, 0.007], [0, 0.145, 0, 0.007], [-0.018, 0.122, 0, 0.007], [0, 0.1, 0, 0.007]], 4, brass);
    this.lamp.add(new Mesh(s.geo(), ink({ gloss: 0.7 })));
    const fl = new Shape(); fl.lathe(0, -0.1, 0, [[0.02, 0], [0.052, 0.03], [0.054, 0.09], [0.03, 0.14]], 10, [1, 1, 1]);
    this.lamp.add(new Mesh(fl.geo(), ink({ uniforms: { uF: this.flame, uH: this.hue }, decl: 'uniform float uF, uH;', frag: `alb = vec3(.02); glow = mix(vec3(3.4, 1.5, .42), vec3(.35, 2.2, 1.7), uH) * uF * (.8 + .2 * sin(uTime * 13.) * sin(uTime * 7.3));` })));
    const c = new Shape(); c.tube([[0, 0, 0, 0.006], [0, -1, 0, 0.006]], 4, [0.2, 0.08, 0.05]);
    this.cord = new Mesh(c.geo(), ink());
    this.cord.frustumCulled = false; this.lamp.children.forEach((m) => (m.frustumCulled = false));
  }
  cord!: Mesh;
  private foot = new Vector3(); private q = new Quaternion(); private tmp = new Vector3();
  static DOWN = new Vector3(0, -1, 0);

  /** speed 0..1.., climb -1..1, bank angle, effort 0..1 */
  update(dt: number, o: { speed: number; climb: number; bank: number; effort: number; vel: Vector3; perched: boolean; look?: Vector3 }) {
    const glide = clamp((o.speed - 0.7) * 1.2) * clamp(1 - o.effort) * clamp(1 - o.climb * 3);
    const dive = clamp(-o.climb * 1.7 - 0.35) * clamp(o.speed - 0.6);
    this.tuck += (dive - this.tuck) * damp(5, dt);
    const want = o.perched ? 0 : lerp(lerp(2.9, 1.9, clamp(o.speed)), 0.12, Math.max(glide * 0.94, this.tuck)) + o.effort * 1.4;
    this.rate += (want - this.rate) * damp(4, dt);
    this.flap += dt * this.rate * Math.PI * 2;
    const amp = o.perched ? 0 : lerp(0.72, 0.14, Math.max(glide, this.tuck)) * (0.75 + 0.35 * o.effort);
    this.spread += ((o.speed < 0.45 ? 1 : 0.2) - this.spread) * damp(3, dt);
    const s = Math.sin(this.flap), c = Math.sin(this.flap - 0.95);
    this.fold.visible = o.perched;
    for (const w of [this.L, this.R]) {
      w.root.visible = !o.perched;
      if (o.perched) {
        continue;
      }
      w.root.scale.set(1, 1, 1); w.root.rotation.order = 'XYZ'; w.root.position.x = 0.12 * w.s;
      const up = 0.16 + s * amp * (s > 0 ? 1 : 0.72) - this.tuck * 0.1;
      w.root.rotation.set(-0.1 * Math.cos(this.flap) * amp, -w.s * (this.tuck * 0.85 + 0.05), up * w.s);
      w.hand.rotation.set(0, -w.s * (this.tuck * 0.98 + 0.12 + 0.34 * clamp(s) * amp), (c * amp * 0.75 - 0.05) * w.s);
    }
    this.tail.scale.set(lerp(0.75, 1.9, this.spread * (1 - this.tuck)), 1, 1);
    this.tail.rotation.set(-0.12 * this.spread + (o.perched ? -0.7 : 0), 0, o.bank * -0.3);
    this.body.position.y = o.perched ? 0.09 : -s * amp * 0.075;
    this.body.rotation.x = o.perched ? 0.95 : lerp(0.42 * this.spread, 0, clamp(o.speed));
    this.head.rotation.x = -this.body.rotation.x * 0.9;
    this.bank = o.bank;
    // In the air the feet lie back under the tail
    this.feet.rotation.x += ((o.perched ? -0.1 : o.speed < 0.3 ? 0 : 1.15) - this.feet.rotation.x) * damp(o.perched ? 30 : 4, dt);
  }

  /** The lamp hangs in the world, not in the bird. */
  swing(dt: number, vel: Vector3, len = 0.62) {
    const g = this.tmp.set(-vel.x * 0.055, -1, -vel.z * 0.055 - vel.y * 0).normalize();
    this.bobV.addScaledVector(g.sub(this.bob), 34 * dt).multiplyScalar(Math.exp(-2.6 * dt));
    this.bob.addScaledVector(this.bobV, dt).normalize();
    this.foot.set(0, -0.3, 0.33); this.body.localToWorld(this.foot);
    const L = len * this.size;
    this.cord.position.copy(this.foot); this.q.setFromUnitVectors(Bird.DOWN, this.bob); this.cord.quaternion.copy(this.q); this.cord.scale.set(this.size, L - 0.14 * this.size, this.size);
    this.lamp.position.copy(this.foot).addScaledVector(this.bob, L); this.lamp.quaternion.copy(this.q); this.lamp.scale.setScalar(this.size);
    U.uLampPos.value.copy(this.lamp.position);
  }
  static rnd = rng(3);
}
