import { Vector3 } from 'three';
import { DEEP_Y, GATE_X, HALL_FLOOR, HORNS, ICE, riftZ, S, STAGES } from '../world/places';
import type { World } from '../world/world';

const V = (x: number, y: number, z: number) => new Vector3(x, y, z);
/** Open places from which other open places can be seen: over the passes, over the roofs, down the well, along the rift. */
const places = () => {
  const out: Vector3[] = [], a = HORNS.map((h) => Math.atan2(h.x, -h.z)).sort((p, q) => p - q);
  a.forEach((q, i) => { const n = i + 1 < a.length ? a[i + 1] : a[0] + Math.PI * 2, m = (q + n) / 2; for (const [d, y] of [[330, 400], [560, 470], [820, 470]]) out.push(V(Math.sin(m) * d, y, -Math.cos(m) * d)); });
  for (const s of STAGES) if (s.id !== 'main') out.push(V(s.x, 325, s.z), V(s.x * 0.62, 268, s.z * 0.62));
  out.push(V(0, 380, 0), V(0, 250, 130), V(0, HALL_FLOOR + 9, 96), V(0, HALL_FLOOR + 9, 62), V(0, HALL_FLOOR + 8, 34), V(0, HALL_FLOOR + 6, 6), V(0, 200, 0), V(0, 110, 0), V(0, 20, 0), V(0, -80, 0), V(0, -178, 0), V(0, -205, 0));
  // The cavern, its two doors, and the way down
  for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2; out.push(V(Math.sin(t) * 250, -330, Math.cos(t) * 230)); }
  out.push(V(0, -330, 90), V(-90, -298, -300), V(-90, -300, -365), V(90, -298, -300), V(90, -300, -365), V(90, -300, -404), V(0, -350, -110), V(60, -380, -60), V(60, -440, riftZ(60)), V(60, -520, riftZ(60)));
  for (const [x, y] of [[80, -640], [150, -720], [240, -770], [330, -800], [420, -830], [500, -880], [560, DEEP_Y + 40], [GATE_X - 60, DEEP_Y + 26]]) out.push(V(x, y, riftZ(x)));
  // Down the glacier, through the hall in the ice, along the gallery
  const g = S.glacier; out.push(V(g[0] - 60, 280, g[1] + 50), V(g[0] - 40, 200, g[1] + 34), V(g[0] - 12, 104, g[1] + 14), V(g[0] + 24, 62, g[1] - 18), V(ICE.x - 60, 40, ICE.z + 52), V(ICE.x, 44, ICE.z), V(ICE.x + 84, 6, ICE.z - 34), V(-520, -34, 160), V(-468, -96, 96), V(-436, -170, 20), V(-392, -224, -20), V(-300, -260, -20));
  // The painted grotto
  const q = S.grotto; out.push(V(q[0] + 6, 58, q[1] - 30), V(q[0], 60, q[1]), V(q[0] + 4, 60, q[1] + 30), V(q[0] + 8, 66, q[1] + 58), V(q[0] + 8, 210, q[1] + 90));
  return out;
};
const FAR = 620;

/** Knows how to get from anywhere to where the story wants the falcon, and names only places that can be flown to in a straight line. */
export class Guide {
  /** The next place to fly to. Moves; null when nothing is wanted. */
  way: Vector3 | null = null;
  /** How far it still is, by the way that can be flown. */
  left = 0;
  private goal: Vector3 | null = null; private at = V(0, 0, 0); private wait = 0;
  private n = places(); private link: number[][] = this.n.map(() => []); private job = 0; private cost: number[] = [];
  private from: number[] = []; private old = V(0, 0, 0);
  constructor(private world: World) {}

  /** Is the straight line free? */
  clear(a: Vector3, b: Vector3, room = 1.3, end = 5) {
    const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, L = Math.hypot(x, y, z), e = L - end;
    for (let s = 1.5, i = 0; s < e && i < 700; i++) { const d = this.world.reach(a.x + (x * s) / L, a.y + (y * s) / L, a.z + (z * s) / L); if (d < room) return false; s += Math.max(0.7, d * 0.72); }
    return true;
  }
  aim(p: Vector3 | null) {
    if (!p) { this.goal = this.way = null; this.left = 0; return; }
    if (this.goal && this.old.equals(p)) return;
    this.goal = p; this.old.copy(p); this.from = []; this.wait = 0; this.solve();
  }
  /** From every place, the way still to go. */
  private solve() {
    const N = this.n, g = this.goal; if (!g) return;
    if (!this.from.length) this.from = N.map((q) => { const d = q.distanceTo(g); return d < FAR && this.clear(q, g, 1.6, 7) ? d : Infinity; });
    const c = (this.cost = this.from.slice()), done = N.map(() => false);
    for (;;) { let k = -1; for (let i = 0; i < N.length; i++) if (!done[i] && c[i] < Infinity && (k < 0 || c[i] < c[k])) k = i; if (k < 0) break; done[k] = true; for (let i = 0; i < N.length; i++) { const d = this.link[k][i]; if (d && c[k] + d < c[i]) c[i] = c[k] + d; } }
  }
  /** Which places see each other: worked out a little at a time. */
  private learn(ms: number) {
    const N = this.n, m = N.length, end = m * m; if (this.job >= end) return; const t = performance.now();
    while (this.job < end && performance.now() - t < ms) { const i = Math.floor(this.job / m), j = this.job % m; this.job++; if (j <= i) continue; const d = N[i].distanceTo(N[j]); if (d < FAR && this.clear(N[i], N[j], 1.6, 0)) this.link[i][j] = this.link[j][i] = d; }
    if (this.job >= end) { this.solve(); this.wait = 0; }
  }
  update(dt: number, me: Vector3, busy: boolean) {
    if (this.world.elsewhere) { if (this.goal) { this.way = this.at.copy(this.goal); this.left = me.distanceTo(this.goal); } return; }
    this.learn(busy ? 1.2 : 8); if (!this.goal || (this.wait -= dt) > 0) return; this.wait = 0.3;
    const g = this.goal, direct = me.distanceTo(g);
    if (this.job < this.n.length ** 2 || direct < 9 || (direct < 900 && this.clear(me, g))) { this.way = this.at.copy(g); this.left = direct; return; }
    const l: { i: number; d: number; k: number }[] = []; this.n.forEach((q, i) => { if (this.cost[i] === Infinity) return; const d = q.distanceTo(me); if (d > 6 && d < 1100) l.push({ i, d, k: d * 0.96 + this.cost[i] }); }); l.sort((a, b) => a.k - b.k);
    for (let i = 0; i < l.length && i < 26; i++) if (this.clear(me, this.n[l[i].i])) { this.way = this.at.copy(this.n[l[i].i]); this.left = l[i].d + this.cost[l[i].i]; return; }
    // Nothing in sight: up, out of the trees and the rocks, else towards the nearest place that is known
    const up = V(me.x, me.y + 70, me.z); if (me.y < 640 && this.clear(me, up, 1, 0)) { this.way = this.at.copy(up); return; }
    if (l.length) { l.sort((a, b) => a.d - b.d); this.way = this.at.copy(this.n[l[0].i]); this.left = l[0].d + this.cost[l[0].i]; } else { this.way = this.at.copy(g); this.left = direct; }
  }
}
