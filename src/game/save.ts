const KEY = 'xuexia-tiangong.save.v1', SET = 'xuexia-tiangong.settings.v1';

export interface Data { v: 1; stage: string; found: string[]; heard: string[]; flags: Record<string, number>; pos: [number, number, number, number]; seen: string; lamps: number[]; time: number; perch: number }
export interface Settings { master: number; music: number; sound: number; sense: number; invert: boolean; tier: 'auto' | 'low' | 'mid' | 'high'; gentle: boolean }

const fresh = (): Data => ({ v: 1, stage: 'intro', found: [], heard: [], flags: {}, pos: [0, 0, 0, 0], seen: '', lamps: [], time: 0, perch: 0 });

export class Save {
  d: Data = fresh();
  set: Settings = { master: 0.8, music: 0.7, sound: 0.9, sense: 1, invert: false, tier: 'auto', gentle: false };
  off = false;
  returning = false;
  constructor() {
    try {
      const s = localStorage.getItem(KEY); if (s) { const d = JSON.parse(s); if (d?.v === 1) { this.d = { ...fresh(), ...d }; this.returning = !['intro', 'perch', 'gorge', 'slide', 'leap'].includes(this.d.stage); } }
      const t = localStorage.getItem(SET); if (t) this.set = { ...this.set, ...JSON.parse(t) };
    } catch { /* a damaged save is no save */ }
  }
  write() { if (this.off) return; try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch { /* full or forbidden */ } }
  writeSettings() { try { localStorage.setItem(SET, JSON.stringify(this.set)); } catch { /* the same */ } }
  wipe() { this.d = fresh(); this.returning = false; try { localStorage.removeItem(KEY); } catch { /* the same */ } }
  has(id: string) { return this.d.found.includes(id); }
  flag(k: string) { return this.d.flags[k] ?? 0; }
}
