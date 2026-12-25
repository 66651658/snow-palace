import { BufferGeometry, Group, Matrix4, Mesh, Quaternion, Vector3 } from 'three';
import { built } from './palace';
import { BOUGHS, CHAINS, GATE, HEART, PLACES, trunk } from './plan';
import { mat, R, rnd, type Things } from './things';

const P = new Vector3(), D = new Vector3(), S = new Vector3(), Q = new Quaternion(), UP = new Vector3(0, 1, 0), tau = Math.PI * 2;
/** A point on a bough, by how far along it (0 … 1): place, thickness, and the way it goes. */
export class Bough {
  L: number[] = [0]; constructor(public p: number[][]) { for (let i = 1; i < p.length; i++) this.L.push(this.L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2])); }
  get length() { return this.L[this.L.length - 1]; }
  /** s in metres; the thickness is given back. */
  at(s: number, o: Vector3, dir?: Vector3) { const p = this.p, L = this.L; let i = 1; while (i < p.length - 1 && L[i] < s) i++; const a = p[i - 1], b = p[i], u = Math.min(1, Math.max(0, (s - L[i - 1]) / (L[i] - L[i - 1]))); o.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u); dir?.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); return a[3] + (b[3] - a[3]) * u; }
}
export const BOUGH = BOUGHS.map((b) => new Bough(b));
/** What a bell tree is to whoever flies against it: only the trunk. */
const STEM = (() => { const v: number[] = [], k: number[] = []; for (const y of [-0.05, 0.6]) for (let i = 0; i < 6; i++) { const a = (i / 6) * tau, r = y > 0 ? 0.026 : 0.042; v.push(Math.sin(a) * r, y, Math.cos(a) * r); } for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; k.push(i, j, j + 6, i, j + 6, i + 6); } return { v: new Float32Array(v), k: new Uint32Array(k) }; })();
export interface Chain { pts: Vector3[]; s: number }
/** What men and centuries have put into the mountain. */
export class Dress {
  group = new Group(); suns: Vector3[] = []; trees: { p: Vector3; s: number }[] = []; giant = new Vector3(); giantS = 95; chains: Chain[] = []; leaves: Mesh[] = []; gateHit: [number, number] = [0, 0]; store = new Vector3(); coffins: Vector3[] = [];
  constructor(private t: Things) { this.crown(); this.wood(); this.rift(); this.gate(); this.hollow(); t.group.add(this.group); }
  /** Twigs with leaves and sun birds on everything that grows out of the crown, and the nine suns. */
  private crown() {
    const m: Matrix4[] = [], d = new Vector3(), put = (p: Vector3, x: number, z: number, s: number) => m.push(mat(p.x, p.y, p.z, s, Math.atan2(-z, x) + R(-0.25, 0.25), 0, R(-0.12, 0.1)));
    BOUGH.forEach((b, i) => { const L = b.length, great = i < 7; if (great && ![3, 4, 0, 1].includes(i)) return; const gap = great ? 46 : i > 14 ? 13 : 17; for (let s = L * (great ? 0.45 : i > 30 ? 0.15 : 0.28), k = 0; s < L - 6; s += gap * R(0.8, 1.2), k++) { const r = b.at(s, P, d), q = k % 2 ? 1 : -1, h = Math.hypot(d.x, d.z) || 1, sx = (-d.z / h) * q, sz = (d.x / h) * q; P.x += sx * r * 0.75; P.z += sz * r * 0.75; P.y += r * 0.35; put(P, d.x * 0.7 + sx, d.z * 0.7 + sz, R(24, 36) * (i > 14 ? 0.85 : 1)); } b.at(L, P, d); if (!great || i === 3 || i === 4) put(P, d.x, d.z, R(26, 34)); });
    this.t.many('spray', m, { reach: 85, mid: 230, cap: 26, see: 1500, grain: 7, dust: 0.3, solid: false, up: 0.2 });
    const f: Matrix4[] = []; [7, 8, 9, 10, 11, 12, 13, 14, 31].forEach((i, k) => { const b = BOUGH[i], r = b.at(b.length * (k === 8 ? 0.5 : 0.66), P), s = k === 8 ? 21 : 15; f.push(mat(P.x, P.y - r * 0.8 - s * 0.95, P.z, s, R(0, 6))); this.suns.push(new Vector3(P.x, P.y - r * 0.8 - s * 0.95, P.z)); }); this.t.many('fruit', f, { reach: 160, cap: 9, grain: 5, solid: false, up: 0 }, () => 0.5);
  }
  /** The forest of bronze trees with bells; in the middle one that is older than all the others. */
  private wood() {
    const t = this.t, a: Matrix4[] = [], b: Matrix4[] = [], cx = 205, cz = -455, put = (x: number, z: number, s: number) => { const y = t.floor(x, z, 640); if (y < 400 || y > 610) return false; const e = 0.12 * s; for (const [i, k] of [[e, 0], [-e, 0], [0, e], [0, -e]]) if (Math.abs(t.floor(x + i, z + k, 640) - y) > 0.16 * s) return false; const m = mat(x, y - 0.02 * s, z, s, R(0, 6)); (a.length > b.length ? b : a).push(m); this.trees.push({ p: new Vector3(x, y, z), s }); t.hit.add(STEM.v, STEM.k, m); return true; };
    for (const [x, z] of [[250, -430], [205, -455], [170, -400], [270, -490], [160, -500]]) if (put(x, z, this.giantS)) { this.giant.copy(this.trees[0].p); break; }
    for (let i = 0, n = 0; i < 1500 && n < 165; i++) { const r = 330 * Math.sqrt(rnd()), w = R(0, tau), x = cx + Math.cos(w) * r, z = cz + Math.sin(w) * r, s = R(24, 50); if (this.trees.some((q) => Math.hypot(q.p.x - x, q.p.z - z) < (q.s + s) * 0.31)) continue; if (put(x, z, s)) n++; }
    for (const [n, l] of [['belltree1', a], ['belltree2', b]] as const) t.many(n, l, { reach: 60, mid: 190, cap: 14, see: 900, grain: 6, dust: 0.6, solid: false, up: 0.5 });
  }
  /** What holds the tree down there: chains from its trunk into the walls, and others that hang across. */
  private rift() {
    const t = this.t, big: Matrix4[] = [], X = new Vector3(), up = new Vector3(), side = new Vector3(), M = new Matrix4(), bells: Matrix4[] = []; const at = (p: Vector3, d: Vector3, turn: boolean, s: number) => { up.copy(d); side.crossVectors(Math.abs(d.y) > 0.9 ? X.set(1, 0, 0) : UP, d).normalize(); X.crossVectors(d, side); if (turn) M.makeBasis(X.clone(), d.clone(), side.clone().negate()); else M.makeBasis(side.clone(), d.clone(), X.clone()); return M.clone().scale(S.set(s, s, s)).setPosition(p); };
    const c = PLACES[CHAINS].c; for (let i = 0; i < 90 && this.chains.length < 46; i++) {
      const y = i < 16 ? c[1] + 150 - i * 19 : R(-690, -1010), T = trunk(y), a = i < 16 ? i * 2.39996 : R(0, tau), d = new Vector3(Math.cos(a), R(-0.1, 0.3), Math.sin(a)).normalize(), s = i < 16 ? 6.2 : R(2.4, 3.6), from = new Vector3(T[0], y, T[2]); if (i >= 16) { from.x += Math.sin(a) * R(60, 190); from.z -= Math.cos(a) * R(60, 190); if (t.hit.near(from, 8) < 8) continue; } else from.addScaledVector(d, T[3] + 3);
      const l = t.hit.ray(from, d, 420), n = D.copy(d).negate().clone(), r = i < 16 ? 0 : t.hit.ray(from, n, 420); if (l > 415 || r > 415 || l < 50) continue; const A = from.clone().addScaledVector(d, l + 4), B = i < 16 ? from.clone().addScaledVector(d, -8) : from.clone().addScaledVector(n, r + 4), L = A.distanceTo(B), sag = L * R(0.04, 0.10), pitch = 1.3 * s, N = Math.max(8, Math.round((L * 1.02) / pitch)), pts: Vector3[] = []; for (let k = 0; k <= N; k++) { const u = k / N; pts.push(A.clone().lerp(B, u).add(X.set(0, -4 * sag * u * (1 - u), 0))); } this.chains.push({ pts, s });
      for (let k = 0; k < N; k++) big.push(at(pts[k].clone().add(pts[k + 1]).multiplyScalar(0.5), D.copy(pts[k + 1]).sub(pts[k]).normalize().clone(), k % 2 > 0, s)); if (i >= 16 && i % 3 === 0) for (let j = 0; j < 2; j++) { const p = pts[Math.floor(N * R(0.25, 0.75))]; bells.push(mat(p.x, p.y - 2.2, p.z, R(2, 4), R(0, 6))); } }
    t.many('link', big, { reach: 70, grain: 4, cap: 500, solid: false, see: 900, dust: 0.3 }); t.many('bell', bells, { reach: 60, grain: 3, cap: 8, sway: 0.05, solid: false });
  }
  private gate() {
    const t = this.t, lf = t.parts.get('leaf')!; for (let i = 0; i < 2; i++) { const m = new Mesh(lf.geo as BufferGeometry, built(lf.size, { grain: 1.6, dust: 0.4 })); m.matrixAutoUpdate = false; const [z, a] = t.lit.at(GATE.x, GATE.y + 40, GATE.z + 12); m.material.uniforms.uW.value.set(a, z, 0, 0); this.leaves.push(m); this.group.add(m); } this.open(0); t.one('frame', mat(GATE.x, GATE.y, GATE.z, 1), { dust: 0.6, grain: 1, near: 400 }); const f = t.parts.get('leaf_far')!; this.gateHit = [t.hit.size, 0]; for (const q of [-1, 1]) t.hit.add(f.pos, f.index, this.leafAt(q, 0)); this.gateHit[1] = t.hit.size;
  }
  private leafAt(q: number, k: number) { return new Matrix4().compose(P.set(GATE.x + q * 40, GATE.y, GATE.z), Q.setFromAxisAngle(UP, q * k * 1.32), S.set(-q, 1, 1)); }
  /** 0: shut, 1: wide open. */
  open(k: number) { [-1, 1].forEach((q, i) => this.leaves[i].matrix.copy(this.leafAt(q, k))); }
  /** Inside the tree: what the monkeys carried up, and the dead who hang in chains. */
  private hollow() {
    const t = this.t, loot: Matrix4[] = [], box: Matrix4[] = [], links: Matrix4[] = []; const floorIn = (y: number, a: number, k: number) => { const T = trunk(y), r = T[4] * k, x = T[0] + Math.sin(a) * r, z = T[2] + Math.cos(a) * r, f = y - t.hit.ray(P.set(x, y, z), D.set(0, -1, 0), 130); return new Vector3(x, f, z); };
    // The store: the half floor under the upper knotholes
    let best = -1; for (let i = 0; i < 24; i++) { const a = (i / 24) * tau, p = floorIn(130, a, 0.55); if (p.y > 20 && t.hit.near(P.copy(p).setY(p.y + 5), 5) >= 4 && p.y > best) { best = p.y; this.store.copy(p); } }
    if (best > 0) { loot.push(mat(this.store.x, this.store.y - 0.8, this.store.z, 9, 1)); for (let i = 0; i < 40; i++) { const a = R(0, tau), r = R(8, 26), x = this.store.x + Math.sin(a) * r, z = this.store.z + Math.cos(a) * r, y = t.floor(x, z, best + 12); if (Math.abs(y - best) < 9) loot.push(mat(x, y - 0.3, z, R(1.6, 5), R(0, 6))); } } t.many('loot', loot, { reach: 60, cap: 12, grain: 4, dust: 0.2, solid: false, see: 500 });
    // Coffins on chains, turning slowly
    for (let i = 0; i < 15; i++) { const y = -470 + i * 15.5, T = trunk(y), a = i * 2.39996, r = T[4] * R(0.42, 0.66), x = T[0] + Math.sin(a) * r, z = T[2] + Math.cos(a) * r; if (t.hit.near(P.set(x, y, z), 9) < 8) continue; const up = Math.min(90, t.hit.ray(P.set(x, y, z), UP, 90)); box.push(mat(x, y, z, 3.0, R(0, 6))); this.coffins.push(new Vector3(x, y, z)); for (let h = 3, k = 0; h < up + 2; h += 2.6, k++) links.push(mat(x, y + h, z, 2, k % 2 ? 0 : tau / 4)); }
    t.many('coffin', box, { reach: 60, cap: 5, grain: 3, dust: 0.5, see: 420, up: 0 }); t.many('link', links, { key: 'cords', reach: 40, cap: 90, grain: 4, solid: false, see: 300 }); void HEART;
  }
  update(eye: Vector3) { const on = eye.distanceTo(P.set(GATE.x, GATE.y, GATE.z)) < 900; for (const l of this.leaves) l.visible = on; }
}
