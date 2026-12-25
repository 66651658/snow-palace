// The one plan of the mountain: places, and the hidden ways between them. node art/plan.mjs → src/world/plan.json and plan.h for cave.c
// x east, y up, z south; the palace stands at the origin. A way: from place, to place, kind (0 torn by nature, 1 cut by men, 2 water, 3 ice, 4 fire), then x y z radius.
import { mkdirSync, writeFileSync } from 'node:fs';
// A place: its middle, how far it reaches, and the point from which its light spreads.
const rooms = [
  { name: 'mouth', c: [640, 850, 0], r: 230, h: [640, 800, 0] }, { name: 'glacier', c: [1230, 600, -60], r: 330, h: [1200, 590, -60] }, { name: 'wood', c: [240, 560, -430], r: 330, h: [240, 545, -400] }, { name: 'crown', c: [660, 360, 0], r: 330, h: [660, 350, 60] },
  { name: 'palace', c: [0, 80, 30], r: 430, h: [-25, 105, -48] }, { name: 'gold', c: [1270, -90, -60], r: 300, h: [1230, -80, -60] }, { name: 'stars', c: [-20, -260, 60], r: 430, h: [60, -310, 90] }, { name: 'army', c: [760, -500, 600], r: 360, h: [760, -480, 600] },
  { name: 'chains', c: [640, -830, 20], r: 330, h: [430, -790, 60] }, { name: 'fire', c: [90, -1170, 80], r: 360, h: [90, -1200, 80] }, { name: 'gate', c: [1060, -1470, 300], r: 340, h: [1060, -1480, 300] }, { name: 'heart', c: [560, -300, -20], r: 700, h: [576, -700, 30] },
];
const N = Object.fromEntries(rooms.map((r, i) => [r.name, i]));
const ways = [
  ['glacier', 'mouth', 3, [[1240, 690, -190, 34], [1200, 760, -250, 20], [1090, 830, -262, 17], [950, 872, -200, 18], [840, 880, -110, 26]]],
  ['wood', 'palace', 2, [[60, 520, -560, 38], [-90, 455, -600, 24], [-230, 350, -560, 21], [-300, 230, -450, 22], [-280, 120, -340, 26], [-215, 60, -262, 36]]],
  ['palace', 'stars', 2, [[-262, -20, 215, 34], [-300, -78, 262, 24], [-292, -140, 250, 24], [-236, -222, 206, 34]]],
  ['stars', 'fire', 2, [[-262, -322, 40, 36], [-356, -404, 24, 24], [-380, -540, 70, 22], [-330, -720, 130, 22], [-260, -900, 100, 24], [-130, -1040, 60, 38]]],
  ['gold', 'glacier', 0, [[1410, -40, -230, 38], [1510, 60, -270, 24], [1540, 220, -200, 21], [1500, 390, -130, 22], [1420, 520, -90, 34]]],
  ['gold', 'army', 1, [[1330, -140, 150, 36], [1390, -210, 260, 23], [1370, -330, 400, 22], [1250, -430, 520, 24], [1090, -480, 590, 40]]],
  ['army', 'gate', 1, [[900, -520, 850, 34], [1010, -640, 900, 22], [1180, -860, 860, 22], [1290, -1110, 720, 23], [1290, -1330, 560, 26], [1200, -1450, 440, 42]]],
  ['army', 'fire', 4, [[470, -520, 700, 34], [340, -600, 690, 23], [220, -760, 590, 22], [170, -930, 440, 25], [140, -1070, 300, 40]]],
  ['gold', 'chains', 0, [[1230, -190, -230, 34], [1190, -330, -330, 22], [1080, -520, -320, 21], [960, -680, -210, 24], [840, -780, -110, 38]]],
].map(([a, b, kind, p]) => {
  // Bent smoothly through its points, a step every twelve metres
  const o = [], n = p.length, at = (i) => p[Math.max(0, Math.min(n - 1, i))]; for (let i = 0; i + 1 < n; i++) { const A = at(i - 1), B = at(i), C = at(i + 1), D = at(i + 2), l = Math.hypot(C[0] - B[0], C[1] - B[1], C[2] - B[2]), m = Math.max(1, Math.round(l / 13)); for (let k = 0; k < m; k++) { const u = k / m, v = u * u, w = v * u; o.push([0, 1, 2, 3].map((e) => +(0.5 * (2 * B[e] + (C[e] - A[e]) * u + (2 * A[e] - 5 * B[e] + 4 * C[e] - D[e]) * v + (3 * B[e] - A[e] - 3 * C[e] + D[e]) * w)).toFixed(1))); } } o.push(p[n - 1]); return { a: N[a], b: N[b], kind, p: o };
});
// The tree: its middle from the gate to the crown, then how thick, and how wide the hollow in it is (below nothing the three strands go apart).
const smooth = (p, step) => { const o = [], n = p.length, at = (i) => p[Math.max(0, Math.min(n - 1, i))]; for (let i = 0; i + 1 < n; i++) { const A = at(i - 1), B = at(i), C = at(i + 1), D = at(i + 2), l = Math.hypot(C[0] - B[0], C[1] - B[1], C[2] - B[2]), m = Math.max(1, Math.round(l / step)); for (let k = 0; k < m; k++) { const u = k / m, v = u * u, w = v * u; o.push(B.map((_, e) => +(0.5 * (2 * B[e] + (C[e] - A[e]) * u + (2 * A[e] - 5 * B[e] + 4 * C[e] - D[e]) * v + (3 * B[e] - A[e] - 3 * C[e] + D[e]) * w)).toFixed(2))); } } o.push(p[n - 1]); return o; };
const tree = smooth([[1040, -1560, 330, 150, 0], [1000, -1380, 300, 118, 0], [905, -1180, 210, 104, 0], [770, -990, 110, 104, 40], [650, -800, 40, 104, 58], [575, -600, 0, 94, 55], [540, -390, -20, 88, 50], [548, -180, -34, 82, 47], [590, 30, -34, 76, 43], [640, 210, -14, 66, 36], [660, 330, 6, 54, 28], [664, 410, 12, 40, 21]], 16);
// Boughs: x y z radius. The great ones reach its neighbours, the rest are the crown.
const boughs = [
  [[548, -262, -20, 26], [420, -276, 30, 17], [300, -300, 80, 14], [170, -318, 120, 12], [90, -330, 130, 9]], [[606, 96, -30, 22], [470, 140, -60, 15], [330, 152, -30, 12], [232, 122, 20, 9]], [[575, 20, -36, 24], [760, -20, -70, 16], [940, -72, -60, 13], [1090, -96, -30, 10]], [[650, 250, -8, 22], [820, 330, -60, 15], [960, 450, -110, 11], [1060, 520, -120, 7]], [[640, 232, -14, 20], [500, 320, -140, 14], [390, 420, -270, 10], [330, 500, -350, 6]],
  [[590, -560, 10, 26], [700, -600, 160, 18], [790, -560, 320, 14], [800, -500, 430, 9]], [[660, -780, 60, 24], [520, -860, 150, 17], [360, -960, 190, 13], [230, -1050, 170, 8]],
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * 0.785 + 0.3, y = 352 + (i % 3) * 22, L = 175 + 50 * ((i * 0.618) % 1), up = [50, 95, 20][i % 3]; return [[660, y, 8, 16 - (i % 3) * 2], [660 + Math.cos(a) * L * 0.4, y + up * 0.55, 8 + Math.sin(a) * L * 0.4, 10], [660 + Math.cos(a + 0.12) * L * 0.75, y + up * 0.95, 8 + Math.sin(a + 0.12) * L * 0.75, 6.5], [660 + Math.cos(a + 0.05) * L, y + up, 8 + Math.sin(a + 0.05) * L, 3.4]]; }),
  ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap((i) => { const a = i * 0.785 + 0.3, y = 352 + (i % 3) * 22, L = 175 + 50 * ((i * 0.618) % 1), up = [50, 95, 20][i % 3], P = (k, w, h) => [660 + Math.cos(a + w) * L * k, y + up * h, 8 + Math.sin(a + w) * L * k]; return [-1, 1].map((q, j) => { const k = j ? 0.62 : 0.40, l = j ? 0.34 : 0.42; return [[...P(k, 0.05, j ? 0.80 : 0.55), 7], [...P(k + l * 0.45, q * 0.24, (j ? 0.80 : 0.55) + 0.22), 5], [...P(k + l * 0.8, q * 0.44, (j ? 0.80 : 0.55) + 0.55), 4], [...P(k + l, q * 0.55, (j ? 0.80 : 0.55) + 0.95), 3]]; }); }),
  // The top of the tree itself goes on, thinner and thinner, towards the light
  [[664, 405, 12, 15], [672, 450, 2, 11], [660, 500, -14, 8], [640, 552, -6, 5.5], [636, 600, 8, 3.4]], [[668, 440, 4, 8], [700, 480, 30, 5.5], [716, 520, 48, 3.4]], [[662, 480, -8, 7], [630, 520, -50, 5], [618, 566, -70, 3.2]],
].map((p) => smooth(p.map((q) => q.map((v) => +v.toFixed(1))), 14));
// Knotholes: where along the hollow (height), which way, how wide
const holes = [[-742, 200, 19], [-560, 20, 17], [-330, 185, 17], [-128, 330, 17], [92, 110, 16], [262, 250, 15]];
const at = (y) => { for (let i = 1; i < tree.length; i++) if (tree[i][1] >= y) { const a = tree[i - 1], b = tree[i], u = (y - a[1]) / (b[1] - a[1]); return a.map((v, e) => v + (b[e] - v) * u); } return tree[tree.length - 1]; };
const knots = holes.map(([y, a, r]) => { const c = at(y), s = Math.sin((a * Math.PI) / 180), k = Math.cos((a * Math.PI) / 180); return { in: c.slice(0, 3).map((v) => +v.toFixed(1)), out: [c[0] + s * (c[3] + 26), y + 6, c[2] + k * (c[3] + 26)].map((v) => +v.toFixed(1)), r }; });
mkdirSync('.cache/work/cave', { recursive: true }); writeFileSync('src/world/plan.json', JSON.stringify({ rooms, ways, tree, boughs, knots }));
const f = (x) => (Number.isInteger(x) ? x + '.f' : x + 'f'), M = Math.max(...ways.map((w) => w.p.length)), row = (a) => `{${a.map(f).join(',')}}`, B = Math.max(...boughs.map((b) => b.length));
writeFileSync('.cache/work/cave/plan.h', `#define NR0 ${rooms.length}\n#define NW ${ways.length}\n#define NP ${M}\nstatic const float RC[NR0][4] = {${rooms.map((r) => row([...r.c, r.r])).join(',')}};\nstatic const float RH[NR0][3] = {${rooms.map((r) => row(r.h)).join(',')}};\nstatic const int WK[NW][4] = {${ways.map((w) => `{${w.a},${w.b},${w.kind},${w.p.length}}`).join(',')}};\nstatic const float WP[NW][NP][4] = {${ways.map((w) => `{${w.p.map(row).join(',')}}`).join(',\n')}};\n#define NT ${tree.length}\nstatic const float TP[NT][5] = {${tree.map(row).join(',')}};\n#define NB ${boughs.length}\n#define NBP ${B}\nstatic const int BN0[NB] = {${boughs.map((b) => b.length).join(',')}};\nstatic const float BP[NB][NBP][4] = {${boughs.map((b) => `{${b.map(row).join(',')}}`).join(',\n')}};\n#define NK ${knots.length}\nstatic const float KP[NK][2][4] = {${knots.map((k) => `{${row([...k.in, k.r])},${row([...k.out, k.r])}}`).join(',')}};\n`);
const L = ways.map((w) => w.p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - w.p[i][0], q[1] - w.p[i][1], q[2] - w.p[i][2]), 0)); console.log(rooms.length, 'places', ways.length, 'ways', L.map(Math.round).join(' '), 'm =', Math.round(L.reduce((a, b) => a + b)), 'tree', tree.length, 'boughs', boughs.length);
