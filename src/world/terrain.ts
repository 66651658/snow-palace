import { clamp, lerp, smooth } from '../core/math';
import { fbm2, noise2, noise3 } from '../core/noise';
import { CAVERN, DEEP_Y, FLIP, GATE_X, GORGE, HORNS, ICE, LAKE_Y, MERCURY_Y, riftZ, S, STAGES, TARN_Y, WELL_R, WORLD_R, type XZ } from './places';
import { Prims } from './prims';

const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);
const band = (x: number, a: number, b: number, c: number, d: number) => smooth(a, b, x) * (1 - smooth(c, d, x));
const ridged = (x: number, z: number, oct: number) => {
  let s = 0, a = 0.55;
  for (let i = 0; i < oct; i++) { const n = 1 - Math.abs(noise2(x, z)) * 1.7; s += a * n * Math.abs(n); x = x * 2.07 + 5.3; z = z * 2.07 - 3.1; a *= 0.46; }
  return s;
};

/** Level ground for the places that need it: centre, radius, height or null to keep what is there. */
const FLATS: { p: XZ; r: number; h: number }[] = [
  { p: S.hut, r: 34, h: 92 }, { p: S.hamlet, r: 74, h: 104 }, { p: S.snowmen, r: 46, h: 112 }, { p: S.army, r: 110, h: 118 }, { p: S.beacon, r: 30, h: 176 },
  { p: S.windburial, r: 66, h: 110 }, { p: S.tarn, r: 150, h: TARN_Y - 9 }, { p: S.spring, r: 62, h: 70 }, { p: S.deer, r: 120, h: 96 }, { p: S.birch, r: 90, h: 106 },
  { p: S.altar, r: 21, h: 668 }, { p: S.bear, r: 30, h: 120 }, { p: S.ginseng, r: 60, h: 112 },
];

function gorgeAt(x: number, z: number): { d: number; y: number } {
  let best = 1e9, y = 100;
  for (let i = 0; i + 1 < GORGE.length; i++) {
    const a = GORGE[i], b = GORGE[i + 1], dx = b[0] - a[0], dz = b[2] - a[2];
    const t = clamp(((x - a[0]) * dx + (z - a[2]) * dz) / (dx * dx + dz * dz));
    const d = Math.hypot(x - a[0] - dx * t, z - a[2] - dz * t);
    if (d < best) { best = d; y = lerp(a[1], b[1], t); }
  }
  return { d: best, y };
}

