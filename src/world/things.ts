import { Euler, Group, Matrix4, Quaternion, Vector3, type PerspectiveCamera } from 'three';
import type { Hit } from './hit';
import { kit, type Part } from './kit';
import { MOAT, PALACE, WATER } from './plan';
import { Crowd, Lit, Solo, type Look } from './props';
import type { Cave } from './rock';

const Q = new Quaternion(), E = new Euler(), P = new Vector3(), S = new Vector3(), D = new Vector3(), UP = new Vector3(0, 1, 0);
let seed = 11; export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), R = (a: number, b: number) => a + (b - a) * rnd();
export const mat = (x: number, y: number, z: number, s: number, ry = 0, rx = 0, rz = 0) => new Matrix4().compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), S.set(s, s, s));
/** Everything that stands, hangs or lies about. */
export class Things {
  /** The head the bird sits on. */
  corner = new Vector3(); group = new Group(); parts: Map<string, Part>; crowds: Record<string, Crowd> = {}; solos: Solo[] = []; lit: Lit;
  constructor(a: ArrayBuffer[], public hit: Hit, public cave: Cave) { this.parts = new Map(a.flatMap((b) => [...kit(b).parts])); this.lit = new Lit(cave); }
  floor(x: number, z: number, from: number, add = 0) { return from - this.hit.ray(P.set(x, from, z), D.set(0, -1, 0), 900) + add; }
  /** How far the rock is from a place, in a direction on the level. */
  wall(x: number, y: number, z: number, a: number, max = 400) { return this.hit.ray(P.set(x, y, z), D.set(Math.sin(a), 0, Math.cos(a)), max); }
  roof(x: number, y: number, z: number, max = 400) { return y + this.hit.ray(P.set(x, y, z), UP, max); }
  levels(n: string) { const T = this.parts, a = T.get(n)!, m = T.get(n + '_mid'), f = T.get(n + '_far'); return [a, ...(m ? [m] : []), ...(f ? [f] : [])]; }
  many(name: string, all: Matrix4[], o: Look & { solid?: boolean; key?: string; levels?: Part[] } = {}, extra?: (i: number) => number) { const l = o.levels ?? this.levels(name), f = l[l.length - 1]; if (o.solid !== false) for (const m of all) this.hit.add(f.pos, f.index, m); const c = new Crowd(this.group, l, all, this.lit, this.cave.sight, o, extra); this.crowds[o.key ?? name] = c; return c; }
  one(name: string, m: Matrix4, o: Look & { solid?: boolean; near?: number } = {}) { const T = this.parts, a = T.get(name)!, f = T.get(name + '_far') ?? null; if (o.solid !== false) { const p = f ?? a; this.hit.add(p.pos, p.index, m); } const s = new Solo(this.group, a, f, m, this.lit, this.cave.sight, o.near ?? 120, o); this.solos.push(s); return s; }
  /** Puts everything in its place; the walls must already be in `hit`. */
  stand() { this.fires(); this.palace(); this.army(); }
  /** Bowls of bronze wherever a fire burns. */
  private fires() {
    const wall: Matrix4[] = [], ground: Matrix4[] = []; for (const e of this.cave.embers) { if (e.kind === 0) { const s = e.zone >= 12 ? 2.0 : e.zone === PALACE ? 3.6 : 3.0; wall.push(mat(e.x, e.y - 0.1 * s, e.z, s, e.turn)); } else if (e.kind === 1) ground.push(mat(e.x, e.y - 2.0 * 1.55, e.z, 1.55, e.x)); }
    this.many('sconce', wall, { grain: 2.4, reach: 55, cap: 40, see: 420, solid: false }); this.many('brazier', ground, { grain: 2, reach: 60, cap: 24, see: 480, solid: false });
  }
  private palace() {
    // Guardians on the hips of the great roofs; the first at every corner sits right over the edge
    const row: Matrix4[] = []; for (const [X, Y, Z, n] of [[57.3, 132.7, -63.3, 6], [49.3, 143.9, -71.3, 5]]) for (const q of [-1, 1]) for (let i = 0; i < n; i++) { const d = i ? 2.9 + i * 1.75 : 1.55, x = q * (X - d), z = Z - d, y = this.floor(x, z, Y + 7); row.push(mat(x, y - 0.22, z, i ? 1.75 : 2.5, (q * Math.PI) / 4)); if (!i && q > 0 && Y < 140) this.corner = new Vector3(0, 1.0, -0.12).applyMatrix4(row[row.length - 1]); } this.many('beast', row, { reach: 40, grain: 5, cap: 12, dust: 0.6 });
    const men: Matrix4[] = [], horses: Matrix4[] = []; [226, 256, 286, 372, 396].forEach((z, i) => { for (const q of [-1, 1]) { const y = this.floor(q * 16.5, z, -20); if (y < WATER) continue; (i % 3 === 1 ? horses : men).push(mat(q * 16.5, y - 0.2, z + R(-0.6, 0.6), i % 3 === 1 ? 6.4 : 6.8, (-q * Math.PI) / 2 + R(-0.04, 0.04))); } });
    this.many('guardian', men, { reach: 75, grain: 6, cap: 16 }); this.many('horse', horses, { reach: 75, grain: 6, cap: 8 }); this.one('heaven', mat(0, this.floor(0, 428, 40) - 0.3, 428, 1.3), { grain: 1 });
    // Those who went into the moat
    const f1: Matrix4[] = [], f2: Matrix4[] = []; for (let a = -78; a < 78; a += 1.25) for (let k = 0; k < 7; k++) { const t = ((a + (k % 2) * 0.6 + R(-0.1, 0.1)) * Math.PI) / 180, q = 0.935 + 0.0235 * k, x = Math.sin(t) * MOAT.a * q, z = MOAT.z + Math.cos(t) * MOAT.b * q; if (Math.abs(x) < 26 || rnd() < 0.10) continue; if (this.floor(x, z, -40) > WATER - 3) continue; const lean = rnd() < 0.05 ? R(0.2, 0.6) : R(0, 0.05); (rnd() < 0.5 ? f1 : f2).push(mat(x, WATER - 2.7 - lean * 2, z, R(3.7, 4.3), Math.atan2(-x, -(z - MOAT.z)) + R(-0.08, 0.08), lean, R(-0.05, 0.05))); }
    this.many('figure1', f1, { reach: 46, grain: 4, dust: 0.5, neck: 1.50, see: 430 }); this.many('figure2', f2, { reach: 46, grain: 4, dust: 0.5, neck: 1.50, see: 430 });
  }
  /** Rank upon rank on the broad steps in the south, their faces to the tree. */
  private army() {
    const a: Matrix4[] = [], b: Matrix4[] = []; for (let z = 440, j = 0; z < 1000; z += 8.5, j++) for (let x = 420; x <= 1110; x += 8) { const u = (z - 440) % 95; if (u > 74 || Math.abs(x - 760) < 16) continue; const y = this.floor(x, z, -470); if (y > -500 || y < -620 || this.hit.near(P.set(x, y + 7, z), 4) < 4) continue; const m = mat(x + R(-0.25, 0.25), y - 0.06, z + R(-0.25, 0.25), 3.4 * R(0.96, 1.04), Math.PI + R(-0.05, 0.05)); (j % 4 === 0 ? b : a).push(m); }
    this.many('soldier1', a, { reach: 34, mid: 95, cap: 46, grain: 4, solid: false, key: 'soldier1', neck: 1.51, helm: true, see: 520 }); this.many('soldier2', b, { reach: 34, mid: 95, cap: 30, grain: 4, solid: false, key: 'soldier2', neck: 1.51, helm: true, see: 520 });
  }
  update(cam: PerspectiveCamera, dt: number, force = false) { const eye = cam.position, s = this.cave.sight; Crowd.look(cam); for (const k in this.crowds) this.crowds[k].update(eye, s.on, dt, force); for (const o of this.solos) o.update(eye, s); }
}
