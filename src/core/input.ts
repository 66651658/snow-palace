import { clamp } from './math';

/** Keyboard, mouse, touch and gamepad, folded into the few things a falcon can do: look, fly any way, rise and sink, hurry, cry, hang up its lamp, and take hold of things. */
export class Input {
  fwd = 0; side = 0; rise = 0; fast = false; touch = false; enabled = false; /** Set for one frame. */
  hit = { go: false, menu: false, mute: false, map: false, cry: false, lamp: false, grab: false };
  /** What the player has found out by now, for the hint. */
  used = { look: 0, move: 0, fast: 0, cry: 0, lamp: 0, grab: 0, map: 0 }; /** How much a hand's breadth turns the eye. */ sense = 1;
  private keys = new Set<string>(); private lookX = 0; private lookY = 0; private drag: { id: number; x: number; y: number; t: number; far: number } | null = null; private stick: { id: number; x: number; y: number } | null = null; private sx = 0; private sy = 0; private padWas: boolean[] = [];
  constructor(private el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (e.metaKey || e.altKey) return; if (this.enabled && (e.code === 'Space' || e.code.startsWith('Arrow') || e.code === 'Tab' || (e.ctrlKey && /Key[WASDC]/.test(e.code) && e.code !== 'KeyC'))) e.preventDefault(); if (e.repeat) return; this.keys.add(e.code); const h = this.hit;
      if (e.code === 'Escape' || e.code === 'KeyP') h.menu = true; else if (e.code === 'KeyN') h.mute = true; else if (e.code === 'KeyM' || e.code === 'Tab') h.map = true; else { h.go = true; if (e.code === 'KeyE' || e.code === 'Enter') h.cry = true; else if (e.code === 'KeyF') h.grab = true; else if (e.code === 'KeyQ') h.lamp = true; }
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code)); addEventListener('blur', () => this.reset()); el.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('mousemove', (e) => { if (!this.locked || !this.enabled) return; const c = 260; this.turn(clamp(e.movementX, -c, c) * 0.0021, clamp(e.movementY, -c, c) * 0.0021); });
    el.addEventListener('pointerdown', (e) => {
      this.hit.go = true; if (e.pointerType === 'touch') { this.touch = true; try { el.setPointerCapture(e.pointerId); } catch { /* gone already */ } if (e.clientX < innerWidth * 0.42 && !this.stick) this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; else if (!this.drag) this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), far: 0 }; return; }
      this.touch = false; if (e.button === 2) { this.hit.lamp = true; return; } if (this.locked) { if (e.button === 0) this.hit.grab = true; return; } if (this.enabled) this.lock(); this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), far: 0 };
    });
    addEventListener('pointermove', (e) => {
      if (this.stick?.id === e.pointerId) { const R = 62, s = this.stick; this.sx = clamp((e.clientX - s.x) / R, -1, 1); this.sy = clamp((e.clientY - s.y) / R, -1, 1); const l = Math.hypot(e.clientX - s.x, e.clientY - s.y); if (l > R * 1.35) { const k = 1 - (R * 1.35) / l; s.x += (e.clientX - s.x) * k; s.y += (e.clientY - s.y) * k; } return; }
      if (this.drag?.id !== e.pointerId || this.locked) return; const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y; this.drag.x = e.clientX; this.drag.y = e.clientY; this.drag.far += Math.abs(dx) + Math.abs(dy); if (this.enabled) this.turn(dx * 0.0046, dy * 0.0046);
    });
    const up = (e: PointerEvent) => { if (this.stick?.id === e.pointerId) { this.stick = null; this.sx = this.sy = 0; } if (this.drag?.id === e.pointerId) { if (this.drag.far < 12 && performance.now() - this.drag.t < 280 && this.enabled) { if (this.touch) this.hit.cry = true; else this.hit.grab = true; } this.drag = null; } }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }
  private turn(x: number, y: number) { this.lookX += x * this.sense; this.lookY += y * this.sense; this.used.look += Math.abs(x) + Math.abs(y); }
  get locked() { return document.pointerLockElement === this.el; }
  lock() { if (this.touch || this.locked) return; try { const p = this.el.requestPointerLock() as unknown as Promise<void> | undefined; p?.catch?.(() => { /* dragging works too */ }); } catch { /* the same */ } }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
  reset() { this.keys.clear(); this.drag = this.stick = null; this.sx = this.sy = this.lookX = this.lookY = 0; }
  /** Where the finger went down and how far it has moved, for drawing it. */
  get finger() { return this.stick ? { x: this.stick.x, y: this.stick.y, dx: this.sx, dy: this.sy } : null; }
  update(dt: number) {
    const k = (...c: string[]) => (c.some((x) => this.keys.has(x)) ? 1 : 0); let f = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - this.sy, s = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + this.sx, r = k('Space') - k('KeyC', 'ControlLeft'), b = !!k('ShiftLeft', 'ShiftRight') || Math.hypot(this.sx, this.sy) > 0.97;
    const g = navigator.getGamepads?.().find((p) => p && p.mapping === 'standard');
    if (g) { const d = (v: number) => (Math.abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86), on = (i: number) => !!g.buttons[i]?.pressed, edge = (i: number) => on(i) && !this.padWas[i]; s += d(g.axes[0]); f -= d(g.axes[1]); if (d(g.axes[2]) || d(g.axes[3])) this.turn(d(g.axes[2]) * 2.5 * dt, d(g.axes[3]) * 2 * dt); r += (g.buttons[7]?.value ?? 0) - (g.buttons[6]?.value ?? 0); b ||= on(5) || on(4); if (edge(0)) this.hit.go = this.hit.grab = true; if (edge(1)) this.hit.lamp = true; if (edge(2)) this.hit.cry = true; if (edge(3) || edge(8)) this.hit.map = true; if (edge(9)) this.hit.menu = true; this.padWas = g.buttons.map((q) => q.pressed); }
    this.fwd = clamp(f, -1, 1); this.side = clamp(s, -1, 1); this.rise = clamp(r, -1, 1); this.fast = b; if (this.enabled) { if (Math.abs(f) + Math.abs(s) + Math.abs(r) > 0.3) this.used.move += dt; if (b && f > 0) this.used.fast += dt; if (this.hit.cry) this.used.cry++; if (this.hit.lamp) this.used.lamp++; if (this.hit.grab) this.used.grab++; }
  }
  /** What the eye turned by since the last time it was asked. */
  take(): [number, number] { const x = this.lookX, y = this.lookY; this.lookX = this.lookY = 0; return [x, y]; }
  clear() { const h = this.hit; h.go = h.menu = h.mute = h.map = h.cry = h.lamp = h.grab = false; }
}
