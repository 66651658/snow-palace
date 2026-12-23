import { Vector3 } from 'three';
import { PINGS, U } from '../render/shared';
import type { Ctx } from './ctx';

/** The falcon's cry: a ring that runs out from it and shows for a moment what it touches. */
export class Whistle {
  since = 99;
  private rings = Array.from({ length: PINGS }, () => ({ r: 0, v: 0, p: 0, max: 0 }));
  private k = 0;
  /** Where the other whistle answers from. */
  answer: Vector3 | null = null;
  private due = -1; private echo = new Vector3();
  onAnswer: (() => void) | null = null;
  constructor(private c: Ctx) {}
  ring(at: Vector3, power = 1, speed = 90, max = 330) {
    const i = this.k = (this.k + 1) % PINGS;
    this.rings[i] = { r: 0, v: speed, p: power, max }; U.uPing.value[i].set(at.x, at.y, at.z, 0); U.uPingP.value[i] = power;
  }
  blow() {
    if (this.since < 1.1) return false;
    this.since = 0;
    const p = this.c.me.pos;
    this.ring(p, 1); this.c.audio.play('cry', { gain: 0.8 });
    this.c.events.emit('ping', { pos: p, power: 1 });
    if (this.answer) this.due = 1.5 + Math.min(1.8, p.distanceTo(this.answer) / 500);
    return true;
  }
  update(dt: number) {
    this.since += dt;
    this.rings.forEach((g, i) => { if (g.p <= 0) return; g.r += g.v * dt; U.uPing.value[i].w = g.r; const k = 1 - g.r / g.max; if (k <= 0) { g.p = 0; U.uPingP.value[i] = 0; } else U.uPingP.value[i] = g.p * Math.min(1, k * 1.6); });
    if (this.due > 0 && (this.due -= dt) <= 0 && this.answer) this.reply();
  }
  /** The far whistle: heard from where it is, and seen as a thread of light that sets out that way. */
  reply(quiet = false) {
    const a = this.answer; if (!a) return;
    const me = this.c.me.pos, d = this.echo.copy(a).sub(me), l = d.length(); d.multiplyScalar(1 / Math.max(l, 1e-3));
    this.c.audio.play('answer', { pos: this.echo.clone().multiplyScalar(Math.min(l, 46)).add(me), gain: quiet ? 0.5 : 1, ref: 30 });
    this.c.ui.compass(a);
    const n = 26;
    for (let i = 0; i < n; i++) { const t = 5 + i * 2.1; if (t > l) break; const w = Math.sin(i * 0.9) * 0.5; this.c.puffs.one(me.x + d.x * t + w * d.z, me.y + d.y * t + Math.cos(i * 1.3) * 0.4, me.z + d.z * t - w * d.x, d.x * 5, d.y * 5 + 0.3, d.z * 5, 2.6, 0.42, [1.3, 0.82, 0.34], false, 0, 0.8, 0.12, i * 0.05); }
    this.onAnswer?.();
  }
}
