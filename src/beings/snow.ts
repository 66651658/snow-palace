import { Group, Mesh, Vector3, type InstancedMesh } from 'three';
import { cast, forge } from '../build/forge';
import { mural } from '../build/mural';
import type { C3 } from '../build/shape';
import { clamp, damp, lerp, smooth } from '../core/math';
import type { Ctx } from '../game/ctx';
import type { Live, Thing } from '../game/realm';
import { ink } from '../render/ink';
import { U } from '../render/shared';
import { GORGE, S, TARN_Y } from '../world/places';
import { groundAt, roughGround, terrain } from '../world/terrain';
import { BLACK, BONE, FLAP, flapper, Flock, glows, GOLD, land, many, near01, person, Prims, R, RAG, RED, Serpent, Shape, SNOW, STONE, stoneMat, STRIDE, V, beast, WOOD } from './kit';

const u = <T>(value: T) => ({ value });
export const woodMat = (snow = true, sky = 1) => ink({ snow, sky, gloss: 0.08, frag: `alb *= .5 + .9 * texture(uN3, op * vec3(.6, 2.2, .6)).r; glow *= .8 + .2 * sin(uTime * 7. + op.x);` });

/** A log house, half under the snow. */
export function cabin(s: Shape, x: number, y: number, z: number, ry: number, k: number, lit: number, sink = 0) {
  s.push((m) => m.makeRotationY(ry).setPosition(x, y - sink, z)).push((m) => m.makeScale(k, k, k));
  for (let i = 0; i < 8; i++) { const h = 0.24 + i * 0.42; for (const e of [-1, 1]) { s.tube([[-3.5, h, e * 2.4, 0.23], [3.5, h, e * 2.4, 0.23]], 6, WOOD); s.tube([[e * 3.1, h + 0.2, -2.8, 0.23], [e * 3.1, h + 0.2, 2.8, 0.23]], 6, WOOD); } }
  for (const e of [-1, 1]) { s.quad([-3.9, 3.2, e * 3.3], [3.9, 3.2, e * 3.3], [3.9, 5.3, 0], [-3.9, 5.3, 0], SNOW); s.quad([3.9, 3.2, e * 3.3], [-3.9, 3.2, e * 3.3], [-3.9, 5.3, 0], [3.9, 5.3, 0], SNOW); s.tube([[-3.95, 3.25, e * 3.35, 0.24], [3.95, 3.25, e * 3.35, 0.24]], 6, SNOW); s.quad([e * 3.15, 3.3, -2.5], [e * 3.15, 3.3, 2.5], [e * 3.15, 5.2, 0], [e * 3.15, 5.2, 0], WOOD); s.quad([e * 3.15, 3.3, 2.5], [e * 3.15, 3.3, -2.5], [e * 3.15, 5.2, 0], [e * 3.15, 5.2, 0], WOOD); }
  s.tube([[-4, 5.35, 0, 0.34], [4, 5.35, 0, 0.34]], 7, SNOW); s.box(1.9, 5.6, -0.9, 0.8, 1.5, 0.8, STONE);
  s.box(-1.5, 1.25, 2.72, 1.3, 2.3, 0.12, [0.05, 0.03, 0.022]);
  if (lit > 0) { s.box(1.2, 1.9, 2.72, 1.5, 1.05, 0.06, [1.6, 0.72, 0.2], 0, lit); } else s.box(1.2, 1.9, 2.72, 1.5, 1.05, 0.06, BLACK);
  s.box(1.2, 1.9, 2.77, 0.1, 1.1, 0.06, WOOD); s.box(1.2, 1.9, 2.77, 1.6, 0.1, 0.06, WOOD); s.pop().pop();
}
/** A tree without leaves that forks and forks. */
export function deadTree(s: Shape, seed: number, h: number, r: number, c: C3, depth = 4, tips?: [number, number, number][], spread = 0.75) {
  const q = R(seed);
  const grow = (x: number, y: number, z: number, dx: number, dy: number, dz: number, l: number, w: number, d: number) => {
    const p: [number, number, number, number][] = [[x, y, z, w]]; for (let i = 1; i <= 3; i++) { dx += (q() - 0.5) * 0.24; dz += (q() - 0.5) * 0.24; dy += 0.03; const n = Math.hypot(dx, dy, dz); x += (dx / n) * l / 3; y += (dy / n) * l / 3; z += (dz / n) * l / 3; p.push([x, y, z, lerp(w, w * 0.6, i / 3)]); }
    s.tube(p, d > 2 ? 7 : d > 0 ? 5 : 4, c, { j: (t) => [depth - d + t, 0, 0, 0] }); if (d === 0) { tips?.push([x, y, z]); return; }
    const n = 2 + (q() < 0.45 ? 1 : 0), a0 = q() * 6.28; for (let i = 0; i < n; i++) { const a = a0 + (i / n) * 6.28 + q() * 0.6, k = spread * (0.7 + q() * 0.6); grow(x, y, z, dx + Math.cos(a) * k, dy * 0.8 + 0.12, dz + Math.sin(a) * k, l * (0.62 + q() * 0.22), w * 0.6, d - 1); }
  };
  grow(0, -r, 0, 0, 1, 0, h * 0.4, r, depth);
}
const at = (p: readonly [number, number], up = 0) => land(p[0], p[1], up);

