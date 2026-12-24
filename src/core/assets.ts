import { ClampToEdgeWrapping, DataArrayTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat, Texture, UnsignedByteType } from 'three';
import sizes from '../sizes.json';
import type { Field } from '../gfx/terrain';

const url = (p: string) => new URL(`./a/${p}`, document.baseURI).href;
/** Loads everything by name and tells how far it has come. */
export class Assets {
  total: number; done = 0; on: (k: number) => void = () => {}; private kept = new Map<string, Promise<Blob>>();
  /** names: what will be asked for, so that it can tell how far it has come. */
  constructor(private names: string[]) { this.total = names.reduce((a, n) => a + ((sizes as Record<string, number>)[n] ?? 0), 0) || 1; }
  /** Fetches everything ahead, one after the other, without unpacking it. */
  async ahead() { for (const n of this.names) await this.get(n).catch(() => {}); }
  private get(p: string) { let b = this.kept.get(p); if (!b) { b = this.fetch(p); this.kept.set(p, b); b.catch(() => this.kept.delete(p)); } return b; }
  /** Lets go of what was fetched. */
  drop() { this.kept.clear(); }
  private async fetch(p: string) {
    const size = (sizes as Record<string, number>)[p] ?? 1;
    for (let go = 0; ; go++) {
      let got = 0; try {
        const r = await fetch(url(p)); if (!r.ok || !r.body) throw new Error(`${p}: ${r.status}`); const parts: Uint8Array[] = [], rd = r.body.getReader();
        for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); const a = Math.min(value.length, size - got); got += a; this.done += a; this.on(this.done / this.total); }
        this.done += size - got; this.on(this.done / this.total); return new Blob(parts as BlobPart[]);
      } catch (e) { this.done -= got; if (go > 2) throw e; await new Promise((k) => setTimeout(k, 600 * (go + 1))); }
    }
  }
  async bytes(p: string) { const b = await this.get(p); return p.endsWith('.gz') || p.endsWith('.bin') ? new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : b.arrayBuffer(); }
  async tex(p: string, o: { repeat?: boolean; flip?: boolean; mips?: boolean } = {}) {
    const b = await createImageBitmap(await this.get(p), { imageOrientation: o.flip ? 'flipY' : 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = new Texture(b as unknown as HTMLImageElement);
    t.flipY = false; t.premultiplyAlpha = false; t.wrapS = t.wrapT = o.repeat ? RepeatWrapping : ClampToEdgeWrapping; t.generateMipmaps = o.mips !== false; t.minFilter = o.mips === false ? LinearFilter : LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t;
  }
  /** A strip of square pictures as layers of one texture. */
  async layers(p: string) {
    const b = await createImageBitmap(await this.get(p), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), S = b.width, n = b.height / S, c = new OffscreenCanvas(S, b.height), g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(b, 0, 0); const t = new DataArrayTexture(new Uint8Array(g.getImageData(0, 0, S, b.height).data.buffer), S, S, n);
    t.format = RGBAFormat; t.type = UnsignedByteType; t.wrapS = t.wrapT = RepeatWrapping; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t;
  }
  async land(p: string, x: number, z: number, c: number): Promise<Field> {
    const b = await this.bytes(p), N = 2048, [lo, hi] = new Float32Array(b, 0, 2), a = new Uint8Array(b, 8, N * N), h = new Uint8Array(b, 8 + N * N, N * N), q = new Uint16Array(N * N), o = new Float32Array(N * N), s = (hi - lo) / 65535;
    for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) { const v = a[k] | (h[k] << 8), d = (v >> 1) ^ -(v & 1); q[k] = d + (i ? q[k - 1] : 0) + (j ? q[k - N] : 0) - (i && j ? q[k - N - 1] : 0); o[k] = lo + q[k] * s; }
    return { x, z, c, h: o };
  }
}
