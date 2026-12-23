import { BufferGeometry, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, Object3D, Vector3 } from 'three';
import { clamp, lerp, rng } from '../core/math';
import { ink } from '../render/ink';
import { FLIP, HALL_FLOOR, STAGES, WELL_R } from '../world/places';
import type { Collider } from '../world/world';
import { Shape, type C3 } from './shape';

// Kinds of surface, for the shader: 1 roof tiles, 2 paper windows, 3 painted beams, 4 marble, 5 door studs
const TILE: C3 = [0.34, 0.17, 0.035], TILE2: C3 = [0.03, 0.12, 0.11], RED: C3 = [0.24, 0.028, 0.018], MARBLE: C3 = [0.42, 0.42, 0.42], GOLD: C3 = [0.52, 0.33, 0.08], PAPER: C3 = [1, 0.62, 0.26], DARK: C3 = [0.06, 0.035, 0.03], BEAM: C3 = [0.03, 0.1, 0.16];

export const PALACE_FRAG = /* glsl */ `
  float kind = floor(vJ.x + .5); vec2 uv = vJ.yz;
  vec3 g3 = texture(uN3, p * .21).rgb;
  alb *= .72 + .5 * g3.r;
  if (kind == 1.) {
    float s = fract(uv.x / .62) - .5, r = cos(s * 6.2832), l = fract(uv.y / .8);
    vec3 side = normalize(cross(n, vec3(0., 1., 0.)) + 1e-4);
    n = normalize(n + side * s * 1.5 * step(abs(s), .36));
    alb *= (.5 + .5 * smoothstep(-.4, .6, r)) * (.72 + .28 * smoothstep(0., .16, l)); gloss = .55;
  } else if (kind == 2.) {
    vec2 q = uv / vec2(.62, .62); vec2 f = abs(fract(q) - .5); vec2 f2 = abs(fract(q * .5 + .25) - .5);
    float bar = max(smoothstep(.41, .45, max(f.x, f.y)), smoothstep(.47, .485, max(f2.x, f2.y)));
    float lit = vI.x;
    // Someone walks past behind the paper
    float who = 0.;
    { float x = uv.x - mod(uTime * (.5 + fract(vI.y * 7.) * .5) + vI.y * 40., 60.) + 20.; float y = uv.y; who = smoothstep(.62, .5, length(vec2(x, (y - 1.5) * .45))) + smoothstep(.3, .24, length(vec2(x, y - 3.1))); who = sat(who) * step(.5, fract(vI.y * 13.)) * .8; }
    alb = mix(vec3(.12, .08, .05), vec3(.05, .025, .015), bar);
    float blur = smoothstep(50., 240., distance(uCam, p)); bar = mix(bar, mix(.62, .3, smoothstep(.46, .3, abs(fract(uv.x / 3.1) - .5))) + .16 * smoothstep(.36, .5, abs(fract(uv.y / 1.3) - .5)), blur * .9);
    glow = WIN * lit * (1. - bar) * (.5 + .5 * smoothstep(5., 1., uv.y)) * (.86 + .14 * sin(uTime * 3. + vI.y * 50.)) * (1. - who);
  } else if (kind == 3.) {
    vec2 q = uv / vec2(2.2, 1.); float a = abs(fract(q.x) - .5); float v_ = fract(q.y);
    vec3 b = mix(vec3(.02, .09, .2), vec3(.02, .16, .11), step(.5, fract(q.x * .5)));
    float ln = smoothstep(.035, .015, abs(a - .28 - .12 * sin(v_ * 6.28))) + smoothstep(.05, .02, abs(v_ - .1)) + smoothstep(.05, .02, abs(v_ - .9));
    alb = mix(b, vec3(.6, .38, .1), sat(ln)); alb = mix(alb, vec3(.3, .03, .02), smoothstep(.12, .1, length(vec2(a, v_ - .5)))); gloss = .3;
  } else if (kind == 4.) {
    vec2 q = uv / vec2(2.4, 1.2); q.x += .5 * mod(floor(q.y), 2.); vec2 f = abs(fract(q) - .5);
    alb *= 1. - .5 * smoothstep(.47, .5, max(f.x, f.y)); gloss = .18;
  } else if (kind == 5.) {
    vec2 f = fract(uv / 1.1) - .5; float d = length(f); alb = mix(alb, vec3(.55, .36, .1), smoothstep(.2, .17, d)); n = normalize(n + (d < .2 ? vec3(f * 2., 0.) : vec3(0.))); gloss = .5;
  }
  #ifndef SNOW
  alb *= .8; alb = mix(alb, alb * vec3(.5, .62, .6), g3.b * .6);
  #endif
`;

