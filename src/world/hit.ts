import { Matrix4, Vector3 } from 'three';

const S = 6, V = new Vector3(), A = new Vector3(), B = new Vector3(), C = new Vector3(), AB = new Vector3(), AC = new Vector3(), AP = new Vector3(), N = new Vector3();
/** Every surface one can fly into, sorted into boxes of six metres. */
export class Hit {
  private tri: Float32Array; private n = 0; private count = new Map<number, number>(); private at = new Map<number, number>(); private list!: Uint32Array; /** Triangles from … to that no longer stand in the way (the gate, once it is open). */
  off = [-1, -1];
  get size() { return this.n; }
  constructor(max: number) { this.tri = new Float32Array(max * 9); }
  private key(x: number, y: number, z: number) { return (x + 512) + (y + 256) * 1024 + (z + 512) * 524288; }
  add(pos: Float32Array, index: ArrayLike<number>, m?: Matrix4, keep?: (i: number) => boolean) {
    for (let i = 0; i + 2 < index.length; i += 3) { if (keep && !keep(i)) continue; if ((this.n + 1) * 9 > this.tri.length) { console.warn('hit: full'); return; } const o = this.n * 9; for (let k = 0; k < 3; k++) { V.fromArray(pos, index[i + k] * 3); if (m) V.applyMatrix4(m); this.tri[o + k * 3] = V.x; this.tri[o + k * 3 + 1] = V.y; this.tri[o + k * 3 + 2] = V.z; } this.n++; }
  }
  quads(pos: Float32Array, q: Uint32Array) { const ix = new Uint32Array((q.length / 4) * 6); let o = 0; for (let i = 0; i < q.length; i += 4) { ix[o++] = q[i]; ix[o++] = q[i + 1]; ix[o++] = q[i + 2]; ix[o++] = q[i]; ix[o++] = q[i + 2]; ix[o++] = q[i + 3]; } this.add(pos, ix); }
  /** Sorts everything added so far; may be asked again after more was added. */
  done() {
    this.count.clear(); this.at.clear();
    const each = (f: (k: number, i: number) => void) => { for (let i = 0; i < this.n; i++) { const t = this.tri, o = i * 9, lo = (a: number) => Math.floor(Math.min(t[o + a], t[o + 3 + a], t[o + 6 + a]) / S), hi = (a: number) => Math.floor(Math.max(t[o + a], t[o + 3 + a], t[o + 6 + a]) / S); const x1 = hi(0), y1 = hi(1), z1 = hi(2); for (let z = lo(2); z <= z1; z++) for (let y = lo(1); y <= y1; y++) for (let x = lo(0); x <= x1; x++) f(this.key(x, y, z), i); } };
    let sum = 0; each((k) => { this.count.set(k, (this.count.get(k) ?? 0) + 1); sum++; }); this.list = new Uint32Array(sum); let o = 0; for (const [k, c] of this.count) { this.at.set(k, o); o += c; this.count.set(k, 0); } each((k, i) => { const c = this.count.get(k)!; this.list[this.at.get(k)! + c] = i; this.count.set(k, c + 1); }); return this;
  }
  /** Closest point of a triangle (Ericson). */
  private close(o: number, p: Vector3, out: Vector3) {
    const t = this.tri; A.fromArray(t, o); B.fromArray(t, o + 3); C.fromArray(t, o + 6); AB.subVectors(B, A); AC.subVectors(C, A); AP.subVectors(p, A); const d1 = AB.dot(AP), d2 = AC.dot(AP); if (d1 <= 0 && d2 <= 0) return out.copy(A); AP.subVectors(p, B); const d3 = AB.dot(AP), d4 = AC.dot(AP); if (d3 >= 0 && d4 <= d3) return out.copy(B); const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return out.copy(A).addScaledVector(AB, d1 / (d1 - d3)); AP.subVectors(p, C); const d5 = AB.dot(AP), d6 = AC.dot(AP); if (d6 >= 0 && d5 <= d6) return out.copy(C); const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return out.copy(A).addScaledVector(AC, d2 / (d2 - d6)); const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) return out.copy(B).addScaledVector(V.subVectors(C, B), (d4 - d3) / (d4 - d3 + d5 - d6)); const q = 1 / (va + vb + vc); return out.copy(A).addScaledVector(AB, vb * q).addScaledVector(AC, vc * q);
  }
  private q = new Vector3(); private seen = new Set<number>();
  /** How far the nearest surface is, up to r; the push away from everything within r goes to `push`. */
  near(p: Vector3, r: number, push?: Vector3) {
    let best = r; push?.set(0, 0, 0); this.seen.clear(); const f = (a: number) => Math.floor(a / S); for (let z = f(p.z - r); z <= f(p.z + r); z++) for (let y = f(p.y - r); y <= f(p.y + r); y++) for (let x = f(p.x - r); x <= f(p.x + r); x++) { const k = this.key(x, y, z), a = this.at.get(k); if (a === undefined) continue; const e = a + this.count.get(k)!; for (let i = a; i < e; i++) { const j = this.list[i]; if (this.seen.has(j) || (j >= this.off[0] && j < this.off[1])) continue; this.seen.add(j); this.close(j * 9, p, this.q); const d = this.q.distanceTo(p); if (d >= r) continue; if (d < best) best = d; if (push && d > 1e-4) push.addScaledVector(this.q.sub(p), -((1 - d / r) ** 2) / d); } } return best;
  }
  /** How far one can see from a in the direction of d (made one long), up to max. */
  ray(a: Vector3, d: Vector3, max: number) {
    let x = Math.floor(a.x / S), y = Math.floor(a.y / S), z = Math.floor(a.z / S), best = max; const sx = d.x > 0 ? 1 : -1, sy = d.y > 0 ? 1 : -1, sz = d.z > 0 ? 1 : -1, ex = Math.abs(S / (d.x || -1e-9)), ey = Math.abs(S / (d.y || -1e-9)), ez = Math.abs(S / (d.z || -1e-9)); let tx = ((x + (sx > 0 ? 1 : 0)) * S - a.x) / (d.x || -1e-9), ty = ((y + (sy > 0 ? 1 : 0)) * S - a.y) / (d.y || -1e-9), tz = ((z + (sz > 0 ? 1 : 0)) * S - a.z) / (d.z || -1e-9), t = 0; const T = this.tri;
    for (let i = 0; i < 400 && t < best; i++) { const k = this.key(x, y, z), s = this.at.get(k); if (s !== undefined) { const e = s + this.count.get(k)!; for (let q = s; q < e; q++) { const j = this.list[q]; if (j >= this.off[0] && j < this.off[1]) continue; const o = j * 9; A.fromArray(T, o); AB.fromArray(T, o + 3).sub(A); AC.fromArray(T, o + 6).sub(A); N.crossVectors(d, AC); const det = AB.dot(N); if (Math.abs(det) < 1e-9) continue; AP.subVectors(a, A); const u = AP.dot(N) / det; if (u < 0 || u > 1) continue; AP.cross(AB); const v = d.dot(AP) / det; if (v < 0 || u + v > 1) continue; const h = AC.dot(AP) / det; if (h > 0.01 && h < best) best = h; } } if (tx < ty && tx < tz) { t = tx; tx += ex; x += sx; } else if (ty < tz) { t = ty; ty += ey; y += sy; } else { t = tz; tz += ez; z += sz; } } return best;
  }
}