export function snowThings(): Thing[] {
  const T: Thing[] = [];
  // ---- The hunter's house
  T.push({ id: 'hut', at: at(S.hut, 3), see: 420, r: 0, make: () => {
    const g = at(S.hut), s = new Shape(); s.push((m) => m.makeTranslation(g.x, g.y, g.z)); cabin(s, 9, -0.2, 9, 0.35 + Math.PI, 1.25, 2.4);
    for (const k of [0, 1]) s.tube([[-9 + k * 5, -1, 2, 0.1], [-9 + k * 5, 2.6, 2, 0.09]], 5, WOOD); s.tube([[-9.4, 2.5, 2, 0.08], [-3.6, 2.5, 2, 0.08]], 5, WOOD); for (let i = 0; i < 7; i++) s.box(-8.6 + i * 0.75, 1.85, 2, 0.34, 1.1, 0.05, [0.22, 0.12, 0.07]);
    for (let i = 0; i < 13; i++) s.tube([[-13 + i * 1.7, -0.6, 17 - 0.02 * i * i, 0.09], [-13 + i * 1.7, 1.1, 17 - 0.02 * i * i, 0.08]], 4, WOOD);
    s.pop(); const m = new Mesh(s.geo(), woodMat()); return { solid: [m], glow: [glows([[g.x + 5, g.y + 2.6, g.z + 6.4]], 5, [0.9, 0.42, 0.13], { k: u(0.5) })] };
  } });
  // ---- Seven red flags
  const flagAt = GORGE.slice(0, 7).map((p, i) => { const q = GORGE[i + 1], t = 0.72, x = lerp(p[0], q[0], t), z = lerp(p[2], q[2], t), dx = q[0] - p[0], dz = q[2] - p[2], l = Math.hypot(dx, dz), e = (i % 2 ? 1 : -1) * 6; return land(x - (dz / l) * e, z + (dx / l) * e); });
  T.push({ id: 'flags', at: V(0, 110, 940), see: 420, r: 0, make: (c) => {
    const s = new Shape(), cloth = new Shape();
    flagAt.forEach((p, i) => { s.tube([[p.x, p.y - 1, p.z, 0.09], [p.x + 0.2, p.y + 8.4, p.z, 0.06]], 5, WOOD); s.lathe(p.x + 0.55, p.y + 5.1, p.z, [[0.07, 0], [0.24, 0.1], [0.27, 0.45], [0.1, 0.62]], 7, [0.3, 0.16, 0.05]); cloth.sheet((a, t) => [p.x + 0.2 + a * 3.6, p.y + 8.3 - t * 2.1 - a * 0.2, p.z], 12, 5, (a, t) => { const e = a > 0.92 || t > 0.94 ? 0.6 : 1; return [0.62 * e, 0.03, 0.02]; }, { both: true, j: (a, t) => [a, t, i, 0] }); });
    const K = Array.from({ length: 7 }, () => u(0.25)), mat = ink({ double: true, wrap: 0.5, decl: '', vert: `{ float w = aJ.x; float a = uTime * 9. + aJ.z * 3. - w * 7.; pos.z += sin(a) * w * .8 + w * 1.4; pos.y += cos(a * .7) * w * .35; }`, frag: `alb *= .8 + .4 * texture(uN3, op).r; glow = alb * .1;` });
    const G = K.map((k, i) => glows([[flagAt[i].x + 0.55, flagAt[i].y + 5.35, flagAt[i].z]], 5.5, [1.5, 0.5, 0.14], { k })), L = flagAt.map((p) => c.lamps.add(V(p.x + 0.55, p.y + 5.3, p.z), [1.5, 0.52, 0.14], 34, 0, 0.0)); L.forEach((l) => c.lamps.drop(l));
    let n = 0, bell = 0;
    return { solid: [new Mesh(s.geo(), woodMat()), new Mesh(cloth.geo(), mat)], glow: G, lamps: L, update: (dt) => {
      let next = -1; for (let i = 0; i < 7; i++) { const lit = c.save.flag('flag' + i); if (!lit && next < 0) next = i; K[i].value += ((lit ? 1 : i === next ? 0.62 + 0.38 * Math.sin(c.time * 5) : 0.16) - K[i].value) * damp(5, dt); L[i].k = lit ? 1 : 0.12; if (!lit && c.me.pos.distanceTo(flagAt[i]) < 24) { for (let k = 0; k <= i; k++) c.save.d.flags['flag' + k] = 1; c.audio.play('ignite', { pos: flagAt[i], gain: 0.9 }); c.puffs.burst(L[i].p, 26, 4, 1.4, 0.2, [1.7, 0.7, 0.2]); n = i; if (i === 6) c.after(1, () => c.journal.find('flags', flagAt[6], c.story.stage === 'gorge')); } }
      bell -= dt; if (next >= 0 && bell < 0) { bell = 2.1; c.audio.play('bell2', { pos: flagAt[next], gain: 0.9, ref: 16 }); } void n;
    } };
  } });
  // ---- The buried village, and the crows over the pole
  T.push({ id: 'crows', at: at(S.hamlet, 24), see: 520, r: 74, make: (c) => {
    const g = at(S.hamlet), s = new Shape(), r = R(4); s.push((m) => m.makeTranslation(g.x, 0, g.z));
    for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28 + 0.3, d = 26 + r() * 32, x = Math.cos(a) * d, z = Math.sin(a) * d, y = groundAt(g.x + x, g.z + z, 200); cabin(s, x, y, z, r() * 6.28, 1.05 + r() * 0.35, i === 4 ? 0.7 : 0, 0.4 + r() * 2.6); }
    s.tube([[0, g.y - 1, 0, 0.3], [0.1, g.y + 11, 0, 0.24], [0, g.y + 23, 0, 0.13]], 7, [0.32, 0.06, 0.03]); s.lathe(0, g.y + 21.4, 0, [[0.3, 0], [1.25, 0.8], [1.3, 1.1], [1.1, 0.9]], 12, [0.35, 0.36, 0.38]); s.pop();
    const f = new Flock(flapper(BLACK, BLACK, { neck: 0.08 }), ink({ instanced: true, double: true, vert: FLAP, gloss: 0.4 }), 90, 1.25, 11, 0.9), P = f.pos, d = V(); const seed = P.map(() => [r() * 6.28, 7 + r() * 26, r() * 24 - 6, 0.5 + r() * 0.6]); let wild = 0;
    return { solid: [new Mesh(s.geo(), woodMat()), f.mesh], heard: () => { wild = 1; c.audio.play('caw', { pos: V(g.x, g.y + 26, g.z), ref: 20 }); }, update: (dt, dist) => {
      wild = Math.max(0, wild - dt * 0.25); for (let i = 0; i < 90; i++) { const [a, R0, h, w] = seed[i], t = c.time * w * (0.7 + wild) + a, q = R0 * (1 + wild * 1.6); P[i].set(g.x + Math.cos(t) * q, g.y + 24 + h * (1 + 0.4 * Math.sin(t * 0.7)) + wild * 14, g.z + Math.sin(t) * q); d.set(-Math.sin(t), Math.cos(t * 0.7) * 0.2, Math.cos(t)); f.set(i, P[i], d, 0.5); } f.done(); if (Math.random() < dt * 0.55 * near01(dist, 60, 260)) c.audio.play('caw', { pos: P[(Math.random() * 90) | 0], gain: 0.6, ref: 14 });
    } };
  } });
  // ---- The birches that look
  T.push({ id: 'birch', at: at(S.birch, 6), see: 460, r: 78, ping: true, make: (c) => {
    const s = new Shape(), r = R(21), open = u(0), o = at(S.birch); s.tube([[0, -1.5, 0, 0.42], [0.1, 4, 0.05, 0.34], [-0.1, 9, 0, 0.26], [0.15, 14, 0.1, 0.17], [0.1, 19, 0, 0.05]], 9, [0.68, 0.68, 0.66], { kind: 1 }); for (let i = 0; i < 13; i++) { const y = 7 + i * 0.85, a = i * 2.4, l = 3.2 - i * 0.14; s.tube([[0, y, 0, 0.09], [Math.cos(a) * l * 0.5, y + 1.1, Math.sin(a) * l * 0.5, 0.05], [Math.cos(a) * l, y + 1.1, Math.sin(a) * l, 0.015]], 4, [0.12, 0.09, 0.09]); }
    const list = Array.from({ length: 150 }, () => { const a = r() * 6.28, d = 4 + 84 * Math.sqrt(r()), x = o.x + Math.cos(a) * d, z = o.z + Math.sin(a) * d; return { x, z, y: groundAt(x, z, 220), ry: Math.atan2(c.me.pos.x - x, c.me.pos.z - z) + (r() - 0.5) * 0.9, s: 0.8 + r() * 0.6 }; });
    const m = many(s.geo(), ink({ instanced: true, sky: 1, gloss: 0.1, uniforms: { uOpen: open }, decl: 'uniform float uOpen;', frag: `if (vJ.x > .5) { float a = atan(op.x, op.z); vec4 q = texture(uN3, vec3(a * .5, op.y * 1.3, vI.x)); alb *= .7 + .5 * q.a; alb = mix(alb, vec3(.03), smoothstep(.6, .7, texture(uN3, vec3(a * .16 + vI.y, op.y * .62, vI.x)).g) * .85);
      float row = floor(op.y / 2.3), y = fract(op.y / 2.3) - .5, x = a / .95 + (hash1(vec2(row, vI.x * 90.)) - .5) * .8; if (op.y > 1. && op.y < 13.) { float o = .05 + .24 * uOpen * smoothstep(0., .3, uOpen * 1.6 - hash1(vec2(row, vI.y * 50.)) * .5), l = 1. - x * x * 1.8; float e = abs(y) - o * max(l, 0.); float lid = smoothstep(.05, .0, abs(e)) * step(0., l), in_ = smoothstep(.02, -.02, e) * step(.02, l); alb = mix(alb, vec3(.02), lid); float ir = length(vec2(x * .62, y)); vec3 eye = mix(vec3(.75, .72, .62), vec3(.42, .2, .02), smoothstep(.2, .18, ir)); eye = mix(eye, vec3(.0), smoothstep(.09, .07, ir)); alb = mix(alb, eye, in_); glow += in_ * uOpen * vec3(1., .55, .15) * smoothstep(.2, .1, ir) * smoothstep(.06, .1, ir) * 1.2; } }` }), list);
    let t = 0; return { solid: [m], heard: (d) => { if (d < 130) { t = 7; c.audio.play('whisper', { gain: 0.8, delay: 0.5 }); } }, update: (dt) => { t -= dt; open.value += ((t > 0 ? 1 : 0) - open.value) * damp(t > 0 ? 3 : 1, dt); } };
  } });
  // ---- The lord of the mountain
  T.push({ id: 'tiger', at: at(S.tiger, 34).add(V(56, 0, -30)), see: 900, r: 120, hold: 0.8, make: (c) => {
    const eye = u(0), g = new Group(), breath = u(0); const o = at(S.tiger); g.position.set(o.x, o.y - 6, o.z); g.rotation.y = 1.08;
    const m = cast('tiger', () => { const p = new Prims(); p.k = 9; p.c = [0.09, 0.075, 0.065]; const c2: C3 = [0.2, 0.18, 0.16];
      p.chain([[0, 14, -84, 16], [0, 26, -56, 25], [0, 28, -20, 24], [0, 30, 14, 26]]); p.egg([-20, 14, -58], [13, 22, 26]).egg([20, 14, -58], [13, 22, 26]); p.cone([0, 34, 20], [0, 44, 44], 24, 19); p.egg([0, 50, 54], [21, 19, 20]);
      p.cone([0, 43, 64], [0, 40, 80], 12.5, 9.5, { c: c2, k: 5 }); p.egg([0, 47, 84], [5.4, 3.6, 4], { c: BLACK, k: 2 }); p.egg([-7, 38, 78], [6.5, 5, 7], { c: c2, k: 3 }).egg([7, 38, 78], [6.5, 5, 7], { c: c2, k: 3 });
      for (const e of [-1, 1]) { p.cone([e * 15, 64, 48], [e * 19, 72, 45], 6.5, 3.6, { k: 3 }); p.egg([e * 9.5, 56.5, 66], [6.6, 2.8, 5], { k: 3 }); p.cone([e * 17, 12, 22], [e * 17, 7, 86], 10, 8); p.egg([e * 17, 6, 92], [9.5, 6.5, 12], { c: c2, k: 4 }); p.egg([e * 16, 44, 56], [9, 10, 10], { c: c2, k: 5 }); }
      p.chain([[10, 10, -98, 9], [44, 8, -100, 7.5], [66, 7, -78, 6.5], [60, 7, -54, 5]], { k: 6 }); return p; }, 1.9, ink({ snow: true, gloss: 0.1, uniforms: { uEye: eye, uBr: breath }, decl: 'uniform float uEye, uBr;', vert: `{ float b = smoothstep(-70., 0., position.z) * smoothstep(40., 0., position.z); pos += nrm * b * uBr * 1.6; }`, frag: `{ vec3 q = texture(uN3, op * .021).rgb, q2 = texture(uN3, op * .12).rgb; float st = sin(op.z * .42 + q.r * 9. + abs(op.x) * .1); alb = mix(alb * (1.1 + q2.r), vec3(.012), smoothstep(.35, .7, st)); n = normalize(n + (q2.rgb - .5) * .7); ao = .55 + .7 * q2.g;
        vec3 e = vec3(abs(op.x) - 9.6, op.y - 52.6, op.z - 70.); e.y -= e.x * .22; float lid = 1.8 * uEye; float d = length(e.xy * vec2(.36, 1.)); if (op.z > 63. && abs(e.x) < 6.) { float in_ = smoothstep(lid, lid - .5, d) * step(.05, uEye); float pu = smoothstep(.9, .4, abs(e.x) / max(.2, 1. - uEye * .25)); alb = mix(alb, vec3(0.), in_); glow += in_ * mix(vec3(2.4, 1.15, .1), vec3(0.), pu) * (.7 + .5 * q2.b); sky *= 1. - in_; } }` }), { rough: { a: 1.3, f: 0.11 } }); g.add(m);
    const L = c.lamps.add(V(0, 0, 0), [1.4, 0.7, 0.1], 60, 0, 0); c.lamps.drop(L); let woke = 0; const nose = V();
    return { solid: [g], lamps: [L], heard: (d) => { if (d < 260) { woke = 9; c.audio.play('tiger', { pos: g.localToWorld(V(0, 44, 80)), gain: 1, ref: 60 }); c.me.shake = 0.7; } }, update: (dt, d) => {
      if (d < 105 && woke <= 0 && eye.value < 0.1) { c.audio.play('tiger', { pos: g.localToWorld(V(0, 44, 80)), gain: 0.8, ref: 60, rate: 0.8 }); woke = 6; } woke -= dt; eye.value += ((woke > 0 || d < 105 ? 1 : 0) - eye.value) * damp(1.3, dt); breath.value = Math.sin(c.time * 0.9); g.localToWorld(nose.set(0, 47, 96)); L.p.copy(nose); L.k = eye.value;
      if (Math.sin(c.time * 0.9) < -0.3 && Math.random() < dt * 16) for (const e of [-3, 3]) { nose.set(e, 45, 88); g.localToWorld(nose); c.puffs.one(nose.x, nose.y, nose.z, 5 * Math.sin(1.08), -1, 5 * Math.cos(1.08), 4, 7, [0.9, 0.95, 1], true, 0.6, 0.5, 0.3); }
    } };
  } });
  // ---- Seven snowmen. Then eight.
  const snowC = at(S.snowmen);
  const men: Thing = { id: 'snowmen', at: snowC.clone().add(V(0, 2, 0)), see: 330, r: 40, make: (c) => {
    const p = new Prims(); p.k = 0.16; p.c = [0.74, 0.8, 0.9]; p.ball([0, 0.75, 0], 0.98).ball([0, 2.05, 0], 0.7); const h = new Prims(); h.k = 0.03; h.c = [0.74, 0.8, 0.9]; h.ball([0, 0, 0], 0.5); for (const e of [-1, 1]) h.ball([e * 0.17, 0.09, 0.44], 0.075, { c: BLACK }); for (let i = -3; i <= 3; i++) h.ball([i * 0.08, -0.2 + i * i * 0.012, 0.44], 0.035, { c: BLACK }); h.cone([0, 0, 0.48], [0.02, -0.03, 0.85], 0.07, 0.02, { c: [0.5, 0.12, 0.03] }); h.cone([0, 0.33, 0], [0, 0.72, -0.05], 0.36, 0.3, { c: [0.2, 0.05, 0.04], k: 0.02 });
    const mat = ink({ gloss: 0.05, wrap: 0.35, frag: `n = normalize(n + (texture(uN3, op * 1.4).rgb - .5) * .3);` }), g = new Group(), heads: Mesh[] = [], arms = new Shape(); const n = 8, all: Group[] = [];
    for (const e of [-1, 1]) arms.tube([[e * 0.6, 2.2, 0, 0.05], [e * 1.2, 2.6, 0.15, 0.04], [e * 1.6, 2.45, 0.3, 0.02]], 4, WOOD).tube([[e * 1.2, 2.6, 0.15, 0.03], [e * 1.4, 2.95, 0.2, 0.012]], 4, WOOD);
    for (let i = 0; i < n; i++) { const a = (i / 7) * 6.28, d = i === 7 ? 0 : 9, x = snowC.x + Math.cos(a) * d, z = snowC.z + Math.sin(a) * d, q = new Group(); q.position.set(x, groundAt(x, z, 180) - 0.2, z); q.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); q.scale.setScalar(i === 7 ? 1.35 : 0.95 + (i % 3) * 0.12); q.add(cast('snowbody', () => p, 0.09, mat), new Mesh(arms.geo(), mat)); const hd = cast('snowhead', () => h, 0.045, mat); hd.position.y = 3.05; q.add(hd); heads.push(hd); all.push(q); g.add(q); }
    let far = 0; const w = V(); all[7].visible = false;
    return { solid: [g], ready: () => true, update: (dt, d) => {
      const seen = c.journal.has('snowmen'); if (seen && d > 120) far = 1; if (seen && (far || c.save.flag('eight')) && !all[7].visible && d > 60) { all[7].visible = true; c.save.d.flags.eight = 1; c.audio.play('giggle', { pos: snowC, ref: 30, gain: 0.6 }); }
      all.forEach((q, i) => { w.copy(q.position).sub(c.me.pos); const behind = w.dot(c.me.fwd) < w.length() * 0.35; if (behind) { const a = Math.atan2(c.me.pos.x - q.position.x, c.me.pos.z - q.position.z) - q.rotation.y; heads[i].rotation.y = a; heads[i].rotation.z = 0.16 * Math.sin(i * 7); } }); if (all[7].visible && d < 24 && !c.journal.has('eighth')) c.journal.find('eighth', snowC); void dt;
    } };
  } }; T.push(men);
  // ---- The tree of the dead
  T.push({ id: 'burial', at: at(S.windburial, 22), see: 620, r: 66, make: (c) => {
    const o = at(S.windburial), s = new Shape(), tips: [number, number, number][] = [], r = R(6); deadTree(s, 31, 46, 2.1, [0.07, 0.055, 0.05], 4, tips, 0.95); const box = new Shape(), strips = new Shape(), pick = tips.filter((_, i) => i % 3 === 0).slice(0, 26);
    for (const [x, y, z] of pick) { const a = r() * 6.28, l = 2 + r() * 5; for (const e of [-0.8, 0.8]) box.tube([[x, y, z, 0.03], [x + Math.cos(a) * e, y - l, z + Math.sin(a) * e, 0.03]], 3, RAG); box.push((m) => m.makeRotationY(-a).setPosition(x, y - l - 0.5, z)); box.box(0, 0, 0, 2.5, 0.8, 0.85, [0.1, 0.055, 0.035]); box.box(0, 0.45, 0, 2.7, 0.16, 1, SNOW); box.pop(); for (let k = 0; k < 3; k++) { const q = (r() - 0.5) * 2, h = 1 + r() * 2.4; strips.sheet((u2, t) => [x + Math.cos(a) * q + (u2 - 0.5) * 0.2, y - l - 0.9 - t * h, z + Math.sin(a) * q], 1, 6, [0.42, 0.41, 0.4], { j: (_, t) => [t, r(), 0, 0] }); } }
    const sway = `{ float w = aJ.x; pos.x += sin(uTime * 2.4 + position.z + aJ.y * 6.) * w * .9; pos.z += cos(uTime * 1.9 + position.x) * w * .5; }`;
    const g = new Group(); g.position.copy(o); g.add(new Mesh(s.geo(), woodMat()), new Mesh(box.geo(), woodMat()), new Mesh(strips.geo(), ink({ double: true, wrap: 0.6, vert: sway })));
    const wisps = glows(pick.slice(0, 12).map(([x, y, z]) => [o.x + x, o.y + y - 4, o.z + z] as const), 2.6, [0.12, 0.5, 0.62], { flick: 0.8 });
    return { solid: [g], glow: [wisps], update: (dt, d) => { if (d < 120 && Math.random() < dt * 0.4) c.audio.play('page', { pos: V(o.x, o.y + 20, o.z), gain: 0.7, ref: 20 }); if (d < 60 && Math.random() < dt * 0.12) c.audio.play('whisper', { pos: V(o.x, o.y + 16, o.z), gain: 0.5 }); } };
  } });
  // ---- The aeroplane
  T.push({ id: 'plane', at: at(S.plane, 5), see: 520, r: 52, make: (c) => {
    const o = at(S.plane), s = new Shape(), A: C3 = [0.2, 0.21, 0.2]; const body = (a: number, t: number): C3 => { const z = lerp(-15, 13, t), k = Math.sqrt(Math.max(0.004, t < 0.16 ? 1 - ((0.16 - t) / 0.16) ** 2 : 1 - ((t - 0.16) / 0.84) ** 2.4 * 0.93)), q = a * 6.2832; return [Math.cos(q) * 1.75 * k, Math.sin(q) * 2 * k + (t > 0.5 ? (t - 0.5) * 1.6 : 0), z]; };
    s.sheet(body, 20, 24, (a, t) => (Math.abs(a - 0.25) < 0.05 && t < 0.13 && t > 0.05 ? [0.01, 0.02, 0.03] : A), { flip: true, uv: (a, t) => [a * 11, t * 28], kind: 1 });
    for (const e of [-1, 1]) { const L = e > 0 ? 16 : 9; s.sheet((a, t) => { const k = 1 - 0.55 * t; return [e * (1.4 + t * L), -0.6 + t * 1.5 + 0.34 * k * Math.sin(a * 6.2832), -4 + (Math.cos(a * 6.2832) * 0.5) * 5 * k]; }, 14, 10, A, { flip: e > 0, uv: (a, t) => [a * 9, t * L], kind: 1 }); s.lathe(e * 5.4, -0.2, -7.4, [[0, 0], [1, 0.3], [1, 1.6], [0.6, 2]], 10, [0.06, 0.06, 0.06]); s.sheet((a, t) => [e * (0.3 + t * 5.2), 1.1, 11 + Math.cos(a * 6.28) * 1.2 * (1 - 0.4 * t)], 8, 3, A, { both: true }); s.sheet((a, t) => [e * (0.3 + t * 5.2), 1.12, 11 + Math.cos(a * 6.28) * 1.2 * (1 - 0.4 * t)], 8, 3, A, { flip: true }); }
    s.sheet((a, t) => [Math.sin(a * 6.28) * 0.12, 1.2 + t * 4.6, 11.4 + Math.cos(a * 6.28) * 1.5 * (1 - 0.45 * t)], 10, 4, A, { flip: false }); for (const a of [0.3, 2.4, 4.5]) s.tube([[-5.4, 0.7, -8.6, 0.16], [-5.4 + Math.cos(a) * 1.9, 0.7 + Math.sin(a) * 1.9, -8.7 + (a > 4 ? 1 : 0), 0.08]], 4, [0.05, 0.05, 0.05]);
    const g = new Group(); g.position.copy(o).y += 0.9; g.rotation.set(0.14, 2.3, 0.22, 'YXZ'); g.add(new Mesh(s.geo(), ink({ snow: true, double: true, gloss: 0.45, frag: `if (vJ.x > .5) { vec2 f = abs(fract(vJ.yz / 1.6) - .5); alb *= 1. - .45 * smoothstep(.47, .5, max(f.x, f.y)); vec3 q = texture(uN3, op * .4).rgb; alb = mix(alb, vec3(.2, .07, .02), smoothstep(.55, .75, q.r) * .7); }` })));
    const k = u(0), P = g.localToWorld.bind(g); g.updateMatrixWorld(); const cock = P(V(0, 1.2, -11.5)), L = c.lamps.add(cock, [0.7, 1.4, 0.5], 22, 0, 0, 0); c.lamps.drop(L); let last = -1;
    return { solid: [g], glow: [glows([[cock.x, cock.y + 0.9, cock.z]], 4, [0.35, 1.2, 0.4], { k, flick: 0 })], lamps: [L], update: (_, d) => { const t = (c.time * 1.6) % 16, i = Math.floor(t), on = i < 8 && i !== 7 ? (t % 1 < 0.4 ? 1 : 0) : 0; k.value = on; L.k = on; if (i !== last) { last = i; if (i < 7 && d < 130) c.audio.play('tick', { pos: cock, gain: 0.9, rate: 0.55, ref: 14 }); if (i === 9 && d < 70) c.audio.play('whisper', { pos: cock, gain: 0.7, rate: 1.15 }); } } };
  } });
  // ---- The frozen fall
  T.push({ id: 'icefall', at: V(796, 100, 40), see: 620, r: 120, make: (c) => {
    const s = new Shape(); s.lathe(0, -1, 0, [[0, 0], [0.12, 0.1], [0.5, 0.42], [0.78, 0.72], [1.0, 0.9], [0.86, 0.96], [0.5, 1.0], [0, 1.02]], 9, [0.3, 0.5, 0.6]); const r = R(9), list = [], wall = (y: number, z: number) => { let x = 760; for (let k = 0; k < 90 && x < 850; k++) { const d = terrain(x, y, z); if (d < 0.4) break; x += Math.max(0.7, Math.min(3, d * 0.3)); } return x; };
    for (let i = 0; i < 250; i++) { const z = -88 + (i / 250) * 246 + r() * 3, mid = 1 - Math.abs(z - 35) / 150, top = 104 + r() * 62, len = Math.min(top + 6 - 26, 34 + r() * 110 * Math.max(0.2, mid)), a = wall(top, z), b = wall(top - len * 0.55, z), w = 2 + r() * 3.8; if (Math.abs(z - 34) < 11 && r() < 0.86) continue; let out = 0; for (let k = 1; k < 7; k++) { const t = k / 6, y = top - len * t; out = Math.min(out, wall(y, z) - (a + (b - a) * t / 0.55)); } list.push({ x: a + out - r() * 1.8, y: top + 4, z, s: 1, rz: Math.max(-0.6, Math.min(0.2, Math.atan2(b - a, len * 0.55))), a: [w, len, r(), r()] as const }); }
    const m = many(s.geo(), ink({ instanced: true, gloss: 0.9, wrap: 0.5, vert: `pos.xz *= iA.x; pos.y *= iA.y; nrm = normalize(vec3(nrm.x, nrm.y * .1, nrm.z)); pos.xz += vec2(sin(pos.y * .21 + iA.z * 60.), cos(pos.y * .27 + iA.w * 50.)) * .7;`, frag: `{ vec3 q = texture(uN3, vec3(p.x * .1, p.y * .017, p.z * .1)).rgb; n = normalize(n + (q - .5) * 1.1); alb *= .5 + q.r; float dp = .3 + .7 * vI.w; alb *= dp; glow += vec3(.016, .075, .115) * dp * (.2 + q.g * q.g * 1.5) * (.35 + .65 * pow(1. - max(dot(n, v), 0.), 1.5)) * (.75 + .25 * uBreath) * 1.7 + uLampCol * vec3(.3, .55, .6) * lampFall(dot(uLampPos - p, uLampPos - p), 60.) * .4 * (.4 + q.r); ao = .4 + .8 * q.r; }` }), list, false);
    const horse = new Group(); horse.position.set(wall(96, 34) - 9, 84, 34); horse.rotation.set(0.75, -1.5, 0, 'YXZ'); const mat = ink({ gloss: 0.8, sky: 0.8, uniforms: { uGait: u(2.2), uStride: u(1) }, decl: 'uniform float uGait, uStride;', vert: STRIDE(false), frag: `alb = mix(alb, vec3(.3, .48, .56), .35 + .5 * texture(uN3, op * .3).r); glow += vec3(.01, .05, .065);` });
    horse.add(cast('horse', horsePrims, 0.12, mat), cast('rider', () => person(new Prims(), { c: [0.09, 0.05, 0.04], hat: 'helm', armour: [0.1, 0.1, 0.11], armR: [0.3, 1.1, 0.1], legs: true, robe: 0.13 }, [0, 1.9, -0.2], 2.1), 0.09, ink({ gloss: 0.8, frag: `alb = mix(alb, vec3(.3, .48, .56), .4); glow += vec3(.01, .05, .065);` }))); horse.scale.setScalar(6.4);
    return { solid: [m, horse], heard: (d) => { if (d < 160) { c.audio.play('crack', { pos: V(792, 110, 30), ref: 40 }); c.me.shake = 0.3; } } };
  } });
  // ---- The warm pool, and the cranes that sleep in it
  T.push({ id: 'spring', at: at(S.spring, 5), see: 560, r: 60, make: (c) => {
    const o = at(S.spring), y = 69.6; const pool = new Shape(); pool.lathe(o.x, y, o.z, [[36, 0], [0, 0.02]], 40, [0.02, 0.05, 0.05]);
    const pm = ink({ gloss: 0.9, frag: `{ vec3 q = texture(uN3, vec3(p.xz * .06, uTime * .04)).rgb, q2 = texture(uN3, vec3(p.xz * .21, uTime * .09)).rgb; n = normalize(vec3((q.x + q2.x - 1.) * .3, 1., (q.y + q2.y - 1.) * .3)); vec3 r = reflect(-v, n); alb = vec3(.015, .05, .05); glow = skyCol(r) * .5 + vec3(.5, .2, .06) * smoothstep(.9, .2, length(p.xz - vec2(${o.x.toFixed(1)}, ${o.z.toFixed(1)})) / 27.) * .22; }` });
    const p = new Prims(); p.k = 0.12; p.c = [0.7, 0.72, 0.76]; p.egg([0, 2.0, 0], [0.42, 0.44, 0.78]).cone([0, 2.05, -0.5], [0, 1.75, -1.1], 0.3, 0.07, { c: BLACK }).chain([[0, 2.2, 0.55, 0.2], [0, 2.75, 0.75, 0.12], [0.12, 2.8, 0.4, 0.1], [0.24, 2.45, 0.05, 0.1]], { c: BLACK, k: 0.05 }).ball([0.25, 2.44, 0.02], 0.13, { c: [0.6, 0.05, 0.03], k: 0.03 }).cone([0.1, 1.7, 0], [0.1, 0, 0.05], 0.06, 0.035, { c: BLACK, k: 0.05 }).cone([-0.12, 1.7, 0], [-0.1, 1.1, 0.35], 0.055, 0.03, { c: BLACK, k: 0.05 });
    const r = R(3), list = Array.from({ length: 17 }, () => { const a = r() * 6.28, d = 5 + r() * 15; return { x: o.x + Math.cos(a) * d, y: y - 0.35, z: o.z + Math.sin(a) * d, ry: r() * 6.28, s: 1.05 + r() * 0.35 }; }); const m = many(forge('crane', () => p, 0.055), ink({ instanced: true, wrap: 0.4, vert: `pos.y += sin(uTime * 1.1 + iA.x * 60.) * .03 * step(1.2, pos.y);` }), list);
    const L = [c.lamps.add(V(o.x, y + 3, o.z), [0.75, 0.36, 0.13], 60, 0, 1, 0.05)]; L.forEach((l) => c.lamps.drop(l));
    return { solid: [new Mesh(pool.geo(), pm), m], lamps: L, update: (dt) => { if (Math.random() < dt * 11) { const a = Math.random() * 6.28, d = Math.random() * 22; c.puffs.one(o.x + Math.cos(a) * d, y, o.z + Math.sin(a) * d, 0.6, 3.4, 0.6, 9, 7 + Math.random() * 7, [0.8, 0.8, 0.85], true, 0.3, 0.1, 0.3); } } };
  } });
  // ---- Three hundred and sixty stone men
  const front = at(S.army).add(V(20, 2, 92));
  T.push({ id: 'army', at: at(S.army, 10), see: 640, r: 120, make: (c) => {
    const o = at(S.army), f = Math.atan2(210, 980), r = R(17), list: Parameters<typeof many>[2][number][][] = [[], []], cs = Math.cos(f), sn = Math.sin(f), eyes = u(0);
    for (let j = 0; j < 18; j++) for (let i = 0; i < 20; i++) { if (j === 0 && i === 10) continue; const X = (i - 9.5) * 7.4 + (r() - 0.5) * 0.7, Z = 68 - j * 8.6, x = o.x + X * cs + Z * sn, z = o.z - X * sn + Z * cs; if (i === 10 && j === 1) front.set(x + sn * 8.6, 0, z + cs * 8.6); list[j < 5 || r() < 0.4 ? 0 : 1].push({ x, y: groundAt(x, z, 200) - 0.3, z, ry: f + (r() - 0.5) * 0.12, rz: r() < 0.08 ? (r() - 0.5) * 0.5 : 0, s: 4.6 + r() * 0.7 }); }
    const mat = () => stoneMat({ instanced: true, uniforms: { uE: eyes }, decl: 'uniform float uE;', frag: `{ float e = smoothstep(.016, .008, length(vec2(abs(op.x) - .024, op.y - .925))) * step(.03, op.z); glow += e * uE * vec3(2., .8, .2); alb *= 1. - e * .8; alb *= .7 + .6 * vI.x; }` });
    const a = many(forge('stoneguard', () => { const p = person(new Prims(), { robe: 0.17, armour: STONE, c: STONE, hat: 'helm', hatC: STONE, armL: [0.07, 0.6, 0.16], armR: [0.07, 0.56, 0.16] }); p.cone([0, 0.04, 0.17], [0, 0.62, 0.17], 0.018, 0.024, { c: STONE, k: 0.01 }); p.egg([0, 0, 0], [0.24, 0.045, 0.22], { c: STONE, k: 0.01 }); return p; }, 0.021), mat(), list[0]), b = many(forge('stonesage', () => { const p = person(new Prims(), { robe: 0.2, c: STONE, hat: 'crown', hatC: STONE, armL: [0.05, 0.62, 0.15], armR: [0.05, 0.62, 0.15] }); p.cone([0, 0.6, 0.17], [0, 0.82, 0.16], 0.03, 0.022, { c: STONE, k: 0.01 }); p.egg([0, 0, 0], [0.24, 0.045, 0.22], { c: STONE, k: 0.01 }); return p; }, 0.021), mat(), list[1]);
    let t = 0; return { solid: [a, b], heard: (d) => { if (d < 170) { t = 6; c.audio.play('march', { pos: o, ref: 40, gain: 1, delay: 0.7 }); } }, update: (dt) => { t -= dt; eyes.value += ((t > 0 ? 1 : 0) - eyes.value) * damp(2, dt); } };
  } });
  // ---- The beacon
  T.push({ id: 'fire', at: at(S.beacon, 21), see: 760, r: 0, make: (c) => {
    const o = at(S.beacon), s = new Shape(); s.push((m) => m.makeTranslation(o.x, o.y - 2, o.z)); s.lathe(0, 0, 0, [[9.6, 0], [7.4, 15], [8.3, 15.6], [8.3, 17], [7.2, 17], [7.2, 15.8], [0, 15.8]], 20, STONE); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.28; s.box(Math.cos(a) * 7.8, 17.6, Math.sin(a) * 7.8, 1.3, 1.5, 1.3, STONE); } s.lathe(0, 15.8, 0, [[1.4, 0], [1, 2], [2.9, 4.2], [2.7, 4.2], [0, 3.4]], 12, [0.07, 0.055, 0.05]); for (let i = 0; i < 9; i++) { const a = i * 1.7; s.tube([[Math.cos(a) * 1.7, 19, Math.sin(a) * 1.7, 0.2], [-Math.cos(a) * 0.4, 21.6, -Math.sin(a) * 0.4, 0.12]], 5, WOOD); } s.box(0, 2.6, 9.0, 2.4, 4.4, 1.4, BLACK); s.pop();
    const fire = V(o.x, o.y + 19, o.z), L = c.lamps.add(fire, [2.8, 1.2, 0.34], 170, 14, 0, 0.3); c.lamps.drop(L); let k = c.save.flag('beacon');
    return { solid: [new Mesh(s.geo(), stoneMat({ frag: `{ vec2 q = vec2(atan(op.z - ${o.z.toFixed(1)}, op.x - ${o.x.toFixed(1)}) * 7., op.y / 1.1); q.x += .5 * mod(floor(q.y), 2.); vec2 f = abs(fract(q) - .5); alb *= 1. - .5 * smoothstep(.42, .5, max(f.x, f.y)); }` }))], lamps: [L], walls: [{ c: V(o.x, o.y + 7, o.z), r: 18, d: (x, y, z) => Math.max(Math.hypot(x - o.x, z - o.z) - 8.2, y - o.y - 15) }], update: (dt, d) => {
      if (!k && d < 11 && c.me.lampOn && c.me.flame > 0.5) { k = c.save.d.flags.beacon = 1; c.audio.play('beacon', { pos: fire, ref: 40 }); c.journal.find('fire', fire); c.puffs.burst(fire, 90, 12, 2, 0.5, [2, 0.8, 0.2]); c.whistle.ring(fire, 1, 140, 700); }
      L.k += (k - L.k) * damp(0.8, dt); if (k && Math.random() < dt * 34) { c.puffs.one(fire.x + (Math.random() - 0.5) * 3, fire.y, fire.z + (Math.random() - 0.5) * 3, 1, 9 + Math.random() * 6, 0, 1.4, 1.6 + Math.random(), [1.4, 0.5, 0.12], false, 0, 0.6, 1); if (Math.random() < 0.2) c.puffs.one(fire.x, fire.y + 6, fire.z, 3, 8, 1, 7, 9, [0.12, 0.1, 0.1], true, 0, 0.2, 1); }
    } };
  } });
  // ---- The stag that carries a wood
  const herd = at(S.deer, 10);
  T.push({ id: 'deer', at: herd, see: 680, r: 85, make: (c) => {
    const g: Group[] = [], gait = u(0), stride = u(0.8), tips: [number, number, number][] = []; const ant = new Shape(); for (const e of [-1, 1]) { ant.push((m) => m.makeRotationZ(-e * 0.62).setPosition(e * 0.32, 5.85, 2.95)); const t0: [number, number, number][] = []; deadTree(ant, 40 + e, 5.6, 0.16, [0.36, 0.3, 0.24], 4, t0, 0.72); for (const t of t0) tips.push(V(...t).applyMatrix4(ant.m).toArray() as [number, number, number]); ant.pop(); }
    const mat = ink({ snow: true, wrap: 0.35, gloss: 0.06, uniforms: { uGait: gait, uStride: stride }, decl: 'uniform float uGait, uStride;', vert: STRIDE(false), frag: `alb *= .75 + .5 * texture(uN3, op * vec3(1.2, .4, 1.2)).r;` });
    for (let i = 0; i < 6; i++) { const q = new Group(), big = i === 0 ? 3 : 1 + 0.2 * (i % 3); q.add(cast('deer', () => { const p = new Prims(); beast(p, { L: 3.7, H: 3.1, body: 0.86, neck: [0, 2.2, 0.75], head: 0.42, snout: 0.62, leg: 0.17, c: [0.5, 0.5, 0.52], belly: [0.62, 0.62, 0.64], tail: 0.5, ear: 0.42 }); p.cone([0, 4.2, 1.9], [0, 3.1, 1.75], 0.45, 0.3, { c: [0.6, 0.6, 0.62], k: 0.3 }); return p; }, 0.1, mat)); if (i < 3) q.add(new Mesh(ant.geo(), ink({ snow: true, frag: `alb *= .7 + .6 * texture(uN3, op).r;` }))); q.scale.setScalar(big); g.push(q); }
    const lights = glows(tips.filter((_, i) => i % 2 === 0), (i) => 0.34 + 0.2 * (i % 3), [0.95, 0.6, 0.24], { flick: 0.5 }); const lead = g[0]; const G = new Group(); G.add(lights); const L = c.lamps.add(V(), [0.95, 0.6, 0.25], 70, 0, 0.8, 0.1); c.lamps.drop(L); let run = 0, s = 0; const step = (i: number, k: number) => { const a = k / 118 - (i ? 0.16 + i * 0.055 : 0), R0 = 104 + (i ? Math.sin(i * 2.7) * 15 : 0); return [S.deer[0] + Math.cos(a) * R0, S.deer[1] + Math.sin(a) * R0, a] as const; };
    return { solid: g, glow: [G], lamps: [L], heard: (d) => { if (d < 160) { run = 1; c.audio.play('deer', { pos: herd, ref: 26 }); } }, update: (dt) => {
      run = Math.max(0, run - dt * 0.12); const v = 3.6 + run * 12; s += v * dt; gait.value += dt * (2.0 + run * 3.4); stride.value = 0.6 + run * 0.5; g.forEach((q, i) => { const [x, z, a] = step(i, s); q.position.set(x, lerp(q.position.y || 1e3, roughGround(x, z) - 0.1, q.position.y ? damp(3, dt) : 1), z); if (q.position.y > 900) q.position.y = roughGround(x, z); q.rotation.y = -a; }); herd.copy(lead.position); herd.y += 12; G.position.copy(lead.position); G.rotation.copy(lead.rotation); G.scale.copy(lead.scale); L.p.copy(lead.position); L.p.y += 24;
    } };
  } });
  // ---- Wolves that run under one's shadow
  T.push({ id: 'wolves', at: at(S.wolves, 6), see: 420, r: 0, make: (c) => {
    const N = 11, m = many(forge('wolf', () => { const p = new Prims(); beast(p, { L: 1.7, H: 1.05, body: 0.3, neck: [0, 0.3, 0.42], head: 0.2, snout: 0.28, leg: 0.08, c: [0.6, 0.63, 0.7], tail: 0.8, ear: 0.13 }); return p; }, 0.05), ink({ instanced: true, wrap: 0.35, gloss: 0.05, vert: STRIDE(true), frag: `alb *= .8 + .4 * texture(uN3, op * 3.).r; { vec3 e = vec3(abs(op.x) - .09, op.y - 1.4, op.z - 1.22); glow += smoothstep(.05, .02, length(e)) * vec3(.5, 1.5, 1.2); }` }), Array.from({ length: N }, (_, i) => ({ x: 0, y: 0, z: 0, a: [i * 1.7, 13, 0.85, 0] as const })), false);
    const f = new Flock(new Shape().box(0, 0, 0, 0.01, 0.01, 0.01, BLACK).geo(), woodMat(), 1, 1); f.mesh = m as InstancedMesh; f.scale = 1.7; const r = R(5), P = Array.from({ length: N }, (_, i) => V(S.wolves[0] + r() * 60, 0, S.wolves[1] + i * 6)), D = P.map(() => V(0, 0, 1)), w = V(); let close = 0;
    return { solid: [m], update: (dt, d) => {
      const low = c.me.pos.y - roughGround(c.me.pos.x, c.me.pos.z); const a = Math.atan2(c.me.vel.x, c.me.vel.z); let near = 1e9;
      P.forEach((p, i) => { const k = ((i % 5) - 2) * 7, b = Math.floor(i / 5) * 9 + 3 + Math.sin(c.time * 0.6 + i) * 3; w.set(c.me.pos.x + Math.cos(a) * k - Math.sin(a) * (b - 12), 0, c.me.pos.z - Math.sin(a) * k - Math.cos(a) * (b - 12)); if (Math.hypot(w.x - S.wolves[0], w.z - S.wolves[1]) > 300) w.set(S.wolves[0] + Math.cos(c.time * 0.12 + i * 0.3) * (70 + i * 4), 0, S.wolves[1] + Math.sin(c.time * 0.12 + i * 0.3) * (70 + i * 4)); w.sub(p).setY(0); const l = w.length(), v = clamp(l * 1.6, 6, 30); w.multiplyScalar(1 / Math.max(l, 0.1)); D[i].lerp(w, damp(3, dt)).normalize(); p.addScaledVector(D[i], v * dt); p.y = roughGround(p.x, p.z); near = Math.min(near, p.distanceTo(c.me.pos)); f.set(i, p, D[i]); if (Math.random() < dt * 9 && d < 340) c.puffs.one(p.x, p.y + 0.3, p.z, -D[i].x * 3, 2, -D[i].z * 3, 1.5, 2, [0.9, 0.95, 1], true, -2, 0.8, 0.3); }); f.done();
      if (near < 26 && low < 26 && c.me.vel.length() > 10) { close += dt; if (close > 2.2) c.journal.find('wolves', P[0]); } if (Math.random() < dt * 0.05 && d < 300) c.audio.play('howl', { pos: P[0], gain: 0.8, ref: 30 });
    } };
  } });
  // ---- The hill that sighs
  T.push({ id: 'bear', at: at(S.bear, 4), see: 380, r: 34, hold: 1.2, make: (c) => {
    const o = at(S.bear), br = u(0), m = cast('bear', () => { const p = new Prims(); p.k = 2.4; p.c = [0.72, 0.79, 0.9]; p.egg([0, 0, 0], [10, 6.5, 13]).egg([2, 1, 9], [6, 4.6, 6]).egg([-5, 1.4, -4], [6, 6.6, 7]); const F: C3 = [0.075, 0.048, 0.034], F2: C3 = [0.16, 0.105, 0.07]; p.egg([2.4, 2.7, 13.4], [3.5, 3.0, 3.2], { c: F, k: 1.3 }).cone([2.5, 1.9, 15.6], [2.6, 1.55, 17.7], 1.75, 1.25, { c: F2, k: 1 }).egg([2.62, 2.15, 18.75], [0.7, 0.46, 0.4], { c: BLACK, k: 0.12 }); for (const e of [-1, 1]) p.egg([2.4 + e * 2.5, 5.2, 12.7], [1.05, 1.05, 0.5], { c: F, k: 0.5 }).egg([2.45 + e * 1.5, 3.15, 16.05], [0.52, 0.12, 0.3], { c: BLACK, k: 0.05 }); return p; }, 0.34, ink({ snow: true, gloss: 0.05, wrap: 0.3, uniforms: { uBr: br }, decl: 'uniform float uBr;', vert: 'pos += nrm * uBr * .5 * smoothstep(12., -2., pos.z);', frag: `n = normalize(n + (texture(uN3, op * .3).rgb - .5) * .4 * step(.3, alb.r));` })); m.position.copy(o); m.position.y -= 1.4; m.rotation.y = 1; let was = 0; const nose = V(2.6, 2.1, 19.4).applyAxisAngle(V(0, 1, 0), 1).add(m.position);
    return { solid: [m], update: (dt, d) => { const s = Math.sin(c.time * 0.57); br.value = s; if (s < -0.2 && s < was && Math.random() < dt * 20) c.puffs.one(nose.x, nose.y, nose.z, 2.4, 0.5, 1.4, 3, 2.6, [0.9, 0.95, 1], true, 0.5, 0.6, 0.4); if (was >= 0 && s < 0 && d < 60) c.audio.play('tiger', { pos: nose, gain: 0.4, rate: 0.6, ref: 10 }); was = s; } };
  } });
  // ---- The ginseng child
  const gin = at(S.ginseng, 1);
  T.push({ id: 'ginseng', at: gin, see: 260, r: 0, make: (c) => {
    const m = cast('ginseng', () => { const p = new Prims(); p.k = 0.07; p.c = [0.62, 0.42, 0.2]; p.egg([0, 0.62, 0], [0.2, 0.3, 0.18]).egg([0, 1.05, 0], [0.19, 0.2, 0.18]); for (const e of [-1, 1]) { p.chain([[e * 0.08, 0.4, 0, 0.1], [e * 0.13, 0.18, 0, 0.07], [e * 0.16, 0, 0.05, 0.03]]).chain([[e * 0.16, 0.78, 0, 0.07], [e * 0.36, 0.72, 0.06, 0.045], [e * 0.5, 0.82, 0.1, 0.012]]); p.ball([e * 0.07, 1.08, 0.165], 0.026, { c: BLACK, k: 0.005 }); } p.chain([[0, 1.2, 0, 0.05], [0.02, 1.45, 0, 0.025], [0, 1.7, -0.02, 0.02]], { c: [0.1, 0.25, 0.06] }); for (let i = 0; i < 5; i++) { const a = i * 1.257; p.egg([Math.cos(a) * 0.24, 1.62, Math.sin(a) * 0.24], [0.17, 0.02, 0.07], { c: [0.12, 0.34, 0.08], k: 0.02 }, [-a, 0, 0]); } for (let i = 0; i < 7; i++) { const a = i * 2.4; p.ball([Math.cos(a) * 0.07, 1.78 + (i % 3) * 0.05, Math.sin(a) * 0.07], 0.05, { c: [0.8, 0.03, 0.02], e: 1.6, k: 0.004 }); } p.cone([0.1, 1.21, 0.1], [0.24, 1.26, 0.14], 0.03, 0.05, { c: [0.8, 0.02, 0.02], k: 0.01 }); return p; }, 0.035, ink({ wrap: 0.5 }));
    const g = new Group(); g.add(m); g.scale.setScalar(1.5); const L = c.lamps.add(gin, [1.3, 0.16, 0.08], 16, 1.1, 1, 0.3); c.lamps.drop(L); let hide = 0, dir = 1, t = 0;
    return { solid: [g], lamps: [L], update: (dt, d) => {
      t += dt; const lit = c.me.lampOn; if (hide > 0) { hide -= dt; g.scale.setScalar(Math.max(0.001, 1.5 * smooth(0.7, 0, hide))); if (hide < 0.7 && hide + dt >= 0.7) { const a = Math.random() * 6.28, q = 22 + Math.random() * 26; const x = clamp(c.me.pos.x + Math.cos(a) * q, S.ginseng[0] - 90, S.ginseng[0] + 90), z = clamp(c.me.pos.z + Math.sin(a) * q, S.ginseng[1] - 90, S.ginseng[1] + 90); gin.set(x, roughGround(x, z), z); c.audio.play('giggle', { pos: gin, ref: 12, gain: 0.8 }); } }
      else if (lit && d < 17) { hide = 2.4; c.puffs.burst(gin, 16, 3, 1, 1, [0.9, 0.95, 1], true, -3); c.audio.play('giggle', { pos: gin, ref: 12, gain: 0.6 }); if (!c.save.flag('ginhint')) { c.save.d.flags.ginhint = 1; c.ui.say('它怕光。'); } } else { dir += Math.sin(t * 0.7) * dt; gin.x += Math.sin(dir) * 1.7 * dt; gin.z += Math.cos(dir) * 1.7 * dt; gin.y = roughGround(gin.x, gin.z); g.rotation.y = dir; g.rotation.z = Math.sin(t * 9) * 0.16; if (!lit && d < 11) { c.journal.find('ginseng', gin); } if (!lit && d < 20) g.rotation.y = t * 4; }
      g.position.set(gin.x, gin.y + Math.abs(Math.sin(t * 9)) * 0.28 - (hide > 0.7 ? 3 : 0), gin.z); L.p.set(gin.x, gin.y + 2.6, gin.z); L.k = hide > 0.7 ? 0 : 1; L.p = L.p === gin ? gin.clone() : L.p;
    } };
  } });
  // ---- Someone fishes
  T.push({ id: 'fishing', at: V(S.tarn[0], TARN_Y + 2, S.tarn[1]), see: 420, r: 44, make: (c) => {
    const x = S.tarn[0], z = S.tarn[1], y = TARN_Y, s = new Shape(); s.lathe(x, y, z, [[1.5, 0.02], [1.3, 0.16], [1.05, 0.1], [0, -0.05]], 16, [0.5, 0.6, 0.68]); s.box(x + 2.9, y + 0.62, z + 0.4, 0.9, 0.1, 0.9, WOOD); for (const a of [-1, 1]) for (const b of [-1, 1]) s.box(x + 2.9 + a * 0.38, y + 0.3, z + 0.4 + b * 0.38, 0.09, 0.62, 0.09, WOOD); s.box(x + 3.35, y + 1.15, z + 0.4, 0.08, 1.1, 0.9, WOOD);
    s.tube([[x + 2.4, y + 0.7, z, 0.04], [x + 1.2, y + 1.7, z, 0.03], [x + 0.1, y + 1.55, z, 0.016]], 5, WOOD); s.tube([[x + 0.1, y + 1.55, z, 0.01], [x, y, z, 0.01]], 3, [0.7, 0.7, 0.7]); s.tube([[x + 2.3, y, z + 2, 0.05], [x + 2.3, y + 1.9, z + 2, 0.04], [x + 2.0, y + 1.95, z + 2, 0.03]], 5, WOOD); s.lathe(x + 2.0, y + 1.4, z + 2, [[0.14, 0], [0.18, 0.06], [0.18, 0.34], [0.05, 0.48]], 8, [1.8, 0.8, 0.22], 0, 1.4);
    const L = c.lamps.add(V(x + 2, y + 1.7, z + 2), [1.7, 0.75, 0.22], 42, 2.2, 1, 0.2); c.lamps.drop(L); let t = 0; return { solid: [new Mesh(s.geo(), woodMat())], lamps: [L], update: (dt, d) => { t -= dt; if (t < 0 && d < 60) { t = 7 + Math.random() * 8; c.audio.play('crack', { pos: V(x, y, z), gain: 0.5, ref: 14 }); c.audio.play('dragon', { pos: V(x, y - 6, z), gain: 0.35, rate: 1.4, ref: 16 }); } } };
  } });
  // ---- The altar where the stairs end in air
  T.push({ id: 'altar', at: V(S.altar[0], 676, S.altar[1]), see: 700, r: 58, make: (c) => {
    const [x, z] = S.altar, y = groundAt(x, z, 740), s = new Shape(), M: C3 = [0.4, 0.42, 0.46]; for (let i = 0; i < 3; i++) s.lathe(x, y - 1 + i * 1.5, z, [[19 - i * 5, 0], [19 - i * 5, 1.5], [0, 1.5]], 48, M, 0); for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.28; s.box(x + Math.cos(a) * 18, y + 1.3, z + Math.sin(a) * 18, 0.5, 2.4, 0.5, M); } for (let i = 0; i < 34; i++) { const h = i * 1.05, k = 1 - i / 44; s.box(x, y + 4 + h, z - 9 - i * 1.55, 5 * k, 0.45, 1.5, M); }
    const pts: [number, number, number][] = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.28; pts.push([x + Math.cos(a) * 8, y + 4, z + Math.sin(a) * 8]); } pts.push([x, y + 41, z - 62]); const k = u(0.4);
    return { solid: [new Mesh(s.geo(), stoneMat())], glow: [glows(pts, (i) => (i === 28 ? 5 : 0.7), [0.3, 0.8, 0.95], { k })], update: (_, d) => { k.value = 0.35 + 0.9 * near01(d, 20, 120); if (c.me.pos.y > y + 60) U.uAurora.value = Math.min(1.1, U.uAurora.value + 0.004); } };
  } });
  // ---- Geese, with a gap
  const goose = V(0, 480, 640), gap = V();
  T.push({ id: 'geese', at: goose, see: 900, r: 0, make: (c) => {
    const f = new Flock(flapper([0.26, 0.23, 0.2], [0.1, 0.09, 0.08], { neck: 0.55, tail: 0.1 }), ink({ instanced: true, double: true, vert: FLAP, wrap: 0.4 }), 9, 1.9, 6.5, 0.7), d = V(), p = V(); let t = c.time * 0.03, inn = 0, honk = 0;
    return { solid: [f.mesh], update: (dt, dist) => { t += dt * (0.0245 - inn * 0.003); const q = (k: number, o: Vector3) => o.set(Math.cos(k) * 640, 452 + 42 * Math.sin(k * 3), Math.sin(k) * 640); q(t, goose); q(t + 0.01, d).sub(goose).normalize(); let n = 0; for (let i = 0; i < 10; i++) { const row = Math.ceil(i / 2), e = i % 2 ? 1 : -1; p.copy(goose).addScaledVector(d, -row * 5.4); p.x += d.z * row * e * 5; p.z -= d.x * row * e * 5; p.y += Math.sin(c.time + i) * 0.5; if (i === 4) { gap.copy(p); continue; } f.set(n++, p, d); } f.done(); const g = gap.distanceTo(c.me.pos); if (g < 6.5) { inn += dt; c.me.vel.lerp(p.copy(d).multiplyScalar(16.5), damp(1.4, dt)); if (inn > 1.4) c.journal.find('geese', goose); } else inn = 0; honk -= dt; if (honk < 0 && dist < 420) { honk = 0.8 + Math.random() * 2.6; c.audio.play('honk', { pos: goose, ref: 34, gain: 0.8, rate: 0.9 + Math.random() * 0.2 }); } } };
  } });
  // ---- The tailless dragon under the clouds
  const drake = V(230, 178, 0);
  T.push({ id: 'dragon', at: drake, see: 760, r: 90, hold: 0.8, make: (c) => {
    const seg = forge('scale', () => { const p = new Prims(); p.k = 0.2; p.c = [0.02, 0.026, 0.032]; p.egg([0, 0, 0], [1, 0.94, 0.86]).cone([0, 0.8, 0.1], [0, 1.6, -0.5], 0.24, 0.03, { c: [0.05, 0.06, 0.07] }); for (const e of [-1, 1]) p.egg([e * 0.78, 0.2, 0], [0.32, 0.5, 0.6]); p.egg([0, -0.7, 0], [0.6, 0.35, 0.7], { c: [0.1, 0.1, 0.09] }); return p; }, 0.09);
    const mat = ink({ instanced: true, gloss: 0.75, frag: `{ vec2 q = vec2(atan(op.x, op.y) * 3.2, op.z * 3.6); q.x += .5 * mod(floor(q.y), 2.); vec2 f = fract(q) - .5; float d = length(f * vec2(1., .8)); alb *= .5 + 1.4 * smoothstep(.5, .2, d); n = normalize(n + vec3(f.x, 0., f.y) * .5); }` });
    const S0 = new Serpent(seg, mat, 74, 4.1, (s, o, up) => { const a = s / 236; o.set(Math.cos(a) * (236 + 22 * Math.sin(a * 5)), 169 + 22 * Math.sin(s / 31) * (0.75 + 0.25 * Math.sin(a * 2)), Math.sin(a) * (236 + 22 * Math.sin(a * 5))); up.set(0, 1, 0); }, (k) => 4.7 * Math.min(1, 0.72 + k * 6) * (k > 0.55 ? 1 - (k - 0.55) * 1.15 : 1));
    const head = cast('drakehead', () => { const p = new Prims(); p.k = 0.3; p.c = [0.024, 0.03, 0.036]; p.egg([0, 0.1, 0.3], [0.85, 0.75, 1.1]).cone([0, 0.0, 1.1], [0, -0.1, 2.4], 0.6, 0.42).egg([0, 0.06, 2.6], [0.42, 0.25, 0.3], { k: 0.1 }).cone([0, -0.5, 0.8], [0, -0.55, 2.2], 0.34, 0.26, { k: 0.1 }); for (const e of [-1, 1]) { p.chain([[e * 0.4, 0.6, 0.1, 0.16], [e * 0.75, 1.3, -0.8, 0.11], [e * 0.8, 2.0, -1.7, 0.03]], { c: BONE, k: 0.05 }).cone([e * 0.62, 1.05, -0.45], [e * 1.2, 1.4, -0.6], 0.08, 0.02, { c: BONE, k: 0.03 }).ball([e * 0.5, 0.42, 1.0], 0.17, { c: [1.2, 0.85, 0.2], e: 2, k: 0.01 }).chain([[e * 0.35, 0.05, 2.6, 0.06], [e * 1.3, 0.3, 2.4, 0.04], [e * 2.2, 0.1, 1.2, 0.012]], { k: 0.03 }); for (let i = 0; i < 5; i++) p.cone([e * 0.7, 0.3 - i * 0.2, -0.2], [e * (1.4 + 0.1 * i), 0.6 - i * 0.3, -1.6], 0.18, 0.02, { c: [0.06, 0.07, 0.08], k: 0.08 }); } return p; }, 0.075, ink({ gloss: 0.7 })); S0.head.add(head);
    let s = c.time * 11 + 200, roar = 6; const q = V();
    return { solid: [S0.mesh, S0.head], update: (dt, d) => { s += dt * 13; S0.lay(s); S0.path(s - 60, q, V()); drake.copy(S0.head.position); if (q.distanceTo(c.me.pos) < drake.distanceTo(c.me.pos)) drake.copy(q); roar -= dt; if (roar < 0 && d < 260) { roar = 16 + Math.random() * 14; c.audio.play('dragon', { pos: S0.head.position, gain: 0.85, ref: 60 }); } } };
  } });
  // ---- The painted cave
  T.push({ id: 'grotto', at: V(S.grotto[0], 60, S.grotto[1]), see: 190, r: 13, under: 'both', hold: 1, make: (c) => {
    const s = new Shape(), t = mural(), [x, z] = S.grotto; s.sheet((a, v) => { const q = lerp(-2.3, 2.3, a) - Math.PI / 2 + 3.14159; return [x + Math.cos(q) * 8.2, 54.4 + v * 8.6, z + Math.sin(q) * 11.5]; }, 40, 6, [0.3, 0.24, 0.17], { both: true, uv: (a, v) => [1 - a, v] });
    const m = new Mesh(s.geo(), ink({ double: true, sky: 0, gloss: 0.08, uniforms: { tA: u(t.first), tB: u(t.second) }, decl: 'uniform sampler2D tA, tB;', frag: `{ vec2 q = vJ.yz; vec4 a = texture(tA, q), b = texture(tB, q); vec3 st = vec3(.09, .075, .06) * (.6 + .8 * texture(uN3, op * .4).r); float edge = texture(uN3, op * .22).g; a.a *= smoothstep(.02, .07, min(min(q.x, 1. - q.x), min(q.y, 1. - q.y) * .4) + (edge - .5) * .05); vec3 one = mix(st, a.rgb * .62, a.a * .9); float g = smoothstep(.1, .8, uGhost * lampFall(dot(uLampPos - p, uLampPos - p), 40.) * 2.4); alb = mix(one, b.rgb * .5, g * a.a); glow += b.rgb * b.rgb * g * a.a * .9; }` }));
    return { solid: [m], update: (_, d) => { if (d < 14 && c.me.horn > 0.7 && c.journal.has('grotto')) c.journal.find('under', V(x, 60, z)); } };
  } });
  T.push({ id: 'owl', at: V(0, -9999, 0), see: 0, r: 0, make: (): Live => ({}) });
  return T;
}
export function horsePrims() { const p = new Prims(); beast(p, { L: 2.1, H: 1.5, body: 0.42, neck: [0, 0.95, 0.5], head: 0.2, snout: 0.42, leg: 0.085, c: [0.06, 0.045, 0.04], tail: 0.85, ear: 0.14 }); return p; }
export const armyGap = () => { const f = Math.atan2(210, 980), X = 0.5 * 7.4, Z = 68, o = S.army; return land(o[0] + X * Math.cos(f) + Z * Math.sin(f), o[1] - X * Math.sin(f) + Z * Math.cos(f)); };
void GOLD; void RED; void RAG;
