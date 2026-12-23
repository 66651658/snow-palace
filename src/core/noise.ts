import { rng } from './math';

/** Gradient noise with a fixed seed, shared by the workers, the collisions and the tests: all of them must agree on where the rock is. */
const P = new Uint8Array(512);
{
  const r = rng(20261);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = r.int(i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
}

const g3 = (h: number, x: number, y: number, z: number) => {
  h &= 15;
  const u = h < 8 ? x : y;
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
};

/** About -1..1 */
export function noise3(x: number, y: number, z: number): number {
  const fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z);
  const X = fx & 255, Y = fy & 255, Z = fz & 255;
  x -= fx; y -= fy; z -= fz;
  const u = x * x * x * (x * (x * 6 - 15) + 10);
  const v = y * y * y * (y * (y * 6 - 15) + 10);
  const w = z * z * z * (z * (z * 6 - 15) + 10);
  const A = P[X] + Y, AA = P[A] + Z, AB = P[A + 1] + Z;
  const B = P[X + 1] + Y, BA = P[B] + Z, BB = P[B + 1] + Z;
  const x1 = x - 1, y1 = y - 1, z1 = z - 1;
  const a = g3(P[AA], x, y, z), b = g3(P[BA], x1, y, z);
  const c = g3(P[AB], x, y1, z), d = g3(P[BB], x1, y1, z);
  const e = g3(P[AA + 1], x, y, z1), f = g3(P[BA + 1], x1, y, z1);
  const g = g3(P[AB + 1], x, y1, z1), h = g3(P[BB + 1], x1, y1, z1);
  const ab = a + u * (b - a), cd = c + u * (d - c);
  const ef = e + u * (f - e), gh = g + u * (h - g);
  const lo = ab + v * (cd - ab), hi = ef + v * (gh - ef);
  return lo + w * (hi - lo);
}

export const noise2 = (x: number, z: number) => noise3(x, 37.17, z);

export function fbm2(x: number, z: number, oct = 4): number {
  let a = 0.5, s = 0;
  for (let i = 0; i < oct; i++) {
    s += a * noise2(x, z);
    x = x * 2.03 + 17.1; z = z * 2.03 + 9.2; a *= 0.5;
  }
  return s;
}
