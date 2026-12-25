import { BufferGeometry, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, Matrix4, Vector3, type Object3D } from 'three';
import type { Part } from '../world/kit';
import { built } from '../world/palace';
import type { Things } from '../world/things';

/** Something one can take hold of: where it is, from how far, and what happens then. */
export interface Grip { p: Vector3; r: number; take(): Hold | null }
/** What is held, or what holds the bird. */
export interface Hold { /** Where the bird is taken to. */ ride?: (dt: number) => Vector3 | null; /** Goes along in the claw. */ carry?: (claw: Vector3, dt: number) => boolean | void; drop(v: Vector3): void }
/** Whatever lives here. */
export interface Beast { id: string; icon: string; name: string; /** It is up and about. */ awake: boolean; /** Where the map shows it. */ at: Vector3; update(dt: number): void; heard?(p: Vector3): void; grips?(o: Grip[]): void; draw?(eye: Vector3): void; wake?(quiet?: boolean): void }

/** Many of one piece of a body, put in their places anew for every picture. */
export class Kin {
  m: InstancedMesh[] = []; private w: InstancedBufferAttribute[] = []; private n = [0, 0]; private z = 0; private a = 0;
  constructor(g: Object3D, private t: Things, name: string, max: number, o: { grain?: number; flap?: boolean; as?: number; dust?: number } = {}) {
    const p = t.parts, l: Part[] = [p.get(name)!]; const f = p.get(name + '_far'); if (f) l.push(f);
    for (const q of l) { const geo = new BufferGeometry(); geo.copy(q.geo); const w = new InstancedBufferAttribute(new Float32Array(max * 4), 4); w.setUsage(DynamicDrawUsage); geo.setAttribute('iW', w); this.w.push(w); const m = new InstancedMesh(geo, built(q.size, { inst: true, grain: o.grain ?? 2, dust: o.dust ?? 0, flap: o.flap, as: o.as }), max); m.frustumCulled = false; m.instanceMatrix.setUsage(DynamicDrawUsage); m.count = 0; m.visible = false; g.add(m); this.m.push(m); }
  }
  begin() { this.n[0] = this.n[1] = 0; }
  /** Which fire it stands in, for all that follow. */
  light(x: number, y: number, z: number) { const [q, a] = this.t.lit.at(x, y, z); this.z = q; this.a = a; return this; }
  same(k: Kin) { this.z = k.z; this.a = k.a; }
  put(m: Matrix4, near: boolean, glow = 0, x = 0) { const k = near || this.m.length < 2 ? 0 : 1, i = this.n[k]; if (i >= this.m[k].instanceMatrix.count) return; this.n[k]++; m.toArray(this.m[k].instanceMatrix.array as any, i * 16); (this.w[k].array as Float32Array).set([this.a, this.z, x || (i * 0.618) % 1, glow], i * 4); }
  end() { this.m.forEach((m, k) => { const n = this.n[k]; m.count = n; m.visible = n > 0; if (!n) return; for (const [a, s] of [[m.instanceMatrix, 16], [this.w[k], 4]] as const) { a.clearUpdateRanges(); a.addUpdateRange(0, n * s); a.needsUpdate = true; } }); }
}
