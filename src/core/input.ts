import { clamp } from './math';

/** Keyboard, mouse, touch and gamepad, folded into the few things a falcon can do. */
export class Input {
  fwd = 0; side = 0; rise = 0; boost = false;
  lookX = 0; lookY = 0;
  touch = false; enabled = true; pad = false;
  sense = 1; invert = false;
  /** Set for one frame. */
  hit = { ping: false, lamp: false, map: false, menu: false, form: 0, any: false, skip: false };
  private keys = new Set<string>();
  private drag: { id: number; x: number; y: number; t: number; far: number } | null = null;
  private stick: { id: number; x: number; y: number } | null = null;
  private sx = 0; private sy = 0;
  private touches = { up: false, down: false, boost: false };
  private padWas: boolean[] = [];
  active = 0;

  constructor(private el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code); this.hit.any = true; this.active++;
      if (e.code === 'KeyE') this.hit.ping = true;
      if (e.code === 'KeyF') this.hit.lamp = true;
      if (e.code === 'KeyM' || e.code === 'Tab') this.hit.map = true;
      if (e.code === 'Escape') this.hit.menu = true;
      if (/^Digit[1-9]$/.test(e.code)) this.hit.form = +e.code[5];
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.drag = this.stick = null; this.sx = this.sy = 0; });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('mousemove', (e) => { if (document.pointerLockElement === el) { this.lookX += e.movementX * 0.0021; this.lookY += e.movementY * 0.0021; } });
    el.addEventListener('pointerdown', (e) => {
      this.hit.any = true; this.active++;
      if (e.pointerType === 'touch') {
        this.touch = true; el.setPointerCapture(e.pointerId);
        if (e.clientX < innerWidth * 0.42 && !this.stick) this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY };
        else if (!this.drag) this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), far: 0 };
        return;
      }
      if (document.pointerLockElement === el) { if (e.button === 0) this.hit.ping = true; if (e.button === 2) this.hit.lamp = true; return; }
      if (this.enabled) this.lock();
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), far: 0 };
    });
    el.addEventListener('pointermove', (e) => {
      if (this.stick?.id === e.pointerId) { this.sx = clamp((e.clientX - this.stick.x) / 62, -1, 1); this.sy = clamp((e.clientY - this.stick.y) / 62, -1, 1); return; }
      if (this.drag?.id !== e.pointerId || document.pointerLockElement === el) return;
      const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y;
      this.drag.x = e.clientX; this.drag.y = e.clientY; this.drag.far += Math.abs(dx) + Math.abs(dy);
      this.lookX += dx * 0.0046; this.lookY += dy * 0.0046;
    });
    const up = (e: PointerEvent) => {
      if (this.stick?.id === e.pointerId) { this.stick = null; this.sx = this.sy = 0; }
      if (this.drag?.id === e.pointerId) { if (e.pointerType === 'touch' && this.drag.far < 12 && performance.now() - this.drag.t < 280) this.hit.ping = true; this.drag = null; }
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  lock() { try { const p = this.el.requestPointerLock() as unknown as Promise<void> | undefined; p?.catch?.(() => { /* dragging works too */ }); } catch { /* the same */ } }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
  button(k: 'up' | 'down' | 'boost', on: boolean) { this.touches[k] = on; }

  update() {
    const k = (...c: string[]) => (c.some((x) => this.keys.has(x)) ? 1 : 0);
    let f = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - this.sy, s = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + this.sx, r = k('Space') - k('KeyC', 'ControlLeft', 'KeyQ');
    r += (this.touches.up ? 1 : 0) - (this.touches.down ? 1 : 0);
    let b = !!k('ShiftLeft', 'ShiftRight') || this.touches.boost || (this.touch && Math.hypot(this.sx, this.sy) > 0.97);
    const g = navigator.getGamepads?.().find((p) => p && p.mapping === 'standard');
    this.pad = !!g;
    if (g) {
      const d = (v: number) => (Math.abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86);
      s += d(g.axes[0]); f -= d(g.axes[1]); this.lookX += d(g.axes[2]) * 0.042; this.lookY += d(g.axes[3]) * 0.034;
      const on = (i: number) => !!g.buttons[i]?.pressed, edge = (i: number) => on(i) && !this.padWas[i];
      r += (g.buttons[7]?.value ?? 0) - (g.buttons[6]?.value ?? 0); b ||= on(5) || on(4);
      if (edge(0)) this.hit.ping = this.hit.any = true; if (edge(2)) this.hit.lamp = true; if (edge(3) || edge(8)) this.hit.map = true; if (edge(9)) this.hit.menu = true;
      this.padWas = g.buttons.map((q) => q.pressed);
    }
    this.fwd = clamp(f, -1, 1); this.side = clamp(s, -1, 1); this.rise = clamp(r, -1, 1); this.boost = b;
  }
  /** What the eye turned by since the last frame. */
  take() { const x = this.lookX * this.sense, y = this.lookY * this.sense * (this.invert ? -1 : 1); this.lookX = this.lookY = 0; return [x, y] as const; }
  clear() { const h = this.hit; h.ping = h.lamp = h.map = h.menu = h.any = h.skip = false; h.form = 0; }
}
