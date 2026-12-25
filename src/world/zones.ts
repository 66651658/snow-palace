import { Color, Vector3 } from 'three';
import { FIRE, HEART, LOOK, PLACES, trunk, WAYS, ZONES } from './plan';
import type { Cave, Ember } from './rock';
import { UU } from './under';

const R = PLACES.length, V = new Vector3();
/** How the light goes through the mountain. Every place glows a little by itself; when somebody comes, its fires catch, from its middle outwards, and in the tunnels they go along with whoever flies there. */
export class Zones {
  /** Where somebody has been. */ lit = new Array<boolean>(R).fill(false); /** How far the fire has come: from the middle or the first end, and in a way also from the last end. */ x = new Float32Array(ZONES).fill(-99); y = new Float32Array(ZONES).fill(9999); /** The farthest spot of every zone. */ far = new Float32Array(ZONES);
  long: number[]; col = LOOK.map((l) => new Color(...l.c)); /** Every fire by the brick it stands in. */ by: Ember[][] = []; on: Uint8Array; private all: Ember[];
  /** A fire has caught; a place is seen for the first time; a way was flown through. */ onFire: (e: Ember) => void = () => {}; onPlace: (r: number) => void = () => {}; onThrough: (way: number) => void = () => {}; /** Which way, and how far along, the bird is; −1: none. */ way = -1; along = 0; room = 0;
  constructor(cave: Cave) {
    for (let i = 0; i < cave.n; i++) { const z = cave.when[i * 4 + 1], a = cave.when[i * 4] * 3; if (a > this.far[z]) this.far[z] = a; } this.all = cave.embers; this.on = new Uint8Array(cave.embers.length); for (let b = 0; b < cave.sight.bricks; b++) this.by.push([]); cave.embers.forEach((e) => { if (e.b >= 0) this.by[e.b].push(e); });
    this.long = WAYS.map((w) => w.p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - w.p[i][0], q[1] - w.p[i][1], q[2] - w.p[i][2]), 0));
  }
  reset() { this.lit.fill(false); this.x.fill(-99); this.y.fill(9999); this.on.fill(0); this.push(); }
  light(r: number) { if (this.lit[r]) return; this.lit[r] = true; this.x[r] = 0; this.onPlace(r); }
  /** At once, without the wave (a journey taken up again). */
  settle(rooms: boolean[], ways: boolean[]) { rooms.forEach((k, r) => { if (k) { this.lit[r] = true; this.x[r] = 9000; } }); ways.forEach((k, i) => { if (k) this.x[R + i] = 9000; }); this.all.forEach((e, i) => (this.on[i] = this.burns(e.zone, e.arr) > 0.5 ? 1 : 0)); this.push(); }
  open(i: number) { return this.x[R + i] > 8000; }
  /** The same reckoning as in the shaders. */
  burns(z: number, a: number) { const s = (l: number, h: number, v: number) => { const t = Math.min(1, Math.max(0, (v - l) / (h - l))); return t * t * (3 - 2 * t); }, q = UU.uZone.value[z]; return Math.max(q.z, s(a - 2, a + 16, this.x[z]), s(this.y[z] - 2, this.y[z] + 16, a)) * q.w; }
  /** Whether a place lies inside the tree. */
  static inside(P: Vector3, more = 0) { if (P.y < -950 || P.y > 420) return false; const t = trunk(P.y); return t[4] > 0 && Math.hypot(P.x - t[0], P.z - t[2]) < t[4] + 10 + more; }
  /** Where the bird is: in which way, or else in which place. */
  find(P: Vector3) {
    let best = 1, way = -1, along = 0; WAYS.forEach((w, i) => { const p = w.p; let s = 0; for (let k = 0; k < p.length; k++) { const a = p[k]; if (k) s += Math.hypot(a[0] - p[k - 1][0], a[1] - p[k - 1][1], a[2] - p[k - 1][2]); const d = Math.hypot(P.x - a[0], P.y - a[1], P.z - a[2]) / (a[3] * 1.15 + 5); if (d < best && k > 3 && k < p.length - 4) { best = d; way = i; along = s; } } }); this.way = way; this.along = along;
    if (Zones.inside(P)) { this.room = HEART; this.way = -1; return; } let r = -1, b = 1e9; for (let i = 0; i < R; i++) { if (i === HEART) continue; const q = PLACES[i], d = Math.hypot(P.x - q.c[0], (P.y - q.c[1]) * 1.35, P.z - q.c[2]) / q.r; if (d < b) { b = d; r = i; } } this.room = r; this.deep = b;
  }
  /** How far from the middle of the place it is in, 1 at its rim. */ deep = 1;
  update(dt: number, P: Vector3 | null, speed: number) {
    const x = this.x, y = this.y; for (let r = 0; r < R; r++) if (this.lit[r] && x[r] < 8000) { x[r] += dt * ((r === FIRE ? 60 : 80) + x[r] * 0.25); if (x[r] > this.far[r] + 40) x[r] = 9000; } if (P && this.way < 0 && this.deep < 0.94) this.light(this.room);
    // Whoever flies through takes the fire along, a little ahead of the wings
    WAYS.forEach((_, i) => { const z = R + i, L = this.long[i]; if (x[z] > 8000 || !P || this.way !== i) return; const go = dt * (speed * 1.15 + 26), s = this.along, lead = 34 + speed * 0.55; if (x[z] < 0 && y[z] > 9000) { if (s < L / 2) x[z] = 0; else y[z] = L; } if (s - x[z] < y[z] - s) { if (x[z] < s + lead) x[z] = Math.max(x[z], s - 26) + go; } else if (y[z] > s - lead) y[z] = Math.min(y[z], s + 26) - go; if (x[z] >= y[z] - 4 || x[z] > L + 18 || y[z] < -18) { x[z] = 9000; y[z] = 9999; this.onThrough(i); } }); this.push();
  }
  private push() { for (let z = 0; z < ZONES; z++) { const q = UU.uZone.value[z]; q.x = this.x[z]; q.y = this.y[z]; } }
  /** Every fire that can be seen from here; tells which ones have just caught. */
  each(eye: Vector3, on: Uint8Array, reach: number, f: (e: Ember, k: number, d: number) => void) { for (let b = 0; b < on.length; b++) if (on[b]) for (const e of this.by[b]) { const d = V.set(e.x, e.y, e.z).distanceTo(eye); if (d > reach) continue; const k = this.burns(e.zone, e.arr), i = e.i; if (k > 0.5 && !this.on[i]) { this.on[i] = 1; if (d < 150) this.onFire(e); } if (k > 0.02) f(e, k, d); } }
}
