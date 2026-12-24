import { Vector3 } from 'three';
import type { Hit } from './hit';
import { CHILD, HALL, ROOMS, WAYS } from './plan';

const D = new Vector3();
/** Open air that leads from place to place: the ways of the plan, a few rings in the rooms, and every clear line between them. */
export class Nav {
  at: Vector3[] = []; private to: { i: number; d: number }[][] = []; /** Which node is the heart of each room. */ heart: number[] = [];
  constructor(private hit: Hit, under: (p: Vector3) => boolean, /** Ways that go on where the plan ends: from which place and to which. */ on: (w: { a: number; b: number }) => number[][] = () => []) {
    const add = (p: Vector3) => { this.at.push(p.clone()); this.to.push([]); return this.at.length - 1; }, tie = (a: number, b: number) => { if (a === b || this.to[a].some((e) => e.i === b)) return; const d = this.at[a].distanceTo(this.at[b]); this.to[a].push({ i: b, d }); this.to[b].push({ i: a, d }); }, rooms: number[][] = ROOMS.map(() => []);
    ROOMS.forEach((r, i) => { const h = new Vector3().fromArray(r.h); this.clear(h, 6); this.heart.push(add(h)); rooms[i].push(this.heart[i]); });
    const ice = ROOMS[CHILD].c; for (const w of WAYS) { let last = -1; const m = on(w), W = m.length ? w.p.filter((q) => q[0] < m[0][0] - 4).concat(m as any) : w.p; for (let k = 0; k < W.length; k += k + 3 < W.length && Math.hypot(W[k][0] - ice[0], W[k][2] - ice[2]) > (m.length ? 200 : 90) ? 3 : 1) { const p = new Vector3().fromArray(W[k]); this.clear(p, 13); const j = add(p); if (last >= 0) tie(last, j); else rooms[w.a].push(j); last = j; if (k + 1 >= W.length) break; } rooms[w.b].push(last); }
    // Rings of air inside the rooms, wherever there is any
    ROOMS.forEach((r, i) => { const n = i === HALL ? 12 : 8, h = i === HALL ? [-10, 60, 150, 230] : [-0.6, -0.2, 0.25, 0.6].map((k) => k * r.r); for (const y of h) for (const f of i === HALL ? [0.45, 0.72] : [0.35, 0.7]) for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2, p = new Vector3(r.c[0] + Math.sin(a) * r.r * f, (i === HALL ? 0 : r.c[1]) + y, r.c[2] + Math.cos(a) * r.r * f); if (under(p) || hit.near(p, 5) < 5 || !this.known(p, rooms[i])) continue; this.clear(p, 10); if (under(p)) continue; rooms[i].push(add(p)); } });
    for (const g of rooms) for (let a = 0; a < g.length; a++) for (let b = a + 1; b < g.length; b++) { const d = this.at[g[a]].distanceTo(this.at[g[b]]); if (d < 330 && this.see(this.at[g[a]], this.at[g[b]]) && this.wide(this.at[g[a]], this.at[g[b]], 4)) tie(g[a], g[b]); }
  }
  /** Whether a place is seen from any that is known to be air. */
  private known(p: Vector3, g: number[]) { for (const i of g) if (this.see(this.at[i], p)) return true; return false; }
  /** Away from the walls, but never through one; where it is narrow, to the middle. */
  private clear(p: Vector3, r: number) { const o = p.clone(), best = p.clone(), F = new Vector3(); let b = this.hit.near(p, r); for (let k = 0; k < 18; k++) { const n = this.hit.near(p, r, F); if (n > b) { b = n; best.copy(p); } if (n >= r - 0.2 || F.lengthSq() < 1e-9) break; p.addScaledVector(F.normalize(), Math.min(1.6, (r - n) * 0.5)); if (!this.see(o, p)) break; } p.copy(best); }
  see(a: Vector3, b: Vector3) { D.subVectors(b, a); const l = D.length(); if (l < 0.5) return true; return this.hit.ray(a, D.divideScalar(l), l) >= l - 2.5; }
  /** Whether there is room for wings all the way. */
  wide(a: Vector3, b: Vector3, r: number) { const l = a.distanceTo(b), n = Math.ceil(l / (r * 1.5)), p = new Vector3(); for (let k = 1; k < n; k++) if (this.hit.near(p.copy(a).lerp(b, k / n), r) < r) return false; return true; }
  /** The nodes one can fly to straight from here, the nearest dozen. */
  private near(p: Vector3) { const o = this.at.map((q, i) => ({ i, d: q.distanceTo(p) })).sort((a, b) => a.d - b.d), r: { i: number; d: number }[] = []; let n = 0; for (const e of o) { if (e.d > 420 || n++ > 40 || r.length > 11) break; if (this.see(p, this.at[e.i])) r.push(e); } return r.length ? r : [o[0]]; }
  /** The nearest place in the open, best one that can be seen from here. */
  open(p: Vector3) { let b: Vector3 | null = null, d = 1e9; for (const q of this.at) { const l = q.distanceTo(p); if (l < d && (l < 12 || l < 90)) { const k = this.see(p, q) ? l : l + 120; if (k < d) { d = k; b = q; } } } return b; }
  /** From here to every room: how far it is and by which nodes. */
  from(a: Vector3) {
    const n = this.at.length, dist = new Float64Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1), done = new Uint8Array(n); for (const s of this.near(a)) dist[s.i] = s.d;
    for (;;) { let m = -1; for (let i = 0; i < n; i++) if (!done[i] && dist[i] < (m < 0 ? Infinity : dist[m])) m = i; if (m < 0) break; done[m] = 1; for (const t of this.to[m]) if (dist[m] + t.d < dist[t.i]) { dist[t.i] = dist[m] + t.d; prev[t.i] = m; } } return { dist, prev };
  }
  /** The way from a to b, both ends included, and how long it is. */
  route(a: Vector3, b: Vector3): { p: Vector3[]; d: number } {
    if (a.distanceTo(b) < 160 && this.see(a, b)) return { p: [a.clone(), b.clone()], d: a.distanceTo(b) }; const { dist, prev } = this.from(a), ends = this.near(b); let e = ends[0]; for (const q of ends) if (dist[q.i] + q.d < dist[e.i] + e.d) e = q; const p = [b.clone()]; for (let i = e.i; i >= 0; i = prev[i]) p.push(this.at[i].clone()); p.push(a.clone()); p.reverse(); while (p.length > 2 && this.see(p[0], p[2]) && this.wide(p[0], p[2], 3)) p.splice(1, 1); let d = 0; for (let i = 1; i < p.length; i++) d += p[i].distanceTo(p[i - 1]); return { p, d };
  }
}
