import type { Input } from '../core/input';
import name from './title.svg?raw';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;
const svg = (w: number, h: number, body: string) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const ICON = {
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', again: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.500M4.5 4v4.500H9"/>', on: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a7.8 7.8 0 0 1 0 11"/>', off: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', hold: '<path d="M9 5.500v13M15 5.500v13"/>', map: '<path d="M3.500 6.500l5.500-2 6 2 5.500-2v13l-5.500 2-6-2-5.500 2zM9 4.500v13M15 6.500v13"/>',
};
/** Key caps with what is printed on them, and under each what it does, drawn. */
const cap = (t: string, w = 30) => `<g><rect x="1" y="1" width="${w}" height="30" rx="6"/><text x="${1 + w / 2}" y="21">${t}</text></g>`, at = (x: number, y: number, b: string) => `<g transform="translate(${x} ${y})">${b}</g>`;
const DOES = { look: '<circle cx="24" cy="24" r="4.500" class="f"/><path d="M5 24c6-9 12-12 19-12s13 3 19 12c-6 9-12 12-19 12S11 33 5 24z"/>', move: '<path d="M24 6v36M6 24h36M18 12l6-6 6 6M18 36l6 6 6-6M12 18l-6 6 6 6M36 18l6 6-6 6"/>', up: '<path d="M24 40V9M13 20l11-11 11 11"/>', down: '<path d="M24 8v31M13 28l11 11 11-11"/>', fast: '<path d="M8 12l12 12L8 36M23 12l12 12-12 12"/>', cry: '<circle cx="12" cy="24" r="3.500" class="f"/><path d="M20 16a12 12 0 0 1 0 16M27 11a20 20 0 0 1 0 26M34 6a28 28 0 0 1 0 36"/>', map: '<path d="M6 12l12-5 12 5 12-5v29l-12 5-12-5-12 5zM18 7v29M30 12v29"/>', mute: '<path d="M8 19v10h7l9 8V11l-9 8zM31 18a8.500 8.500 0 0 1 0 12M36 13a16 16 0 0 1 0 22"/>', hold: '<path d="M18 11v26M30 11v26"/>' };
const pic = (k: keyof typeof DOES) => svg(48, 48, DOES[k]), MOUSE = '<rect x="13" y="1" width="24" height="36" rx="12"/><path d="M25 8v7"/>', WASD = at(32, 0, cap('W')) + at(0, 34, cap('A')) + at(32, 34, cap('S')) + at(64, 34, cap('D'));
const item = (keys: string, w: number, h: number, does: keyof typeof DOES) => `<span>${svg(w, h, keys)}<i>${pic(does)}</i></span>`;
const KEYS = `<div class="keys m">${item(at(0, 14, MOUSE), 50, 66, 'look')}${item(WASD, 96, 66, 'move')}${item(at(0, 34, cap('Space', 84)), 86, 66, 'up')}${item(at(0, 34, cap('C')), 32, 66, 'down')}${item(at(0, 34, cap('Shift', 54)), 56, 66, 'fast')}${item(at(0, 34, cap('E')), 32, 66, 'cry')}${item(at(0, 34, cap('M')), 32, 66, 'map')}${item(at(0, 34, cap('N')), 32, 66, 'mute')}${item(at(0, 34, cap('Esc', 44)), 46, 66, 'hold')}</div>`;
const TOUCH = `<div class="keys t">${item('<circle cx="33" cy="33" r="27" stroke-opacity=".5"/><circle cx="33" cy="22" r="11" class="f"/>', 66, 66, 'move')}${item('<circle cx="33" cy="33" r="9" class="f"/><path d="M14 26l-7 7 7 7M52 26l7 7-7 7"/>', 66, 66, 'look')}${item('<circle cx="33" cy="33" r="7" class="f"/><circle cx="33" cy="33" r="16"/><circle cx="33" cy="33" r="25" stroke-opacity=".5"/>', 66, 66, 'cry')}</div>`;
const key = (x: number, y: number, a: number, c = '') => `<g transform="translate(${x} ${y})"><rect width="24" height="24" rx="5"/><path class="f ${c}" transform="rotate(${a} 12 12)" d="M12 7l5 8H7z"/></g>`;
/** Everything on the glass: an ember, the name once, and one picture of how to steer. No words. */
export class Ui {
  onGo: () => void = () => {}; onResume: () => void = () => {}; onAgain: () => void = () => {}; onMute: () => boolean = () => false; onHold: () => void = () => {}; onMap: () => void = () => {}; lit = false;
  private hints: HTMLElement[]; private hintT = [0, 0, 0]; private dot: HTMLElement; private thumb: HTMLElement; private px = -99; private py = -99; private idle = 9; private named = false;
  constructor(root: HTMLElement) {
    root.insertAdjacentHTML('beforeend', `<button id="go" aria-label="开始"><i class="halo"></i><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i></button><div id="tap" aria-hidden="true"><span class="m">${svg(44, 66, '<rect x="6" y="10" width="32" height="46" rx="16"/><path d="M22 10v18M6 28h32"/><path class="f lit" d="M8 26v-1a13 13 0 0 1 12-13v14z"/>')}</span><span class="t">${svg(66, 66, '<circle cx="33" cy="33" r="9" class="f"/><circle class="lit" cx="33" cy="33" r="22"/>')}</span></div>
      <div id="name" role="heading" aria-level="1" aria-label="云顶天宫">${name}</div>
      <div class="hint" id="h1">${'<span class="m">' + svg(60, 66, '<rect x="16" y="10" width="28" height="44" rx="14" class="sway"/><path class="sway" d="M30 18v7"/><path d="M6 25l-5 7 5 7M54 25l5 7-5 7"/>') + '</span><span class="m keyed">' + svg(96, 66, WASD) + '</span><span class="m keyed">' + svg(118, 66, at(0, 34, cap('Space', 84)) + '<path d="M104 62V38M97 45l7-7 7 7"/>') + '</span><span class="m keyed">' + svg(62, 66, at(0, 34, cap('C')) + '<path d="M50 37v24M43 54l7 7 7-7"/>') + '</span><span class="t">' + svg(90, 66, '<circle cx="45" cy="33" r="27" stroke-opacity=".5"/><circle cx="45" cy="33" r="11" class="sway f"/><path d="M9 26l-6 7 6 7M81 26l6 7-6 7"/>') + '</span>'}</div>
      <div class="hint" id="h2"><span class="m keyed">${svg(56, 66, at(0, 34, cap('Shift', 54)))}</span>${svg(48, 66, at(0, 24, DOES.fast))}<span class="m keyed" style="margin-left:40px">${svg(32, 66, at(0, 34, cap('E')))}</span><span class="m">${svg(48, 66, at(0, 24, DOES.cry))}</span></div>
      <div class="hint" id="h3"><span class="m keyed">${svg(32, 66, at(0, 34, cap('M')))}</span><span class="glowing">${svg(48, 66, at(0, 24, DOES.map))}</span></div>
      <div id="dot"></div><div id="thumb"><i></i></div><button id="hold" class="btn" aria-label="暂停">${svg(24, 24, ICON.hold)}</button><button id="mapb" class="btn" aria-label="地图">${svg(24, 24, ICON.map)}</button>
      <div id="rest"><div class="row"><button class="btn" data-a="again" aria-label="从头开始">${svg(24, 24, ICON.again)}</button><button class="btn big" data-a="play" aria-label="继续">${svg(24, 24, ICON.play)}</button><button class="btn" data-a="mute" aria-label="声音">${svg(24, 24, ICON.on)}</button><button class="btn" data-a="full" aria-label="全屏">${svg(24, 24, ICON.full)}</button></div>${KEYS}${TOUCH}</div>`);
    this.hints = ['#h1', '#h2', '#h3'].map((q) => $(q)); this.dot = $('#dot'); this.thumb = $('#thumb'); if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
    $('#go').addEventListener('click', () => this.onGo()); $('#hold').addEventListener('click', () => this.onHold()); $('#mapb').addEventListener('click', () => this.onMap());
    const act: Record<string, () => void> = { play: () => this.onResume(), again: () => this.onAgain(), mute: () => this.sound(this.onMute()), full: () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => {}); } };
    $('#rest').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button'); if (b) act[b.dataset.a!](); else if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.keys')) this.onResume(); }); if (!document.documentElement.requestFullscreen) $('[data-a=full]').remove();
    addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; this.px = e.clientX; this.py = e.clientY; this.idle = 0; document.body.classList.remove('touch'); }); addEventListener('pointerdown', (e) => { document.body.classList.toggle('touch', e.pointerType === 'touch'); });
  }
  /** The ember takes with every piece that arrives. */
  load(k: number) { $('#go').style.setProperty('--k', String(k)); }
  /** Nothing can be drawn here. The ember goes red; a touch tries again. */
  fail() { $('#go').classList.add('ready', 'dead'); this.lit = true; this.onGo = () => location.reload(); }
  ready() { this.lit = true; $('#go').classList.add('ready'); $('#tap').classList.add('on'); $('#go').focus({ preventScroll: true }); }
  /** The dark before the start, with nothing in it but the ember. */
  ember(on: boolean) { $('#go').classList.toggle('gone', !on); $('#tap').classList.toggle('on', on); document.body.classList.toggle('play', !on); $('#hold').classList.toggle('on', !on); $('#mapb').classList.toggle('on', !on); for (const h of this.hints) h.classList.remove('on'); this.name(false); if (on) this.hintT.fill(0); else $('#go').blur(); }
  /** side: to the left, where it leaves the palace free. */
  name(on: boolean, side = false) { if (on === this.named) return; this.named = on; const n = $('#name'); if (on) n.classList.toggle('side', side); n.classList.toggle('on', on); }
  rest(on: boolean, muted: boolean) { $('#rest').classList.toggle('on', on); document.body.classList.toggle('play', !on); this.sound(muted); if (on) $('[data-a=play]').focus({ preventScroll: true }); else (document.activeElement as HTMLElement)?.blur(); }
  sound(muted: boolean) { $('[data-a=mute]').innerHTML = svg(24, 24, muted ? ICON.off : ICON.on); }
  /** Shows how to steer only to those who have not found out; each thing once, and not for long. */
  update(dt: number, t: number, i: Input, playing: boolean, lamps = 0, mapped = false) {
    const T = this.hintT, one = playing && t > 1.5 && (i.used.look < 0.6 || i.used.move < 1.2) && T[0] < 8, two = playing && !one && t > 9 && (i.used.fast < 0.4 || (i.used.cry < 1 && !i.touch)) && T[1] < 6, three = playing && !one && !two && lamps > 0 && t > 14 && !mapped && T[2] < 9; [one, two, three].forEach((on, k) => { if (on) T[k] += dt; this.hints[k].classList.toggle('on', on); });
    this.idle += dt; const g = i.finger; this.dot.style.opacity = playing && !i.touch && this.idle < 2.5 ? '0.55' : '0'; this.dot.style.transform = `translate(${this.px}px, ${this.py}px)`; this.thumb.style.opacity = g && playing ? '1' : '0'; if (g) { this.thumb.style.transform = `translate(${g.x}px, ${g.y}px)`; (this.thumb.firstElementChild as HTMLElement).style.transform = `translate(${g.dx * 40}px, ${g.dy * 40}px)`; }
  }
}
