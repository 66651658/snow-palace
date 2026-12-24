import { DynamicDrawUsage, Euler, Group, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3, type Object3D, type PerspectiveCamera } from 'three';
import type { Hit } from './hit';
import { kit, type Part } from './kit';
import { built } from './palace';
import { Giant } from './giant';
import { Path } from './path';
import { GATE, inMoat, WATER } from './plan';

const Q = new Quaternion(), E = new Euler(), P = new Vector3(), S = new Vector3(), D = new Vector3(), UP = new Vector3(0, 1, 0);
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), R = (a: number, b: number) => a + (b - a) * rnd();
const mat = (x: number, y: number, z: number, s: number, ry = 0, rx = 0, rz = 0) => new Matrix4().compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), S.set(s, s, s));
/** Many of one thing: those near the eye are drawn finely, the others plainly. */
class Crowd {
  near: InstancedMesh; far: InstancedMesh; low: InstancedMesh | null = null; private wait = 0;
  constructor(g: Object3D, a: Part, b: Part, public all: Matrix4[], private reach: number, grain: number, private cap = 60, private see = 9999, dust = 1, mirror = false) {
    this.near = new InstancedMesh(a.geo, built(a.size, { inst: true, grain, dust }), Math.min(cap, all.length)); this.far = new InstancedMesh(b.geo, built(b.size, { inst: true, grain, dust }), all.length); for (const m of [this.near, this.far]) { m.frustumCulled = false; m.instanceMatrix.setUsage(DynamicDrawUsage); m.count = 0; g.add(m); } if (mirror) { const m = (this.low = new InstancedMesh(b.geo, built(b.size, { inst: true, grain, dust, mirror: true }), all.length)); m.frustumCulled = false; m.count = 0; m.instanceMatrix.setUsage(DynamicDrawUsage); g.add(m); }
  }
  /** Where the eye looks, and the cosine of how far to the side something can still be seen. */
  static dir = new Vector3(0, 0, -1); static cos = -1;
  update(eye: Vector3, dt: number, force = false, wet = false) {
    this.wait -= dt; if (this.wait > 0 && !force) { if (this.low) this.low.visible = wet && this.low.count > 0; return; } this.wait = 0.1; let n = 0, f = 0, l = 0; const F = Crowd.dir, near2 = this.reach * this.reach, see2 = this.see * this.see, room = this.near.instanceMatrix.count;
    for (const m of this.all) { const e = m.elements, x = e[12] - eye.x, y = e[13] - eye.y, z = e[14] - eye.z, d = x * x + y * y + z * z; if (d > see2 || (!force && d > 900 && x * F.x + y * F.y + z * F.z < Crowd.cos * Math.sqrt(d))) continue; if (d < near2 && n < this.cap && n < room) this.near.setMatrixAt(n++, m); else this.far.setMatrixAt(f++, m); if (this.low && d < 230 * 230) this.low.setMatrixAt(l++, m); }
    this.near.count = n; this.far.count = f; this.near.visible = n > 0; this.far.visible = f > 0; this.near.instanceMatrix.needsUpdate = this.far.instanceMatrix.needsUpdate = true; if (this.low) { this.low.count = l; this.low.visible = wet && l > 0; this.low.instanceMatrix.needsUpdate = true; }
  }
  static look(cam: PerspectiveCamera) { cam.getWorldDirection(Crowd.dir); const a = Math.atan(Math.tan((Math.min(100, cam.fov + 8) * Math.PI) / 360) * Math.hypot(1, cam.aspect)) + 0.34; Crowd.cos = Math.cos(Math.min(Math.PI, a)); }
}
export interface Bowl { at: Vector3; m: Matrix4 }
export class Things {
  /** The head the bird sits on. */
  corner = new Vector3(); group = new Group(); parts: Map<string, Part>; private crowds: Crowd[] = []; bowls: Record<string, Vector3> = {}; leaves: Mesh[] = []; sleepers: Giant[] = []; roosts: Matrix4[] = []; roost!: Crowd; chains: Vector3[][] = []; /** Which pieces of the walls are the gate. */ gateHit = [-1, -1]; private zones: { o: Object3D; at: Vector3; r: number }[] = [];
  constructor(buf: ArrayBuffer, giant: ArrayBuffer, private hit: Hit) { this.parts = kit(buf).parts; void giant; }
  floor(x: number, z: number, from: number, add = 0) { return from - this.hit.ray(P.set(x, from, z), D.set(0, -1, 0), 400) + add; }
  private one(name: string, m: Matrix4, o: { grain?: number; dust?: number; solid?: boolean } = {}) { const p = this.parts.get(name)!, q = new Mesh(p.geo, built(p.size, o)); q.matrixAutoUpdate = false; q.matrix.copy(m); this.group.add(q); if (o.solid !== false) { const c = this.parts.get(name + '_far') ?? p; this.hit.add(c.pos, c.index, m); } return q; }
  private many(name: string, all: Matrix4[], o: { reach?: number; grain?: number; cap?: number; see?: number; dust?: number; solid?: boolean; mirror?: boolean }) { const f = this.parts.get(name + '_far')!; if (o.solid !== false) for (const m of all) this.hit.add(f.pos, f.index, m); const c = new Crowd(this.group, this.parts.get(name)!, f, all, o.reach ?? 60, o.grain ?? 2, o.cap, o.see, o.dust, o.mirror); this.crowds.push(c); return c; }
  /** Stands everything on the ground; the walls must already be in `hit`. */
  stand(giant: ArrayBuffer) {
    const T = this.parts, slaves: Matrix4[] = [], bowl = (name: string, x: number, z: number, from: number, ry: number, s = 3.4) => { const y = this.floor(x, z, from), m = mat(x, y, z, s, ry); slaves.push(m); this.bowls[name] = new Vector3(0, 1.84, 0.02).applyMatrix4(m); return m; };
    // Guardians on the hips of the great roofs; the first at every corner sits right over the edge
    const row: Matrix4[] = []; for (const [X, Y, Z, n] of [[57.3, 132.7, -63.3, 6], [49.3, 143.9, -71.3, 5]]) for (const q of [-1, 1]) for (let i = 0; i < n; i++) { const d = i ? 2.9 + i * 1.75 : 1.55, x = q * (X - d), z = Z - d, y = this.floor(x, z, Y + 7); row.push(mat(x, y - 0.22, z, i ? 1.75 : 2.5, (q * Math.PI) / 4)); if (!i && q > 0 && Y < 140) this.corner = new Vector3(0, 1.0, -0.12).applyMatrix4(row[row.length - 1]); } this.many('beast', row, { reach: 40, grain: 5, cap: 12, dust: 0.6 });
    // The way from the south: men and horses of stone, face to face, and the gate of heaven
    const men: Matrix4[] = [], horses: Matrix4[] = []; [226, 256, 286, 452, 482, 512, 542, 572].forEach((z, i) => { for (const q of [-1, 1]) (i % 3 === 1 ? horses : men).push(mat(q * 16.5, -50.2, z + R(-0.6, 0.6), i % 3 === 1 ? 6.4 : 6.8, -q * Math.PI / 2 + R(-0.04, 0.04))); });
    this.many('guardian', men, { reach: 75, grain: 6 }); this.many('horse', horses, { reach: 75, grain: 6 }); this.one('heaven', mat(0, -49.6, 604, 1.3), { solid: true }); bowl('heaven', 0, 652, -20, Math.PI, 4.4); bowl('yard', -25, -48, 112, 0, 3.0);
    // Those who went into the moat
    const f1: Matrix4[] = [], f2: Matrix4[] = []; for (let a = -78; a < 78; a += 1.25) for (let k = 0; k < 7; k++) { const t = ((a + (k % 2) * 0.6 + R(-0.1, 0.1)) * Math.PI) / 180, q = 0.935 + 0.0235 * k, x = Math.sin(t) * 282 * q, z = 46 + Math.cos(t) * 318 * q; if (Math.abs(x) < 26 || rnd() < 0.10) continue; if (!inMoat(x, z) || this.floor(x, z, -40) > WATER - 3) continue; const lean = rnd() < 0.05 ? R(0.2, 0.6) : R(0, 0.05); (rnd() < 0.5 ? f1 : f2).push(mat(x, WATER - 2.7 - lean * 2, z, R(3.7, 4.3), Math.atan2(-x, -(z - 46)) + R(-0.08, 0.08), lean, R(-0.05, 0.05))); }
    this.many('figure1', f1, { reach: 46, grain: 4, dust: 0.5, mirror: true }); this.many('figure2', f2, { reach: 46, grain: 4, dust: 0.5, mirror: true }); { const x = 196, m = mat(x, WATER - 2.2, 262, 4.6, Math.atan2(-x, -216)); slaves.push(m); this.bowls.moat = new Vector3(0, 1.84, 0.02).applyMatrix4(m); }
    bowl('stars', -852, 150, 40, Math.PI / 2, 3.8); bowl('gold', 598, 678, -40, -2.2, 3.6);
    // The king under the rock
    const kd = Math.atan2(78, -96), ky = this.floor(-566, 698, 40), kg = mat(-572, ky - 1.5, 706, 38, kd); { const near = this.one('king', kg, { grain: 26 }); this.bowls.king = new Vector3(0, 0.86, 0.6).applyMatrix4(kg); this.zone(near, new Vector3(-548, 20, 676), 420); }
    // The rift: chains from wall to wall, bells and sleepers on them
    const links: Matrix4[] = [], bells: Matrix4[] = [], X = new Vector3(), up = new Vector3(), side = new Vector3(), M = new Matrix4(), s = 2.5, pitch = 1.30 * s; const at = (p: Vector3, d: Vector3, turn: boolean) => { up.copy(d); side.crossVectors(Math.abs(d.y) > 0.9 ? X.set(1, 0, 0) : UP, d).normalize(); X.crossVectors(d, side); if (turn) M.makeBasis(X.clone(), d.clone(), side.clone().negate()); else M.makeBasis(side.clone(), d.clone(), X.clone()); return M.clone().scale(S.set(s, s, s)).setPosition(p); };
    for (let i = 0; i < 74; i++) {
      const z = R(-400, -955), y = i < 12 ? R(-120, -220) : R(-200, -600), c = P.set(34 * Math.sin((z + 300) / 150), y, z).clone(); if (this.hit.near(c, 8) < 8) continue; const an = R(-0.5, 0.5), d = new Vector3(Math.cos(an), R(-0.22, 0.22), Math.sin(an)).normalize(), l = this.hit.ray(c, d, 260), n = d.clone().negate(), r = this.hit.ray(c, n, 260); if (l > 250 || r > 250) continue; const a = c.clone().addScaledVector(d, l + 3), b = c.clone().addScaledVector(n, r + 3), L = a.distanceTo(b), sag = L * R(0.05, 0.13), N = Math.max(8, Math.round((L * 1.02) / pitch)), pts: Vector3[] = []; for (let k = 0; k <= N; k++) { const t = k / N; pts.push(a.clone().lerp(b, t).add(X.set(0, -4 * sag * t * (1 - t), 0))); } this.chains.push(pts);
      for (let k = 0; k < N; k++) links.push(at(pts[k].clone().add(pts[k + 1]).multiplyScalar(0.5), D.copy(pts[k + 1]).sub(pts[k]).normalize().clone(), k % 2 > 0)); if (i % 3 === 0) for (let j = 0; j < 2; j++) { const p = pts[Math.floor(N * R(0.25, 0.75))]; bells.push(mat(p.x, p.y - 2.2, p.z, R(1.5, 3.1), R(0, 6))); } if (y < -250) for (let j = 0, m = 2 + Math.floor(rnd() * 6), t0 = R(0.15, 0.7); j < m; j++) { const p = pts[Math.floor(N * Math.min(0.92, t0 + j * 0.035))]; this.roosts.push(mat(p.x, p.y - 0.5, p.z, R(2.1, 2.8), an + (rnd() < 0.5 ? 0 : Math.PI) + R(-0.3, 0.3))); }
    }
    this.many('link', links, { reach: 48, grain: 3, cap: 700, solid: false, see: 640 }); this.many('bell', bells, { reach: 60, grain: 3, cap: 8 }); this.roost = this.many('roost', this.roosts, { reach: 42, grain: 2, cap: 40, solid: false, see: 420, dust: 0 });
    // The lamp that hangs in the middle of the chains
    { const p = this.chains.flat().filter((p) => p.y < -250 && p.y > -360 && p.z > -700).sort((a, b) => Math.hypot(a.x + 10, a.z + 560) - Math.hypot(b.x + 10, b.z + 560))[0] ?? new Vector3(-14, -300, -545), m = mat(p.x, p.y - 2.4, p.z, 3.6); this.one('bell', m, { grain: 3 }); this.bowls.chains = p.clone().add(new Vector3(0, -13, 0)); }
    // The bed of the coffin; round it the nine
    const bx = 16, bz = -700, by = this.floor(bx, bz, -560) - 1; this.one('bed', mat(bx, by, bz, 1.15)); this.bowls.bed = new Vector3(bx, by + 30, bz); for (let i = 0; i < 9; i++) { const a0 = (i / 9) * Math.PI * 2, pts: Vector3[] = [], ups: Vector3[] = []; for (let k = 0; k <= 9; k++) { const t = k / 9, a = a0 + t * 1.75, r = 46 - 27 * t ** 1.2, h = 1.4 + 15.5 * t ** 1.35; pts.push(new Vector3(bx + Math.cos(a) * r, by + h + 2.0, bz + Math.sin(a) * r)); ups.push(new Vector3(Math.cos(a) * 0.35, 1, Math.sin(a) * 0.35)); } const g = new Giant(giant, 2.5, 13); g.set(new Path(pts), ups); g.s = g.path.length; g.glow.value = 0; this.group.add(g.group); g.show(true); this.sleepers.push(g); }
    // The gate
    const lf = T.get('leaf')!; for (const q of [-1, 1]) { const m = new Mesh(lf.geo, built(lf.size, { grain: 1.6, dust: 0.4 })); m.matrixAutoUpdate = false; this.leaves.push(m); this.group.add(m); } this.open(0); this.one('frame', mat(GATE.x, GATE.y, GATE.z, 1), { dust: 0.6 }); { const f = T.get('leaf_far')!; this.gateHit = [this.hit.size, 0]; for (const q of [-1, 1]) this.hit.add(f.pos, f.index, this.leafAt(q, 0)); this.gateHit[1] = this.hit.size; }
    // What was carried here for him: heaps of gold
    const heaps: Record<string, Matrix4[]> = { ding: [], vase: [], dish: [], coins: [], ingot: [] }, names = Object.keys(heaps); for (let h = 0; h < 34; h++) { const a = R(0, 6.28), r = R(16, 74), x = 588 + Math.cos(a) * r, z = 668 + Math.sin(a) * r * 0.9, w = R(4, 11), n = Math.round(w * w * 0.62); { const f = this.floor(x, z, -45); if (f > -100 && f < -52) heaps.coins.push(mat(x, f - w * 0.06, z, w * 0.95, R(0, 6.28))); } for (let i = 0; i < n; i++) { const b = R(0, 6.28), e = w * Math.sqrt(rnd()), px = x + Math.cos(b) * e, pz = z + Math.sin(b) * e, f = this.floor(px, pz, -45); if (f < -100 || f > -52) continue; const k = names[Math.min(4, Math.floor(rnd() ** 1.3 * 5))], big = k === 'coins' ? R(1.6, 3) : k === 'ingot' ? R(1, 2) : R(1.2, 3.0); heaps[k].push(mat(px, f + (1 - e / w) * w * 0.52 - 0.2, pz, big, R(0, 6.28), R(-0.9, 0.9) * (k === 'ding' ? 0.4 : 1), R(-0.7, 0.7))); } }
    for (const k of names) this.many(k, heaps[k], { reach: 34, grain: 3, cap: 160, see: 320, dust: 0.25, solid: false });
    // Bearers at the mouths of the ways
    for (const [x, z, ry] of [[-436, 52, 1.5], [-436, 96, 1.7], [420, -66, -1.5], [420, -18, -1.6], [-318, 322, 2.4], [-286, 350, 2.4], [300, 372, -2.4], [330, 344, -2.4]]) { const y = this.floor(x, z, 0); if (y < -80) continue; slaves.push(mat(x, y - 0.2, z, 3.6, ry)); }
    this.many('slave', slaves, { reach: 70, grain: 3.4, cap: 4 });
  }
  private zone(o: Object3D, at: Vector3, r: number) { this.zones.push({ o, at, r }); }
  private leafAt(q: number, k: number) { const a = k * 1.32, m = new Matrix4().compose(P.set(GATE.x + q * 40, GATE.y, GATE.z), Q.setFromAxisAngle(UP, q * a), S.set(-q, 1, 1)); return m; }
  /** 0: shut, 1: wide open. */
  open(k: number) { [-1, 1].forEach((q, i) => this.leaves[i].matrix.copy(this.leafAt(q, k))); }
  update(cam: PerspectiveCamera, dt: number, force = false, wet = false) { const eye = cam.position; Crowd.look(cam); for (const c of this.crowds) c.update(eye, dt, force, wet); for (const z of this.zones) z.o.visible = eye.distanceTo(z.at) < z.r; const deep = eye.z < -230 || eye.y < -120; for (const g of this.sleepers) { g.group.visible = deep && eye.distanceTo(this.bowls.bed) < 520; if (g.group.visible) g.update(eye); } for (const l of this.leaves) l.visible = deep; }
}
