import { BufferAttribute, BufferGeometry, InterleavedBuffer, InterleavedBufferAttribute, Matrix4, Quaternion, Sphere, Vector3 } from 'three';

export interface Part { name: string; geo: BufferGeometry; pos: Float32Array; index: Uint32Array; size: number }
/** part, x, y, z, turn about the upright, size, group, and for some things more */
export type Put = [string, number, number, number, number, number, number, ...number[]];
/** Reads what art/bake.py packed. Every vertex takes 20 bytes: place, texture place, slope and stuff, light. */
export function kit(buf: ArrayBuffer): { parts: Map<string, Part>; put: Put[] } {
  const hl = new Uint32Array(buf, 0, 1)[0], head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))) as { m: { name: string; n: number; k: number; s: number; at: number }[]; put: Put[] }, parts = new Map<string, Part>();
  for (const m of head.m) {
    let o = 4 + hl + m.at; const { n, k } = m, take = (c: number) => { const a = new Uint8Array(buf, o, c); o += c; return a; };
    const p16 = () => { const lo = take(n), hi = take(n), r = new Int16Array(n); for (let i = 0, w = 0; i < n; i++) { const z = lo[i] | (hi[i] << 8); w = (w + ((z >> 1) ^ -(z & 1))) << 16 >> 16; r[i] = w; } return r; }, p8 = () => { const a = take(n), r = new Uint8Array(n); for (let i = 0, w = 0; i < n; i++) r[i] = w = (w + a[i]) & 255; return r; };
    const X = [p16(), p16(), p16()], N = [p8(), p8(), p8()], T = [p16(), p16()], C = p8(), L = [p8(), p8(), p8()], a = take(k), b = take(k), c = take(k), index = new Uint32Array(k); for (let i = 0, w = 0; i < k; i++) { const z = a[i] | (b[i] << 8) | (c[i] << 16); w += (z >> 1) ^ -(z & 1); index[i] = w; }
    const raw = new ArrayBuffer(n * 20), i16 = new Int16Array(raw), u8 = new Uint8Array(raw), pos = new Float32Array(n * 3), s = m.s / 32767; let r = 0;
    for (let i = 0; i < n; i++) { const h = i * 10, q = i * 20; for (let e = 0; e < 3; e++) { i16[h + e] = X[e][i]; const v = X[e][i] * s; pos[i * 3 + e] = v; u8[q + 10 + e] = N[e][i]; u8[q + 14 + e] = L[e][i]; } i16[h + 3] = T[0][i]; i16[h + 4] = T[1][i]; u8[q + 13] = 0; u8[q + 17] = C[i]; r = Math.max(r, pos[i * 3] ** 2 + pos[i * 3 + 1] ** 2 + pos[i * 3 + 2] ** 2); }
    const g = new BufferGeometry(), i1 = new InterleavedBuffer(i16 as any, 10), i2 = new InterleavedBuffer(new Int8Array(raw) as any, 20), i3 = new InterleavedBuffer(u8 as any, 20); g.setAttribute('position', new InterleavedBufferAttribute(i1, 3, 0, false)); g.setAttribute('aT', new InterleavedBufferAttribute(i1, 2, 3, false)); g.setAttribute('normal', new InterleavedBufferAttribute(i2, 3, 10, true)); g.setAttribute('aL', new InterleavedBufferAttribute(i3, 4, 14, true)); g.setIndex(new BufferAttribute(index, 1)); g.boundingSphere = new Sphere(new Vector3(), Math.sqrt(r)); parts.set(m.name, { name: m.name, geo: g, pos, index, size: s });
  }
  return { parts, put: head.put };
}
const Q = new Quaternion(), Y = new Vector3(0, 1, 0);
export const placed = (p: Put) => new Matrix4().compose(new Vector3(p[1], p[2], p[3]), Q.setFromAxisAngle(Y, p[4]), new Vector3(p[5], p[5], p[5]));
