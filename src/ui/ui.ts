import { Vector3, type PerspectiveCamera } from 'three';
import type { Ctx } from '../game/ctx';
import { ENTRIES, PARTS, type Entry, type Part } from '../game/entries';
import type { Settings } from '../game/save';
import { Chart } from './map';

const el = (tag: string, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

/** Everything that is written on the screen. */
export class Ui {
  root = document.getElementById('ui')!;
  private sayBox = el('div', 'say'); private goalBox = el('div', 'goal'); private chap = el('div', 'chap'); private big = el('div', 'big'); private toast = el('div', 'toast'); private hintBox = el('div', 'hints'); private comp = el('div', 'comp', '<i></i>'); private count = el('div', 'count');
  private sheet = el('div', 'sheet'); private touchBox = el('div', 'touch'); private vign = el('div', 'vign');
  private queue: { t: string; s: number }[] = []; private left = 0;
  private page: 'none' | 'menu' | 'book' | 'start' = 'none';
  get open() { return this.page; }
  set open(v) { this.page = v; this.root.classList.toggle('shut', v !== 'none'); }
  private c!: Ctx; chart!: Chart; private compAt: Vector3 | null = null; private compT = 0; private v = new Vector3(); private goalText = '';
  onQuality: () => void = () => {};
  constructor() { this.root.append(this.vign, this.comp, this.goalBox, this.count, this.chap, this.big, this.toast, this.hintBox, this.sayBox, this.touchBox, this.sheet); }
  bind(c: Ctx) { this.c = c; this.chart = new Chart(c); if (matchMedia('(pointer: coarse)').matches) this.touches(); }

  // ---- Words
  say(t: string, s = 0) { if (this.queue.length > 4) this.queue.shift(); this.queue.push({ t, s: s || 2 + t.length * 0.17 }); }
  hush() { this.queue.length = 0; this.left = Math.min(this.left, 0.3); }
  goal(t: string | null) { if (t === this.goalText) return; this.goalText = t ?? ''; this.goalBox.classList.remove('on', 'dim'); if (!t) return; setTimeout(() => { this.goalBox.textContent = this.goalText; if (this.goalText) this.goalBox.classList.add('on'); setTimeout(() => this.goalBox.classList.add('dim'), 7000); }, 700); }
  remind() { this.goalBox.classList.remove('dim'); setTimeout(() => this.goalBox.classList.add('dim'), 4000); }
  chapter(no: string, name: string, line = '') { this.chap.innerHTML = `<b>${name}</b><span>${no}</span><em>${line}</em>`; this.chap.classList.add('on'); setTimeout(() => this.chap.classList.remove('on'), 6200); }
  title(on: boolean) { if (on === this.big.classList.contains('on')) return; if (on) this.big.innerHTML = '<b><i>雪</i><i>下</i><i>天</i><i>宫</i></b><span>一盏灯，一声哨，十二年</span>'; this.big.classList.toggle('on', on); }
  private toastT = 0; private waiting: [Entry, number, number][] = []; private busy = 0;
  /** One at a time, and never over the great title. */
  found(e: Entry, n: number, total: number) { this.waiting.push([e, n, total]); }
  private showFound(e: Entry, n: number, total: number) { this.busy = 3.4; this.toast.className = 'toast ' + e.g; void this.toast.offsetWidth; this.toast.innerHTML = `<b>${e.n}</b><p>${e.t}</p><u>${PARTS[e.g]}<br>${n}／${total}</u>`; this.toast.classList.add('on'); clearTimeout(this.toastT); this.toastT = window.setTimeout(() => this.toast.classList.remove('on'), 5200 + e.t.length * 70); }
  private hints = new Map<string, HTMLElement>();
  hint(id: string, keys: string, text: string) { if (this.hints.has(id)) return; const t = this.c.input.touch, e = el('div', 'hint', `${(t ? '' : keys).split(' ').filter(Boolean).map((k) => `<kbd>${k}</kbd>`).join('')}<span>${text}</span>`); this.hintBox.append(e); this.hints.set(id, e); requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('on'))); }
  unhint(id: string) { const e = this.hints.get(id); if (!e) return; this.hints.delete(id); e.classList.remove('on'); setTimeout(() => e.remove(), 700); }
  clearHints() { for (const k of [...this.hints.keys()]) this.unhint(k); }
  compass(p: Vector3, sec = 4.2) { this.compAt = p; this.compT = Math.max(this.compT, sec); }

  update(dt: number, cam: PerspectiveCamera, danger: number) {
    if (this.left > 0) { this.left -= dt; if (this.left <= 0) { this.sayBox.classList.remove('on'); this.left = -0.55; } } else if (this.left < 0) this.left = Math.min(0, this.left + dt);
    else if (this.queue.length) { const q = this.queue.shift()!; this.sayBox.textContent = q.t; this.sayBox.classList.add('on'); this.left = q.s; }
    if ((this.busy -= dt) < 0 && this.waiting.length && !this.big.classList.contains('on') && !this.c.story.led) this.showFound(...this.waiting.shift()!);
    this.vign.style.opacity = String(danger);
    this.compT -= dt; const s = this.comp.style;
    if (this.compT > 0 && this.compAt) {
      const v = this.v.copy(this.compAt).project(cam), back = v.z > 1; let x = v.x, y = v.y; if (back) { x = -x; y = -y; }
      const off = back || Math.abs(x) > 0.86 || Math.abs(y) > 0.8; if (off) { const k = Math.max(Math.abs(x) / 0.86, Math.abs(y) / 0.8, 1e-3); x /= k; y /= k; }
      s.left = (x * 0.5 + 0.5) * 100 + '%'; s.top = (0.5 - y * 0.5) * 100 + '%'; s.opacity = String(Math.min(1, this.compT / 1.4)); this.comp.classList.toggle('edge', off); (this.comp.firstElementChild as HTMLElement).style.transform = `rotate(${Math.atan2(x * cam.aspect, y)}rad)`;
    } else s.opacity = '0';
  }

  // ---- The first page
  start(returning: boolean, count: number, total: number, on: (fresh: boolean) => void) {
    this.open = 'start'; this.sheet.className = 'sheet first on'; this.sheet.innerHTML = `<div class="wick"></div><h1>雪下天宫</h1><p>${returning ? `你飞到过 ${count} 处，还有 ${total - count} 处没有见过。` : '戴上耳机。把屋里的灯关掉。'}</p><div class="btns">${returning ? '<button data-a="go">接着飞</button><button data-a="new" class="low">从头开始</button>' : '<button data-a="go">点灯</button>'}</div><small>键盘鼠标 / 手柄 / 触屏　·　内容含黑暗、虫类与惊吓</small>`;
    let sure = false;
    this.sheet.onclick = (e) => { const b = (e.target as HTMLElement).closest('button'); if (!b) return; const a = b.dataset.a!; if (a === 'new' && !sure) { sure = true; b.textContent = '真的从头？'; return; } this.sheet.onclick = null; this.sheet.classList.remove('on'); this.open = 'none'; on(a === 'new'); };
  }
  loading(k: number) { const w = this.sheet.querySelector('.wick') as HTMLElement | null; if (w) w.style.setProperty('--k', String(k)); }

  // ---- Pause, settings, map and book
  close() { if (this.open === 'none' || this.open === 'start') return; this.open = 'none'; this.sheet.classList.remove('on'); this.c.input.enabled = true; this.c.audio.play('page', { gain: 0.5, wet: 0 }); }
  menu() {
    this.open = 'menu'; this.c.input.enabled = false; this.c.input.unlock(); const s = this.c.save.set, sl = (k: keyof Settings, n: string, a: number, b: number) => `<label>${n}<input type="range" min="${a}" max="${b}" step="0.01" value="${s[k]}" data-k="${k}"></label>`;
    this.sheet.className = 'sheet pause on'; this.sheet.innerHTML = `<div class="card"><h2>歇一歇</h2><div class="btns"><button data-a="go">继续飞</button><button data-a="map">地图</button><button data-a="book">见闻</button>${this.c.story.canRest ? '<button data-a="home">回到歇脚处</button>' : ''}</div><div class="cols"><section><h3>设置</h3>${sl('master', '总音量', 0, 1)}${sl('music', '音乐', 0, 1)}${sl('sound', '声响', 0, 1)}${sl('sense', '视角速度', 0.3, 2.2)}
      <label>画质<select data-k="tier"><option value="auto">自动</option><option value="low">流畅</option><option value="mid">均衡</option><option value="high">精细</option></select></label><label class="ck"><input type="checkbox" data-k="invert"${s.invert ? ' checked' : ''}>上下反转</label><label class="ck"><input type="checkbox" data-k="gentle"${s.gentle ? ' checked' : ''}>减少惊吓与晃动</label></section>
      <section><h3>操作</h3><dl><dt>W A S D</dt><dd>飞</dd><dt>鼠标</dt><dd>朝向</dd><dt>空格 / C</dt><dd>升 / 降</dd><dt>Shift</dt><dd>疾飞</dd><dt>E 或左键</dt><dd>鸣叫，照出轮廓，远处的哨会应</dd><dt>F 或右键</dt><dd>灭灯 / 点灯</dd><dt>M</dt><dd>地图与见闻</dd><dt>1–7</dt><dd>换翅膀</dd></dl><button data-a="reset" class="low">从头开始</button></section></div></div>`;
    (this.sheet.querySelector('select') as HTMLSelectElement).value = s.tier; let sure = false;
    this.sheet.oninput = (e) => { const i = e.target as HTMLInputElement, k = i.dataset.k as keyof Settings; (s as any)[k] = i.type === 'checkbox' ? i.checked : i.type === 'range' ? +i.value : i.value; this.apply(); };
    this.sheet.onclick = (e) => { const b = (e.target as HTMLElement).closest('button'); if (!b) return; const a = b.dataset.a; if (a === 'go' || a === 'home') { this.close(); this.c.input.lock(); if (a === 'home') this.c.story.rest(); } else if (a === 'map' || a === 'book') this.book(a); else if (a === 'reset') { if (!sure) { sure = true; b.textContent = '真的从头？'; return; } this.c.save.wipe(); this.c.save.off = true; location.reload(); } };
  }
  apply() { const s = this.c.save.set; this.c.input.sense = s.sense; this.c.input.invert = s.invert; this.c.audio.volumes(); this.c.save.writeSettings(); this.onQuality(); }
  book(tab: 'map' | 'book' = 'map') {
    const c = this.c; this.open = 'book'; c.input.enabled = false; c.input.unlock(); c.audio.play('page', { gain: 0.6, wet: 0 });
    const tabs = `<nav><button data-a="map" class="${tab === 'map' ? 'on' : ''}">地图</button><button data-a="book" class="${tab === 'book' ? 'on' : ''}">见闻 ${c.journal.count}／${c.journal.total}</button><button data-a="x" aria-label="关上">合上</button></nav>`;
    this.sheet.className = 'sheet book on';
    if (tab === 'map') { this.sheet.innerHTML = tabs + '<canvas></canvas>'; c.ui.chart.draw(this.sheet.querySelector('canvas')!); }
    else {
      const next = ENTRIES.filter((e) => !c.journal.has(e.id));
      this.sheet.innerHTML = tabs + `<div class="list">${(Object.keys(PARTS) as Part[]).map((g) => { const l = ENTRIES.filter((e) => e.g === g), n = l.filter((e) => c.journal.has(e.id)).length; return `<section><h3>${PARTS[g]}<small>${n}／${l.length}</small></h3>${l.map((e) => (c.journal.has(e.id) ? `<article><b>${e.n}</b><p>${e.t}</p></article>` : `<article class="no"><b>？</b><p>${e.c}</p></article>`)).join('')}</section>`; }).join('')}</div>`; void next;
    }
    this.sheet.oninput = null; this.sheet.onclick = (e) => { const b = (e.target as HTMLElement).closest('button'); if (!b) return; const a = b.dataset.a; if (a === 'x') { this.close(); c.input.lock(); } else if (a !== tab) this.book(a as 'map' | 'book'); };
  }
  /** The last page. */
  ending(kind: 'in' | 'home', lines: string[], done: () => void) {
    this.clearHints(); this.goal(null); const c = this.c; this.open = 'start'; this.sheet.className = 'sheet end ' + kind; this.sheet.innerHTML = `<div class="roll">${lines.map((l, i) => `<p style="animation-delay:${1 + i * 3.4}s">${l}</p>`).join('')}<div class="fin" style="animation-delay:${2.5 + lines.length * 3.4}s"><h1>雪下天宫</h1><p>见闻 ${c.journal.count}／${c.journal.total}</p><div class="btns"><button>飞回去</button></div></div></div>`; void this.sheet.offsetWidth; this.sheet.classList.add('on'); c.input.unlock();
    this.sheet.onclick = (e) => { if (!(e.target as HTMLElement).closest('button')) return; this.sheet.onclick = null; this.sheet.classList.remove('on'); this.open = 'none'; done(); };
  }
  private touches() {
    this.c.input.touch = true; const b = (cls: string, t: string, on: (d: boolean) => void) => { const e = el('button', cls, t); e.addEventListener('pointerdown', (v) => { v.preventDefault(); e.setPointerCapture(v.pointerId); e.classList.add('on'); on(true); }); const up = () => { e.classList.remove('on'); on(false); }; e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); this.touchBox.append(e); };
    const i = this.c.input; b('t-w', '哨', (d) => d && (i.hit.ping = i.hit.any = true)); b('t-l', '灯', (d) => d && (i.hit.lamp = true)); b('t-u', '升', (d) => i.button('up', d)); b('t-d', '降', (d) => i.button('down', d)); b('t-b', '疾', (d) => i.button('boost', d)); b('t-m', '图', (d) => d && (i.hit.map = true)); b('t-e', '歇', (d) => d && (i.hit.menu = true));
    this.touchBox.classList.add('on');
  }
  hud(on: boolean) { this.root.classList.toggle('bare', !on); }
}
