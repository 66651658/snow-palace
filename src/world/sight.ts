import type { Vector3 } from 'three';

/** What can be seen from where, worked out ahead by art/cave.c: from every cube of air, which bricks of the world. */
export class Sight {
  /** For every brick: whether it can be seen now. */
  on: Uint8Array; private at: Int32Array; private last = -2; bricks: number; private lo: number[]; private bs: number; all = false;
  constructor(private e: Int32Array, private bi: Int32Array, keys: Int32Array, private bits: Uint32Array, lo: number[], cell: number) { this.lo = lo; this.bs = cell * 32; this.bricks = e[8]; this.on = new Uint8Array(e[8]).fill(1); this.at = new Int32Array(e[1] * e[2] * e[3]).fill(-1); keys.forEach((k, i) => (this.at[k] = i)); }
  brick(x: number, y: number, z: number) { const e = this.e, i = Math.floor((x - this.lo[0]) / this.bs), j = Math.floor((y - this.lo[1]) / this.bs), k = Math.floor((z - this.lo[2]) / this.bs); return i < 0 || j < 0 || k < 0 || i >= e[4] || j >= e[5] || k >= e[6] ? -1 : this.bi[(k * e[5] + j) * e[4] + i]; }
  /** All bricks that a ball touches. */
  ball(x: number, y: number, z: number, r: number) { const s = new Set<number>(), n = Math.max(1, Math.ceil((2 * r) / this.bs)); for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) for (let k = 0; k <= n; k++) { const b = this.brick(x + (i / n - 0.5) * 2 * r, y + (j / n - 0.5) * 2 * r, z + (k / n - 0.5) * 2 * r); if (b >= 0) s.add(b); } return [...s]; }
  /** Whether anything changed. */
  look(p: Vector3) {
    if (this.all) { this.on.fill(1); this.last = -2; return true; } const e = this.e, i = Math.floor((p.x - this.lo[0]) / e[0]), j = Math.floor((p.y - this.lo[1]) / e[0]), k = Math.floor((p.z - this.lo[2]) / e[0]), c = i < 0 || j < 0 || k < 0 || i >= e[1] || j >= e[2] || k >= e[3] ? -1 : this.at[(k * e[2] + j) * e[1] + i]; if (c === this.last || (c < 0 && this.last >= 0)) return false; this.last = c; if (c < 0) { this.on.fill(1); return true; }
    // Together with what the cubes next to it see: the rays that found this out were not without number
    const n = e[7], C = [c]; for (const [x, y, z] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const u = i + x, v = j + y, w = k + z; if (u < 0 || v < 0 || w < 0 || u >= e[1] || v >= e[2] || w >= e[3]) continue; const q = this.at[(w * e[2] + v) * e[1] + u]; if (q >= 0) C.push(q); } for (const m of this.more) if (Math.abs(p.x - m.x) < m.r && Math.abs(p.y - m.y) < m.r && Math.abs(p.z - m.z) < m.r) for (const q of m.c) C.push(q);
    for (let b = 0; b < this.bricks; b++) { let o = 0; for (const q of C) o |= this.bits[(b >> 5) * n + q] >>> (b & 31); this.on[b] = o & 1; } return true;
  }
  private more: { x: number; y: number; z: number; r: number; c: number[] }[] = [];
  /** From all of a small place one sees what is seen from these points of it. */
  share(x: number, y: number, z: number, r: number, from: number[][]) { const e = this.e; this.more.push({ x, y, z, r, c: from.map((p) => this.at[(Math.floor((p[2] - this.lo[2]) / e[0]) * e[2] + Math.floor((p[1] - this.lo[1]) / e[0])) * e[1] + Math.floor((p[0] - this.lo[0]) / e[0])]).filter((q) => q >= 0) }); }
  sees(b: number[]) { for (const i of b) if (this.on[i]) return true; return false; }
}