/** Height of the land, before cliffs are broken up and caves are taken out. */
function land(x: number, z: number): number {
  const r = Math.hypot(x, z);
  const wx = x + 42 * noise2(x / 190 + 3, z / 190), wz = z + 42 * noise2(x / 190, z / 190 + 7);
  const rr = Math.hypot(wx, wz);
  // Forest country all round
  let h = 92 + 52 * fbm2(x / 330, z / 330, 3) + 9 * noise2(x / 64, z / 64);
  h += 190 * Math.max(0, ridged(x / 460 + 9, z / 460, 4) - 0.3) * smooth(790, 990, r);
  // The basin that the cloud sea lies in
  const south = smooth(-0.2, 0.5, z / (r + 1)), deep = 0.5 + 0.5 * Math.max(south, smooth(0, 0.5, noise2(x / 300 + 40, z / 300)));
  h = lerp(h, -44 + 22 * noise2(x / 90, z / 90), band(r, 600, 690, 752, 850) * deep);
  // The volcano
  const t = clamp((704 - rr) / 330);
  if (t > 0) {
    const flank = -48 + 384 * t ** 1.18 + ridged(wx / 150, wz / 150, 4) * 92 * Math.sin(Math.PI * clamp(t * 0.92 + 0.08)) + 26 * smooth(0.8, 1, t) * noise2(x / 38, z / 38);
    h = smax(h, flank, 46);
  }
  for (const p of HORNS) {
    const d = Math.hypot(wx - p.x, wz - p.z) / p.r;
    if (d >= 1) continue;
    // Knife edges that run to the top, with bowls scooped out between them
    const e = ridged((x + p.h) / 210, z / 210, 4), f = ridged(x / 62, (z + p.h) / 62, 3);
    const hh = -90 + (p.h + 90) * (1 - d) ** 1.16 + (e - 0.42) * 250 * (d * (1 - d) * 4) ** 0.75 + (f - 0.4) * 46 * Math.min(1, d * 5) * (1 - d);
    h = smax(h, hh, 34);
  }
  // The crater
  if (rr < 372) h = lerp(h, 106 + 6 * noise2(x / 40, z / 40), 1 - smooth(300, 362, rr));
  // A notch in the south rim: the way in
  { const n = smooth(92, 58, Math.abs(x + 5 * noise2(z / 24, 3))) * band(z, 282, 318, 404, 480); h = lerp(h, Math.min(h, 214), n); }
  // The ridge with the gorge in it
  if (z > 720 && Math.abs(x) < 430) {
    const mass = band(z, 762, 792, 1050, 1118) * (1 - smooth(250, 420, Math.abs(x)));
    const g = gorgeAt(x, z);
    h = lerp(h, 196 + 40 * ridged(x / 80, z / 80, 3) + 14 * noise2(x / 26, z / 26), mass);
    const w = 19 + 7 * noise2(x / 50, z / 50);
    if (z > 764) h = lerp(Math.min(h, g.y - 1.5 + 0.0016 * g.d * g.d), h, smooth(w, w + 27, g.d));
  }
  // A cliff in the east, for the frozen fall
  { const e = band(z, -190, -90, 170, 270); if (e > 0 && x > 600) h = lerp(h, x > 830 ? h + 6 : lerp(8, 176, smooth(790, 822, x + 7 * noise2(x / 20, z / 20))) - smooth(822, 1010, x) * 70, e * smooth(640, 740, x) * (1 - smooth(1000, 1100, x))); }
  for (const f of FLATS) {
    const d = Math.hypot(x - f.p[0], z - f.p[1]);
    if (d < f.r * 1.9) h = lerp(f.h + 1.2 * noise2(x / 15, z / 15), h, smooth(f.r * 0.75, f.r * 1.9, d));
  }
  // A bowl for the warm pool
  { const d = Math.hypot(x - S.spring[0], z - S.spring[1]) * (1 + 0.32 * noise2(x / 19, z / 19)); if (d < 40) h -= 6 * smooth(33, 18, d); }
  // The tiger: a ridge that is not a ridge is laid over this one later
  h += (150 + 120 * ridged(x / 160, z / 160, 3)) * smooth(WORLD_R - 90, WORLD_R + 120, r);
  return h;
}

// The mesher asks for the same column many times over
let mx = NaN, mz = NaN, mh = 0;
export function ground(x: number, z: number): number {
  if (x !== mx || z !== mz) { mh = land(x, z); mx = x; mz = z; }
  return mh;
}

// ---- Caves and halls that are not simple round things
const tubes = new Prims();
tubes.k = 16;
{
  const g = S.glacier;
  // Down through the crevasse into the ice hall
  tubes.chain([[g[0] - 40, 190, g[1] + 34, 17], [g[0] - 12, 104, g[1] + 14, 12], [g[0] + 24, 62, g[1] - 18, 13], [ICE.x - 60, 40, ICE.z + 52, 19]]);
  // The gallery of sleepers, winding down to the cavern
  tubes.chain([[ICE.x + 84, 6, ICE.z - 34, 15], [-520, -34, 160, 14], [-468, -96, 96, 17], [-436, -170, 20, 17], [-392, -224, -20, 20]]);
  // The painted grotto beside the end of the gorge, under the lip of the cliff
  tubes.chain([[S.grotto[0] + 6, 58, S.grotto[1] - 34, 13], [S.grotto[0], 60, S.grotto[1], 11], [S.grotto[0] + 4, 60, S.grotto[1] + 30, 10], [S.grotto[0] + 8, 64, S.grotto[1] + 58, 17]]);
  // The endless corridor's two mouths are cut into the north wall of the cavern
  tubes.chain([[-90, -300, -330, 13], [-90, -300, -420, 11]]);
  tubes.chain([[90, -300, -330, 13], [90, -300, -420, 11]]);
}
const tubesBox = tubes.bounds(20);

