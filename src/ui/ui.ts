import type { Input } from '../core/input';
import name from './title.svg?raw';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;
const svg = (w: number, h: number, body: string) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const ICON = {
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', again: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.500M4.5 4v4.500H9"/>', on: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a7.8 7.8 0 0 1 0 11"/>', off: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', hold: '<path d="M9 5.500v13M15 5.500v13"/>',
};
const key = (x: number, y: number, a: number, c = '') => `<g transform="translate(${x} ${y})"><rect width="24" height="24" rx="5"/><path class="f ${c}" transform="rotate(${a} 12 12)" d="M12 7l5 8H7z"/></g>`;
/** Everything on the glass: the name once, and a few pictures of keys. No words. */
export class Ui {
  onGo: () => void = () => {}; onResume: () => void = () => {}; onAgain: () => void = () => {}; onMute: () => boolean = () => false; onHold: () => void = () => {};
  private hints: { el: HTMLElement; t: number }[] = []; private dot: HTMLElement; private thumb: HTMLElement; private px = -99; private py = -99; private idle = 9;
  constructor(root: HTMLElement) {
    root.insertAdjacentHTML('beforeend', `<div id="name" role="heading" aria-level="1" aria-label="云顶天宫">${name}</div>
      <button id="go" aria-label="开始">${svg(80, 80, '<circle class="ring" cx="40" cy="40" r="36"/><circle class="run" cx="40" cy="40" r="36" stroke-dasharray="226.2" stroke-dashoffset="226.2"/><path class="tri" d="M33 26v28l22-14z"/>')}</button>
      <div class="hint">${'<span class="m">' + svg(60, 66, '<rect x="16" y="10" width="28" height="44" rx="14" class="sway"/><path class="sway" d="M30 18v7"/><path d="M6 25l-5 7 5 7M54 25l5 7-5 7"/>') + '</span><span class="m">' + svg(84, 66, key(30, 6, 0, 'k1') + key(2, 34, -90, 'k2') + key(30, 34, 180, 'k1') + key(58, 34, 90, 'k2')) + '</span><span class="t">' + svg(90, 66, '<circle cx="45" cy="33" r="27" stroke-opacity=".5"/><circle cx="45" cy="33" r="11" class="sway f"/><path d="M9 26l-6 7 6 7M81 26l6 7-6 7"/>') + '</span>'}</div>
      <div class="hint">${'<span class="m">' + svg(120, 66, '<g class="push"><rect x="4" y="22" width="112" height="28" rx="7"/><path d="M42 33v6h36v-6"/><rect class="f lit" x="6" y="24" width="108" height="24" rx="5"/></g>') + '</span><span class="m">' + svg(44, 66, '<rect x="6" y="10" width="32" height="46" rx="16"/><path d="M22 10v18M6 28h32"/><path class="f lit" d="M8 26v-1a13 13 0 0 1 12-13v14z"/>') + '</span><span class="t">' + svg(90, 66, '<circle cx="24" cy="38" r="17" stroke-opacity=".45"/><circle cx="24" cy="38" r="7" class="f"/><g class="push"><circle cx="70" cy="30" r="8"/></g><circle class="lit" cx="70" cy="30" r="17"/>') + '</span><span>' + svg(84, 66, '<path class="push" d="M42 40c-9-12-22-20-38-18 9 3 15 7 20 13 5 5 10 8 18 8s13-3 18-8c5-6 11-10 20-13-16-2-29 6-38 18z"/>') + '</span>'}</div>
      <div id="dot"></div><div id="thumb"><i></i></div><button id="hold" class="btn" aria-label="暂停">${svg(24, 24, ICON.hold)}</button>
      <div id="rest"><button class="btn" data-a="again" aria-label="从头开始">${svg(24, 24, ICON.again)}</button><button class="btn big" data-a="play" aria-label="继续">${svg(24, 24, ICON.play)}</button><button class="btn" data-a="mute" aria-label="声音">${svg(24, 24, ICON.on)}</button><button class="btn" data-a="full" aria-label="全屏">${svg(24, 24, ICON.full)}</button></div>`);
    this.hints = [...document.querySelectorAll<HTMLElement>('.hint')].map((el) => ({ el, t: 0 })); this.dot = $('#dot'); this.thumb = $('#thumb'); if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
    $('#go').addEventListener('click', () => this.onGo()); $('#hold').addEventListener('click', () => this.onHold());
    const act: Record<string, () => void> = { play: () => this.onResume(), again: () => this.onAgain(), mute: () => this.sound(this.onMute()), full: () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => {}); } };
    $('#rest').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button'); if (b) act[b.dataset.a!](); else if (e.target === e.currentTarget) this.onResume(); }); if (!document.documentElement.requestFullscreen) $('[data-a=full]').remove();
    addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; this.px = e.clientX; this.py = e.clientY; this.idle = 0; document.body.classList.remove('touch'); }); addEventListener('pointerdown', (e) => { document.body.classList.toggle('touch', e.pointerType === 'touch'); });
    requestAnimationFrame(() => { $('#name').classList.add('on'); $('#go').classList.add('on'); });
  }
  load(k: number) { ($('#go .run') as SVGElement).style.strokeDashoffset = String(226.2 * (1 - k)); }
  /** Nothing can be drawn here: the evening stays a picture. A touch tries again. */
  fail() { const g = $('#go'); g.classList.add('ready'); $('#go .tri').setAttribute('d', 'M29 40a11 11 0 1 0 3.5-8M29 28v5.5h5.5'); $('#go .tri').setAttribute('style', 'fill:none;stroke:#fff6e6;stroke-width:3;stroke-linecap:round;stroke-linejoin:round'); this.onGo = () => location.reload(); }
  ready() { $('#poster')?.classList.add('off'); $('#go').classList.add('ready'); $('#go').focus({ preventScroll: true }); setTimeout(() => $('#poster')?.remove(), 2200); }
  title(on: boolean) { for (const s of ['#name', '#go']) $(s).classList.toggle('gone', on === false); document.body.classList.toggle('play', !on); $('#hold').classList.toggle('on', !on); if (on) for (const h of this.hints) { h.t = 0; h.el.classList.remove('on'); } else $('#go').blur(); }
  rest(on: boolean, muted: boolean) { $('#rest').classList.toggle('on', on); document.body.classList.toggle('play', !on); this.sound(muted); if (on) $('[data-a=play]').focus({ preventScroll: true }); else (document.activeElement as HTMLElement)?.blur(); }
  sound(muted: boolean) { $('[data-a=mute]').innerHTML = svg(24, 24, muted ? ICON.off : ICON.on); }
  /** Shows how to steer until it has been done, then how to beat the wings; never for long. */
  update(dt: number, t: number, i: Input, playing: boolean) {
    const [a, b] = this.hints, show = (h: { el: HTMLElement; t: number }, on: boolean) => { if (on) h.t += dt; h.el.classList.toggle('on', on); };
    const one = playing && t > 1.6 && i.used.turn < 1.6 && a.t < 9; show(a, one); show(b, playing && !one && t > 3.4 && a.t > 0 && i.used.beat < 0.5 && b.t < 8);
    this.idle += dt; const g = i.finger; this.dot.style.opacity = playing && !i.touch && this.idle < 2.5 ? '0.75' : '0'; this.dot.style.transform = `translate(${this.px}px, ${this.py}px)`; this.thumb.style.opacity = g && playing ? '1' : '0'; if (g) { this.thumb.style.transform = `translate(${g.x}px, ${g.y}px)`; (this.thumb.firstElementChild as HTMLElement).style.transform = `translate(${g.dx * 40}px, ${g.dy * 40}px)`; }
  }
}
