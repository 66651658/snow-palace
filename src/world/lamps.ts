import { Color, Matrix4, Vector3 } from 'three';
import type { Hearts, Row } from './hearts';
import { ARMY, BED, DRAGONS, FACES, GATE, STARS, TREE, WATER, WAYS } from './plan';
import type { Crowd } from './props';
import { mat, type Things } from './things';
import type { Water } from './water';

const P = new Vector3(), V = new Vector3(), D = new Vector3(), WARM = new Color(1, 0.50, 0.19), RED = new Color(1, 0.38, 0.14), GREEN = new Color(0.35, 1, 0.55), tau = Math.PI * 2;
type Kind = 'toro' | 'lantern' | 'lotus';
/** Strings of little lamps all through the mountain: one is lit by flying past, and the fire runs on along the string by itself. */
export class Lamps {
  private m: Record<Kind, Matrix4[]> = { toro: [], lantern: [], lotus: [] }; private crowd!: Record<Kind, Crowd>; private of = new Map<Row, { kind: Kind | null; from: number }>();
  constructor(private t: Things, private h: Hearts, water: Water) {
    const hit = t.hit, up = (x: number, y: number, z: number, max = 60) => { const d = hit.ray(V.set(x, y, z), D.set(0, 1, 0), max); return d < max - 1 ? y + d : NaN; };
    // Red lanterns under the eaves of the palace: the great hall first, right below the place where the bird sat
    const eave = (xs: number[], z: number, y0: number, s = 1.15) => this.hang(xs.map((x) => { const y = up(x, y0, z); return Number.isNaN(y) ? null : new Vector3(x, y - 1.8 * s, z); }), s, RED); const span = (a: number, n: number) => Array.from({ length: n }, (_, i) => -a + (2 * a * i) / (n - 1));
    eave(span(50, 13), -64.6, 112, 1.5); eave(span(40, 11), 3.5, 55, 1.3); eave(span(30, 9), 77, 42, 1.3); for (const q of [-1, 1]) eave([44, 48, 52, 56, 60].map((x) => q * x), 82, 30, 1.0);
    // Stone lanterns along the way of the gods: over the bridge, up the stairs, to the doors
    for (const q of [-1, 1]) { const p: Vector3[] = []; for (let z = 590; z > 100; z -= 15) { let best = NaN; for (const x of [7.4, 9.5, 11.5]) { const y = t.floor(q * x, z, 40); if (y > WATER + 6 && y < 32) { best = x; break; } } if (!Number.isNaN(best)) p.push(new Vector3(q * best, t.floor(q * best, z, 40), z)); } this.stand(p, 1.35, WARM); }
    for (const [z, y0, lo, hi, n] of [[-47.5, 108, 98, 102, 7], [24.5, 60, 37, 43, 6]]) for (const q of [-1, 1]) this.stand(Array.from({ length: n }, (_, i) => { const x = q * (13 + i * 7.5); return new Vector3(x, t.floor(x, z, y0), z); }).filter((p) => p.y > lo && p.y < hi), 1.2, WARM);
    // Between the ranks of the army
    for (const q of [-1, 1]) { const p: Vector3[] = []; for (let z = 742; z < 1044; z += 13) { const y = t.floor(q * 8.8, z, -20); if (y > -90 && y < -30) p.push(new Vector3(q * 8.8, y, z)); } this.stand(p, 1.7, WARM); } void ARMY;
    // Lotus lamps on the moat, and all the way down the hidden river to the gold
    for (const q of [-1, 1]) { const p: Vector3[] = []; for (let a = 7; a < 128; a += 3.1) { const t0 = (a * Math.PI) / 180, k = 0.885 + 0.02 * Math.sin(a * 0.9), x = q * Math.sin(t0) * 282 * k, z = 46 + Math.cos(t0) * 318 * k; if (water.at(x, z) && hit.ray(V.set(x, WATER + 20, z), D.set(0, -1, 0), 19) > 18) p.push(new Vector3(x, WATER, z)); } this.float(p, 1.9, WARM); }
    { const w = WAYS[2].p, p: Vector3[] = []; let l = 0; for (let i = 1; i < w.length; i++) { l += Math.hypot(w[i][0] - w[i - 1][0], w[i][2] - w[i - 1][2]); if (l < 11) continue; l = 0; const x = w[i][0] + 5 * Math.sin(i * 1.7), z = w[i][2] + 5 * Math.cos(i * 2.3); if (water.at(x, z)) p.push(new Vector3(x, WATER, z)); } this.float(p, 1.9, WARM); }
    { const p: Vector3[] = []; for (let i = 0; i < 90; i++) { const a = i * 0.42, r = 26 + i * 1.5, x = -850 + Math.sin(a) * r, z = 150 + Math.cos(a) * r; if (water.at(x, z)) p.push(new Vector3(x, WATER, z)); } this.float(p, 1.9, GREEN); } void STARS;
    // Fruit of the bronze tree: they climb with its boughs
    { const p: Vector3[] = []; for (let i = 0; i < 9; i++) for (let k = 0; k < 5; k++) { const a = k * 1.25664 - i * 0.7, r = 52 - 3 * i; P.set(640 + Math.cos(a) * r, -375 + 62 * i + 0.505 * 62, -470 - Math.sin(a) * r); if (P.distanceTo(t.hearts[TREE]) > 12) p.push(P.clone()); } this.bare(p, 1.7, WARM); }
    // Those in the niches hold a flame in their laps
    for (const ring of t.rings) this.bare(ring, 1.1, WARM); void FACES;
    // On the chains of the rift
    let n = 0; for (const c of t.chains) { if (n >= 13 || c.length < 26 || c[0].y < -560) continue; n++; const p: (Vector3 | null)[] = []; for (let i = 5; i < c.length - 4; i += 6) p.push(c[i].clone().add(D.set(0, -1.9 * 1.3 - 0.4, 0))); this.hang(p, 1.3, WARM); }
    // Round the well of the dragons, and the last way to the gate
    { const p: Vector3[] = []; for (let i = 0; i < 26; i++) { const a = (i / 26) * tau, r0 = 92, x = -770 + Math.sin(a) * r0, z = -430 + Math.cos(a) * r0, y = t.floor(x, z, -372); if (y > -432 && y < -414) p.push(new Vector3(x, y, z)); } this.stand(p, 1.7, GREEN); } void DRAGONS;
    for (const q of [-1, 1]) { const p: Vector3[] = []; for (let z = -752; z > GATE.z + 40; z -= 15) { const k = (z + 752) / (GATE.z + 40 + 752), x = 16 * (1 - k) + q * (26 + 6 * k), y = t.floor(x, z, -640); if (y > -712 && y < -640) p.push(new Vector3(x, y, z)); } this.stand(p, 1.9, WARM); } void BED;
    const look = { reach: 45, cap: 40, dust: 0.6, solid: false }; this.crowd = { toro: t.many('toro', this.m.toro, { ...look, grain: 1.6, see: 420 }), lantern: t.many('lantern', this.m.lantern, { ...look, grain: 1.6, see: 420, sway: 0.035, dust: 0 }), lotus: t.many('lotus', this.m.lotus, { ...look, grain: 1.6, see: 380, dust: 0 }) };
  }
  get lanterns() { return this.crowd.lantern; }
  private add(k: Kind | null, at: Vector3[], c: Color, s: number) { if (at.length < 3) return null; const r = this.h.row(at, c, s, k === 'lotus'); this.of.set(r, { kind: k, from: k ? this.m[k].length : 0 }); return r; }
  private stand(p: Vector3[], s: number, c: Color) { if (this.add('toro', p.map((q) => new Vector3(q.x, q.y + 2.42 * s, q.z)), c, 0.9)) for (const q of p) this.m.toro.push(mat(q.x, q.y - 0.12, q.z, s)); }
  private hang(p: (Vector3 | null)[], s: number, c: Color) { const l = p.filter((q): q is Vector3 => !!q); if (this.add('lantern', l.map((q) => q.clone()), c, 0.9)) for (const q of l) this.m.lantern.push(mat(q.x, q.y, q.z, s, q.x)); }
  private float(p: Vector3[], s: number, c: Color) { if (this.add('lotus', p.map((q) => new Vector3(q.x, q.y + 0.45 * s, q.z)), c, 0.8)) for (const q of p) this.m.lotus.push(mat(q.x, q.y - 0.02, q.z, s, q.x * 3)); }
  private bare(p: Vector3[], s: number, c: Color) { this.add(null, p, c, s); }
  /** One caught, or all of them are to look as they are now. */
  on(r: Row, i: number, v = 1) { const o = this.of.get(r); if (o?.kind) { this.crowd[o.kind].set(o.from + i, v); this.crowd[o.kind].soon(); } }
  sync() { for (const r of this.h.rows) r.on.forEach((v, i) => this.on(r, i, v >= 0 ? 1 : 0)); }
}