/** Hollow space below: negative inside. */
export function hollow(x: number, y: number, z: number): number {
  let c = 1e9;
  if (y < 120) {
    // The great cavern
    const ux = (x - CAVERN.x) / CAVERN.rx, uy = (y - CAVERN.y) / CAVERN.ry, uz = (z - CAVERN.z) / CAVERN.rz;
    const k0 = Math.hypot(ux, uy, uz);
    c = (k0 - 1) * CAVERN.ry * (k0 < 0.6 ? 1 : 0.95);
    if (c < 80) {
      const up = smooth(-300, -140, y);
      c += 17 * noise3(x / 74, y / 74, z / 74) + 9 * noise3(x / 27, y / 90, z / 27) + 7 * up * noise3(x / 13, y / 70, z / 13);
      // Its floor, with a bed for the quicksilver
      const ring = Math.abs(Math.hypot(x / 1.12, z) - 282 - 26 * noise2(x / 110, z / 110));
      const f = MERCURY_Y + 13 + 6 * noise2(x / 50, z / 50) - 24 * (1 - smooth(20, 50, ring));
      c = smax(c, f - y, 12);
    }
    // The rift
    if (y < -340 && x > -300) {
      const cz = riftZ(x), hall = smooth(470, 590, x);
      const t = clamp((y - DEEP_Y) / (MERCURY_Y - DEEP_Y));
      const w = lerp(62 + 26 * Math.sin(t * Math.PI), 128, hall * (1 - smooth(0.62, 0.95, t))) + 15 * noise3(x / 60, y / 90, z / 60) + 6 * noise3(x / 21, y / 34, z / 21);
      let q = Math.abs(z - cz) - w;
      q = smax(q, -(x + 130 - 26 * noise2(y / 60, 3)), 30);
      q = smax(q, x - GATE_X, 5);
      q = smax(q, y - lerp(MERCURY_Y + 40, -640 + 50 * Math.cos((z - cz) / 90), smooth(420, 560, x)), 20);
      q = smax(q, DEEP_Y + 5 * noise2(x / 24, z / 24) * (1 - smooth(560, 620, x)) - y, 14);
      c = smin(c, q, 22);
    }
    // The hall in the ice
    const ix = (x - ICE.x) / ICE.rx, iy = (y - ICE.y) / ICE.ry, iz = (z - ICE.z) / ICE.rz, i0 = Math.hypot(ix, iy, iz);
    const ice = (i0 - 1) * ICE.ry * 0.95;
    if (ice < 60) c = smin(c, ice + 9 * noise3(x / 32, y / 26, z / 32), 10);
  }
  if (x > tubesBox.lo[0] && x < tubesBox.hi[0] && y > tubesBox.lo[1] && y < tubesBox.hi[1] && z > tubesBox.lo[2] && z < tubesBox.hi[2])
    c = smin(c, tubes.sdf(x, y, z) + 3.4 * noise3(x / 17, y / 17, z / 17), 9);
  return c;
}

/** The pillars that carry the palace, and those that hang. */
function stages(x: number, y: number, z: number): number {
  let d = 1e9;
  if (y > LAKE_Y - 70 && y < 292 && Math.abs(x) < 270 && Math.abs(z) < 290) {
    const n = 5 * noise3(x / 15, y / 46, z / 15) + 2 * noise3(x / 6, y / 15, z / 6);
    for (const s of STAGES) {
      const r = Math.hypot(x - s.x, z - s.z);
      if (r > s.r + 60) continue;
      const t = clamp((s.y - y) / (s.y - 96));
      // Wide at the top like a mushroom, thin where the clouds are, wide again in the lake
      const side = r - (s.r + 3) * (1 - 0.34 * Math.sin(Math.PI * Math.min(1, t * 1.35)) ** 0.8) + n * Math.min(1, s.r / 50) * smooth(0, 0.08, t);
      d = Math.min(d, smax(side, y - s.y, 3) * 0.86);
    }
  }
  if (y < 0 && y > -330 && Math.abs(x) < 280 && Math.abs(z) < 290) {
    const n = 5 * noise3(x / 15, y / 40, z / 15) + 2 * noise3(x / 6, y / 15, z / 6);
    for (const s of STAGES) {
      const r = Math.hypot(x - s.x, z - s.z);
      if (r > s.r + 70) continue;
      const by = FLIP - s.y, t = clamp((y - by) / (-34 - by));
      const side = r - (s.r + 3) * (1 - 0.4 * Math.sin(Math.PI * Math.min(1, t * 1.3)) ** 0.8) - 30 * t ** 3 + n * smooth(0, 0.08, t);
      d = Math.min(d, smax(side, by - y, 3) * 0.86);
    }
  }
  return d;
}

