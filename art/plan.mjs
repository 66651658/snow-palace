// The one plan of the mountain: rooms, and the ways between them. node art/plan.mjs → src/world/plan.json and plan.h for cave.c
// x east, y up, z south. A way: from room, to room, kind (0 torn by nature, 1 cut by men, 2 water, 3 ice, 4 fire), then x y z radius.
import { mkdirSync, writeFileSync } from 'node:fs';
// A room: its middle, how far it reaches, and its heart, the great lamp from which the light spreads.
const rooms = [
  { name: 'hall', c: [0, 40, 30], r: 470, h: [-25, 105, -48] }, { name: 'army', c: [0, -10, 950], r: 240, h: [0, -28, 1086] }, { name: 'gold', c: [600, -20, 735], r: 190, h: [600, 16, 735] }, { name: 'bells', c: [835, 6, 330], r: 110, h: [835, -8, 330] },
  { name: 'child', c: [760, 4, -48], r: 60, h: [769, 4, -49] }, { name: 'tree', c: [640, -60, -470], r: 330, h: [640, -22, -442] }, { name: 'rift', c: [0, -300, -560], r: 330, h: [-14, -300, -545] }, { name: 'fire', c: [-440, -590, -790], r: 190, h: [-440, -622, -790] },
  { name: 'dragons', c: [-770, -320, -430], r: 180, h: [-770, -372, -430] }, { name: 'stars', c: [-850, 0, 150], r: 230, h: [-850, -50, 150] }, { name: 'faces', c: [-570, 80, 700], r: 190, h: [-570, 96, 700] }, { name: 'bed', c: [10, -650, -760], r: 290, h: [16, -664, -700] },
];
const N = Object.fromEntries(rooms.map((r, i) => [r.name, i]));
const ways = [
  ['hall', 'army', 1, [[0, -12, 330, 48], [0, 0, 470, 60], [0, 2, 560, 56], [0, 0, 640, 54], [0, -6, 726, 48], [0, -10, 800, 46]]],
  ['army', 'gold', 1, [[190, -30, 930, 30], [290, -28, 915, 24], [390, -26, 880, 24], [470, -26, 820, 32]]],
  ['gold', 'hall', 2, [[490, -46, 640, 36], [430, -48, 530, 28], [365, -48, 430, 28], [300, -46, 335, 34], [236, -40, 250, 44]]],
  ['gold', 'bells', 0, [[690, 8, 600, 32], [770, 14, 510, 24], [820, 10, 420, 30]]],
  ['bells', 'child', 3, [[840, 6, 240, 28], [838, 10, 150, 22], [812, 8, 60, 19], [764, 4, -6, 15], [757, 4, -30, 14]]],
  ['child', 'tree', 3, [[757, 4, -66, 14], [764, 4, -92, 16], [782, 0, -180, 23], [756, -14, -290, 24], [700, -34, -390, 32]]],
  ['tree', 'hall', 0, [[590, 215, -410, 32], [500, 272, -335, 26], [400, 275, -260, 28], [290, 240, -180, 44]]],
  ['tree', 'rift', 0, [[570, -372, -500, 32], [430, -398, -565, 26], [270, -388, -600, 26], [120, -372, -610, 32], [30, -365, -610, 36]]],
  ['bed', 'fire', 4, [[-60, -630, -800, 40], [-160, -625, -806, 32], [-250, -615, -800, 27], [-330, -604, -795, 38]]],
  ['fire', 'dragons', 4, [[-510, -560, -700, 34], [-590, -505, -610, 26], [-670, -430, -520, 28], [-715, -385, -470, 34]]],
  ['dragons', 'fire', 4, [[-770, -500, -430, 40], [-762, -536, -480, 36], [-735, -552, -570, 28], [-672, -562, -680, 27], [-590, -574, -770, 34]]],
  ['dragons', 'rift', 1, [[-640, -330, -445, 32], [-480, -318, -480, 24], [-320, -308, -520, 24], [-150, -300, -550, 28], [-40, -298, -555, 34]]],
  ['dragons', 'stars', 0, [[-800, -235, -330, 34], [-858, -150, -215, 28], [-882, -50, -118, 28], [-884, -10, -62, 30], [-880, -14, 0, 42]]],
  ['stars', 'hall', 0, [[-700, 6, 130, 44], [-600, 14, 96, 30], [-500, 4, 84, 32], [-400, -4, 70, 50]]],
  ['stars', 'faces', 0, [[-820, -8, 300, 40], [-790, 26, 430, 28], [-715, 30, 555, 27], [-640, 14, 640, 36]]],
  ['faces', 'hall', 0, [[-480, -8, 610, 36], [-420, -8, 520, 27], [-362, -10, 430, 28], [-280, -14, 320, 44]]],
  ['faces', 'hall', 1, [[-520, 196, 630, 32], [-430, 240, 510, 25], [-350, 246, 390, 28], [-260, 228, 250, 46]]],
  ['army', 'faces', 1, [[-190, -30, 930, 30], [-310, -24, 915, 24], [-420, -16, 860, 24], [-500, -14, 780, 34]]],
  ['hall', 'child', 0, [[400, -12, -36, 50], [500, -4, -46, 27], [548, 1, -44, 16], [588, 3, -44, 11.5]]],
].map(([a, b, kind, p]) => {
  // Bent smoothly through its points, a step every ten metres
  const o = [], n = p.length, at = (i) => p[Math.max(0, Math.min(n - 1, i))]; for (let i = 0; i + 1 < n; i++) { const A = at(i - 1), B = at(i), C = at(i + 1), D = at(i + 2), l = Math.hypot(C[0] - B[0], C[1] - B[1], C[2] - B[2]), m = Math.max(1, Math.round(l / 12)); for (let k = 0; k < m; k++) { const u = k / m, v = u * u, w = v * u; o.push([0, 1, 2, 3].map((e) => +(0.5 * (2 * B[e] + (C[e] - A[e]) * u + (2 * A[e] - 5 * B[e] + 4 * C[e] - D[e]) * v + (3 * B[e] - A[e] - 3 * C[e] + D[e]) * w)).toFixed(1))); } } o.push(p[n - 1]); return { a: N[a], b: N[b], kind, p: o };
});
mkdirSync('.cache/work/cave', { recursive: true }); writeFileSync('src/world/plan.json', JSON.stringify({ rooms, ways }));
const f = (x) => (Number.isInteger(x) ? x + '.f' : x + 'f'), M = Math.max(...ways.map((w) => w.p.length));
writeFileSync('.cache/work/cave/plan.h', `#define NR0 ${rooms.length}\n#define NW ${ways.length}\n#define NP ${M}\nstatic const float RC[NR0][4] = {${rooms.map((r) => `{${[...r.c, r.r].map(f).join(',')}}`).join(',')}};\nstatic const float RH[NR0][3] = {${rooms.map((r) => `{${r.h.map(f).join(',')}}`).join(',')}};\nstatic const int WK[NW][4] = {${ways.map((w) => `{${w.a},${w.b},${w.kind},${w.p.length}}`).join(',')}};\nstatic const float WP[NW][NP][4] = {${ways.map((w) => `{${w.p.map((q) => `{${q.map(f).join(',')}}`).join(',')}}`).join(',\n')}};\n`);
const L = ways.map((w) => w.p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - w.p[i][0], q[1] - w.p[i][1], q[2] - w.p[i][2]), 0)); console.log(rooms.length, 'rooms', ways.length, 'ways', L.map(Math.round).join(' '), 'm =', Math.round(L.reduce((a, b) => a + b)));
