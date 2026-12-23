import type { Ctx } from '../game/ctx';
import { ENTRIES } from '../game/entries';
import { GATE_X, GORGE, HORNS, STAGES, WORLD_R } from '../world/places';
import { hollow, roughGround } from '../world/terrain';

const N = 44, CELL = (WORLD_R * 2) / N, NY = 28, Y0 = -1000, YH = 62;
const px = (s: string) => new Uint8Array(s ? (s.match(/../g) ?? []).map((h) => parseInt(h, 16)) : []);

/** The map: burnt into birch bark, land above, a cut through the mountain below. Only what has been seen is drawn. */
export class Chart {
  seen = new Uint8Array((N * N + N * NY) / 8 + 1); private land: HTMLCanvasElement | null = null; private cut: HTMLCanvasElement | null = null; private bark: HTMLCanvasElement | null = null;
  constructor(private c: Ctx) { const o = px(c.save.d.seen); if (o.length === this.seen.length) this.seen = o; }
  private mark(i: number) { const b = 1 << (i & 7); if (!(this.seen[i >> 3] & b)) { this.seen[i >> 3] |= b; return true; } return false; }
  private is(i: number) { return !!(this.seen[i >> 3] & (1 << (i & 7))); }
  look() {
    const p = this.c.me.pos, i = Math.floor((p.x + WORLD_R) / CELL), j = Math.floor((p.z + WORLD_R) / CELL), high = p.y > 300 ? 3 : 2; let d = false;
    if (this.c.env.below < 0.5) { for (let a = -high; a <= high; a++) for (let b = -high; b <= high; b++) if (a * a + b * b <= high * high + 1 && i + a >= 0 && j + b >= 0 && i + a < N && j + b < N) d = this.mark(i + a + (j + b) * N) || d; }
    else { const k = Math.floor((p.y - Y0) / YH); for (let a = -2; a <= 2; a++) for (let b = -1; b <= 1; b++) if (i + a >= 0 && i + a < N && k + b >= 0 && k + b < NY) d = this.mark(N * N + i + a + (k + b) * N) || d; }
    if (d) this.c.save.d.seen = Array.from(this.seen, (v) => v.toString(16).padStart(2, '0')).join('');
  }
  private canvas(w: number, h: number) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  private build() {
    // Bark
    const b = this.bark = this.canvas(1500, 900), g = b.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 900); gr.addColorStop(0, '#d9c3a0'); gr.addColorStop(0.5, '#cbb089'); gr.addColorStop(1, '#b8986e'); g.fillStyle = gr; g.fillRect(0, 0, 1500, 900);
    for (let i = 0; i < 900; i++) { const y = Math.random() * 900, w = 20 + Math.random() ** 3 * 260; g.fillStyle = `rgba(${Math.random() < 0.5 ? '86,58,34' : '244,228,198'},${0.03 + Math.random() * 0.08})`; g.fillRect(Math.random() * 1500 - 60, y, w, 0.6 + Math.random() * 1.6); }
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(70,42,22,${0.16 + Math.random() * 0.25})`; g.beginPath(); g.ellipse(Math.random() * 1500, Math.random() * 900, 7 + Math.random() * 30, 1 + Math.random() * 2, 0, 0, 7); g.fill(); }
    const v = g.createRadialGradient(750, 450, 300, 750, 450, 900); v.addColorStop(0, 'rgba(60,30,10,0)'); v.addColorStop(1, 'rgba(46,20,6,.72)'); g.fillStyle = v; g.fillRect(0, 0, 1500, 900);
    // Land: hatching where it is steep, lines at equal height
    const S = 760, L = this.land = this.canvas(S, S), l = L.getContext('2d')!, im = l.createImageData(S, S), M = 190, h = new Float32Array((M + 1) * (M + 1)); for (let j = 0; j <= M; j++) for (let i = 0; i <= M; i++) h[i + j * (M + 1)] = roughGround((i / M - 0.5) * 2 * WORLD_R, (j / M - 0.5) * 2 * WORLD_R);
    const at = (x: number, y: number) => { const i = Math.min(M - 1, x | 0), j = Math.min(M - 1, y | 0), a = x - i, c = y - j, q = i + j * (M + 1); return (h[q] * (1 - a) + h[q + 1] * a) * (1 - c) + (h[q + M + 1] * (1 - a) + h[q + M + 2] * a) * c; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = (x / S) * M, w = (y / S) * M, r = Math.hypot(x / S - 0.5, y / S - 0.5) * 2; if (r > 1) continue; const e = at(u, w), dx = at(Math.min(M, u + 0.5), w) - e, dy = at(u, Math.min(M, w + 0.5)) - e, s = Math.hypot(dx, dy) / 6.8;
      const f = e / 36, k = Math.abs(f - Math.round(f)) * 36 / Math.max(1.2, s * 7), line = Math.max(0, 1 - k * 1.1); const sh = Math.max(0, (dx - dy) / 26), low = e < 0 ? 0.13 * ((x + y) % 7 < 1.2 ? 1 : 0.2) : 0;
      const a = Math.min(1, line * 0.62 + sh * 0.5 * (((x * 2 + y) % 5) < 2 ? 1 : 0.35) + low + (r > 0.985 ? 0.6 : 0)); const q = (x + y * S) * 4; im.data[q] = 58; im.data[q + 1] = 30; im.data[q + 2] = 14; im.data[q + 3] = a * 235;
    }
    l.putImageData(im, 0, 0);
    // The cut
    const W = 560, H = 760, C = this.cut = this.canvas(W, H), k = C.getContext('2d')!, m = k.createImageData(W, H), cell = 4, gw = W / cell, gh = H / cell, d = new Float32Array(gw * gh);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const x = (i / gw) * 1500 - 720, y = 760 - (j / gh) * 1760; let o = 1e9; for (const z of [0, 60, -60, 150]) o = Math.min(o, Math.max(hollow(x, y, z), 0) === 0 ? -1 : hollow(x, y, z)); if (Math.hypot(x, 0) < 20 && y > -200 && y < 230) o = -1; d[i + j * gw] = y > roughGround(x, 0) ? -2 : o; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (x / cell) | 0, j = (y / cell) | 0, v0 = d[i + j * gw], e = v0 > 0 && ((d[Math.max(0, i - 1) + j * gw] < 0) || (d[Math.min(gw - 1, i + 1) + j * gw] < 0) || (d[i + Math.max(0, j - 1) * gw] < 0) || (d[i + Math.min(gh - 1, j + 1) * gw] < 0)); const q = (x + y * W) * 4; m.data[q] = 50; m.data[q + 1] = 25; m.data[q + 2] = 12; m.data[q + 3] = v0 > 0 ? (e ? 225 : (x + y) % 6 < 2 ? 104 : 62) : v0 === -1 ? 14 : 0; }
    k.putImageData(m, 0, 0);
  }
  private fog(src: HTMLCanvasElement, nx: number, ny: number, seen: (i: number, j: number) => boolean) {
    const W = src.width, H = src.height, m = this.canvas(nx, ny), k = m.getContext('2d')!; k.fillStyle = '#000'; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (seen(i, j)) k.fillRect(i, j, 1, 1);
    const o = this.canvas(W, H), g = o.getContext('2d')!; g.filter = 'blur(9px)'; g.drawImage(m, 0, 0, W, H); g.filter = 'none'; g.globalCompositeOperation = 'source-in'; g.drawImage(src, 0, 0); return o;
  }
  draw(cv: HTMLCanvasElement) {
    if (!this.land) this.build();
    const c = this.c, W = (cv.width = 1500), H = (cv.height = 900), g = cv.getContext('2d')!; void W; void H; g.drawImage(this.bark!, 0, 0);
    const X0 = 70, Y1 = 70, S = 760, sx = (x: number) => X0 + (x / WORLD_R * 0.5 + 0.5) * S, sz = (z: number) => Y1 + (z / WORLD_R * 0.5 + 0.5) * S, CX = 890, CW = 560, ux = (x: number) => CX + ((x + 720) / 1500) * CW, uy = (y: number) => Y1 + ((760 - y) / 1760) * S;
    g.drawImage(this.fog(this.land!, N, N, (i, j) => this.is(i + j * N)), X0, Y1);
    g.drawImage(this.fog(this.cut!, 50, 60, (i, j) => { const x = (i / 50) * 1500 - 720, y = 760 - (j / 60) * 1760, a = Math.floor((x + WORLD_R) / CELL), b = Math.floor((y - Y0) / YH); return (y > 170 && this.is(a + 22 * N)) || (b >= 0 && b < NY && this.is(N * N + a + b * N)); }), CX, Y1);
    g.strokeStyle = 'rgba(58,28,12,.5)'; g.setLineDash([3, 7]); g.beginPath(); g.moveTo(860, 90); g.lineTo(860, 810); g.stroke(); g.setLineDash([]);
    const ink = 'rgba(52,24,10,.92)', cin = 'rgba(158,34,22,.95)'; g.fillStyle = ink; g.textAlign = 'center'; g.font = '30px "MaShan", serif'; g.fillText('山 外', X0 + 60, Y1 - 14); g.fillText('山 里', CX + 40, Y1 - 14);
    const done = c.save.has('hall'); if (done) for (const s of STAGES) { g.beginPath(); g.arc(sx(s.x), sz(s.z), s.r / WORLD_R * S * 0.5, 0, 7); g.lineWidth = 1.4; g.strokeStyle = cin; g.stroke(); }
    for (const h of HORNS) if (this.is(Math.floor((h.x + WORLD_R) / CELL) + Math.floor((h.z + WORLD_R) / CELL) * N)) { g.beginPath(); const x = sx(h.x), y = sz(h.z); g.moveTo(x - 9, y + 7); g.lineTo(x, y - 9); g.lineTo(x + 9, y + 7); g.lineWidth = 2; g.strokeStyle = ink; g.stroke(); }
    g.setLineDash([2, 5]); g.strokeStyle = cin; g.beginPath(); GORGE.forEach((p, i) => (i ? g.lineTo(sx(p[0]), sz(p[2])) : g.moveTo(sx(p[0]), sz(p[2])))); g.stroke(); g.setLineDash([]);
    g.font = '15px "WenKai", serif'; g.textAlign = 'left';
    const used: [number, number][] = [];
    for (const e of ENTRIES) { const p = c.journal.where.get(e.id); if (!p || !c.save.has(e.id)) continue; const under = p.y < roughGround(p.x, p.z) - 24, x = under ? ux(p.x) : sx(p.x), y = under ? uy(p.y) : sz(p.z); g.fillStyle = e.g === 'relic' ? cin : ink; g.beginPath(); g.arc(x, y, 3.4, 0, 7); g.fill(); let ty = y + 5; for (let k = 0; k < 12 && used.some((u) => Math.abs(u[0] - x) < 90 && Math.abs(u[1] - ty) < 15); k++) ty += 15; used.push([x, ty]); g.fillText(e.n, x + 8, ty); }
    // Where one is
    const p = c.me.pos, dot = (x: number, y: number, a: number) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = cin; g.beginPath(); g.moveTo(0, -13); g.lineTo(8, 9); g.lineTo(0, 4); g.lineTo(-8, 9); g.fill(); g.restore(); };
    if (c.env.below < 0.5) dot(sx(p.x), sz(p.z), -c.me.yaw); else dot(ux(p.x), uy(p.y), 0);
    const goal = c.story.target; if (goal) { const u = goal.y < roughGround(goal.x, goal.z) - 24, x = u ? ux(goal.x) : sx(goal.x), y = u ? uy(goal.y) : sz(goal.z); g.strokeStyle = cin; g.lineWidth = 2; for (const r of [9, 15]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } }
    void GATE_X;
  }
}
