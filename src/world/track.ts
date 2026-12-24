import { Vector3 } from 'three';
import type { Hit } from './hit';
import { Path } from './path';

const T = new Vector3(), X = new Vector3(), N = new Vector3(), O = new Vector3(), D = new Vector3(), A = new Vector3();
/** The way of something heavy that holds on to whatever it crawls over: walls, roofs, ceilings. A rough way is given and dropped on the ground; then it is drawn tight like a rope that keeps an even height above every stone, and with it go all places where a foot can stand. */
export class Track {
  length = 0; private p: Float32Array; private n: Float32Array; private f: [Float32Array, Float32Array];
  constructor(hit: Hit, way: Vector3[], ups: Vector3[], high = 4.3, reach = 10.6) {
    const rough = new Path(way, 24), up = (s: number, o: Vector3) => { const n = ups.length, t = Math.min(n - 1.001, Math.max(0, (s / rough.length) * (n - 1))), i = Math.floor(t); return o.copy(ups[i]).lerp(ups[i + 1], t - i).normalize(); }, step = 3, m = Math.floor(rough.length / step), q: Vector3[] = [], w: Vector3[] = [], p = new Vector3(), nor = new Vector3();
    for (let i = 0; i <= m; i++) { up(i * step, N); rough.at(i * step, O).addScaledVector(N, 26); D.copy(N).negate(); const l = hit.ray(O, D, 70); q.push(O.clone().addScaledVector(D, l < 69 ? l - high : 26)); w.push(N.clone()); }
    for (let k = 0; k < 18; k++) for (let i = 1; i < m; i++) { const a = q[i]; a.addScaledVector(A.copy(q[i - 1]).add(q[i + 1]).multiplyScalar(0.5).sub(a), 0.55); const d = hit.near(a, 13); if (d < 13) { N.copy(a).sub(hit.c).divideScalar(Math.max(d, 0.01)); a.addScaledVector(N, Math.max(-1.1, Math.min(2.2, high - d)) * (d < high ? 0.9 : 0.45)); w[i].lerp(N, 0.35).normalize(); } else a.addScaledVector(w[i], -0.5); }
    const P: number[] = [], M: number[] = []; { const l: number[] = [0]; for (let i = 1; i <= m; i++) l.push(l[i - 1] + q[i].distanceTo(q[i - 1])); let i = 0; for (let s = 0; s < l[m]; s += 1) { while (i < m - 1 && l[i + 1] < s) i++; const u = (s - l[i]) / Math.max(1e-6, l[i + 1] - l[i]); p.copy(q[i]).lerp(q[i + 1], u); nor.copy(w[i]).lerp(w[i + 1], u); P.push(p.x, p.y, p.z); M.push(nor.x, nor.y, nor.z); } }
    // Even out what was felt, but never back into the stone
    const n = P.length / 3; for (let k = 0; k < 2; k++) for (const [a, w] of [[P, 4], [M, 6]] as const) { const b = a.slice(); for (let i = 0; i < n; i++) for (let e = 0; e < 3; e++) { let s = 0, c = 0; for (let j = Math.max(0, i - w); j <= Math.min(n - 1, i + w); j++) { s += b[j * 3 + e]; c++; } a[i * 3 + e] = s / c; } }
    for (let i = 0; i < n; i++) { p.fromArray(P, i * 3); const d = hit.near(p, high); if (d < high * 0.8) { N.copy(p).sub(hit.c).divideScalar(Math.max(d, 0.01)); p.addScaledVector(N, high * 0.8 - d).toArray(P, i * 3); } }
    this.length = n - 1; this.p = new Float32Array(P); this.n = new Float32Array(M); this.f = [new Float32Array(n * 3), new Float32Array(n * 3)];
    for (let i = 0; i < n; i++) { this.at(i, p); this.up(i, nor); this.dir(i, T); X.crossVectors(nor, T).normalize(); for (const q of [0, 1]) { const s = q ? 1 : -1; D.copy(X).multiplyScalar(s); const w = hit.ray(p, D, reach); if (w < reach - 0.01) O.copy(p).addScaledVector(D, w); else { O.copy(p).addScaledVector(D, reach).addScaledVector(nor, 4); A.copy(nor).negate(); let l = hit.ray(O, A, 17); if (l < 16.9) O.addScaledVector(A, l); else { A.copy(p).addScaledVector(nor, -high * 1.6).sub(O).normalize(); l = hit.ray(O, A, 14); if (l < 13.9) O.addScaledVector(A, l); else O.addScaledVector(nor, -4 - high * 0.9).addScaledVector(D, -1.5); } } O.toArray(this.f[q], i * 3); } }
  }
  private mix(a: Float32Array, s: number, o: Vector3) { const n = this.length, t = Math.min(n - 0.001, Math.max(0, s)), i = Math.floor(t) * 3, u = t - Math.floor(t); return o.set(a[i] + (a[i + 3] - a[i]) * u, a[i + 1] + (a[i + 4] - a[i + 1]) * u, a[i + 2] + (a[i + 5] - a[i + 2]) * u); }
  dir(s: number, o: Vector3) { this.mix(this.p, Math.max(0, Math.min(this.length - 4, s - 2)), A); return this.mix(this.p, Math.min(this.length, Math.max(4, s + 2)), o).sub(A).normalize(); }
  at(s: number, o: Vector3) { this.mix(this.p, s, o); const over = s < 0 ? s : s > this.length ? s - this.length : 0; if (over) { const x = o.x, y = o.y, z = o.z; this.dir(s < 0 ? 0 : this.length, o); o.multiplyScalar(over); o.x += x; o.y += y; o.z += z; } return o; }
  up(s: number, o: Vector3) { return this.mix(this.n, s, o).normalize(); }
  foot(s: number, side: number, o: Vector3) { this.mix(this.f[side], s, o); const over = s < 0 ? s : s > this.length ? s - this.length : 0; if (over) { this.dir(s < 0 ? 0 : this.length, T); o.addScaledVector(T, over); } return o; }
}
