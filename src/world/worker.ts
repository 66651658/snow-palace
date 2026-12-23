import { clamp, smooth } from '../core/math';
import { nets, settle, type Raw } from './mesher';
import { ground, matter, roughGround, terrain } from './terrain';
import { MOON } from './places';

export const TILE = 96;
export const FINE = 3;
export const COARSE = 8;

export interface Job { id: number; fine: boolean; x: number; y: number; z: number }
export interface Done { id: number; fine: boolean; pos: Float32Array; nor: Int8Array; bake: Uint8Array; idx: Uint32Array | Uint16Array; spots: Float32Array }

const [MX, MY, MZ] = MOON;

function occlusion(x: number, y: number, z: number, nx: number, ny: number, nz: number) {
  let o = 0;
  for (const [t, w] of [[3, 0.36], [10, 0.36], [27, 0.32]] as const) o += w * clamp(1 - (terrain(x + nx * t, y + ny * t, z + nz * t) * 1.5) / t, 0, 1.4);
  return clamp(1 - o);
}
/** Soft shadow of the moon: a walk over the land towards it. */
function moonlit(x: number, y: number, z: number, nx: number, ny: number, nz: number) {
  if (nx * MX + ny * MY + nz * MZ < -0.1) return 0;
  let res = 1;
  x += nx * 5; y += ny * 5; z += nz * 5;
  for (let t = 10; t < 900;) {
    const py = y + MY * t;
    if (py > 720) break;
    const d = py - roughGround(x + MX * t, z + MZ * t);
    if (d < 0) return 0;
    res = Math.min(res, (11 * d) / t);
    t += clamp(d * 0.7, 9, 70);
  }
  return clamp(res);
}

const hash = (x: number, y: number, z: number) => {
  let h = Math.imul(Math.round(x * 8), 374761393) ^ Math.imul(Math.round(z * 8), 668265263) ^ Math.imul(Math.round(y * 8), 1103515245);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

function run(job: Job): Done {
  const h = job.fine ? FINE : COARSE;
  const raw: Raw = { pos: [], idx: [] };
  // A fine tile reaches a little over its edge, to cover the seam with the coarse one beside it
  const pad = job.fine ? 3 : 0, n = TILE / h + pad * 2, half = n > 20 ? 2 : 1, m = Math.ceil(n / half), s = m * h;
  for (let c = 0; c < half; c++) for (let b = 0; b < half; b++) for (let a = 0; a < half; a++) {
    const ox = job.x - pad * h + a * s, oy = job.y - pad * h + b * s, oz = job.z - pad * h + c * s;
    if (job.fine && Math.abs(terrain(ox + s / 2, oy + s / 2, oz + s / 2)) > s * 1.2) {
      let lo = 1e9, hi = -1e9;
      for (let i = 0; i < 9; i++) { const g = roughGround(ox + ((i % 3) * s) / 2, oz + (Math.floor(i / 3) * s) / 2); lo = Math.min(lo, g); hi = Math.max(hi, g); }
      if (oy > hi + 12 || oy + s < lo - 12) continue;
    }
    nets(terrain, ox, oy, oz, m, m, m, h, raw);
  }
  const { pos, nor, idx } = settle(raw, terrain, h, h * 0.34);
  const count = pos.length / 3, q = new Int8Array(count * 4), bake = new Uint8Array(count * 4), spots: number[] = [];
  for (let i = 0; i < count; i++) {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], a = nor[i * 3], b = nor[i * 3 + 1], c = nor[i * 3 + 2];
    const g = roughGround(x, z);
    const sky = smooth(-34, -8, y - g);
    q[i * 4] = a * 127; q[i * 4 + 1] = b * 127; q[i * 4 + 2] = c * 127;
    bake[i * 4] = occlusion(x, y, z, a, b, c) * 255;
    bake[i * 4 + 1] = sky > 0 ? moonlit(x, y, z, a, b, c) * sky * 255 : 0;
    bake[i * 4 + 2] = matter(x, y, z) * 40;
    bake[i * 4 + 3] = sky * 255;
    if (job.fine && Math.abs(b) > 0.7) {
      const r = hash(x, y, z);
      if (r < 0.16 && x >= job.x && x < job.x + TILE && y >= job.y && y < job.y + TILE && z >= job.z && z < job.z + TILE) spots.push(x, y, z, b, r / 0.16, matter(x, y, z));
    }
    // The coarse world lies a little deeper, so that the fine one covers it
    if (!job.fine) { pos[i * 3] -= a * 0.9; pos[i * 3 + 1] -= b * 0.9; pos[i * 3 + 2] -= c * 0.9; }
  }
  return { id: job.id, fine: job.fine, pos, nor: q, bake, idx, spots: new Float32Array(spots) };
}
void ground;

self.onmessage = (e: MessageEvent<Job>) => {
  const d = run(e.data);
  (self as unknown as Worker).postMessage(d, [d.pos.buffer, d.nor.buffer, d.bake.buffer, d.idx.buffer, d.spots.buffer] as Transferable[]);
};