/** The great sweeping roof: a hipped surface that turns up at its corners. half extents at the eave, half ridge, height. */
function roof(s: Shape, y: number, A: number, B: number, ridge: number, h: number, up: number, col: C3, inner = 0) {
  const curve = (t: number) => h * (0.42 * t + 0.58 * t * t);
  const N = 12, M = 6;
  const side = (front: boolean) => (a: number, t: number): C3 => {
    const k = a * 2 - 1, e = front ? A : B, top = front ? ridge : inner, off = front ? B : A, offTop = front ? inner : ridge;
    const half = lerp(e, Math.max(top, 0.01), t), out = lerp(off, offTop, t);
    const lift = up * Math.abs(k) ** 5 * (1 - t) ** 2.2, push = 1 + 0.045 * Math.abs(k) ** 6 * (1 - t) ** 2;
    return [k * half * push, y + curve(t) + lift, out * push];
  };
  for (let q = 0; q < 4; q++) {
    s.turn((q * Math.PI) / 2);
    const front = q % 2 === 0, f = side(front), e = front ? A : B, top = front ? ridge : inner;
    const run = Math.hypot(h, (front ? B : A) - (front ? inner : ridge));
    s.sheet(f, N, M, col, { kind: 1, uv: (a, t) => [(a * 2 - 1) * lerp(e, Math.max(top, 0.01), t) + 200, t * run + 0.2], flip: false });
    // The thickness of the eave and what is seen from below
    s.sheet((a, t) => { const p = f(a, 0); return [p[0], p[1] - 0.55 * (1 - t), p[2] - 0.05 * (1 - t)]; }, N, 1, GOLD, { kind: 0 });
    s.sheet((a, t) => { const p = f(a, 0), k = 1 - t * 0.24; return [p[0] * k, p[1] - 0.55 + t * 0.7, p[2] * k]; }, N, 1, DARK, { flip: true, kind: 3, uv: (a, t) => [a * e * 2, t] });
    // Hip ridge, with the row of little beasts at its end
    const pts: [number, number, number, number][] = [];
    for (let k = 0; k <= 7; k++) { const p = f(1, k / 7); pts.push([p[0], p[1] + 0.3, p[2], 0.34 + h * 0.008]); }
    s.tube(pts, 5, col, {});
    s.pop();
    if (h > 5) { s.turn((q * Math.PI) / 2); for (let k = 0; k < 5; k++) { const p = f(1, 0.03 + k * 0.045); s.cyl(p[0], p[1] + 0.5, p[2], 0.26, 0.1, 0.9, 5, col, 0, 0, true); } s.pop(); }
  }
  if (ridge > 0.5) {
    s.box(0, y + h + 0.45, 0, ridge * 2 + 1, 1.3, 0.9, col);
    for (const k of [-1, 1]) s.tube([[k * ridge, y + h + 0.6, 0, 0.75], [k * (ridge + 0.4), y + h + 2.1, 0, 0.8], [k * (ridge - 0.3), y + h + 3.3, 0, 0.5], [k * (ridge - 1.3), y + h + 3.5, 0, 0.18]], 6, GOLD);
  } else {
    s.lathe(0, y + h - 0.2, 0, [[1.0, 0], [0.8, 0.7], [0.35, 1.0], [0.8, 1.7], [0.85, 2.3], [0.3, 3.1], [0.12, 4.4], [0, 4.6]], 8, GOLD);
  }
}

/** The bracket arms under an eave, as a band of stepped blocks. */
function brackets(s: Shape, y: number, A: number, B: number, step: number, k = 1) {
  for (let q = 0; q < 4; q++) {
    const e = q % 2 ? B : A, o = q % 2 ? A : B, n = Math.max(2, Math.round((e * 2) / step));
    s.turn((q * Math.PI) / 2);
    for (let i = 0; i <= n; i++) {
      const x = -e + (i / n) * e * 2, c: C3 = i % 2 ? [0.02, 0.12, 0.1] : [0.025, 0.07, 0.17];
      s.box(x, y + 0.3 * k, o + 0.25 * k, 0.45 * k, 0.5 * k, 0.9 * k, c); s.box(x, y + 0.8 * k, o + 0.65 * k, 1.3 * k, 0.42 * k, 1.5 * k, c); s.box(x, y + 1.25 * k, o + 1.0 * k, 1.9 * k, 0.4 * k, 2.1 * k, GOLD);
    }
    s.pop();
  }
}

