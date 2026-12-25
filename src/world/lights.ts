import { Color, Vector3 } from 'three';
import type { Fire } from './fire';
import type { Sight } from './sight';
import { WATERS } from './plan';
import { PTS, UU } from './under';
import type { Zones } from './zones';

const P = new Vector3();
/** Little lamps in a row: one lights the next. Those that sleep wait until they are told. */
export interface Row { at: Vector3[]; on: Float32Array; b: number[]; c: Color; size: number; /** Lotus on water rather than a lantern. */ float: boolean; asleep: boolean; left: number; mid: Vector3; r: number; hot: boolean; /** Seconds until the next one catches. */ step: number }
/** All the small lights: those of the walls, the lamps in rows, and the eight that shine on what is near them. */
export class Lights {
  rows: Row[] = []; private pts: { d: number; x: number; y: number; z: number; r: number; k: number; c: Color }[] = []; private n = 0; onLamp: (r: Row, i: number, p: Vector3) => void = () => {};
  constructor(private fire: Fire, public zones: Zones, private sight: Sight) { UU.uPt.value.forEach((p) => p.set(0, -9999, 0, 1)); }
  row(at: Vector3[], c: Color, o: { size?: number; float?: boolean; asleep?: boolean; step?: number } = {}) { const mid = new Vector3(); at.forEach((p) => mid.add(p)); mid.divideScalar(at.length || 1); let r = 0; at.forEach((p) => (r = Math.max(r, p.distanceTo(mid)))); const q: Row = { at, on: new Float32Array(at.length).fill(-1), b: at.map((p) => this.sight.brick(p.x, p.y, p.z)), c, size: o.size ?? 1, float: !!o.float, asleep: !!o.asleep, left: at.length, mid, r, hot: false, step: o.step ?? 0.16 }; this.rows.push(q); return q; }
  reset() { for (const r of this.rows) { r.on.fill(-1); r.left = r.at.length; r.hot = false; } }
  /** What was lit in the rows, and back again. */
  get state() { return this.rows.map((r) => { let s = ''; for (let i = 0; i < r.on.length; i += 4) { let v = 0; for (let k = 0; k < 4; k++) if (r.on[i + k] >= 0) v |= 1 << k; s += v.toString(16); } return s; }).join('.'); }
  set state(s: string) { s.split('.').forEach((q, j) => { const r = this.rows[j]; if (!r) return; for (let i = 0; i < r.on.length; i++) if ((parseInt(q[i >> 2] ?? '0', 16) >> (i & 3)) & 1) { r.on[i] = 99; r.left--; } }); }
  /** One lamp catches, and the fire goes on from it. */
  strike(r: Row, i: number) { if (r.on[i] >= 0) return; r.on[i] = 0; r.left--; r.hot = true; this.onLamp(r, i, r.at[i]); }
  settle(r: Row) { r.on.fill(99); r.left = 0; r.hot = false; }
  update(dt: number, lamp: Vector3 | null, speed: number) {
    for (const r of this.rows) {
      const near = lamp && !r.asleep && r.left > 0 && r.mid.distanceToSquared(lamp) < (r.r + 16) ** 2; if (!near && !r.hot) continue; if (near) for (let i = 0; i < r.at.length; i++) if (r.on[i] < 0 && r.at[i].distanceToSquared(lamp!) < 132 + speed * 1.6) this.strike(r, i);
      if (r.hot) { let hot = false; for (let i = 0; i < r.at.length; i++) { const o = r.on[i]; if (o < 0) continue; r.on[i] = o + dt; if (o < r.step && o + dt >= r.step) for (const j of [i - 1, i + 1]) if (j >= 0 && j < r.at.length) this.strike(r, j); if (r.on[i] < 2) hot = true; } r.hot = hot; }
    }
  }
  /** A light that matters to what is near it. baked: the walls know it already. */
  glow(x: number, y: number, z: number, r: number, k: number, c: Color, eye: Vector3, baked = false) { if (k <= 0) return; const d = ((x - eye.x) ** 2 + (y - eye.y) ** 2 + (z - eye.z) ** 2 + 60) / k; if (d > 9000) return; const o = this.pts; let q = o[this.n]; if (!q) o[this.n] = q = { d, x, y, z, r, k, c }; else { q.d = d; q.x = x; q.y = y; q.z = z; q.k = k; q.c = c; } q.r = baked ? -r : r; this.n++; }
  draw(t: number, eye: Vector3) {
    const f = this.fire, on = this.sight.on;
    for (const r of this.rows) { if (r.mid.distanceTo(eye) > r.r + 700) continue; for (let i = 0; i < r.at.length; i++) { const o = r.on[i]; if (o < 0 || (r.b[i] >= 0 && !on[r.b[i]])) continue; const p = r.at[i], d2 = p.distanceToSquared(eye); if (d2 > 5e5) continue; const w = 0.86 + 0.14 * Math.sin(t * 5 + i * 9.1) * Math.sin(t * 3.1 + i), up = 1 + 1.6 * Math.exp(-o * 3); f.put(p, 0.75 * r.size * up, r.c, 2.0 * w, 0); f.put(p, 3.4 * r.size * up, r.c, 0.17 * w * up); for (const h of WATERS) if (p.y > h && p.y < h + 30 && eye.y > h && d2 < 9e4) { P.copy(p).setY(2 * h - p.y); f.put(P, 0.9 * r.size, r.c, 0.5 * w, 0); } if (d2 < 2.5e4) this.glow(p.x, p.y, p.z, 34, 34 * w * r.size * up, r.c, eye); if (o < 0.8) for (let k = 0; k < 8; k++) { const a = k * 2.4 + i, u = o / 0.8; P.set(p.x + Math.cos(a) * 3 * u, p.y + 2.5 * u + (k % 3) * u, p.z + Math.sin(a) * 3 * u); f.put(P, 0.09, r.c, 6 * (1 - u)); } } }
  }
  /** The fires of the walls. */
  embers(t: number, eye: Vector3) {
    const f = this.fire, z = this.zones; z.each(eye, this.sight.on, 1500, (e, k, d) => { const c = z.col[e.zone], i = e.i, w = 0.85 + 0.15 * Math.sin(t * 6.1 + i * 7.7) * Math.sin(t * 3.7 + i * 2.1), s = e.up ?? 9; e.up = s < 9 ? s + 0.016 : k > 0.5 && z.on[i] === 1 ? ((z.on[i] = 2), 0) : 9; const up = 1 + (s < 9 ? 1.8 * Math.exp(-s * 2.2) : 0), g = Math.min(2.4, 0.55 + 0.012 * e.s);
      if (e.kind === 2) return; P.set(e.x, e.y, e.z); const far = d > 420; f.put(P, 1.7 * g * up, c, 1.9 * w * Math.min(1, k), far ? 1 : 0); if (d > 60) f.put(P, 5.5 * g * up, c, 0.10 * w * k); if (d < 130) this.glow(e.x, e.y, e.z, 52, 60 * g * w * k * up, c, eye, true); });
  }
  /** The brightest eight as seen from here light what is near. */
  shine() { const a = this.pts, n = this.n; UU.uPtN.value = Math.min(PTS, n); for (let i = 0; i < PTS; i++) { let b = -1; for (let j = i; j < n; j++) if (b < 0 || a[j].d < a[b].d) b = j; const p = UU.uPt.value[i], c = UU.uPtC.value[i]; if (b < 0) { p.set(0, -9999, 0, 1); c.set(0, 0, 0); continue; } const q = a[b]; a[b] = a[i]; a[i] = q; p.set(q.x, q.y, q.z, q.r); const e = Math.min(1, Math.max(0, (9000 - q.d) / 2500)); c.set(q.c.r, q.c.g, q.c.b).multiplyScalar(q.k * e); } this.n = 0; }
}
