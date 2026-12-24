import { Color, Vector3 } from 'three';
import { ARMY, BED, BELLS, CHILD, DRAGONS, FACES, FIRE, GATE, GOLD, HALL, RIFT, STARS, TREE, WATER } from '../world/plan';
import type { Crowd } from '../world/props';
import type { Hollow } from './hollow';

const v = (x: number, y: number, z: number) => new Vector3(x, y, z), WARM = new Color(1, 0.56, 0.22), GREEN = new Color(0.38, 1, 0.62), BLUE = new Color(0.45, 0.78, 1), tau = Math.PI * 2;
/** What a room does when its great lamp catches. Every one of them has something else to say. */
export function stir(h: Hollow, i: number) {
  const s = h.spirits, t = h.things, at = h.hearts.great[i].at, c = h.zones.col[i];
  if (i === HALL) for (const q of [-1, 1]) {
    // Down the great stairs, over the bridge, to the gate of heaven; and round the roofs, up into the shaft the light falls through
    const p = [at.clone(), v(q * 14, 112, -26), v(q * 11, 78, 26), v(q * 11, 52, 74)]; for (let z = 105; z < 640; z += 26) p.push(v(q * 9.5, Math.max(t.floor(q * 9.5, z, 40), WATER) + 6.5, z)); s.fly(p, { v: 62, c: WARM, wait: 0.5 });
    const r: Vector3[] = [at.clone()]; for (let k = 0; k <= 26; k++) { const a = q * (0.2 + k * 0.42), m = k < 18 ? 1 : 1 - (k - 18) / 11; r.push(v(Math.sin(a) * 92 * m, 122 + k * 5.5, -92 + Math.cos(a) * 74 * m)); } s.fly(r, { v: 80, c: WARM, wait: 0.9, size: 1.25 });
  }
  if (i === ARMY) { for (const [x, y, w] of [[8.8, 6, 0.3], [40, 9, 0.8], [74, 9, 1.2], [140, 10, 1.7]]) for (const q of [-1, 1]) { const p = [at.clone(), v(q * x * 0.6, at.y + 6, 1058)]; for (let z = 1036; z > 738; z -= 24) p.push(v(q * x, t.floor(q * x, z, -20) + y, z)); s.fly(p, { v: 52, c: WARM, wait: w }); } }
  if (i === GOLD) h.hoard.burst();
  if (i === BELLS) h.crystals.sing(at);
  if (i === CHILD) h.beats = 4;
  if (i === TREE) for (let k = 0; k < 5; k++) for (const q of [-1, 1]) {
    // One up and one down along every bough, and the lamps in the leaves catch as they pass
    const p = [at.clone()]; for (let j = 5; q > 0 ? j <= 9.6 : j >= -0.4; j += q * 0.25) { const a = k * 1.25664 - j * 0.7, r = (52 - 3 * j) * (j > 8.4 ? Math.max(0.15, 1 - (j - 8.4)) : 1) + 2; p.push(v(640 + Math.cos(a) * r, -375 + 62 * j + 34, -470 - Math.sin(a) * r)); } s.fly(p, { v: 48, c: k % 2 ? WARM : GREEN, wait: 0.4 + k * 0.22, size: 1.2 });
  }
  if (i === RIFT) { let n = 0; for (const p of t.chains) { if (n >= 13 || p.length < 26 || p[0].y < -560) continue; n++; const q = p.filter((_, k) => k % 3 === 1).map((o) => o.clone().setY(o.y - 1)); if (q[0].distanceTo(at) > q[q.length - 1].distanceTo(at)) q.reverse(); s.fly(q, { v: 34, c: WARM, wait: 0.4 + q[0].distanceTo(at) / 95 }); } }
  if (i === FIRE) h.lava.erupt();
  if (i === DRAGONS) { h.nine.wake(); for (const q of [-1, 1]) { const p = [at.clone()]; for (let k = 0; k <= 24; k++) { const a = q * (0.3 + (k / 24) * tau * 0.52); p.push(v(-770 + Math.sin(a) * 88, -416 + k * 0.6, -430 + Math.cos(a) * 88)); } s.fly(p, { v: 60, c: GREEN, wait: 0.5 }); } }
  if (i === STARS) { h.glow.wake.value.set(at.x, at.y, at.z, 0); h.hearts.call(at, 55); for (let k = 0; k < 14; k++) { const a = (k / 14) * tau, x = Math.sin(a), z = Math.cos(a), p = [at.clone()]; for (let j = 1; j <= 7; j++) { const u = j / 7; p.push(v(at.x + x * (30 + 85 * Math.sin(u * 2.4)), WATER + 6 + 172 * u * u, at.z + z * (30 + 85 * Math.sin(u * 2.4)))); } s.fly(p, { v: 50 + (k % 3) * 9, c: k % 2 ? GREEN : BLUE, wait: 0.5 + (k % 5) * 0.35 }); } }
  if (i === FACES) t.rings.forEach((ring, r) => { if (ring.length < 6) return; const k0 = (r * 5) % ring.length, half = Math.ceil(ring.length / 2); for (const q of [-1, 1]) { const p = [at.clone()]; for (let k = 0; k <= half; k++) { const o = ring[(k0 + q * k + ring.length * 4) % ring.length]; p.push(v(o.x + (-570 - o.x) * 0.06, o.y + 3.5, o.z + (700 - o.z) * 0.06)); } s.fly(p, { v: 58, c: WARM, wait: 0.4 + Math.abs(r - 3) * 0.35 }); } });
  if (i === BED) for (const q of [-1, 1]) { const p = [at.clone()]; for (let z = -752; z > GATE.z + 30; z -= 22) { const k = (z + 752) / (GATE.z + 40 + 752); p.push(v(16 * (1 - k) + q * (26 + 6 * k), t.floor(16 * (1 - k) + q * (26 + 6 * k), z, -640) + 9, z)); } p.push(v(q * 20, GATE.y + 60, GATE.z + 24)); s.fly(p, { v: 46, c: WARM, wait: 0.5 }); }
  void c;
}

/** Bells and lanterns that swing when the bird brushes past. */
export class Swing {
  private a: { i: number; k: number }[] = []; private p = new Vector3(); private near: number[][] = []; private t = 0;
  constructor(private c: Crowd, private reach: number, private lit: boolean, private ring?: (p: Vector3, k: number) => void) {}
  update(dt: number, bird: Vector3, speed: number) {
    const c = this.c; this.t -= dt; if (this.t < 0) { this.t = 0.25; this.near = []; for (let i = 0; i < c.size; i++) { const d = c.pos(i, this.p).distanceTo(bird); if (d < 45) this.near.push([i, d]); } }
    for (const [i] of this.near) if (c.pos(i, this.p).distanceTo(bird) < this.reach && speed > 4) { const k = Math.min(1, 0.3 + speed / 45), o = this.a.find((q) => q.i === i); if (o) { if (o.k < k * 0.5) this.ring?.(this.p, k); o.k = Math.max(o.k, k); } else { this.a.push({ i, k }); this.ring?.(this.p, k); } }
    if (!this.a.length) return; for (let j = this.a.length - 1; j >= 0; j--) { const o = this.a[j]; o.k *= Math.exp(-0.75 * dt); const on = this.lit ? Math.min(1, c.get(o.i)) : 1; if (o.k < 0.02) { c.set(o.i, on); this.a.splice(j, 1); } else if (!this.lit || on > 0.99) c.set(o.i, 1 + o.k); } c.soon();
  }
}