/** Columns, beams and walls of one storey. `open` leaves the middle bays of the south side out. */
function storey(s: Shape, y: number, A: number, B: number, h: number, bays: number, deep: number, r: number, open = 0, base = true) {
  for (let q = 0; q < 4; q++) {
    const e = q % 2 ? B : A, o = q % 2 ? A : B, n = q % 2 ? deep : bays, w = (e * 2) / n;
    s.turn((q * Math.PI) / 2);
    for (let i = 0; i <= n; i++) { const x = -e + i * w; s.cyl(x, y, o, r, r * 0.92, h, 9, RED); if (base) s.cyl(x, y, o, r * 1.6, r * 1.15, r * 0.9, 9, MARBLE); }
    s.box(0, y + h - 0.9, o, e * 2 + 1, 1.5, r * 1.3, BEAM, 3); s.box(0, y + h - 2.3, o, e * 2 + 0.6, 0.8, r, BEAM, 3);
    for (let i = 0; i < n; i++) {
      const x = -e + (i + 0.5) * w, mid = Math.abs(i - (n - 1) / 2) < open / 2;
      if (q === 0 && mid) continue;
      const hh = h - 2.7, z = o - r * 0.4, a = x - w / 2 + r, b = x + w / 2 - r;
      const door = q === 0 && Math.abs(i - (n - 1) / 2) < 1.1;
      s.quad([a, y, z], [b, y, z], [b, y + (door ? 0.6 : 1.7), z], [a, y + (door ? 0.6 : 1.7), z], RED);
      s.quad([a, y + (door ? 0.6 : 1.7), z], [b, y + (door ? 0.6 : 1.7), z], [b, y + hh, z], [a, y + hh, z], PAPER, 0, 2);
      s.quad([b, y, z - 0.3], [a, y, z - 0.3], [a, y + hh, z - 0.3], [b, y + hh, z - 0.3], PAPER, 0, 2);
      s.box(x, y + hh + 0.2, z, w - r, 0.5, 0.4, RED);
      for (const k of [a, b]) s.box(k, y + hh / 2, z + 0.1, 0.3, hh, 0.4, RED);
    }
    s.pop();
  }
}

function podium(s: Shape, y0: number, y1: number, A: number, B: number, steps = 1, rail = true) {
  for (let k = 0; k < steps; k++) {
    const a = A + (steps - 1 - k) * 2.6, b = B + (steps - 1 - k) * 2.6, h = (y1 - y0) / steps, y = y0 + k * h;
    s.box(0, y + h / 2, 0, a * 2, h, b * 2, MARBLE, 4); s.box(0, y + h - 0.2, 0, a * 2 + 0.8, 0.4, b * 2 + 0.8, MARBLE); s.box(0, y + 0.3, 0, a * 2 + 0.6, 0.6, b * 2 + 0.6, MARBLE);
    if (rail) for (let q = 0; q < 4; q++) {
      const e = q % 2 ? b : a, o = q % 2 ? a : b, n = Math.max(2, Math.round((e * 2) / 2.8));
      s.turn((q * Math.PI) / 2);
      for (let i = 0; i <= n; i++) { const x = -e + (i / n) * e * 2; if (q === 0 && Math.abs(x) < 4.6) continue; s.box(x, y + h + 0.75, o - 0.2, 0.34, 1.5, 0.34, MARBLE); s.cyl(x, y + h + 1.5, o - 0.2, 0.22, 0.1, 0.42, 5, MARBLE); }
      for (const m of [-1, 1]) s.box((m * (e + 4.6)) / 2, y + h + 0.72, o - 0.2, e - 4.6, 0.85, 0.14, MARBLE);
      s.pop();
    }
  }
  // Stairs on the south side
  const h = y1 - y0, n = Math.max(3, Math.round(h / 0.45)), run = B + (steps - 1) * 2.6;
  for (let i = 0; i < n; i++) s.box(0, y0 + ((i + 0.5) * h) / n, run + ((n - i) * h * 1.5) / n / 2, 8, h / n, ((n - i) * h * 1.5) / n, MARBLE, 4);
}