/** Roughly the land, for whatever need not be exact: a table that fills itself. */
const G = 700, STEP = 4;
const table = new Float32Array(G * G).fill(NaN);
export function roughGround(x: number, z: number): number {
  const i = Math.round(x / STEP) + G / 2, j = Math.round(z / STEP) + G / 2;
  if (i < 0 || j < 0 || i >= G || j >= G) return 300;
  const k = i + j * G;
  let v = table[k];
  if (v !== v) v = table[k] = land((i - G / 2) * STEP, (j - G / 2) * STEP);
  return v;
}
const leans = new Float32Array(G * G).fill(NaN);
function lean(x: number, z: number): number {
  const i = Math.round(x / STEP) + G / 2, j = Math.round(z / STEP) + G / 2;
  if (i < 0 || j < 0 || i >= G || j >= G) return 0.4;
  const k = i + j * G;
  let v = leans[k];
  if (v !== v) {
    const X = (i - G / 2) * STEP, Z = (j - G / 2) * STEP;
    let g = 0;
    for (const e of [8, 22]) g = Math.max(g, Math.hypot(roughGround(X + e, Z) - roughGround(X - e, Z), roughGround(X, Z + e) - roughGround(X, Z - e)) / (2 * e));
    v = leans[k] = Math.max(0.16, 0.92 / Math.sqrt(1 + g * g));
  }
  return v;
}

/** Everything that is rock, snow or ice. */
export function terrain(x: number, y: number, z: number): number {
  const h = ground(x, z), dy = y - h;
  // On a steep slope the rock is much nearer than its height says
  let d = dy * lean(x, z);
  if (Math.abs(d) < 40) {
    const rough = 5.2 * noise3(x / 26, y / 40, z / 26) + 2.2 * noise3(x / 9, y / 13, z / 9);
    const r = Math.hypot(x, z);
    const wild = 0.12 + 0.88 * Math.max(band(r, 296, 320, 620, 760), z > 760 && z < 1070 && Math.abs(x) < 330 ? smooth(24, 46, gorgeAt(x, z).d) : 0, x > 740 && x < 850 && z > -200 && z < 260 ? 1 : 0);
    d += rough * wild * 0.62;
  }
  d = Math.min(d, stages(x, y, z));
  if (y < 210) {
    const c = hollow(x, y, z);
    if (c < 1e8) {
      let e = -c;
      // The hanging pillars stand in the hollow
      if (y < 0) e = smin(e, stages(x, y, z), 14);
      d = smax(d, e, 7);
    }
  }
  // The well: from the great hall, through the pillar, down into its mirror
  if (y > -205 && y < 240 && Math.abs(x) < 40 && Math.abs(z) < 40) {
    const a = Math.atan2(z, x), turn = Math.max(0, Math.sin(a - y / 13)) ** 8 * 2.6;
    d = Math.max(d, WELL_R + 0.5 * noise3(x / 5, y / 5, z / 5) - turn - Math.hypot(x, z));
  }
  return d;
}

/** What it is made of: 0 snow and rock, 1 ice, 2 cavern, 3 rift, 4 dressed stone of the well. */
export function matter(x: number, y: number, z: number): number {
  if (y > -205 && y < 222 && Math.hypot(x, z) < WELL_R + 4 && y < 224) return 4;
  if (y < -400 && x > -160) return y < MERCURY_Y - 4 ? 3 : 2;
  if (y < 60 && Math.hypot(x / 1.05, z) < 520 && y < ground(x, z) - 30) return 2;
  if (Math.hypot((x - ICE.x) / 210, (z - ICE.z) / 200) < 1 && y < ground(x, z) - 6) return 1;
  return y < ground(x, z) - 26 ? 2 : 0;
}

export function groundAt(x: number, z: number, from = 720): number {
  let y = from;
  for (let i = 0; i < 400 && y > -980; i++) {
    const d = terrain(x, y, z);
    if (d < 0.04) return y;
    y -= Math.max(0.1, d * 0.9);
  }
  return y;
}

