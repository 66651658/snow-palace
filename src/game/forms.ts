import { Group, Mesh, Vector3 } from 'three';
import { Shape } from '../build/shape';
import { damp } from '../core/math';
import { ink } from '../render/ink';
import { U } from '../render/shared';
import { Bird, FALCON, type Plumage } from './bird';
import type { Ctx } from './ctx';
import { ENTRIES } from './entries';
import { FORM_KEYS } from './journal';

interface Form { name: string; line: string; cruise: number; fast: number; look?: Plumage; make?: () => Bird }
/** A paper lantern: slow, and brighter than anything. */
class Lantern extends Bird {
  private g = new Group(); private t = 0;
  constructor() { super(); this.root.clear(); const s = new Shape(); s.lathe(0, -0.7, 0, [[0.42, 0], [0.62, 0.35], [0.7, 0.95], [0.55, 1.5], [0, 1.75]], 14, [1, 0.42, 0.13], 0, 0.85); s.lathe(0, -0.72, 0, [[0.44, 0], [0.44, 0.07]], 14, [0.2, 0.08, 0.04]); this.g.add(new Mesh(s.geo(), ink({ double: true, frag: 'glow *= (.4 + 1.1 * smoothstep(.9, -.5, op.y)) * (.9 + .1 * sin(uTime * 11.)); float w = smoothstep(.03, .0, abs(fract(atan(op.x, op.z) * 1.91) - .5) - .44); glow *= .55 + .45 * w;' }))); this.root.add(this.g); this.root.scale.setScalar(1); this.lamp.scale.setScalar(0); }
  override update(dt: number, o: Parameters<Bird['update']>[1]) { this.t += dt; this.g.rotation.set(-this.root.rotation.x + 0.12 * Math.sin(this.t), this.t * 0.3, -this.root.rotation.z + 0.1 * Math.sin(this.t * 1.3)); this.g.position.y = 0.1 * Math.sin(this.t * 1.7); void o; }
  override swing() { this.lamp.visible = this.cord.visible = false; U.uLampPos.value.copy(this.root.position); }
}
/** A small black dragon: a head, and a body that follows where the head has been. */
class Dragon extends Bird {
  private seg: Mesh[] = []; private trail: Vector3[] = []; private grp = new Group();
  constructor() {
    super(); this.root.clear(); const h = new Shape(), c = [0.03, 0.037, 0.045] as const, b = [0.46, 0.41, 0.32] as const; h.tube([[0, 0, 0.4, 0.2], [0, 0.05, 0.1, 0.27], [0, 0.06, -0.2, 0.25], [0, 0, -0.5, 0.17], [0, -0.03, -0.8, 0.13], [0, -0.04, -0.92, 0.04]], 9, c); for (const e of [-1, 1]) { h.tube([[e * 0.12, 0.2, 0.0, 0.05], [e * 0.24, 0.45, 0.25, 0.035], [e * 0.25, 0.65, 0.55, 0.008]], 5, b); h.tube([[e * 0.19, 0.35, 0.14, 0.025], [e * 0.4, 0.45, 0.2, 0.006]], 4, b); h.tube([[e * 0.1, 0.0, -0.86, 0.02], [e * 0.45, 0.08, -0.6, 0.014], [e * 0.7, 0.02, 0.0, 0.004]], 4, b); h.lathe(e * 0.15, 0.13, -0.33, [[0.05, 0], [0, 0.05]], 6, [1.4, 0.9, 0.2], 0, 2); } this.root.add(new Mesh(h.geo(), ink({ gloss: 0.7 })));
    const s = new Shape(); s.tube([[0, 0, -0.32, 0.2], [0, 0, 0, 0.26], [0, 0, 0.32, 0.2]], 9, c); s.tube([[0, 0.2, 0.05, 0.06], [0, 0.45, 0.24, 0.008]], 4, [0.07, 0.08, 0.09]); const g = s.geo(), m = ink({ gloss: 0.75, frag: 'alb *= .6 + 1.2 * step(.5, fract(op.z * 6. + atan(op.x, op.y) * 1.5));' }); for (let i = 0; i < 26; i++) { const q = new Mesh(g, m); q.frustumCulled = false; this.seg.push(q); this.grp.add(q); } for (let i = 0; i < 160; i++) this.trail.push(new Vector3(0, -9999, 0)); this.lamp.add(this.grp); this.size = 1.1;
  }
  override update() { /* the body follows by itself */ }
  override swing(dt: number, vel: Vector3) {
    super.swing(dt, vel, 0.5); const t = this.trail, p = this.root.position; if (t[0].distanceTo(p) > 40) t.forEach((q, i) => q.set(p.x, p.y, p.z + i * 0.2)); if (t[0].distanceTo(p) > 0.2) t.unshift(t.pop()!.copy(p)); let k = 0, acc = 0; const inv = this.lamp; inv.updateMatrixWorld(true);
    this.seg.forEach((s, i) => { const want = 0.5 + i * 0.5; while (k < t.length - 2 && acc < want) { acc += t[k].distanceTo(t[k + 1]); k++; } const a = t[k], b = t[Math.max(0, k - 2)], w = U.uTime.value * 5 - i * 0.45; s.position.set(a.x + Math.sin(w) * 0.12, a.y + Math.cos(w * 0.8) * 0.14, a.z); inv.worldToLocal(s.position); this.tmp2.copy(b); inv.worldToLocal(this.tmp2); if (this.tmp2.distanceToSquared(s.position) > 1e-4) { s.up.set(0, 1, 0); s.lookAt(this.tmp2.applyMatrix4(inv.matrixWorld)); s.rotateY(Math.PI); } s.scale.setScalar((1 - (i / 26) ** 2 * 0.85) * 1); });
  }
  private tmp2 = new Vector3();
}
export const FORMS: Record<string, Form> = {
  falcon: { name: '海东青', line: '', cruise: 19, fast: 46 },
  crow: { name: '乌鸦', line: '没人会多看乌鸦一眼。', cruise: 21, fast: 44, look: { white: [0.02, 0.021, 0.026], grey: [0.03, 0.032, 0.04], horn: [0.02, 0.02, 0.02], yellow: [0.03, 0.03, 0.03], bars: 0, size: 1.15 } },
  owl: { name: '雪鸮', line: '夜里，它比你看得清。', cruise: 16, fast: 38, look: { white: [0.84, 0.84, 0.83], grey: [0.12, 0.1, 0.08], horn: [0.03, 0.03, 0.03], yellow: [0.6, 0.55, 0.45], bars: 0.6, size: 1.6, face: 'owl' } },
  goose: { name: '大雁', line: '它认得很远的路。', cruise: 24, fast: 52, look: { white: [0.27, 0.23, 0.19], grey: [0.08, 0.07, 0.06], horn: [0.05, 0.04, 0.03], yellow: [0.5, 0.2, 0.05], bars: 0.3, size: 1.6, neck: 0.42 } },
  mask: { name: '哭面枭', line: '它们不会扑自己人。', cruise: 20, fast: 48, look: { white: [0.05, 0.045, 0.055], grey: [0.02, 0.02, 0.025], horn: [0.02, 0.02, 0.02], yellow: [0.04, 0.04, 0.04], bars: 0.2, size: 1.7, face: 'mask' } },
  lantern: { name: '天灯', line: '飞得慢。照得远。', cruise: 12, fast: 27, make: () => new Lantern() },
  dragon: { name: '黑龙', line: '云是它的路。', cruise: 26, fast: 66, make: () => new Dragon() },
};
export class Forms {
  now = 'falcon'; private made = new Map<string, Bird>();
  constructor(private c: Ctx) { this.made.set('falcon', c.me.bird); }
  has(id: string) { return id === 'falcon' || ENTRIES.some((e) => e.form === id && this.c.journal.has(e.id)); }
  key(n: number) { const id = Object.keys(FORM_KEYS).find((k) => FORM_KEYS[k] === n); if (!id) return; if (!this.has(id)) { this.c.ui.say('还没有见过它。', 1.8); return; } this.take(id); }
  take(id: string, quiet = false) {
    if (id === this.now) return; const c = this.c, f = FORMS[id], old = c.me.bird; let b = this.made.get(id); if (!b) { b = f.make ? f.make() : new Bird(f.look ?? FALCON); this.made.set(id, b); }
    c.scene.remove(old.root, old.lamp, old.cord); c.scene.add(b.root, b.lamp, b.cord); b.flame.value = old.flame.value; c.me.bird = b; c.me.cruise = f.cruise; c.me.fast = f.fast; this.now = id; c.me.camDist = id === 'dragon' ? 9.5 : id === 'lantern' ? 7.5 : 6.6; if (quiet) return;
    c.puffs.burst(c.me.pos, 26, 5, 1.1, 0.24, [1.4, 0.85, 0.35]); c.puffs.burst(c.me.pos, 8, 3, 1, 1.4, [0.5, 0.55, 0.6], true); c.audio.play('boost', { gain: 0.6, rate: 1.3 }); c.ui.say(f.name + (f.line ? '。' + f.line : ''), 2.6); c.events.emit('form', { id });
  }
  update(dt: number) { const want = this.now === 'owl' && this.c.env.zone !== 'loop' ? 1.5 : 1; this.eyes += (want - this.eyes) * damp(1.5, dt); }
  /** How much brighter the night is to these eyes. */
  eyes = 1;
}