function hall(): BufferGeometry {
  const s = new Shape();
  podium(s, 0, 3.4, 19, 12, 1);
  storey(s, 3.4, 15, 8.5, 8, 7, 3, 0.55);
  brackets(s, 11.4, 15, 8.5, 2.9);
  roof(s, 13, 20, 13.4, 13.4, 3.4, 1.5, TILE, 6.6);
  storey(s, 15.6, 12.6, 6.2, 4.6, 7, 3, 0.45, 0, false);
  brackets(s, 20.2, 12.6, 6.2, 2.9, 0.9);
  roof(s, 21.6, 17.4, 11, 9.4, 8.6, 1.9, TILE);
  return s.geo();
}
function tower(): BufferGeometry {
  const s = new Shape();
  podium(s, 0, 4, 9.5, 9.5, 1);
  let y = 4, w = 7;
  for (let k = 0; k < 5; k++) {
    storey(s, y, w, w, 5.4, 3, 3, 0.4, 0, false); y += 5.4;
    brackets(s, y, w, w, 2.7, 0.75); y += 1.1;
    if (k < 4) { roof(s, y, w + 3.6, w + 3.6, w - 0.5, 1.9, 1.3, TILE2, w - 0.5); y += 1.5; w *= 0.88; } else roof(s, y, w + 3.4, w + 3.4, 0, 8, 1.6, TILE2);
  }
  return s.geo();
}
function pavilion(): BufferGeometry {
  const s = new Shape();
  s.cyl(0, 0, 0, 6.4, 6.2, 1.6, 8, MARBLE, 4, 0, true);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; s.cyl(Math.cos(a) * 4.8, 1.6, Math.sin(a) * 4.8, 0.3, 0.27, 5, 7, RED); }
  s.lathe(0, 5.6, 0, [[5.1, 0], [5.1, 1.0]], 8, BEAM, 3);
  s.lathe(0, 6.6, 0, [[7.8, 0.25], [6.2, 0.75], [4.2, 1.9], [2.2, 3.7], [0.8, 5.9], [0.3, 6.2]], 8, TILE, 1);
  s.lathe(0, 6.5, 0, [[4.6, 0], [7.8, 0.3]], 8, DARK, 3);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, c = Math.cos(a), d = Math.sin(a); s.tube([[c * 8.5, 7.7, d * 8.5, 0.14], [c * 7.6, 7.0, d * 7.6, 0.25], [c * 4.2, 8.6, d * 4.2, 0.25], [c * 0.8, 12.5, d * 0.8, 0.22]], 5, TILE); }
  s.lathe(0, 12.4, 0, [[0.6, 0], [0.25, 0.5], [0.6, 1.0], [0.2, 1.7], [0, 2.4]], 8, GOLD);
  return s.geo();
}
function lampPost(): BufferGeometry {
  const s = new Shape();
  s.cyl(0, 0, 0, 0.75, 0.6, 0.35, 6, MARBLE, 0, 0, true); s.cyl(0, 0.35, 0, 0.26, 0.22, 1.7, 8, MARBLE); s.lathe(0, 2.05, 0, [[0.22, 0], [0.62, 0.3], [0.62, 0.42]], 6, MARBLE);
  s.lathe(0, 2.45, 0, [[0.42, 0], [0.46, 0.78]], 6, PAPER, 6); s.lathe(0, 3.2, 0, [[0.86, 0], [0.5, 0.36], [0.12, 0.62], [0.16, 0.9], [0, 1.0]], 6, MARBLE);
  return s.geo();
}

