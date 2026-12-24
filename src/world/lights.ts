import { Color, Vector3 } from 'three';
import type { Fire } from './fire';
import type { Hit } from './hit';
import type { Nav } from './nav';
import { Path } from './path';
import { inMoat, SITES, WATER } from './plan';
import { PTS, UU } from './under';

const GOLD = new Color(1, 0.56, 0.20), EMBER = new Color(1, 0.47, 0.15), P = new Vector3(), Q = new Vector3();
export interface Light { i: number; great: boolean; at: Vector3; state: 'free' | 'held' | 'gone' | 'home'; t: number; ph: number; p: Vector3; home: Vector3; from: Vector3 }
interface Comet { l: Light; path: Path; s: number; v: number; long: number }
/** Everything here that shines and wants to go home. */
export class Lights {
  all: Light[] = []; great: Light[] = []; small: Light[] = []; private comets: Comet[] = []; private pts: { d: number; x: number; y: number; z: number; r: number; k: number; c: Color }[] = []; private n = 0;
  /** Someone picked one up; one has come home. */
  onTake: (l: Light) => void = () => {}; onHome: (l: Light) => void = () => {};
  constructor(private fire: Fire, private nav: Nav, bowls: Record<string, Vector3>, hit: Hit) {
    SITES.forEach((s, i) => { const at = bowls[s.name]; this.great.push({ i, great: true, at: at.clone(), state: 'free', t: 0, ph: i * 2.3, p: at.clone(), home: new Vector3(0, 90, -70), from: new Vector3() }); });
    // Crumbs of light along every way, none twice
    const spots: Vector3[] = []; const put = (p: Vector3) => { if (spots.some((q) => q.distanceTo(p) < 34) || this.great.some((g) => g.at.distanceTo(p) < 20)) return; const n = hit.near(p, 5, Q); if (n < 5 && Q.lengthSq() > 1e-9) { const o = p.clone(); p.addScaledVector(Q.normalize(), 5 - n); if (!nav.see(o, p)) p.copy(o); } if (hit.near(p, 2.4) < 2.3 || (inMoat(p.x, p.z) && p.y < WATER + 3)) return; spots.push(p); };
    for (const p of [[57, 118, 4], [-52, 122, -8], [0, 104, 44], [-96, 88, 20], [98, 84, 26], [0, 172, -74], [0, 44, 96], [60, 20, 150], [-60, 16, 150]] as const) put(new Vector3(...p)); let turn = 0;
    for (const s of SITES) { if (!s.way.length) continue; const way = nav.route(new Vector3(0, 60, 160), bowls[s.name]).p, path = new Path([new Vector3(0, 60, 160), ...s.way.map((p) => new Vector3(...p)), bowls[s.name].clone()]); void way; const n = Math.floor(path.length / 50); for (let k = 1; k < n; k++) { const p = path.at((k / n) * path.length, new Vector3()); turn += 2.4; p.x += Math.cos(turn) * 6; p.y += Math.sin(turn * 1.7) * 4; p.z += Math.sin(turn) * 6; put(p); } }
    const homes = Lights.lanterns(hit); spots.slice(0, homes.length).forEach((at, i) => this.small.push({ i, great: false, at, state: 'free', t: 0, ph: i * 1.7, p: at.clone(), home: homes[i], from: new Vector3() })); this.all = [...this.great, ...this.small];
  }
  /** Where lamps once stood: down the stairs, over the bridge, along the road, round the terraces. */
  private static lanterns(hit: Hit) { const o: Vector3[] = []; const put = (x: number, z: number, from: number, max = 160) => { const d = hit.ray(P.set(x, from, z), Q.set(0, -1, 0), max); if (d < max) o.push(new Vector3(x, from - d + 2.6, z)); }; for (let i = 0; i < 7; i++) for (const q of [-1, 1]) put(q * 15, 30 + i * 21, 150 - i * 14, 220); for (let i = 0; i < 6; i++) for (const q of [-1, 1]) put(q * (32 + i * 17), 2 + (i % 2) * 6, 150, 200); for (let z = 196; z < 600; z += 17.5) for (const q of [-1, 1]) put(q * 11.5, z, -10, 60); return o; }
  get left() { return this.great.filter((l) => l.state === 'free').length; }
  get count() { return this.all.filter((l) => l.state === 'home').length; }
  /** Sends a light on its way home, along the open air. */
  private send(l: Light, target: Vector3, dt0 = 0) { const r = this.nav.route(l.p, target).p; if (r.length === 2) r.splice(1, 0, r[0].clone().lerp(r[1], 0.5).add(Q.set(0, 14, 0))); l.state = 'gone'; this.comets.push({ l, path: new Path(r, 20), s: dt0, v: 16, long: l.great ? 46 : 20 }); }
  /** At once at home, without a flight (a journey taken up again). */
  settle(l: Light) { l.state = 'home'; l.p.copy(l.home); }
  reset() { this.comets = []; for (const l of this.all) { l.state = 'free'; l.t = 0; l.p.copy(l.at); } }
  /** The next light one has not found, by the length of the way there. */
  nearest(from: Vector3) { let best: { l: Light; p: Vector3[]; d: number } | null = null; for (const l of this.great) { if (l.state !== 'free') continue; const r = this.nav.route(from, l.at); if (!best || r.d < best.d) best = { l, p: r.p, d: r.d }; } return best; }
  update(dt: number, t: number, bird: Vector3 | null) {
    if (bird) for (const l of this.all) {
      if (l.state === 'free') { const d = l.p.distanceTo(bird), near = l.great ? 27 : 23; if (d < near) { const k = (1 - d / near) * (l.great ? 1.3 : 2.4) * dt; l.p.lerp(bird, Math.min(0.3, k * 2)); } else if (d < 200) { P.copy(l.at); if (!l.great) P.y += 0.9 * Math.sin(t * 0.8 + l.ph); l.p.lerp(P, 1 - Math.exp(-1.6 * dt)); } if (d < (l.great ? 8.5 : 6)) { l.state = 'held'; l.t = 0; l.from.copy(l.p).sub(bird); this.onTake(l); } }
      else if (l.state === 'held') { l.t += dt; const T = l.great ? 1.9 : 1.05, k = l.t / T, a = l.ph + l.t * (6 + 5 * k), r = 1.6 + 1.5 * Math.sin(Math.min(1, k) * Math.PI); P.set(Math.cos(a) * r, 0.5 + 1.1 * Math.sin(a * 0.7), Math.sin(a) * r); P.lerp(l.from, Math.max(0, 1 - k * 3.4) ** 2); l.p.copy(bird).add(P); if (k >= 1) this.send(l, l.home); }
    }
    for (let i = this.comets.length - 1; i >= 0; i--) { const c = this.comets[i]; c.v = Math.min(c.l.great ? 420 : 300, c.v + dt * (60 + c.v * 1.5)); c.s += c.v * dt; c.path.at(Math.min(c.s, c.path.length), c.l.p); if (c.s >= c.path.length) { this.comets.splice(i, 1); c.l.state = 'home'; c.l.p.copy(c.l.home); this.onHome(c.l); } }
  }
  /** Sends one home at once and quickly (while the eye is already at the palace). */
  hurry(l: Light, from: Vector3) { this.comets = this.comets.filter((c) => c.l !== l); l.p.copy(from); const mid = from.clone().lerp(l.home, 0.55); mid.y += 26; l.state = 'gone'; this.comets.push({ l, path: new Path([from.clone(), mid, l.home.clone()], 20), s: 0, v: 70, long: 46 }); }
  glow(x: number, y: number, z: number, r: number, k: number, c: Color, eye: Vector3) { const d = ((x - eye.x) ** 2 + (y - eye.y) ** 2 + (z - eye.z) ** 2 + 60) / k; if (d > 9000) return; const o = this.pts; let q = o[this.n]; if (!q) o[this.n] = q = { d, x, y, z, r, k, c }; else { q.d = d; q.x = x; q.y = y; q.z = z; q.r = r; q.k = k; q.c = c; } this.n++; }
  draw(t: number, eye: Vector3) {
    const f = this.fire; for (const l of this.all) { const d2 = l.p.distanceToSquared(eye); if (l.state === 'home') { if (l.great || d2 > 1.4e6) continue; const w = 0.86 + 0.14 * Math.sin(t * 5 + l.ph * 9) * Math.sin(t * 3.1 + l.ph); f.put(l.p, 2.0, EMBER, 1.25 * w, 0); if (d2 < 1.6e5) f.put(l.p, 6.5, EMBER, 0.10 * w); if (l.p.y < WATER + 40 && eye.y > WATER && inMoat(l.p.x, l.p.z)) { P.copy(l.p); P.y = 2 * WATER - P.y; f.put(P, 2.4, EMBER, 0.4 * w); } if (d2 < 3e4) this.glow(l.p.x, l.p.y, l.p.z, 46, 70 * w, EMBER, eye); continue; }
      if (d2 > 1.2e6) continue; const s = 0.88 + 0.12 * Math.sin(t * 3.7 + l.ph * 5), hot = l.state === 'free' ? 1 : 1.6;
      if (l.great) { f.put(l.p, 3.0, GOLD, 2.0 * s * hot, l.state === 'free' ? 0 : 1); f.put(l.p, 11, GOLD, 0.16 * s * hot); f.put(l.p, 0.55, GOLD, 9 * hot); if (l.state === 'free') for (let i = 0; i < 9; i++) { const a = i * 2.4 + t * (0.5 + 0.06 * i), r = 1.4 + 2.2 * ((i * 0.37 + t * 0.11) % 1), h = ((i * 0.61 + t * 0.16) % 1) * 5.5 - 0.8; P.set(l.p.x + Math.cos(a) * r, l.p.y + h, l.p.z + Math.sin(a) * r); f.put(P, 0.14, GOLD, 3 * (1 - Math.abs(h - 2) / 3.6)); } this.glow(l.p.x, l.p.y, l.p.z, 90, 300 * s * hot, GOLD, eye); }
      else { f.put(l.p, 0.95, EMBER, 1.7 * s * hot); f.put(l.p, 0.26, GOLD, 9 * s * hot); f.put(l.p, 4.2, EMBER, 0.10 * s * hot); this.glow(l.p.x, l.p.y, l.p.z, 30, 34 * s * hot, EMBER, eye); } }
    for (const c of this.comets) for (let i = 0; i < 16; i++) { const s = Math.min(c.s, c.path.length) - (i / 16) * c.long * Math.min(1, c.s / 30); if (s < 0) break; c.path.at(s, P); const k = (1 - i / 16) ** 1.6; f.put(P, (c.l.great ? 1.6 : 0.8) * (0.35 + 0.65 * k), GOLD, 3.2 * k); }
  }
  /** The brightest eight as seen from here light the walls. */
  shine() { const a = this.pts, n = this.n; UU.uPtN.value = Math.min(PTS, n); for (let i = 0; i < PTS; i++) { let b = -1; for (let j = i; j < n; j++) if (b < 0 || a[j].d < a[b].d) b = j; const p = UU.uPt.value[i], c = UU.uPtC.value[i]; if (b < 0) { p.set(0, -9999, 0, 1); c.set(0, 0, 0); continue; } const q = a[b]; a[b] = a[i]; a[i] = q; p.set(q.x, q.y, q.z, q.r); const e = Math.min(1, Math.max(0, (9000 - q.d) / 2500)); c.set(q.c.r, q.c.g, q.c.b).multiplyScalar(q.k * e); } this.n = 0; }
}
