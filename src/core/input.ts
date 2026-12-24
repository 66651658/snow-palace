import { clamp } from './math';

/** Keyboard, mouse, touch and gamepad, folded into the two things a falcon can do: turn, and beat its wings.
 *  The bird turns towards the pointer; nothing has to be locked, dragged or learned. */
export class Input {
  x = 0; y = 0; beat = false; slow = false; touch = false; enabled = false;
  /** Set for one frame. */
  hit = { go: false, menu: false, mute: false };
  /** Which way the player is steering, to know when the hint has done its work. */
  used = { turn: 0, beat: 0, keys: false };
  private keys = new Set<string>(); private mx = 0; private my = 0; private moved = false; private down = new Set<number>(); private held = false; private stick: { id: number; x: number; y: number } | null = null; private sx = 0; private sy = 0; private padWas = false; private padMenu = false;
  constructor(el: HTMLElement) {
    addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (this.enabled && (e.code === 'Space' || e.code.startsWith('Arrow') || e.code === 'Tab')) e.preventDefault(); if (e.repeat) return; this.keys.add(e.code); if (e.code === 'Escape' || e.code === 'KeyP') this.hit.menu = true; else if (e.code === 'KeyM') this.hit.mute = true; else { this.hit.go = true; if (/Arrow|Key[WASD]/.test(e.code)) { this.used.keys = true; this.moved = false; } } });
    addEventListener('keyup', (e) => this.keys.delete(e.code)); addEventListener('blur', () => this.reset());
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') { if (this.stick?.id === e.pointerId) { const R = Math.min(90, innerWidth * 0.2); this.sx = clamp((e.clientX - this.stick.x) / R, -1, 1); this.sy = clamp((e.clientY - this.stick.y) / R, -1, 1); if (Math.hypot(this.sx, this.sy) > 1.2) { this.stick.x += (e.clientX - this.stick.x) * 0.1; this.stick.y += (e.clientY - this.stick.y) * 0.1; } } return; }
      this.mx = (e.clientX / innerWidth) * 2 - 1; this.my = (e.clientY / innerHeight) * 2 - 1; this.moved = true;
    });
    el.addEventListener('pointerdown', (e) => { this.hit.go = true; if (e.pointerType === 'touch') { this.touch = true; if (!this.stick) this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; else this.down.add(e.pointerId); } else { if (e.button === 2) this.held = true; else this.down.add(e.pointerId); this.mx = (e.clientX / innerWidth) * 2 - 1; this.my = (e.clientY / innerHeight) * 2 - 1; } });
    const up = (e: PointerEvent) => { if (e.button === 2) this.held = false; this.down.delete(e.pointerId); if (this.stick?.id === e.pointerId) { this.stick = null; this.sx = this.sy = 0; } }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
    document.addEventListener('pointerleave', () => { this.mx = this.my = 0; });
  }
  reset() { this.held = false; this.keys.clear(); this.down.clear(); this.stick = null; this.sx = this.sy = 0; }
  /** Where the finger went down and how far it has moved, for drawing it. */
  get finger() { return this.stick ? { x: this.stick.x, y: this.stick.y, dx: this.sx, dy: this.sy } : null; }
  update(dt: number) {
    const k = (...c: string[]) => (c.some((x) => this.keys.has(x)) ? 1 : 0), soft = (v: number) => { const a = Math.max(0, Math.abs(v) - 0.05) / 0.62; return Math.sign(v) * Math.min(1, a) ** 1.25; };
    let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + this.sx, y = k('KeyS', 'ArrowDown') - k('KeyW', 'ArrowUp') + this.sy, sl = !!k('KeyQ', 'KeyE', 'ControlLeft') || this.held, b = !!k('Space', 'ShiftLeft', 'ShiftRight', 'Enter') || this.down.size > 0;
    if (this.moved && !this.touch) { x += soft(this.mx); y += soft(this.my); }
    const g = navigator.getGamepads?.().find((p) => p && p.mapping === 'standard');
    if (g) { const d = (v: number) => (Math.abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86); x += d(g.axes[0]) + d(g.axes[2]); y += d(g.axes[1]) + d(g.axes[3]); const on = !!(g.buttons[0]?.pressed || g.buttons[7]?.pressed || g.buttons[5]?.pressed); b ||= on; if (on && !this.padWas) this.hit.go = true; this.padWas = on; const m = !!g.buttons[9]?.pressed; if (m && !this.padMenu) this.hit.menu = true; this.padMenu = m; }
    this.x = clamp(x, -1, 1); this.y = clamp(y, -1, 1); this.beat = b; this.slow = sl || !!g?.buttons[6]?.pressed; if (this.enabled) { if (Math.hypot(this.x, this.y) > 0.3) this.used.turn += dt; if (b) this.used.beat += dt; }
  }
  clear() { this.hit.go = this.hit.menu = this.hit.mute = false; }
}
