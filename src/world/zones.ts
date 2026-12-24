import { Color, Vector3 } from 'three';
import { BED, FIRE, HALL, LOOK, ROOMS, WAYS, ZONES } from './plan';
import type { Cave, Ember } from './rock';
import { UU } from './under';

const R = ROOMS.length, V = new Vector3();
/** How the fire goes through the mountain: from the heart of a room outwards, a little way into every tunnel, and through the tunnels with whoever flies there. */
export class Zones {
  /** Which hearts burn. */
  lit = new Array<boolean>(R).fill(false); /** How far the fire has come: from the heart or the first end, and in a way also from the last end. */ x = new Float32Array(ZONES).fill(-99); y = new Float32Array(ZONES).fill(9999); /** The farthest place of every zone. */ far = new Float32Array(ZONES);
  /** Where on the walls the ways begin, seen from the heart of the room at that end. */
  private mouth: [number, number][]; long: number[]; col = LOOK.map((l) => new Color(...l.c)); /** Every fire by the brick it stands in. */ by: Ember[][] = []; on: Uint8Array; private all: Ember[];
  /** A fire has caught. */ onFire: (e: Ember) => void = () => {}; onThrough: (way: number) => void = () => {}; /** Which way, and how far along, the bird is; −1: none. */ way = -1; along = 0; room = 0;
  constructor(cave: Cave) {
    for (let i = 0; i < cave.n; i++) { const z = cave.when[i * 4 + 1], a = cave.when[i * 4] * 3; if (a > this.far[z]) this.far[z] = a; } this.all = cave.embers; this.on = new Uint8Array(cave.embers.length); for (let b = 0; b < cave.sight.bricks; b++) this.by.push([]); cave.embers.forEach((e, i) => { (e as any).i = i; if (e.b >= 0) this.by[e.b].push(e); });
    this.long = WAYS.map((w) => w.p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - w.p[i][0], q[1] - w.p[i][1], q[2] - w.p[i][2]), 0)); this.mouth = WAYS.map((w) => [this.arr(w.a, w.p[0]), this.arr(w.b, w.p[w.p.length - 1])]);
  }
  private arr(r: number, p: number[]) { const h = ROOMS[r].h; return Math.min(this.far[r] - 12, Math.hypot(p[0] - h[0], p[1] - h[1], p[2] - h[2])); }
  reset() { this.lit.fill(false); this.x.fill(-99); this.y.fill(9999); this.on.fill(0); this.push(); }
  light(r: number) { if (this.lit[r]) return; this.lit[r] = true; this.x[r] = 0; }
  /** At once, without the wave (a journey taken up again). */
  settle(rooms: boolean[], ways: boolean[]) { rooms.forEach((k, r) => { if (k) { this.lit[r] = true; this.x[r] = 9000; } }); ways.forEach((k, i) => { if (k) this.x[R + i] = 9000; }); WAYS.forEach((w, i) => { if (this.x[R + i] > 8000) return; if (rooms[w.a]) this.x[R + i] = 70; if (rooms[w.b]) this.y[R + i] = this.long[i] - 70; }); this.all.forEach((e, i) => (this.on[i] = this.burns(e.zone, e.arr) > 0.5 ? 1 : 0)); this.push(); }
  open(i: number) { return this.x[R + i] > 8000; }
  get rooms() { return this.lit.filter(Boolean).length; }
  /** The same reckoning as in the shaders. */
  burns(z: number, a: number) { const s = (l: number, h: number, v: number) => { const t = Math.min(1, Math.max(0, (v - l) / (h - l))); return t * t * (3 - 2 * t); }, q = UU.uZone.value[z]; return Math.max(q.z, s(a - 2, a + 16, this.x[z]), s(this.y[z] - 2, this.y[z] + 16, a)) * q.w; }
  /** Where the bird is: in which way, or else in which room. */
  find(P: Vector3) {
    let best = 1, way = -1, along = 0; WAYS.forEach((w, i) => { const p = w.p; let s = 0; for (let k = 0; k < p.length; k++) { const a = p[k]; if (k) s += Math.hypot(a[0] - p[k - 1][0], a[1] - p[k - 1][1], a[2] - p[k - 1][2]); const d = Math.hypot(P.x - a[0], P.y - a[1], P.z - a[2]) / (a[3] * 1.15 + 5); if (d < best) { best = d; way = i; along = s; } } }); this.way = way; this.along = along;
    let r = -1, b = 1e9; ROOMS.forEach((q, i) => { const d = Math.hypot(P.x - q.c[0], P.y - q.c[1], P.z - q.c[2]) / q.r; if (d < b) { b = d; r = i; } }); this.room = r;
  }
  update(dt: number, P: Vector3 | null, speed: number) {
    const x = this.x, y = this.y; for (let r = 0; r < R; r++) if (this.lit[r] && x[r] < 8000) { x[r] += dt * (r === HALL ? 95 + x[r] * 0.25 : r === BED || r === FIRE ? 60 + x[r] * 0.2 : 48 + x[r] * 0.25); if (x[r] > this.far[r] + 40) x[r] = 9000; }
    WAYS.forEach((w, i) => { const z = R + i, L = this.long[i]; if (x[z] > 8000) return; if (this.lit[w.a] && x[w.a] > this.mouth[i][0] && x[z] < 70) x[z] = Math.max(x[z], 0) + dt * 42; if (this.lit[w.b] && x[w.b] > this.mouth[i][1] && y[z] > L - 70) y[z] = Math.min(y[z], L) - dt * 42;
      // Whoever flies through takes the fire along, a little ahead of the wings
      if (P && this.way === i) { const go = dt * (speed * 1.15 + 26), s = this.along, lead = 34 + speed * 0.55; if (s - x[z] < y[z] - s) { if (x[z] < s + lead) x[z] = Math.max(x[z], s - 26) + go; } else if (y[z] > s - lead) y[z] = Math.min(y[z], s + 26) - go; }
      if (x[z] >= y[z] - 4 || x[z] > L + 18 || y[z] < -18) { x[z] = 9000; y[z] = 9999; this.onThrough(i); } }); this.push();
  }
  private push() { for (let z = 0; z < ZONES; z++) { const q = UU.uZone.value[z]; q.x = this.x[z]; q.y = this.y[z]; } }
  /** Every fire that can be seen from here; tells which ones have just caught. */
  each(eye: Vector3, on: Uint8Array, reach: number, f: (e: Ember, k: number, d: number) => void) { for (let b = 0; b < on.length; b++) if (on[b]) for (const e of this.by[b]) { const d = V.set(e.x, e.y, e.z).distanceTo(eye); if (d > reach) continue; const k = this.burns(e.zone, e.arr), i = (e as any).i as number; if (k > 0.5 && !this.on[i]) { this.on[i] = 1; if (d < 150) this.onFire(e); } if (k > 0.02) f(e, k, d); } }
}
