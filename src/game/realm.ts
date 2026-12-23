import type { Object3D, Vector3 } from 'three';
import type { Lamp } from '../render/fx';
import type { Collider } from '../world/world';
import type { Ctx } from './ctx';

export interface Live {
  /** Drawn with the world; drawn on top of the mist. */
  solid?: Object3D[]; glow?: Object3D[]; lamps?: Lamp[]; walls?: Collider[];
  /** d is how far the falcon is. */
  update?(dt: number, d: number): void;
  heard?(d: number): void;
  /** May it be found now? */
  ready?(): boolean;
}
export interface Thing {
  id: string; at: Vector3; /** Beyond this it is not there. */ see: number; /** From here it can be found; 0 never by looking. */ r: number;
  under?: boolean | 'both'; /** Found by whistling near it. */ ping?: boolean; horn?: boolean; /** Seconds of looking. */ hold?: number; entry?: string | null; label?: string; when?: () => boolean;
  make(c: Ctx): Live;
}
interface Slot { t: Thing; live: Live | null; on: boolean; held: number }

/** Brings things into being when the falcon comes near, and lets them go when it is far. */
export class Realm {
  slots: Slot[] = []; private byId = new Map<string, Slot>(); private wait = 0;
  constructor(private c: Ctx) { c.events.on('ping', () => { for (const s of this.slots) if (s.on && s.live) { const d = s.t.at.distanceTo(c.me.pos); s.live.heard?.(d); if (s.t.ping && d < s.t.r && (!s.live.ready || s.live.ready())) this.find(s, 0.9); } }); }
  add(...t: Thing[]) { for (const x of t) { const s = { t: x, live: null, on: false, held: 0 }; this.slots.push(s); this.byId.set(x.id, s); if (x.entry !== null) this.c.journal.where.set(x.entry ?? x.id, x.at); } }
  get(id: string) { return this.byId.get(id)?.live ?? null; }
  thing(id: string) { return this.byId.get(id)?.t ?? null; }
  private find(s: Slot, delay = 0) { const id = s.t.entry ?? s.t.id; if (s.t.entry === null || this.c.journal.has(id)) return; if (delay) this.c.after(delay, () => this.c.journal.find(id, s.t.at)); else this.c.journal.find(id, s.t.at); }
  private show(s: Slot, on: boolean) {
    if (s.on === on || !s.live) return; s.on = on; const { scene, over, lamps, world } = this.c, L = s.live;
    for (const o of L.solid ?? []) on ? scene.add(o) : scene.remove(o);
    for (const o of L.glow ?? []) on ? over.add(o) : over.remove(o);
    for (const l of L.lamps ?? []) on ? lamps.all.push(l) : lamps.drop(l);
    for (const w of L.walls ?? []) { if (on) world.colliders.push(w); else { const i = world.colliders.indexOf(w); if (i >= 0) world.colliders.splice(i, 1); } }
  }
  update(dt: number, eye: Vector3, below: number) {
    const { me, journal } = this.c, inside = below > 0.5; this.wait -= dt;
    for (const s of this.slots) {
      const t = s.t, d = t.at.distanceTo(me.pos), de = Math.min(d, t.at.distanceTo(eye));
      const here = (t.under === 'both' || !!t.under === inside) && (!t.when || t.when());
      const want = here && de < t.see * (s.on ? 1.08 : 1);
      if (want && !s.live) { if (this.wait > 0 && d > 60) continue; const a = performance.now(); s.live = t.make(this.c); const ms = performance.now() - a; this.wait = 0.05 + ms / 200; if (ms > 60) console.log('slow to make', t.id, Math.round(ms)); }
      this.show(s, want); if (!s.on) continue;
      s.live!.update?.(dt, d);
      if (t.r > 0 && !t.ping && d < t.r && !journal.has(t.entry ?? t.id) && t.entry !== null) {
        const f = me.fwd, k = ((t.at.x - me.pos.x) * f.x + (t.at.y - me.pos.y) * f.y + (t.at.z - me.pos.z) * f.z) / Math.max(d, 1);
        if ((k > 0.45 || d < t.r * 0.28) && (!t.horn || me.horn > 0.6) && (!s.live!.ready || s.live!.ready())) { s.held += dt; if (s.held > (t.hold ?? 0.6)) this.find(s); } else s.held = Math.max(0, s.held - dt);
      }
    }
  }
}
