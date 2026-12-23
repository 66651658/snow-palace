import { noise3 } from '../core/noise';
import { march, settle } from '../world/mesher';
import type { Prims } from '../world/prims';

export interface Rough { a: number; f: number; b?: number; g?: number }
export interface Carved { pos: Float32Array; nor: Float32Array; c: Float32Array; j: Float32Array; idx: Uint32Array | Uint16Array }

/** From smoothly joined primitives to a net of triangles. Knows nothing of three.js, so a worker can do it. */
export function carve(p: Prims, cell: number, blend: number, rough?: Rough): Carved {
  // Cut space into boxes and let each know only the parts that reach into it
  const B = cell * 14, pad = B + blend, boxes = new Map<number, Prims>(); let lx = NaN, ly = NaN, lz = NaN, lq = p;
  const near0 = (x: number, y: number, z: number) => { const i = Math.floor(x / B), j = Math.floor(y / B), k = Math.floor(z / B); if (i === lx && j === ly && k === lz) return lq; const key = (i + 512) * 1048576 + (j + 512) * 1024 + k + 512; let q = boxes.get(key); if (!q) { q = p.within([i * B, j * B, k * B], [i * B + B, j * B + B, k * B + B], pad); boxes.set(key, q); } lx = i; ly = j; lz = k; return (lq = q); };
  const body = (x: number, y: number, z: number) => { const q = near0(x, y, z); return q.list.length ? Math.min(q.sdf(x, y, z), pad) : pad; };
  const f = rough ? (x: number, y: number, z: number) => body(x, y, z) + rough.a * noise3(x * rough.f, y * rough.f, z * rough.f) + (rough.b ? rough.b * noise3(x * rough.g!, y * rough.g!, z * rough.g!) : 0) : body;
  const b = p.bounds(cell * 2.5 + (rough?.a ?? 0));
  const { pos, nor, idx } = settle(march(f, b.lo, b.hi, cell, 8, 1.35), f, cell, cell * 0.25);
  const n = pos.length / 3, c = new Float32Array(n * 4), j = new Float32Array(n * 4), t = new Float32Array(8);
  // Colours: only the parts near by matter, so look at them box by box
  const S = cell * 12, near = new Map<string, Prims>();
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], a = Math.floor(x / S), e = Math.floor(y / S), g = Math.floor(z / S), key = a + ',' + e + ',' + g;
    let q = near.get(key); if (!q) { q = p.within([a * S, e * S, g * S], [a * S + S, e * S + S, g * S + S], blend * 6 + cell * 4); near.set(key, q); }
    (q.list.length ? q : p).paint(x, y, z, blend, t, 0);
    for (let k = 0; k < 4; k++) { c[i * 4 + k] = t[k]; j[i * 4 + k] = t[k + 4]; }
  }
  return { pos, nor, c, j, idx };
}