/** The hall over the well: three roofs, open to the south, with the shaft in the middle of its floor. */
export const GRAND = { A: 40, B: 27, h: 25 };
function grand(): BufferGeometry {
  const s = new Shape(), { A, B, h } = GRAND;
  // Three terraces, each a frame round the well
  const lv = HALL_FLOOR - 226;
  for (let k = 0; k < 3; k++) {
    const a = A + 6 + (2 - k) * 5, b = B + 6 + (2 - k) * 5, y0 = (k * lv) / 3 - (k ? 0 : 3), y1 = ((k + 1) * lv) / 3;
    for (let q = 0; q < 4; q++) {
      const e = q % 2 ? b : a, o = q % 2 ? a : b;
      s.turn((q * Math.PI) / 2);
      s.quad([-e, y0, o], [e, y0, o], [e, y1, o], [-e, y1, o], MARBLE, 0, 4); s.box(0, y1 - 0.25, o, e * 2 + 0.9, 0.5, 0.9, MARBLE);
      const n = Math.round((e * 2) / 3.2);
      for (let i = 0; i <= n; i++) { const x = -e + (i / n) * e * 2; if (q === 0 && Math.abs(x) < 9) continue; s.box(x, y1 + 0.8, o - 0.3, 0.4, 1.6, 0.4, MARBLE); s.cyl(x, y1 + 1.6, o - 0.3, 0.28, 0.12, 0.5, 5, MARBLE); }
      for (const m of [-1, 1]) if (q === 0) s.box((m * (e + 9)) / 2, y1 + 0.75, o - 0.3, e - 9, 0.9, 0.16, MARBLE); else if (m < 0) s.box(0, y1 + 0.75, o - 0.3, e * 2, 0.9, 0.16, MARBLE);
      s.pop();
    }
    const R = WELL_R;
    s.sheet((u, t) => { const g = u * Math.PI * 2, c = Math.cos(g), d = Math.sin(g), m = Math.min(a / Math.max(1e-6, Math.abs(c)), b / Math.max(1e-6, Math.abs(d))); const r = lerp(R, m, t); return [c * r, y1, d * r]; }, 96, 3, MARBLE, { kind: 4, uv: (u, t) => { const g = u * Math.PI * 2; return [Math.cos(g) * lerp(R, a, t) + 90, Math.sin(g) * lerp(R, b, t) + 90]; }, flip: true });
  }
  for (let i = 0; i < 24; i++) s.box(0, -3 + (i + 0.5) * ((lv + 3) / 24), B + 16 + (24 - i) * 0.35 - 0.5, 17, (lv + 3) / 24, (24 - i) * 0.7, MARBLE, 4);
  // A kerb of bronze round the well
  s.lathe(0, lv - 0.2, 0, [[WELL_R + 1.6, 0], [WELL_R + 1.5, 1.3], [WELL_R + 0.1, 1.3], [WELL_R - 0.1, -1.5]], 64, [0.1, 0.17, 0.13]);
  storey(s, lv, A, B, h, 11, 5, 1.15, 3);
  // Inner ring of giant columns, wound with gold
  for (let i = 0; i < 12; i++) { const a = ((i + 0.5) / 12) * Math.PI * 2, x = Math.cos(a) * 27, z = Math.sin(a) * 21.5; s.cyl(x, lv, z, 1.5, 1.4, h + 9, 12, RED); s.cyl(x, lv, z, 2.3, 1.7, 1.2, 12, MARBLE); const c: [number, number, number, number][] = []; for (let k = 0; k <= 40; k++) { const t = k / 40; c.push([x + Math.cos(t * 26) * 1.62, lv + 2 + t * (h + 4), z + Math.sin(t * 26) * 1.62, 0.2 + 0.08 * Math.sin(t * 60)]); } s.tube(c, 4, GOLD); }
  brackets(s, lv + h, A, B, 4.4, 1.5);
  // Ceiling, open in a well of stepped rings under the middle
  s.sheet((u, t) => { const g = u * Math.PI * 2, c = Math.cos(g), d = Math.sin(g), m = Math.min(A / Math.max(1e-6, Math.abs(c)), B / Math.max(1e-6, Math.abs(d))); const r = lerp(12, m, t); return [c * r, lv + h + 1.5 + (1 - t) * 2, d * r]; }, 64, 2, BEAM, { kind: 3, uv: (u, t) => { const g = u * Math.PI * 2; return [Math.cos(g) * lerp(12, A, t) + 90, Math.sin(g) * lerp(12, B, t) / 2.2 + 90]; } });
  s.lathe(0, lv + h + 3.5, 0, [[12, 0], [12, 2], [9.5, 2.2], [9.5, 4.4], [7, 4.6], [7, 6.6], [4.5, 6.8], [4.5, 8.6], [0, 9]].map(([a, b]) => [a, b] as const), 8, GOLD, 3);
  roof(s, lv + h + 2.6, A + 9, B + 9, A - 5, 6.4, 3.2, TILE, B - 5);
  storey(s, lv + h + 7.4, A - 5.5, B - 5.5, 8, 11, 5, 0.9, 0, false);
  brackets(s, lv + h + 15.4, A - 5.5, B - 5.5, 4.1, 1.35);
  roof(s, lv + h + 17.6, A + 3, B + 3, A - 11, 6, 3, TILE, B - 11);
  storey(s, lv + h + 22, A - 11.5, B - 11.5, 6.4, 9, 3, 0.8, 0, false);
  brackets(s, lv + h + 28.4, A - 11.5, B - 11.5, 4, 1.3);
  roof(s, lv + h + 30.4, A - 2, B - 2, A - 20, 16, 3.6, TILE);
  return s.geo();
}

