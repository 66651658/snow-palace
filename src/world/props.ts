import { BufferGeometry, DynamicDrawUsage, Frustum, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, PerspectiveCamera, Sphere, Vector3, type Object3D, type RawShaderMaterial } from 'three';
import type { Part } from './kit';
import { built } from './palace';
import type { Cave } from './rock';
import type { Sight } from './sight';

const P = new Vector3(), D = new Vector3(), VP = new Matrix4(), BALL = new Sphere(), FR = new Frustum();
/** To which fire a thing that stands in a room belongs, and when that comes. */
export class Lit {
  constructor(private cave: Cave) {}
  at(x: number, y: number, z: number): [number, number] { const a = this.cave.air, lo = this.cave.lo, i = Math.floor((x - lo[0]) / 16), j = Math.floor((y - lo[1]) / 16), k = Math.floor((z - lo[2]) / 16); for (const [e, f, g] of [[0, 0, 0], [0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 2, 0], [0, -1, 0]]) { const c = ((k + g) * a.n[1] + j + f) * a.n[0] + i + e, q = a.zone[c]; if (q < 254) return [q, a.arr[c] * 3]; } return [0, 0]; }
  /** The light in the air as the shaders see it: how much, and from where. */
  air(x: number, y: number, z: number, dir: Vector3) { const a = this.cave.air, lo = this.cave.lo, i = Math.floor((x - lo[0]) / 16), j = Math.floor((y - lo[1]) / 16), k = Math.floor((z - lo[2]) / 16); if (i < 0 || j < 0 || k < 0 || i >= a.n[0] || j >= a.n[1] || k >= a.n[2]) return 0; const c = ((k * a.n[1] + j) * a.n[0] + i) * 4, v = a.v; dir.set(v[c] / 127.5 - 1, v[c + 1] / 127.5 - 1, v[c + 2] / 127.5 - 1); return (v[c + 3] / 255) ** 2 * 3.4; }
}
export interface Look { reach?: number; mid?: number; grain?: number; cap?: number; see?: number; dust?: number; /** Metres from the place of the thing to the middle that is lit and seen. */ up?: number; mat?: (size: number, level: number) => RawShaderMaterial; low?: boolean; sway?: number; as?: number; /** Where the neck is: the head above it follows the bird. */ neck?: number; helm?: boolean }
/** Many of one thing. Only what can be seen from here is drawn: near the eye finely, farther off plainly. */
export class Crowd {
  m: InstancedMesh[] = []; private at: Float32Array; private by = new Map<number, number[]>(); private W: Float32Array; private rad: number; private extra: Float32Array; all: Matrix4[]; reach: number[]; see: number; private wait = Math.random() * 0.1; private aW: InstancedBufferAttribute[] = [];
  constructor(g: Object3D, levels: Part[], all: Matrix4[], lit: Lit, sight: Sight, o: Look = {}, extra?: (i: number) => number) {
    this.all = all; const n = all.length; this.at = new Float32Array(n * 4); this.W = new Float32Array(n * 4); this.extra = new Float32Array(n); this.reach = levels.length === 3 ? [o.reach ?? 45, o.mid ?? 140] : [o.reach ?? 60]; this.see = o.see ?? 9999; const R = levels[0].geo.boundingSphere!.radius; this.rad = R;
    all.forEach((m, i) => { const e = m.elements, s = Math.hypot(e[0], e[1], e[2]); P.set(0, o.up ?? R * 0.5, 0).applyMatrix4(m); this.at.set([e[12], e[13], e[14], s * R], i * 4); const [z, a] = lit.at(P.x, P.y + 0.5, P.z); this.extra[i] = extra ? extra(i) : (i * 0.61803) % 1; this.W.set([a, z, this.extra[i], 0], i * 4); let b = sight.brick(P.x, P.y, P.z); if (b < 0) b = sight.brick(e[12], e[13] + 2, e[14]); const l = this.by.get(b); if (l) l.push(i); else this.by.set(b, [i]); });
    const most = Math.min(n, 60000), room = levels.map((_, k) => (k === levels.length - 1 ? most : Math.min(most, k ? (o.cap ?? 60) * 5 : o.cap ?? 60))); levels.forEach((p, k) => { const geo = new BufferGeometry(); geo.copy(p.geo); const w = new InstancedBufferAttribute(new Float32Array(room[k] * 4), 4); w.setUsage(DynamicDrawUsage); geo.setAttribute('iW', w); this.aW.push(w); const q = new InstancedMesh(geo, o.mat ? o.mat(p.size, k) : built(p.size, { inst: true, grain: o.grain ?? 2, dust: o.dust ?? 1, sway: o.sway, as: o.as, neck: o.neck, helm: o.helm }), room[k]); q.frustumCulled = false; q.instanceMatrix.setUsage(DynamicDrawUsage); q.count = 0; g.add(q); this.m.push(q); });
  }
  update(eye: Vector3, on: Uint8Array, dt: number, force = false) {
    this.wait -= dt; if (this.wait > 0 && !force) return; this.wait = 0.08; const c = this.m.map(() => 0), last = this.m.length - 1, see2 = this.see * this.see;
    for (const [b, l] of this.by) { if (b >= 0 && !on[b] && !force) continue; for (const i of l) { const q = i * 4, x = this.at[q], y = this.at[q + 1], z = this.at[q + 2], r = this.at[q + 3], d = (x - eye.x) ** 2 + (y - eye.y) ** 2 + (z - eye.z) ** 2; if (d > see2 && !force) continue; if (!force) { BALL.center.set(x, y + r * 0.4, z); BALL.radius = r * 1.1 + 4; if (!FR.intersectsSphere(BALL)) continue; } let k = 0; const e = Math.max(0, Math.sqrt(d) - r * 0.6); while (k < last && (e > this.reach[k] || c[k] >= this.m[k].instanceMatrix.count)) k++; if (c[k] >= this.m[k].instanceMatrix.count) continue; const j = c[k]++; this.all[i].toArray(this.m[k].instanceMatrix.array as any, j * 16); (this.aW[k].array as Float32Array).set(this.W.subarray(q, q + 4), j * 4); } }
    this.m.forEach((m, k) => { m.count = c[k]; m.visible = c[k] > 0; if (!c[k]) return; for (const [a, s] of [[m.instanceMatrix, 16], [this.aW[k], 4]] as const) { a.clearUpdateRanges(); a.addUpdateRange(0, c[k] * s); a.needsUpdate = true; } });
  }
  /** Values that belong to one thing (iW.w): how far it has turned, how bright it glows … */
  set(i: number, v: number) { this.W[i * 4 + 3] = v; }
  get(i: number) { return this.W[i * 4 + 3]; }
  place(i: number, m: Matrix4) { this.all[i] = m; this.at[i * 4] = m.elements[12]; this.at[i * 4 + 1] = m.elements[13]; this.at[i * 4 + 2] = m.elements[14]; }
  pos(i: number, o: Vector3) { return o.set(this.at[i * 4], this.at[i * 4 + 1], this.at[i * 4 + 2]); }
  get size() { return this.all.length; }
  soon() { this.wait = 0; }
  show(on: boolean) { if (!on) this.m.forEach((m) => (m.visible = false)); }
  static look(cam: PerspectiveCamera) { FR.setFromProjectionMatrix(VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); }
}
/** One single large thing. */
export class Solo {
  mesh: Mesh; far: Mesh | null; private b: number[];
  constructor(g: Object3D, near: Part, far: Part | null, m: Matrix4, lit: Lit, sight: Sight, private reach = 120, o: Look = {}) {
    const R = near.geo.boundingSphere!.radius, s = Math.hypot(m.elements[0], m.elements[1], m.elements[2]); P.set(0, o.up ?? R * 0.4, 0).applyMatrix4(m); const [z, a] = lit.at(P.x, P.y, P.z), mk = (p: Part, k: number) => { const mt = o.mat ? o.mat(p.size, k) : built(p.size, { grain: o.grain ?? 2, dust: o.dust ?? 1, as: o.as }); mt.uniforms.uW.value.set(a, z, 0, 0); const q = new Mesh(p.geo, mt); q.matrixAutoUpdate = false; q.matrix.copy(m); g.add(q); return q; }; this.mesh = mk(near, 0); this.far = far ? mk(far, 1) : null; this.b = sight.ball(P.x, P.y, P.z, R * s * 0.8);
  }
  update(eye: Vector3, sight: Sight) { const on = !this.b.length || sight.sees(this.b); D.setFromMatrixPosition(this.mesh.matrix); const near = !this.far || D.distanceTo(eye) < this.reach; this.mesh.visible = on && near; if (this.far) this.far.visible = on && !near; }
}
