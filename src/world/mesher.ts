import { clamp } from '../core/math';

export type Sdf = (x: number, y: number, z: number) => number;
export interface Raw { pos: number[]; idx: number[] }

/**
 * Surface nets over a block of N³ cells. The block also looks one cell below itself, so blocks that share a face
 * put the same vertices there and nothing shows between them.
 */
export function nets(sdf: Sdf, ox: number, oy: number, oz: number, nx: number, ny: number, nz: number, h: number, out: Raw) {
  const sx = nx + 2, sy = ny + 2, sz = nz + 2;
  const v = new Float32Array(sx * sy * sz);
  let neg = 0;
  // Column by column: the land remembers the last one it was asked for
  for (let z = 0; z < sz; z++) for (let x = 0; x < sx; x++) for (let y = 0; y < sy; y++) {
    const d = sdf(ox + (x - 1) * h, oy + (y - 1) * h, oz + (z - 1) * h);
    if (d < 0) neg++;
    v[x + y * sx + z * sx * sy] = d;
  }
  if (!neg || neg === v.length) return;
  const cx = nx + 1, cy = ny + 1, cz = nz + 1;
  const at = new Int32Array(cx * cy * cz).fill(-1);
  const X = 1, Y = sx, Z = sx * sy;
  for (let z = 0; z < cz; z++) for (let y = 0; y < cy; y++) for (let x = 0; x < cx; x++) {
    const o = x + y * Y + z * Z;
    const c0 = v[o], c1 = v[o + X], c2 = v[o + Y], c3 = v[o + X + Y], c4 = v[o + Z], c5 = v[o + X + Z], c6 = v[o + Y + Z], c7 = v[o + X + Y + Z];
    const m = (c0 < 0 ? 1 : 0) + (c1 < 0 ? 1 : 0) + (c2 < 0 ? 1 : 0) + (c3 < 0 ? 1 : 0) + (c4 < 0 ? 1 : 0) + (c5 < 0 ? 1 : 0) + (c6 < 0 ? 1 : 0) + (c7 < 0 ? 1 : 0);
    if (m === 0 || m === 8) continue;
    let px = 0, py = 0, pz = 0, n = 0;
    const e = (a: number, b: number, ax: number, ay: number, az: number, dx: number, dy: number, dz: number) => {
      if (a < 0 === b < 0) return;
      const t = a / (a - b);
      px += ax + dx * t; py += ay + dy * t; pz += az + dz * t; n++;
    };
    e(c0, c1, 0, 0, 0, 1, 0, 0); e(c2, c3, 0, 1, 0, 1, 0, 0); e(c4, c5, 0, 0, 1, 1, 0, 0); e(c6, c7, 0, 1, 1, 1, 0, 0);
    e(c0, c2, 0, 0, 0, 0, 1, 0); e(c1, c3, 1, 0, 0, 0, 1, 0); e(c4, c6, 0, 0, 1, 0, 1, 0); e(c5, c7, 1, 0, 1, 0, 1, 0);
    e(c0, c4, 0, 0, 0, 0, 0, 1); e(c1, c5, 1, 0, 0, 0, 0, 1); e(c2, c6, 0, 1, 0, 0, 0, 1); e(c3, c7, 1, 1, 0, 0, 0, 1);
    at[x + y * cx + z * cx * cy] = out.pos.length / 3;
    out.pos.push(ox + (x - 1 + px / n) * h, oy + (y - 1 + py / n) * h, oz + (z - 1 + pz / n) * h);
  }
  const C = (x: number, y: number, z: number) => at[x + y * cx + z * cx * cy];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) out.idx.push(a, c, b, a, d, c); else out.idx.push(a, b, c, a, c, d);
  };
  for (let z = 1; z < cz; z++) for (let y = 1; y < cy; y++) for (let x = 1; x < cx; x++) {
    const o = x + y * Y + z * Z, s = v[o] < 0;
    if (s !== v[o + X] < 0) quad(C(x, y - 1, z - 1), C(x, y, z - 1), C(x, y, z), C(x, y - 1, z), !s);
    if (s !== v[o + Y] < 0) quad(C(x - 1, y, z - 1), C(x - 1, y, z), C(x, y, z), C(x, y, z - 1), !s);
    if (s !== v[o + Z] < 0) quad(C(x - 1, y - 1, z), C(x, y - 1, z), C(x, y, z), C(x - 1, y, z), !s);
  }
}

/** Slides every vertex on to the true surface and works out its normal. */
export function settle(raw: Raw, sdf: Sdf, h: number, eps: number) {
  const n = raw.pos.length / 3, pos = new Float32Array(raw.pos), nor = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    const d = sdf(x, y, z);
    // Tetrahedral differences
    const a = sdf(x + eps, y - eps, z - eps), b = sdf(x - eps, y - eps, z + eps), c = sdf(x - eps, y + eps, z - eps), e = sdf(x + eps, y + eps, z + eps);
    let nx = a - b - c + e, ny = -a - b + c + e, nz = -a + b - c + e;
    const g = Math.hypot(nx, ny, nz) || 1;
    nx /= g; ny /= g; nz /= g;
    const push = clamp((d * 4 * eps) / g, -h * 0.5, h * 0.5);
    pos[i * 3] = x - nx * push; pos[i * 3 + 1] = y - ny * push; pos[i * 3 + 2] = z - nz * push;
    nor[i * 3] = nx; nor[i * 3 + 1] = ny; nor[i * 3 + 2] = nz;
  }
  return { pos, nor, idx: n > 65535 ? new Uint32Array(raw.idx) : new Uint16Array(raw.idx) };
}

/** Runs the nets only over the blocks that can hold a surface. */
export function march(sdf: Sdf, lo: readonly number[], hi: readonly number[], h: number, block = 16, slack = 1.15): Raw {
  const out: Raw = { pos: [], idx: [] };
  const s = block * h, half = (s * Math.sqrt(3)) / 2 + h * 2;
  for (let z = lo[2]; z < hi[2] - 1e-6; z += s) for (let y = lo[1]; y < hi[1] - 1e-6; y += s) for (let x = lo[0]; x < hi[0] - 1e-6; x += s) {
    if (Math.abs(sdf(x + s / 2, y + s / 2, z + s / 2)) > half * slack) continue;
    nets(sdf, x, y, z, block, block, block, h, out);
  }
  return out;
}