/** Stone bridges between the stages, each arched over the clouds. */
function bridges(): BufferGeometry {
  const s = new Shape();
  const by = Object.fromEntries(STAGES.map((q) => [q.id, q]));
  const link = (a: { x: number; y: number; z: number; r: number }, b: { x: number; y: number; z: number; r: number }, w = 5, rise = 0.12) => {
    const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l;
    const x0 = a.x + ux * (a.r - 2), z0 = a.z + uz * (a.r - 2), L = l - a.r - b.r + 4, n = Math.max(8, Math.round(L / 4));
    const at = (t: number, side: number, up: number): C3 => { const y = lerp(a.y, b.y, t) + Math.sin(Math.PI * t) * L * rise; return [x0 + ux * L * t - uz * side, y + up, z0 + uz * L * t + ux * side]; };
    const h = w / 2;
    s.sheet((u, t) => at(t, (u - 0.5) * w, 0.35), 2, n, MARBLE, { kind: 4, uv: (u, t) => [u * w, t * L], flip: true });
    s.sheet((u, t) => at(t, (u - 0.5) * w, -1 - 1.4 * Math.sin(u * Math.PI) - 4 * (2 * t - 1) ** 4), 3, n, MARBLE, { kind: 4, uv: (u, t) => [u * w, t * L] });
    for (const k of [-1, 1]) {
      s.sheet((u, t) => at(t, k * h, lerp(-1 - 4 * (2 * t - 1) ** 4, 0.9, u)), 1, n, MARBLE, { kind: 4, uv: (u, t) => [t * L, u * 3], flip: k > 0 });
      for (let i = 0; i <= n; i++) { const p = at(i / n, k * (h - 0.2), 0.35); s.box(p[0], p[1] + 0.8, p[2], 0.4, 1.6, 0.4, MARBLE); s.cyl(p[0], p[1] + 1.6, p[2], 0.27, 0.1, 0.5, 5, MARBLE); }
      const rail: [number, number, number, number][] = []; for (let i = 0; i <= n; i++) { const p = at(i / n, k * (h - 0.2), 1.4); rail.push([p[0], p[1], p[2], 0.16]); } s.tube(rail, 5, MARBLE);
    }
  };
  link({ x: 0, z: 322, y: 216, r: 6 }, by.south, 9, 0.1);
  link(by.south, by.main, 9, 0.1);
  for (const id of ['bell', 'drum', 'east', 'west', 'feast', 'mirror', 'north']) link(by.main, by[id]);
  link(by.south, by.bell); link(by.south, by.drum); link(by.bell, by.east); link(by.drum, by.west); link(by.feast, by.north); link(by.mirror, by.north); link(by.east, by.feast); link(by.west, by.mirror);
  // Kerbs round the stages
  for (const q of STAGES) { const n = Math.round(q.r * 1.7); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, r = q.r - 1.6; s.box(q.x + Math.cos(a) * r, q.y + 0.7, q.z + Math.sin(a) * r, 0.45, 1.9, 0.45, MARBLE); } }
  return s.geo();
}

type Place = { x: number; y: number; z: number; ry: number; s?: number };

/** One palace. The other is the same one, turned over and hung from the roof of the earth. */
export class Palace {
  group = new Group();
  lamps: { p: Vector3; lit: number }[] = [];
  private lampMesh!: InstancedMesh; private lit!: InstancedBufferAttribute;
  halls: InstancedBufferAttribute[] = [];
  colliders: Collider[] = [];

  static geos: { hall: BufferGeometry; tower: BufferGeometry; pavilion: BufferGeometry; lamp: BufferGeometry; grand: BufferGeometry; bridges: BufferGeometry } | null = null;

