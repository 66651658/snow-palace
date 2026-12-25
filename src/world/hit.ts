import { Matrix4, Vector3 } from 'three';

const S = 8, V = new Vector3(), A = new Vector3(), B = new Vector3(), C = new Vector3(), AB = new Vector3(), AC = new Vector3(), AP = new Vector3(), N = new Vector3();
const grow = <T extends Float32Array | Uint32Array>(a: T, n: number): T => { if (n <= a.length) return a; const b = new (a.constructor as any)(Math.max(n, Math.ceil(a.length * 1.5))) as T; b.set(a as any); return b; };
/** Every surface one can fly into, sorted into boxes of eight metres. Boxes hang in blocks of eight by eight by eight, so that empty rock costs nothing. */
export class Hit {
  private v = new Float32Array(5e6); private nv = 0; private ix = new Uint32Array(1e7); private n = 0; private top = new Int32Array(64 * 64 * 64).fill(-1); private at = new Uint32Array(0); private list = new Uint32Array(0); private stamp = new Uint32Array(0); private now = 0; /** Triangles from … to that no longer stand in the way (the gate, once it is open). */
  off = [-1, -1];
  get size() { return this.n; }
  private box(x: number, y: number, z: number) { x += 128; y += 256; z += 128; if (x < 0 || y < 0 || z < 0 || x > 511 || y > 511 || z > 511) return -1; const t = this.top[(x >> 3) + (y >> 3) * 64 + (z >> 3) * 4096]; return t < 0 ? -1 : t * 512 + (x & 7) + (y & 7) * 8 + (z & 7) * 64; }
  add(pos: Float32Array, index: ArrayLike<number>, m?: Matrix4) {
    const b = this.nv, k = pos.length / 3; this.v = grow(this.v, (b + k) * 3); if (m) for (let i = 0; i < k; i++) { V.fromArray(pos, i * 3).applyMatrix4(m); this.v[(b + i) * 3] = V.x; this.v[(b + i) * 3 + 1] = V.y; this.v[(b + i) * 3 + 2] = V.z; } else this.v.set(pos, b * 3); this.nv += k; const c = index.length - (index.length % 3); this.ix = grow(this.ix, this.n * 3 + c); for (let i = 0, o = this.n * 3; i < c; i++) this.ix[o + i] = b + index[i]; this.n += c / 3;
  }
  quads(pos: Float32Array, q: Uint32Array) { const ix = new Uint32Array((q.length / 4) * 6); let o = 0; for (let i = 0; i < q.length; i += 4) { ix[o++] = q[i]; ix[o++] = q[i + 1]; ix[o++] = q[i + 2]; ix[o++] = q[i]; ix[o++] = q[i + 2]; ix[o++] = q[i + 3]; } this.add(pos, ix); }
  /** Sorts everything added so far; may be asked again after more was added. */
  done() {
    const v = this.v, I = this.ix, f = Math.floor, top = this.top.fill(-1); let blocks = 0;
    const each = (g: (x: number, y: number, z: number, i: number) => void) => { for (let i = 0, o = 0; i < this.n; i++, o += 3) { const a = I[o] * 3, b = I[o + 1] * 3, c = I[o + 2] * 3, x0 = f(Math.min(v[a], v[b], v[c]) / S), x1 = f(Math.max(v[a], v[b], v[c]) / S), y0 = f(Math.min(v[a + 1], v[b + 1], v[c + 1]) / S), y1 = f(Math.max(v[a + 1], v[b + 1], v[c + 1]) / S), z0 = f(Math.min(v[a + 2], v[b + 2], v[c + 2]) / S), z1 = f(Math.max(v[a + 2], v[b + 2], v[c + 2]) / S); for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g(x, y, z, i); } };
    each((x, y, z) => { x += 128; y += 256; z += 128; if (x < 0 || y < 0 || z < 0 || x > 511 || y > 511 || z > 511) return; const t = (x >> 3) + (y >> 3) * 64 + (z >> 3) * 4096; if (top[t] < 0) top[t] = blocks++; }); const at = (this.at = new Uint32Array(blocks * 512 + 1)); each((x, y, z) => { const k = this.box(x, y, z); if (k >= 0) at[k + 1]++; }); for (let k = 0; k < at.length - 1; k++) at[k + 1] += at[k];
    this.list = new Uint32Array(at[at.length - 1]); const fill = at.slice(); each((x, y, z, i) => { const k = this.box(x, y, z); if (k >= 0) this.list[fill[k]++] = i; }); this.stamp = new Uint32Array(this.n); this.now = 0; return this;
  }
  /** Closest point of a triangle (Ericson). */
  private close(o: number, p: Vector3, out: Vector3) {
    const t = this.v, I = this.ix; A.fromArray(t, I[o] * 3); B.fromArray(t, I[o + 1] * 3); C.fromArray(t, I[o + 2] * 3); AB.subVectors(B, A); AC.subVectors(C, A); AP.subVectors(p, A); const d1 = AB.dot(AP), d2 = AC.dot(AP); if (d1 <= 0 && d2 <= 0) return out.copy(A); AP.subVectors(p, B); const d3 = AB.dot(AP), d4 = AC.dot(AP); if (d3 >= 0 && d4 <= d3) return out.copy(B); const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return out.copy(A).addScaledVector(AB, d1 / (d1 - d3)); AP.subVectors(p, C); const d5 = AB.dot(AP), d6 = AC.dot(AP); if (d6 >= 0 && d5 <= d6) return out.copy(C); const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return out.copy(A).addScaledVector(AC, d2 / (d2 - d6)); const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) return out.copy(B).addScaledVector(V.subVectors(C, B), (d4 - d3) / (d4 - d3 + d5 - d6)); const q = 1 / (va + vb + vc); return out.copy(A).addScaledVector(AB, vb * q).addScaledVector(AC, vc * q);
  }
  private q = new Vector3(); /** The closest point found last. */ c = new Vector3();
  /** How far the nearest surface is, up to r; the push away from everything within r goes to `push`. */
  near(p: Vector3, r: number, push?: Vector3) {
    let best = r; push?.set(0, 0, 0); const now = ++this.now; const f = (a: number) => Math.floor(a / S); for (let z = f(p.z - r); z <= f(p.z + r); z++) for (let y = f(p.y - r); y <= f(p.y + r); y++) for (let x = f(p.x - r); x <= f(p.x + r); x++) { const k = this.box(x, y, z); if (k < 0) continue; const e = this.at[k + 1]; for (let i = this.at[k]; i < e; i++) { const j = this.list[i]; if (this.stamp[j] === now || (j >= this.off[0] && j < this.off[1])) continue; this.stamp[j] = now; this.close(j * 3, p, this.q); const d = this.q.distanceTo(p); if (d >= r) continue; if (d < best) { best = d; this.c.copy(this.q); } if (push && d > 1e-4) push.addScaledVector(this.q.sub(p), -((1 - d / r) ** 2) / d); } } return best;
  }
  /** How far one can see from a in the direction of d (made one long), up to max. */
  ray(a: Vector3, d: Vector3, max: number) {
    let x = Math.floor(a.x / S), y = Math.floor(a.y / S), z = Math.floor(a.z / S), best = max; const sx = d.x > 0 ? 1 : -1, sy = d.y > 0 ? 1 : -1, sz = d.z > 0 ? 1 : -1, ex = Math.abs(S / (d.x || -1e-9)), ey = Math.abs(S / (d.y || -1e-9)), ez = Math.abs(S / (d.z || -1e-9)); let tx = ((x + (sx > 0 ? 1 : 0)) * S - a.x) / (d.x || -1e-9), ty = ((y + (sy > 0 ? 1 : 0)) * S - a.y) / (d.y || -1e-9), tz = ((z + (sz > 0 ? 1 : 0)) * S - a.z) / (d.z || -1e-9), t = 0; const T = this.v, I = this.ix;
    for (let i = 0; i < 900 && t < best; i++) { const k = this.box(x, y, z); if (k >= 0) { const e = this.at[k + 1]; for (let q = this.at[k]; q < e; q++) { const j = this.list[q]; if (j >= this.off[0] && j < this.off[1]) continue; const o = j * 3; A.fromArray(T, I[o] * 3); AB.fromArray(T, I[o + 1] * 3).sub(A); AC.fromArray(T, I[o + 2] * 3).sub(A); N.crossVectors(d, AC); const det = AB.dot(N); if (Math.abs(det) < 1e-9) continue; AP.subVectors(a, A); const u = AP.dot(N) / det; if (u < 0 || u > 1) continue; AP.cross(AB); const v = d.dot(AP) / det; if (v < 0 || u + v > 1) continue; const h = AC.dot(AP) / det; if (h > 0.01 && h < best) best = h; } } if (tx < ty && tx < tz) { t = tx; tx += ex; x += sx; } else if (ty < tz) { t = ty; ty += ey; y += sy; } else { t = tz; tz += ez; z += sz; } } return best;
  }
}
