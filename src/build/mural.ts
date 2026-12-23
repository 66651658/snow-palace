import { CanvasTexture, SRGBColorSpace } from 'three';
import { rng } from '../core/math';

type G = CanvasRenderingContext2D;
/** Brush lines, a little uneven, like paint on a wall that has seen a thousand winters. */
function stroke(g: G, pts: number[][], w: number, col: string, fill?: string) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  if (fill) { g.fillStyle = fill; g.fill(); } g.lineWidth = w; g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; g.stroke();
}
const INK = '#1d1512', RED = '#8e2a1c', GREEN = '#2f6a5a', OCHRE = '#b98436', WHITE = '#e9e0cc';
function soldier(g: G, x: number, y: number, s: number, c: string, k: number, ghost: boolean) {
  const f = ghost ? '#cfe9df' : c, l = ghost ? '#5fd0b4' : INK;
  stroke(g, [[x - 13 * s, y], [x - 15 * s, y - 34 * s], [x - 9 * s, y - 58 * s], [x + 9 * s, y - 58 * s], [x + 16 * s, y - 34 * s], [x + 12 * s, y], [x - 13 * s, y]], 2.4 * s, l, f);
  for (let i = 0; i < 4; i++) stroke(g, [[x - 13 * s, y - (12 + i * 11) * s], [x, y - (9 + i * 11) * s], [x + 13 * s, y - (12 + i * 11) * s]], 1.3 * s, l);
  g.beginPath(); g.ellipse(x + 2 * s, y - 68 * s, 8 * s, 9.5 * s, 0, 0, 7); g.fillStyle = ghost ? '#10201d' : WHITE; g.fill(); g.lineWidth = 1.8 * s; g.strokeStyle = l; g.stroke();
  stroke(g, [[x - 9 * s, y - 70 * s], [x, y - 86 * s], [x + 11 * s, y - 71 * s]], 2.6 * s, l, ghost ? '#5fd0b4' : INK); stroke(g, [[x, y - 82 * s], [x + (k - 0.5) * 5 * s, y - 99 * s]], 2 * s, ghost ? l : RED);
  stroke(g, [[x + 17 * s, y + 2 * s], [x + 18 * s, y - 112 * s]], 2 * s, l); stroke(g, [[x + 18 * s, y - 112 * s], [x + 27 * s, y - 104 * s], [x + 19 * s, y - 96 * s]], 2 * s, l, ghost ? l : '#7d8078');
}
function falcon(g: G, x: number, y: number, s: number, d: number, ghost: boolean) {
  const w = ghost ? '#f3fff9' : '#f6efdf', l = ghost ? '#5fd0b4' : INK, X = (v: number) => x + v * s * d, Y = (v: number) => y + v * s;
  stroke(g, [[X(-10), Y(-4)], [X(-52), Y(-46)], [X(-112), Y(-52)], [X(-84), Y(-24)], [X(-46), Y(4)], [X(-8), Y(12)], [X(-10), Y(-4)]], 2.6 * s, l, w); stroke(g, [[X(8), Y(-6)], [X(34), Y(-62)], [X(86), Y(-92)], [X(70), Y(-44)], [X(38), Y(2)], [X(10), Y(12)], [X(8), Y(-6)]], 2.6 * s, l, w);
  for (let i = 0; i < 6; i++) { stroke(g, [[X(-32 - i * 12), Y(-24 - i * 4)], [X(-42 - i * 11), Y(-2 - i * 7)]], 1.2 * s, l); stroke(g, [[X(26 + i * 8), Y(-32 - i * 9)], [X(40 + i * 7), Y(-10 - i * 11)]], 1.2 * s, l); }
  stroke(g, [[X(-18), Y(20)], [X(-46), Y(44)], [X(-24), Y(42)], [X(-4), Y(26)], [X(22), Y(4)], [X(40), Y(-8)], [X(52), Y(-4)], [X(42), Y(-20)], [X(20), Y(-18)], [X(-12), Y(4)], [X(-18), Y(20)]], 2.6 * s, l, w); g.beginPath(); g.arc(X(36), Y(-12), 2.4 * s, 0, 7); g.fillStyle = l; g.fill();
  stroke(g, [[X(2), Y(24)], [X(6), Y(52)]], 1.4 * s, l); g.beginPath(); g.ellipse(X(6), Y(62), 9 * s, 11 * s, 0, 0, 7); g.fillStyle = ghost ? '#7dffd9' : '#f0a63a'; g.fill(); g.lineWidth = 1.8 * s; g.strokeStyle = l; g.stroke();
  const r = g.createRadialGradient(X(6), Y(62), 4, X(6), Y(62), 120 * s); r.addColorStop(0, ghost ? 'rgba(120,255,215,.6)' : 'rgba(250,170,60,.5)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(X(6) - 130 * s, Y(62) - 130 * s, 260 * s, 260 * s);
}
function wall(w: number, h: number) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; }
function age(g: G, w: number, h: number, seed: number) { const r = rng(seed); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 520; i++) { g.globalAlpha = 0.12 + r() * 0.6; g.beginPath(); const x = r() * w, y = r() * h, q = 1 + r() ** 5 * 34; g.ellipse(x, y, q, q * (0.3 + r()), r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
const tex = (c: HTMLCanvasElement) => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };

/** Layer one: the march, led by a white falcon. Layer two, seen only by the light of the horn: what it really is. */
export function murals() {
  const W = 2048, H = 640, [a, g] = wall(W, H), [b, q] = wall(W, H), r = rng(12);
  g.fillStyle = 'rgba(150,120,84,.55)'; g.fillRect(0, 0, W, H); for (const y of [16, H - 16]) { g.fillStyle = RED; g.fillRect(0, y - 9, W, 18); for (let x = 0; x < W; x += 46) stroke(g, [[x, y], [x + 12, y - 10], [x + 24, y], [x + 36, y + 10], [x + 46, y]], 3, OCHRE); }
  // Mountains, cloud, the palace
  for (let k = 0; k < 3; k++) { const p: number[][] = [[-20, H]]; for (let x = 0; x <= W; x += 90) p.push([x, 300 + k * 60 - (r() * 130 + (x % 270 === 0 ? 90 : 0))]); p.push([W + 20, H]); stroke(g, p, 3, INK, ['#4d6b66', '#5e6350', '#6e5a41'][k]); }
  for (let i = 0; i < 26; i++) { const x = r() * W, y = 90 + r() * 210; stroke(g, [[x, y], [x + 26, y - 20], [x + 56, y - 10], [x + 88, y - 24], [x + 120, y], [x, y]], 2, '#6c4a30', 'rgba(233,224,204,.55)'); }
  const pal = (c: G, x: number, y: number, s: number, l: string, f: string) => { for (let i = 0; i < 3; i++) { const w = (150 - i * 38) * s, yy = y - i * 52 * s; stroke(c, [[x - w * 0.7, yy], [x - w * 0.7, yy - 30 * s], [x + w * 0.7, yy - 30 * s], [x + w * 0.7, yy], [x - w * 0.7, yy]], 2.4, l, f); stroke(c, [[x - w * 1.1, yy - 26 * s], [x - w * 0.8, yy - 36 * s], [x - w * 0.3, yy - 56 * s], [x + w * 0.3, yy - 56 * s], [x + w * 0.8, yy - 36 * s], [x + w * 1.1, yy - 26 * s]], 4, l, f); for (let k = -3; k <= 3; k++) stroke(c, [[x + k * w * 0.19, yy], [x + k * w * 0.19, yy - 30 * s]], 2, l); } };
  pal(g, 1690, 330, 1.1, INK, '#a2482c');
  for (let j = 0; j < 3; j++) for (let i = 0; i < 27; i++) soldier(g, 90 + i * 50 + (j % 2) * 22 + r() * 6, 430 + j * 78, 0.92 + j * 0.12, [RED, GREEN, '#4c4660'][(i + j) % 3], r(), false);
  falcon(g, 1520, 250, 1.35, 1, false); age(g, W, H, 5);
  // The second layer
  q.fillStyle = 'rgba(2,12,12,.94)'; q.fillRect(0, 0, W, H);
  q.save(); q.translate(0, H * 0.52); q.scale(1, -1); pal(q, 1690, -30, 1.1, '#5fd0b4', '#0d3a34'); q.restore();
  stroke(q, [[40, 110], [150, 60], [230, 80], [260, 300], [250, 600], [40, 600], [40, 110]], 5, '#7dffd9', '#04100f'); stroke(q, [[146, 66], [150, 600]], 9, '#eafff7');
  for (let j = 0; j < 3; j++) for (let i = 0; i < 26; i++) soldier(q, W - 120 - i * 58 - (j % 2) * 24, 430 + j * 78, 0.92 + j * 0.12, '', r(), true);
  falcon(q, 420, 250, 1.5, -1, true);
  // She who stands before the door, with the glove held out
  stroke(q, [[318, 590], [300, 480], [318, 420], [350, 420], [372, 480], [360, 590], [318, 590]], 3, '#ffd9a0', '#5a2c12'); q.beginPath(); q.ellipse(334, 398, 13, 16, 0, 0, 7); q.fillStyle = '#ffe9c8'; q.fill(); stroke(q, [[350, 440], [392, 420], [420, 400]], 9, '#ffb45c');
  return { first: tex(a), second: tex(b) };
}
let kept: ReturnType<typeof murals> | null = null;
export const mural = () => (kept ??= murals());