  constructor(public down: boolean) {
    const g = (Palace.geos ??= { hall: hall(), tower: tower(), pavilion: pavilion(), lamp: lampPost(), grand: grand(), bridges: bridges() });
    const sky = down ? 0 : 1, snow = !down;
    // Fire above, foxfire below
    const win = down ? '#define WIN vec3(.10, .85, .78)\n' : '#define WIN vec3(1.15, .47, .115)\n';
    const decl = '#ifndef INST\nuniform vec4 uI;\n#define vI uI\n#endif';
    const mat = ink({ instanced: true, snow, sky, frag: win + PALACE_FRAG + `if (kind == 6.) { alb = vec3(.1); glow = vec3(2.6, 1.15, .36) * vI.x * (.85 + .15 * sin(uTime * 9. + vI.y * 80.)); }` });
    const solo = (lit: number, seed: number) => ink({ snow, sky, decl, uniforms: { uI: { value: [lit, seed, 0, 0] } }, frag: win + PALACE_FRAG });
    const turn = new Matrix4();
    // Turned over about the east-west line, so that nothing is mirrored inside out
    if (down) turn.makeRotationX(Math.PI).premultiply(new Matrix4().makeTranslation(0, FLIP, 0));
    const r = rng(down ? 8 : 7), o = new Object3D();
    const inst = (geo: BufferGeometry, list: Place[], lit: (i: number) => number) => {
      const m = new InstancedMesh(geo, mat, list.length), a = new Float32Array(list.length * 4);
      list.forEach((p, i) => { o.position.set(p.x, p.y, p.z); o.rotation.set(0, p.ry, 0); o.scale.setScalar(p.s ?? 1); o.updateMatrix(); m.setMatrixAt(i, turn.clone().multiply(o.matrix)); a[i * 4] = lit(i); a[i * 4 + 1] = r(); });
      const c = geo.clone(), at = new InstancedBufferAttribute(a, 4); c.setAttribute('iA', at); m.geometry = c;
      m.frustumCulled = false; this.group.add(m);
      return { m, at };
    };
    const halls: Place[] = [], towers: Place[] = [], pavs: Place[] = [], lamps: Place[] = [];
    const S = Object.fromEntries(STAGES.map((q) => [q.id, q]));
    const face = (q: { x: number; z: number }) => Math.atan2(-q.x, -q.z);
    halls.push({ ...S.feast, ry: face(S.feast), s: 1.15 }, { ...S.mirror, ry: face(S.mirror), s: 1.15 }, { ...S.north, ry: 0, s: 1.25 });
    towers.push({ ...S.bell, ry: 0.4 }, { ...S.drum, ry: -0.4 }, { ...S.east, ry: 0, s: 1.18 }, { ...S.west, ry: 0, s: 1.18 });
    // Lesser buildings along the edge of the great stage
    for (const k of [-1, 1]) { halls.push({ x: k * 56, y: S.main.y, z: 14, ry: -k * Math.PI / 2, s: 0.55 }, { x: k * 52, y: S.main.y, z: -34, ry: -k * 1.1, s: 0.5 }); pavs.push({ x: k * 40, y: S.main.y, z: 54, ry: 0, s: 0.95 }, { x: k * 14, y: S.south.y, z: S.south.z + 8, ry: 0, s: 0.8 }); towers.push({ x: k * 27, y: S.main.y, z: -58, ry: 0, s: 0.7 }); }
    for (const q of [S.feast, S.mirror, S.north]) for (const k of [-1, 1]) pavs.push({ x: q.x + k * 26, y: q.y, z: q.z + 14, ry: 0, s: 0.62 });
    for (const q of STAGES) { const n = Math.round(q.r / 3.6); for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * Math.PI * 2; lamps.push({ x: q.x + Math.cos(a) * (q.r - 3.4), y: q.y, z: q.z + Math.sin(a) * (q.r - 3.4), ry: a }); } }
    for (let i = 0; i < 9; i++) for (const k of [-1, 1]) lamps.push({ x: k * 7.4, y: S.main.y, z: 47 + i * 0 + i * 2.8, ry: 0, s: 1.1 });
    this.halls.push(inst(g.hall, halls, () => 0.35 + r() * 0.65).at, inst(g.tower, towers, () => 0.3 + r() * 0.5).at);
    inst(g.pavilion, pavs, () => 0);
    const L = inst(g.lamp, lamps, () => 0.0);
    this.lampMesh = L.m; this.lit = L.at;
    const v = new Vector3(), M = new Matrix4();
    lamps.forEach((_, i) => { L.m.getMatrixAt(i, M); this.lamps.push({ p: v.set(0, 2.9, 0).applyMatrix4(M).clone(), lit: 0 }); });
    const big = new Mesh(g.grand, solo(1, 0.31)); big.position.set(0, S.main.y, 0); big.updateMatrix(); big.matrix.premultiply(turn); big.matrixAutoUpdate = false; this.group.add(big);
    const br = new Mesh(g.bridges, solo(0, 0)); br.matrix.copy(turn); br.matrixAutoUpdate = false; this.group.add(br);

