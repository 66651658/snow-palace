import { Vector3 } from 'three';
import type { Hit } from './hit';
import { HOME, SITES, type P3 } from './plan';

const D = new Vector3(), v = (p: P3) => new Vector3(p[0], p[1], p[2]);
/** Open air that leads from place to place: the ways of the plan, a ring round the palace, and every clear line between them. */
export class Nav {
  at: Vector3[] = []; private to: { i: number; d: number }[][] = [];
  constructor(private hit: Hit, goals: Record<string, Vector3>, more: Vector3[][] = []) {
    const add = (p: Vector3) => { const o = this.at.findIndex((q) => q.distanceToSquared(p) < 36); if (o >= 0) return o; this.at.push(p.clone()); this.to.push([]); return this.at.length - 1; }, tie = (a: number, b: number) => { if (a === b || this.to[a].some((e) => e.i === b)) return; const d = this.at[a].distanceTo(this.at[b]); this.to[a].push({ i: b, d }); this.to[b].push({ i: a, d }); };
    const line = (pts: Vector3[]) => { let last = add(pts[0]); for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], n = Math.max(1, Math.round(a.distanceTo(b) / 46)); for (let k = 1; k <= n; k++) { const p = a.clone().lerp(b, k / n); this.clear(p, k === n && i === pts.length - 1 ? 0 : 13); const j = add(p); tie(last, j); last = j; } } };
    for (const s of SITES) { const g = goals[s.name] ?? v(s.at); line([v(HOME), ...s.way.map(v), g]); } for (const l of more) line(l);
    for (const [y, r] of [[30, 215], [130, 200], [200, 150]]) for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, p = new Vector3(Math.sin(a) * r, y, 20 + Math.cos(a) * r * 1.1); this.clear(p, 9); add(p); }
    for (let i = 0; i < this.at.length; i++) for (let j = i + 1; j < this.at.length; j++) { const d = this.at[i].distanceTo(this.at[j]); if (d < 175 && d > 8 && this.see(this.at[i], this.at[j]) && this.wide(this.at[i], this.at[j], 4)) tie(i, j); }
  }
  /** Away from the walls, but never through one; where it is narrow, to the middle. */
  private clear(p: Vector3, r: number) { if (!r) return; const o = p.clone(), best = p.clone(), F = new Vector3(); let b = this.hit.near(p, r); for (let k = 0; k < 18; k++) { const n = this.hit.near(p, r, F); if (n > b) { b = n; best.copy(p); } if (n >= r - 0.2 || F.lengthSq() < 1e-9) break; p.addScaledVector(F.normalize(), Math.min(1.6, (r - n) * 0.5)); if (!this.see(o, p)) break; } p.copy(best); }
  see(a: Vector3, b: Vector3) { D.subVectors(b, a); const l = D.length(); if (l < 0.5) return true; return this.hit.ray(a, D.divideScalar(l), l) >= l - 2.5; }
  /** Whether there is room for wings all the way. */
  wide(a: Vector3, b: Vector3, r: number) { const l = a.distanceTo(b), n = Math.ceil(l / (r * 1.5)), p = new Vector3(); for (let k = 1; k < n; k++) if (this.hit.near(p.copy(a).lerp(b, k / n), r) < r) return false; return true; }
  /** The nodes one can fly to straight from here, the nearest dozen. */
  private near(p: Vector3) { const o = this.at.map((q, i) => ({ i, d: q.distanceTo(p) })).sort((a, b) => a.d - b.d), r: { i: number; d: number }[] = []; let n = 0; for (const e of o) { if (e.d > 420 || n++ > 40 || r.length > 11) break; if (this.see(p, this.at[e.i])) r.push(e); } return r.length ? r : [o[0]]; }
  /** The nearest place in the open. */
  open(p: Vector3) { let b: Vector3 | null = null, d = 1e9; for (const q of this.at) { const l = q.distanceToSquared(p); if (l < d) { d = l; b = q; } } return b; }
  /** The way from a to b, both ends included, and how long it is. */
  route(a: Vector3, b: Vector3): { p: Vector3[]; d: number } {
    if (a.distanceTo(b) < 160 && this.see(a, b)) return { p: [a.clone(), b.clone()], d: a.distanceTo(b) }; const n = this.at.length, dist = new Float64Array(n).fill(Infinity), from = new Int32Array(n).fill(-1), done = new Uint8Array(n), ends = this.near(b); for (const s of this.near(a)) dist[s.i] = s.d;
    for (;;) { let m = -1; for (let i = 0; i < n; i++) if (!done[i] && dist[i] < (m < 0 ? Infinity : dist[m])) m = i; if (m < 0) break; done[m] = 1; for (const t of this.to[m]) if (dist[m] + t.d < dist[t.i]) { dist[t.i] = dist[m] + t.d; from[t.i] = m; } }
    let e = ends[0]; for (const q of ends) if (dist[q.i] + q.d < dist[e.i] + e.d) e = q; const p = [b.clone()]; for (let i = e.i; i >= 0; i = from[i]) p.push(this.at[i].clone()); p.push(a.clone()); p.reverse(); while (p.length > 2 && this.see(p[0], p[2]) && this.wide(p[0], p[2], 3)) p.splice(1, 1); let d = 0; for (let i = 1; i < p.length; i++) d += p[i].distanceTo(p[i - 1]); return { p, d };
  }
}
