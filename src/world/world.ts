import { Box3, BufferAttribute, BufferGeometry, Group, Mesh, Sphere, Vector3 } from 'three';
import { rockMaterial } from '../render/ink';
import { DEEP_Y } from './places';
import { roughGround, terrain } from './terrain';
import { TILE, type Done, type Job } from './worker';

interface Tile { x: number; y: number; z: number; coarse: Mesh | null; fine: Mesh | null; state: 0 | 1 | 2; empty: boolean; under: boolean; spots: Float32Array | null }
/** A solid thing that is not part of the rock: signed distance in world space. */
export interface Collider { c: Vector3; r: number; d(x: number, y: number, z: number): number }

const NEAR = 236, DROP = 330;

export class World {
  group = new Group();
  private mat = rockMaterial();
  private workers: Worker[] = [];
  private idle: Worker[] = [];
  private queue: Job[] = [];
  private jobs = new Map<number, Tile>();
  private id = 0;
  tiles: Tile[] = [];
  colliders: Collider[] = [];
  total = 0; done = 0;
  onSpots: ((t: Tile, on: boolean) => void) | null = null;
  private at = new Vector3(1e9, 0, 0);
  private focus = new Vector3();

  start(focus: Vector3) {
    const n = Math.max(2, Math.min(5, (navigator.hardwareConcurrency || 4) - 2));
    for (let i = 0; i < n; i++) {
      const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
      w.onmessage = (e: MessageEvent<Done>) => { this.take(e.data); this.idle.push(w); this.feed(); };
      w.onerror = (e) => console.error('worker', e.message);
      this.workers.push(w); this.idle.push(w);
    }
    this.focus.copy(focus);
    // Every tile that may hold a piece of surface
    const half = (TILE * Math.sqrt(3)) / 2 + 10, R = 15;
    for (let i = -R; i < R; i++) for (let j = -R; j < R; j++) {
      const x = i * TILE, z = j * TILE, cx = x + TILE / 2, cz = z + TILE / 2;
      if (Math.hypot(cx, cz) > 1430) continue;
      let lo = 1e9, hi = -1e9;
      for (let a = 0; a <= 4; a++) for (let b = 0; b <= 4; b++) { const g = roughGround(x + a * 24, z + b * 24); lo = Math.min(lo, g); hi = Math.max(hi, g); }
      for (let y = Math.floor((DEEP_Y - 30) / TILE) * TILE; y < 740; y += TILE) {
        const cy = y + TILE / 2;
        if (!(y < hi + 16 && y + TILE > lo - 16) && Math.abs(terrain(cx, cy, cz)) > half) continue;
        this.tiles.push({ x, y, z, coarse: null, fine: null, state: 0, empty: false, under: y + TILE < lo - 14, spots: null });
      }
    }
    const d = (t: Tile) => (t.x + 48 - focus.x) ** 2 + (t.z + 48 - focus.z) ** 2 + (t.under ? 4e6 : 0);
    for (const t of [...this.tiles].sort((a, b) => d(a) - d(b))) this.ask(t, false);
    this.total = this.tiles.length;
    this.feed();
  }
  private ask(t: Tile, fine: boolean) {
    const id = ++this.id;
    this.jobs.set(id, t);
    if (fine) { t.state = 1; this.queue.unshift({ id, fine, x: t.x, y: t.y, z: t.z }); } else this.queue.push({ id, fine, x: t.x, y: t.y, z: t.z });
  }
  private feed() {
    while (this.idle.length && this.queue.length) {
      // Among the detailed ones the nearest first
      let k = 0;
      if (this.queue[0].fine) {
        let best = 1e18;
        for (let i = 0; i < this.queue.length && this.queue[i].fine; i++) {
          const q = this.queue[i], d = (q.x + 48 - this.focus.x) ** 2 + (q.y + 48 - this.focus.y) ** 2 + (q.z + 48 - this.focus.z) ** 2;
          if (d < best) { best = d; k = i; }
        }
      }
      const j = this.queue.splice(k, 1)[0];
      const t = this.jobs.get(j.id)!;
      if (j.fine && this.dist(t) > DROP) { t.state = 0; this.jobs.delete(j.id); continue; }
      this.idle.pop()!.postMessage(j);
    }
  }
  private dist(t: Tile) {
    const f = this.focus, dx = Math.max(t.x - f.x, 0, f.x - t.x - TILE), dy = Math.max(t.y - f.y, 0, f.y - t.y - TILE), dz = Math.max(t.z - f.z, 0, f.z - t.z - TILE);
    return Math.hypot(dx, dy, dz);
  }
  private take(d: Done) {
    const t = this.jobs.get(d.id)!;
    this.jobs.delete(d.id);
    if (!d.fine) this.done++;
    if (!d.idx.length) { if (d.fine) { t.state = 2; } else t.empty = true; if (d.fine && t.coarse) t.coarse.visible = true; return; }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(d.pos, 3));
    g.setAttribute('aN', new BufferAttribute(d.nor, 4, true));
    g.setAttribute('aBake', new BufferAttribute(d.bake, 4, true));
    g.setIndex(new BufferAttribute(d.idx, 1));
    const c = new Vector3(t.x + TILE / 2, t.y + TILE / 2, t.z + TILE / 2);
    g.boundingSphere = new Sphere(c, TILE * 0.95);
    g.boundingBox = new Box3();
    const m = new Mesh(g, this.mat);
    m.matrixAutoUpdate = false;
    this.group.add(m);
    if (d.fine) {
      t.fine = m; t.state = 2; t.spots = d.spots;
      if (t.coarse) t.coarse.visible = false;
      this.onSpots?.(t, true);
    } else { t.coarse = m; if (t.fine) m.visible = false; }
  }
  /** Follows the eye: detail near it, and nothing under the earth while it is outside. */
  update(eye: Vector3, below: number) {
    this.focus.copy(eye);
    if (eye.distanceToSquared(this.at) < 100) return;
    this.at.copy(eye);
    for (const t of this.tiles) {
      const d = this.dist(t);
      if (t.state === 0 && !t.empty && d < NEAR) this.ask(t, true);
      else if (t.state === 2 && d > DROP) {
        if (t.fine) { this.onSpots?.(t, false); this.group.remove(t.fine); t.fine.geometry.dispose(); t.fine = null; t.spots = null; }
        t.state = 0;
        if (t.coarse) t.coarse.visible = true;
      }
      const show = below > 0.5 ? t.under || d < 160 : !t.under || d < 200;
      if (t.coarse) t.coarse.visible = show && !t.fine;
      if (t.fine) t.fine.visible = show;
    }
    this.feed();
  }
  /** Detailed tiles still to come round the eye. */
  pending() { let n = 0; for (const t of this.tiles) if (t.state === 1 || (t.state === 0 && !t.empty && this.dist(t) < 100)) n++; return n; }

  /** Another space altogether, for the corridor that has no end. */
  elsewhere: ((x: number, y: number, z: number) => number) | null = null;
  /** Free way in every direction, for looking far: never more than there is. */
  reach(x: number, y: number, z: number): number {
    if (this.elsewhere) return this.elsewhere(x, y, z);
    let d = terrain(x, y, z);
    for (const c of this.colliders) { const dx = x - c.c.x, dy = y - c.c.y, dz = z - c.c.z, far = Math.sqrt(dx * dx + dy * dy + dz * dz) - c.r; if (far < d) d = Math.min(d, far > 14 ? far : c.d(x, y, z)); }
    return d;
  }
  solid(x: number, y: number, z: number): number {
    if (this.elsewhere) return this.elsewhere(x, y, z);
    let d = terrain(x, y, z);
    for (const c of this.colliders) {
      const dx = x - c.c.x, dy = y - c.c.y, dz = z - c.c.z, far = Math.sqrt(dx * dx + dy * dy + dz * dz) - c.r;
      if (far > d || far > 14) continue;
      d = Math.min(d, c.d(x, y, z));
    }
    return d;
  }
  normal(x: number, y: number, z: number, out: Vector3, e = 0.35) {
    const a = this.solid(x + e, y - e, z - e), b = this.solid(x - e, y - e, z + e), c = this.solid(x - e, y + e, z - e), d = this.solid(x + e, y + e, z + e);
    return out.set(a - b - c + d, -a - b + c + d, -a + b - c + d).normalize();
  }
}