    // What can be bumped into, as boxes and prisms: enough for a falcon
    const inv = turn.clone().invert(), p = new Vector3();
    const box = (cx: number, cy: number, cz: number, ry: number, hx: number, hy: number, hz: number, taper = 0) => {
      const c = new Vector3(cx, cy, cz).applyMatrix4(turn), cs = Math.cos(ry), sn = Math.sin(ry);
      this.colliders.push({ c, r: Math.hypot(hx, hy, hz), d: (x, y, z) => {
        p.set(x, y, z).applyMatrix4(inv); const X = p.x - cx, Y = p.y - cy, Z = p.z - cz;
        const u = X * cs - Z * sn, w = X * sn + Z * cs, k = taper ? 1 - taper * clamp((Y / hy) * 0.5 + 0.5) : 1;
        const a = Math.abs(u) - hx * k, b = Math.abs(Y) - hy, e = Math.abs(w) - hz * k;
        return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(e, 0)) + Math.min(Math.max(a, b, e), 0);
      } });
    };
    for (const q of halls) { const k = q.s ?? 1; box(q.x, q.y + 7 * k, q.z, q.ry, 17 * k, 7 * k, 10 * k); box(q.x, q.y + 21 * k, q.z, q.ry, 19 * k, 8 * k, 12.5 * k, 0.75); }
    for (const q of towers) { const k = q.s ?? 1; box(q.x, q.y + 21 * k, q.z, q.ry, 9 * k, 21 * k, 9 * k, 0.3); }
    for (const q of pavs) { const k = q.s ?? 1; box(q.x, q.y + 9.5 * k, q.z, q.ry, 6.5 * k, 3 * k, 6.5 * k, 0.7); }
    const { A, B, h } = GRAND, F = HALL_FLOOR;
    // The great hall is hollow: four walls with a gap in the south one, and the roof
    box(0, F + h / 2, -B, 0, A, h / 2, 1.2); box(-A, F + h / 2, 0, 0, 1.2, h / 2, B); box(A, F + h / 2, 0, 0, 1.2, h / 2, B);
    for (const k of [-1, 1]) box(k * (A / 2 + 5.4), F + h / 2, B, 0, A / 2 - 5.4, h / 2, 1.2);
    box(0, F + h + 17, 0, 0, A + 7, 15.5, B + 7, 0.62); box(0, F + h + 38, 0, 0, A - 8, 9, B - 6, 0.85);
    // The floor round the well, and its terraces
    this.colliders.push({ c: new Vector3(0, F - 5, 0).applyMatrix4(turn), r: 78, d: (x, y, z) => { p.set(x, y, z).applyMatrix4(inv); const r2 = Math.hypot(p.x, p.z); return Math.max(p.y - F, F - 9 - p.y, Math.abs(p.x) - A - 12, Math.abs(p.z) - B - 12, WELL_R - r2); } });
  }

  /** Lights the lamps a flame has come near to. Returns how many are newly lit. */
  touch(at: Vector3, reach: number, dt: number, onLit: (i: number) => void) {
    let dirty = false;
    this.lamps.forEach((l, i) => {
      if (l.lit === 0) { if (l.p.distanceToSquared(at) < reach * reach) { l.lit = 0.01; onLit(i); dirty = true; } }
      else if (l.lit < 1) { l.lit = Math.min(1, l.lit + dt * 1.3); this.lit.setX(i, l.lit); dirty = true; }
    });
    if (dirty) this.lit.needsUpdate = true;
  }
  light(i: number, v = 0.01) { const l = this.lamps[i]; if (l && l.lit === 0) { l.lit = v; this.lit.setX(i, v); this.lit.needsUpdate = true; } }
  lightAll(v = 1) { this.lamps.forEach((l, i) => { l.lit = v; this.lit.setX(i, v); }); this.lit.needsUpdate = true; }
  setHalls(v: number) { for (const h of this.halls) { for (let i = 0; i < h.count; i++) h.setX(i, v * (0.4 + 0.6 * h.getY(i))); h.needsUpdate = true; } }
}
