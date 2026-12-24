import { Vector3 } from 'three';
/** A smooth way through points, asked for by length. */
export class Path {
  length = 0; private L: number[] = []; private n: number; private q = new Vector3();
  constructor(public p: Vector3[], private step = 48) { this.n = (p.length - 1) * step; const a = new Vector3(), b = new Vector3(); this.L.push(0); this.raw(0, a); for (let i = 1; i <= this.n; i++) { this.raw(i / step, b); this.length += b.distanceTo(a); this.L.push(this.length); a.copy(b); } }
  private raw(t: number, o: Vector3) { const P = this.p, i = Math.min(P.length - 2, Math.max(0, Math.floor(t))), u = t - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)], u2 = u * u, u3 = u2 * u; const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (3 * b - a - 3 * c + d) * u3); return o.set(f(a.x, b.x, c.x, d.x), f(a.y, b.y, c.y, d.y), f(a.z, b.z, c.z, d.z)); }
  /** Beyond both ends it goes straight on. */
  at(s: number, o: Vector3) {
    if (s <= 0) { this.raw(0, o); this.raw(0.04, this.q); this.q.sub(o).normalize(); return o.addScaledVector(this.q, s); } if (s >= this.length) { const e = this.p.length - 1; this.raw(e, o); this.raw(e - 0.04, this.q); this.q.sub(o).negate().normalize(); return o.addScaledVector(this.q, s - this.length); }
    let a = 0, b = this.n; while (b - a > 1) { const m = (a + b) >> 1; if (this.L[m] <= s) a = m; else b = m; } return this.raw((a + (s - this.L[a]) / Math.max(1e-6, this.L[b] - this.L[a])) / this.step, o);
  }
  /** How far along it p has come, looked for from there on. */
  nearest(p: Vector3, from: number, reach: number) { let s = from, d = 1e18; for (let q = from; q <= Math.min(this.length, from + reach); q += 2) { const l = this.at(q, this.w).distanceToSquared(p); if (l < d) { d = l; s = q; } } return s; }
  private w = new Vector3();
}
