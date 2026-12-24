import { Color, Vector3 } from 'three';
import type { Fire } from './fire';
import type { Hit } from './hit';
import type { Sight } from './sight';
import { ROOMS, WATER } from './plan';
import { PTS, UU } from './under';
import type { Zones } from './zones';

const P = new Vector3(), Q = new Vector3(), GOLD = new Color(1, 0.62, 0.26), EMBER = new Color(1, 0.47, 0.15);
/** A great lamp: it burns where it stands, and from it the light goes through its room. */
export interface Heart { i: number; at: Vector3; lit: boolean; t: number; big: number; c: Color; b: number }
/** Little lamps in a row: whoever flies past one lights it, and each lights the next. */
export interface Row { at: Vector3[]; on: Float32Array; b: number[]; c: Color; size: number; /** Lotus on water rather than a lantern. */ float: boolean; left: number; mid: Vector3; r: number; hot: boolean; mark?: number[] }
export class Hearts {
  great: Heart[] = []; rows: Row[] = []; private pts: { d: number; x: number; y: number; z: number; r: number; k: number; c: Color }[] = []; private n = 0;
  onLight: (h: Heart) => void = () => {}; onLamp: (r: Row, i: number, p: Vector3) => void = () => {}; onRow: (r: Row) => void = () => {};
  constructor(private fire: Fire, public zones: Zones, private sight: Sight) { UU.uPt.value.forEach((p) => p.set(0, -9999, 0, 1)); }
  heart(i: number, at: Vector3, big = 1) { const h = { i, at, lit: false, t: 0, big, c: this.zones.col[i], b: this.sight.brick(at.x, at.y, at.z) }; this.great[i] = h; return h; }
  row(at: Vector3[], c: Color, size = 1, float = false) { const mid = new Vector3(); at.forEach((p) => mid.add(p)); mid.divideScalar(at.length || 1); let r = 0; at.forEach((p) => (r = Math.max(r, p.distanceTo(mid)))); const o: Row = { at, on: new Float32Array(at.length).fill(-1), b: at.map((p) => this.sight.brick(p.x, p.y, p.z)), c, size, float, left: at.length, mid, r, hot: false }; this.rows.push(o); return o; }
  reset() { for (const h of this.great) { h.lit = false; h.t = 0; } for (const r of this.rows) { r.on.fill(-1); r.left = r.at.length; r.hot = false; } }
  settle(i: number) { const h = this.great[i]; h.lit = true; h.t = 99; }
  get left() { return this.great.filter((h) => !h.lit).length; }
  get count() { return this.rows.reduce((s, r) => s + r.at.length - r.left, 0); }
  /** What was lit in the rows, and back again. */
  get state() { return this.rows.map((r) => { let s = ''; for (let i = 0; i < r.on.length; i += 4) { let v = 0; for (let k = 0; k < 4; k++) if (r.on[i + k] >= 0) v |= 1 << k; s += v.toString(16); } return s; }).join('.'); }
  set state(s: string) { s.split('.').forEach((q, j) => { const r = this.rows[j]; if (!r) return; for (let i = 0; i < r.on.length; i++) if ((parseInt(q[i >> 2] ?? '0', 16) >> (i & 3)) & 1) { r.on[i] = 99; r.left--; } }); }
  update(dt: number, bird: Vector3 | null, speed: number) {
    for (const h of this.great) { if (h.lit) { h.t += dt; continue; } if (bird && h.at.distanceToSquared(bird) < (9 + 5 * h.big) ** 2) { h.lit = true; h.t = 0; this.zones.light(h.i); this.onLight(h); } }
    for (const r of this.rows) {
      const near = bird && r.left > 0 && r.mid.distanceToSquared(bird) < (r.r + 16) ** 2; if (!near && !r.hot) continue; if (near) for (let i = 0; i < r.at.length; i++) if (r.on[i] < 0 && r.at[i].distanceToSquared(bird!) < 132 + speed * 1.6) { r.on[i] = 0; r.left--; r.hot = true; this.onLamp(r, i, r.at[i]); }
      if (r.hot) { let hot = false; for (let i = 0; i < r.at.length; i++) { const o = r.on[i]; if (o < 0) continue; r.on[i] = o + dt; if (o < 0.16 && o + dt >= 0.16) for (const j of [i - 1, i + 1]) if (j >= 0 && j < r.at.length && r.on[j] < 0) { r.on[j] = 0; r.left--; this.onLamp(r, j, r.at[j]); } if (r.on[i] < 2) hot = true; } r.hot = hot; if (!hot && !r.left) this.onRow(r); }
    }
  }
  /** A cry wakes every little lamp that hears it. */
  call(p: Vector3, r: number) { for (const q of this.rows) if (q.left > 0 && q.mid.distanceTo(p) < q.r + r) q.at.forEach((a, i) => { if (q.on[i] < 0 && a.distanceToSquared(p) < r * r) { q.on[i] = 0; q.left--; q.hot = true; this.onLamp(q, i, a); } }); }
  /** A light that matters to what is near it. baked: the walls know it already. */
  glow(x: number, y: number, z: number, r: number, k: number, c: Color, eye: Vector3, baked = false) { const d = ((x - eye.x) ** 2 + (y - eye.y) ** 2 + (z - eye.z) ** 2 + 60) / k; if (d > 9000) return; const o = this.pts; let q = o[this.n]; if (!q) o[this.n] = q = { d, x, y, z, r, k, c }; else { q.d = d; q.x = x; q.y = y; q.z = z; q.k = k; q.c = c; } q.r = baked ? -r : r; this.n++; }
  draw(t: number, eye: Vector3) {
    const f = this.fire, on = this.sight.on;
    for (const h of this.great) { if (h.b >= 0 && !on[h.b]) continue; const d = h.at.distanceTo(eye), g = h.big, s = 0.88 + 0.12 * Math.sin(t * 3.7 + h.i * 5) * Math.sin(t * 2.3 + h.i);
      if (h.lit) { const up = 1 + 2.2 * Math.exp(-h.t * 1.7), w = Math.min(1, h.t * 3); f.put(h.at, 3.4 * g * up, h.c, 2.6 * s * w, 0); P.copy(h.at).x += 1.3 * g; f.put(P, 2.3 * g * up, h.c, 2.0 * s * w, 0); P.copy(h.at).x -= 1.2 * g; P.z += 0.8 * g; f.put(P, 2.5 * g * up, h.c, 2.0 * s * w, 0); f.put(P.copy(h.at), 17 * g * up, h.c, 0.13 * s * w); this.glow(h.at.x, h.at.y + 1.5, h.at.z, 110, 300 * s * up * g, h.c, eye, true);
        for (let i = 0; i < 12; i++) { const a = i * 2.4 + t * 0.7, u = (i * 0.37 + t * 0.23) % 1; P.set(h.at.x + Math.cos(a) * (0.6 + 2.2 * u) * g, h.at.y + (1 + u * 13) * g, h.at.z + Math.sin(a) * (0.6 + 2.2 * u) * g); f.put(P, 0.12 * g, h.c, 5 * (1 - u)); }
        // The first moment: a ball of sparks thrown out in all directions
        if (h.t < 2.6) { const u = h.t / 2.6, e = 1 - (1 - u) ** 3; for (let i = 0; i < 150; i++) { const y = 1 - (2 * (i + 0.5)) / 150, q = Math.sqrt(1 - y * y), a = i * 2.39996, l = (14 + 34 * ((i * 0.618) % 1)) * e * g; P.set(h.at.x + Math.cos(a) * q * l, h.at.y + y * l + 6 * u - 16 * u * u, h.at.z + Math.sin(a) * q * l); f.put(P, 0.16 + 0.12 * ((i * 0.37) % 1), i % 3 ? h.c : GOLD, 9 * (1 - u) ** 1.5); } f.put(h.at, 60 * g * (0.4 + e), h.c, 0.5 * (1 - u) ** 2); } }
      else if (d < 900) { // still asleep: an ember that breathes, and sparks that rise from it
        const b = 0.6 + 0.4 * Math.sin(t * 1.9 + h.i); f.put(h.at, 1.1 * g, GOLD, 2.2 * b); f.put(h.at, 0.35 * g, GOLD, 10 * b); f.put(h.at, 8 * g, EMBER, 0.10 * b); for (let i = 0; i < 14; i++) { const a = i * 2.4 + t * (0.4 + 0.05 * i), u = (i * 0.61 + t * 0.12) % 1, r = (0.8 + 2.6 * u) * g; P.set(h.at.x + Math.cos(a) * r, h.at.y + u * 16 * g, h.at.z + Math.sin(a) * r); f.put(P, 0.15 * g, GOLD, 4 * (1 - u) * Math.min(1, u * 6)); } this.glow(h.at.x, h.at.y + 1, h.at.z, 60, 70 * b, GOLD, eye); } }
    for (const r of this.rows) { if (r.mid.distanceTo(eye) > r.r + 520) continue; for (let i = 0; i < r.at.length; i++) { if (r.b[i] >= 0 && !on[r.b[i]]) continue; const p = r.at[i], d2 = p.distanceToSquared(eye); if (d2 > 2.6e5) continue; const o = r.on[i], w = 0.86 + 0.14 * Math.sin(t * 5 + i * 9.1) * Math.sin(t * 3.1 + i);
        if (o >= 0) { const up = 1 + 1.6 * Math.exp(-o * 3); f.put(p, 0.75 * r.size * up, r.c, 2.0 * w, 0); f.put(p, 3.4 * r.size * up, r.c, 0.17 * w * up); if (p.y < WATER + 30 && eye.y > WATER && d2 < 9e4) { P.copy(p).setY(2 * WATER - p.y); f.put(P, 0.9 * r.size, r.c, 0.5 * w, 0); } if (d2 < 2.5e4) this.glow(p.x, p.y, p.z, 34, 34 * w * r.size * up, r.c, eye); if (o < 0.8) for (let k = 0; k < 8; k++) { const a = k * 2.4 + i, u = o / 0.8; P.set(p.x + Math.cos(a) * 3 * u, p.y + 2.5 * u + (k % 3) * u, p.z + Math.sin(a) * 3 * u); f.put(P, 0.09, r.c, 6 * (1 - u)); } }
        else if (d2 < 4e4) f.put(p, 0.16, EMBER, 1.6 * w * (1 - d2 / 4e4)); } }
  }
  /** The fires of the walls. */
  embers(t: number, eye: Vector3) {
    const f = this.fire, z = this.zones; z.each(eye, this.sight.on, 620, (e, k, d) => { const c = z.col[e.zone], i = (e as any).i as number, w = 0.85 + 0.15 * Math.sin(t * 6.1 + i * 7.7) * Math.sin(t * 3.7 + i * 2.1), s = (e as any).up as number ?? 9; (e as any).up = s < 9 ? s + 0.016 : k > 0.5 && z.on[i] === 1 ? ((z.on[i] = 2), 0) : 9; const up = 1 + (s < 9 ? 1.8 * Math.exp(-s * 2.2) : 0), g = Math.min(2.4, 0.55 + 0.012 * e.s);
      if (e.kind === 3) { P.set(e.x, e.y, e.z); f.put(P, 7 * g, c, 0.06 * k * w); } else if (e.kind !== 2) { P.set(e.x, e.y, e.z); f.put(P, 1.7 * g * up, c, 1.9 * w * Math.min(1, k), 0); if (d > 60) f.put(P, 5.5 * g * up, c, 0.10 * w * k); }
      if (d < 130 && e.kind !== 2) this.glow(e.x, e.y, e.z, 52, 60 * g * w * k * up, c, eye, true); void Q; });
  }
  /** The brightest eight as seen from here light what is near. */
  shine() { const a = this.pts, n = this.n; UU.uPtN.value = Math.min(PTS, n); for (let i = 0; i < PTS; i++) { let b = -1; for (let j = i; j < n; j++) if (b < 0 || a[j].d < a[b].d) b = j; const p = UU.uPt.value[i], c = UU.uPtC.value[i]; if (b < 0) { p.set(0, -9999, 0, 1); c.set(0, 0, 0); continue; } const q = a[b]; a[b] = a[i]; a[i] = q; p.set(q.x, q.y, q.z, q.r); const e = Math.min(1, Math.max(0, (9000 - q.d) / 2500)); c.set(q.c.r, q.c.g, q.c.b).multiplyScalar(q.k * e); } this.n = 0; }
}
export const reach = (i: number) => ROOMS[i].r;
