import type { Input } from '../core/input';
import name from './title.svg?raw';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;
const svg = (w: number, h: number, body: string) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const ICON = {
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', again: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.500M4.5 4v4.500H9"/>', on: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a7.8 7.8 0 0 1 0 11"/>', off: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', hold: '<path d="M9 5.500v13M15 5.500v13"/>',
};
const key = (x: number, y: number, a: number, c = '') => `<g transform="translate(${x} ${y})"><rect width="24" height="24" rx="5"/><path class="f ${c}" transform="rotate(${a} 12 12)" d="M12 7l5 8H7z"/></g>`;
/** Everything on the glass: an ember, the name once, and one picture of how to steer. No words. */
export class Ui {
  onGo: () => void = () => {}; onResume: () => void = () => {}; onAgain: () => void = () => {}; onMute: () => boolean = () => false; onHold: () => void = () => {}; lit = false;
  private hint: HTMLElement; private hintT = 0; private dot: HTMLElement; private thumb: HTMLElement; private px = -99; private py = -99; private idle = 9; private named = false;
  constructor(root: HTMLElement) {
    root.insertAdjacentHTML('beforeend', `<button id="go" aria-label="开始"><i class="halo"></i><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i></button><div id="tap" aria-hidden="true"><span class="m">${svg(44, 66, '<rect x="6" y="10" width="32" height="46" rx="16"/><path d="M22 10v18M6 28h32"/><path class="f lit" d="M8 26v-1a13 13 0 0 1 12-13v14z"/>')}</span><span class="t">${svg(66, 66, '<circle cx="33" cy="33" r="9" class="f"/><circle class="lit" cx="33" cy="33" r="22"/>')}</span></div>
      <div id="name" role="heading" aria-level="1" aria-label="云顶天宫">${name}</div>
      <div class="hint">${'<span class="m">' + svg(60, 66, '<rect x="16" y="10" width="28" height="44" rx="14" class="sway"/><path class="sway" d="M30 18v7"/><path d="M6 25l-5 7 5 7M54 25l5 7-5 7"/>') + '</span><span class="m">' + svg(84, 66, key(30, 6, 0, 'k1') + key(2, 34, -90, 'k2') + key(30, 34, 180, 'k1') + key(58, 34, 90, 'k2')) + '</span><span class="t">' + svg(90, 66, '<circle cx="45" cy="33" r="27" stroke-opacity=".5"/><circle cx="45" cy="33" r="11" class="sway f"/><path d="M9 26l-6 7 6 7M81 26l6 7-6 7"/>') + '</span>'}</div>
      <div id="dot"></div><div id="thumb"><i></i></div><button id="hold" class="btn" aria-label="暂停">${svg(24, 24, ICON.hold)}</button>
      <div id="rest"><button class="btn" data-a="again" aria-label="从头开始">${svg(24, 24, ICON.again)}</button><button class="btn big" data-a="play" aria-label="继续">${svg(24, 24, ICON.play)}</button><button class="btn" data-a="mute" aria-label="声音">${svg(24, 24, ICON.on)}</button><button class="btn" data-a="full" aria-label="全屏">${svg(24, 24, ICON.full)}</button></div>`);
    this.hint = $('.hint'); this.dot = $('#dot'); this.thumb = $('#thumb'); if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
    $('#go').addEventListener('click', () => this.onGo()); $('#hold').addEventListener('click', () => this.onHold());
    const act: Record<string, () => void> = { play: () => this.onResume(), again: () => this.onAgain(), mute: () => this.sound(this.onMute()), full: () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => {}); } };
    $('#rest').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button'); if (b) act[b.dataset.a!](); else if (e.target === e.currentTarget) this.onResume(); }); if (!document.documentElement.requestFullscreen) $('[data-a=full]').remove();
    addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; this.px = e.clientX; this.py = e.clientY; this.idle = 0; document.body.classList.remove('touch'); }); addEventListener('pointerdown', (e) => { document.body.classList.toggle('touch', e.pointerType === 'touch'); });
  }
  /** The ember takes with every piece that arrives. */
  load(k: number) { $('#go').style.setProperty('--k', String(k)); }
  /** Nothing can be drawn here. The ember goes red; a touch tries again. */
  fail() { $('#go').classList.add('ready', 'dead'); this.lit = true; this.onGo = () => location.reload(); }
  ready() { this.lit = true; $('#go').classList.add('ready'); $('#tap').classList.add('on'); $('#go').focus({ preventScroll: true }); }
  /** The dark before the start, with nothing in it but the ember. */
  ember(on: boolean) { $('#go').classList.toggle('gone', !on); $('#tap').classList.toggle('on', on); document.body.classList.toggle('play', !on); $('#hold').classList.toggle('on', !on); this.hint.classList.remove('on'); this.name(false); if (on) this.hintT = 0; else $('#go').blur(); }
  /** side: to the left, where it leaves the palace free. */
  name(on: boolean, side = false) { if (on === this.named) return; this.named = on; const n = $('#name'); if (on) n.classList.toggle('side', side); n.classList.toggle('on', on); }
  rest(on: boolean, muted: boolean) { $('#rest').classList.toggle('on', on); document.body.classList.toggle('play', !on); this.sound(muted); if (on) $('[data-a=play]').focus({ preventScroll: true }); else (document.activeElement as HTMLElement)?.blur(); }
  sound(muted: boolean) { $('[data-a=mute]').innerHTML = svg(24, 24, muted ? ICON.off : ICON.on); }
  /** Shows how to steer only to those who have not found out; once, and not for long. */
  update(dt: number, t: number, i: Input, playing: boolean) {
    const show = playing && t > 3.5 && i.used.turn < 0.8 && this.hintT < 6; if (show) this.hintT += dt; this.hint.classList.toggle('on', show);
    this.idle += dt; const g = i.finger; this.dot.style.opacity = playing && !i.touch && this.idle < 2.5 ? '0.55' : '0'; this.dot.style.transform = `translate(${this.px}px, ${this.py}px)`; this.thumb.style.opacity = g && playing ? '1' : '0'; if (g) { this.thumb.style.transform = `translate(${g.x}px, ${g.y}px)`; (this.thumb.firstElementChild as HTMLElement).style.transform = `translate(${g.dx * 40}px, ${g.dy * 40}px)`; }
  }
}
