import { Vector3 } from 'three';
import { BY_ID, ENTRIES } from './entries';
import type { Ctx } from './ctx';

/** What has been found. */
export class Journal {
  where = new Map<string, Vector3>();
  constructor(private c: Ctx) {}
  get count() { return this.c.save.d.found.length; }
  readonly total = ENTRIES.length;
  has(id: string) { return this.c.save.has(id); }
  find(id: string, at: Vector3 | null = null, quiet = false) {
    const e = BY_ID.get(id); if (!e || this.has(id)) return false;
    const c = this.c; c.save.d.found.push(id); c.save.write();
    if (!quiet) { c.audio.play(e.g === 'relic' ? 'relic' : 'found', { gain: 0.75, wet: 0.7, music: true }); c.ui.found(e, this.count, this.total); if (e.form) c.after(3.4, () => c.ui.say(`按 ${FORM_KEYS[e.form!]}，借它的翅膀。`, 5)); }
    const p = at ?? c.me.pos; c.events.emit('found', { id, pos: p }); return true;
  }
}
export const FORM_KEYS: Record<string, number> = { falcon: 1, crow: 2, owl: 3, goose: 4, mask: 5, lantern: 6, dragon: 7 };
