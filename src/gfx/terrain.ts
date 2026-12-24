import { BufferAttribute, DataTexture, FloatType, Frustum, GLSL3, InstancedBufferAttribute, InstancedBufferGeometry, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, NearestFilter, RawShaderMaterial, RedFormat, RGBAFormat, UnsignedByteType, Vector3, Box3, type Camera, type IUniform, type Texture } from 'three';
import { GLSL, U } from './common';

const N = 2048, Q = 32;
export interface Field { x: number; z: number; c: number; h: Float32Array }
export const height = (f: Field, x: number, z: number) => {
  const u = Math.min(N - 1.001, Math.max(0, (x - f.x) / f.c)), v = Math.min(N - 1.001, Math.max(0, (z - f.z) / f.c)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i, h = f.h;
  return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + N] * (1 - a) + h[k + N + 1] * a) * b;
};

const VERT = /* glsl */ `${GLSL}
in vec2 position; in vec4 iA; uniform sampler2D tH; uniform vec4 uG; uniform vec3 uEye; uniform float uLeaf; out vec3 vP; out vec2 vUv;
float hAt(vec2 xz){ vec2 g = clamp((xz - uG.xy) / uG.z, vec2(0.), vec2(${N}. - 1.002)); ivec2 i = ivec2(g); vec2 f = g - vec2(i); return mix(mix(texelFetch(tH, i, 0).r, texelFetch(tH, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(tH, i + ivec2(0, 1), 0).r, texelFetch(tH, i + ivec2(1, 1), 0).r, f.x), f.y); }
// A piece with a negative reach stands for a quarter of the next coarser square: it lies on that square's grid from the start
void main(){ vec2 g = position; float R = abs(iA.w), step = 1.; if (iA.w < 0.) { g -= fract(g * ${Q / 2}.) * ${2 / Q}; step = 2.; } vec2 p = iA.xy + g * iA.z; float k = clamp((distance(uEye.xz, p) / R - .80) / .17, 0., 1.); vec2 odd = fract(g * ${Q / 2}. / step) * ${2 / Q} * step; p -= odd * iA.z * k; vP = vec3(p.x, hAt(p), p.y); vUv = (p - uG.xy) / uG.z / ${N}. + .5 / ${N}.; gl_Position = uVP * vec4(vP, 1.); }`;

/** Ground drawn from a square of heights, in finer pieces the nearer it is. */
export class Terrain {
  mesh: Mesh; private inst: InstancedBufferAttribute; private lo: Float32Array[] = []; private hi: Float32Array[] = []; private leaf: number; private top: number; mat: RawShaderMaterial; count = 0;
  constructor(public f: Field, mask: Texture, frag: string, uniforms: Record<string, IUniform>, private detail = 2.3) {
    const tH = new DataTexture(f.h, N, N, RedFormat, FloatType); tH.minFilter = tH.magFilter = NearestFilter; tH.needsUpdate = true; this.leaf = f.c * Q; const cells = N / Q; this.top = Math.log2(cells);
    // Lowest and highest ground of every square, for leaving out what cannot be seen
    let a = new Float32Array(cells * cells).fill(1e9), b = new Float32Array(cells * cells).fill(-1e9); for (let cj = 0; cj < cells; cj++) for (let ci = 0; ci < cells; ci++) { const k = cj * cells + ci; for (let j = cj * Q, J = Math.min(N - 1, j + Q); j <= J; j++) for (let i = ci * Q, I = Math.min(N - 1, i + Q); i <= I; i++) { const v = f.h[j * N + i]; if (v < a[k]) a[k] = v; if (v > b[k]) b[k] = v; } }  // edges are shared, so they count for both sides
    this.lo.push(a); this.hi.push(b); for (let n = cells >> 1; n >= 1; n >>= 1) { const c = new Float32Array(n * n), d = new Float32Array(n * n), m = n * 2; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * 2 * m + i * 2; c[j * n + i] = Math.min(a[k], a[k + 1], a[k + m], a[k + m + 1]); d[j * n + i] = Math.max(b[k], b[k + 1], b[k + m], b[k + m + 1]); } a = c; b = d; this.lo.push(a); this.hi.push(b); }
    const g = new InstancedBufferGeometry(), v = new Float32Array((Q + 1) ** 2 * 2), ix: number[] = []; for (let j = 0, k = 0; j <= Q; j++) for (let i = 0; i <= Q; i++) { v[k++] = i / Q; v[k++] = j / Q; } for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const k = j * (Q + 1) + i; ix.push(k, k + Q + 1, k + 1, k + 1, k + Q + 1, k + Q + 2); }
    g.setAttribute('position', new BufferAttribute(v, 2)); g.setIndex(ix); this.inst = new InstancedBufferAttribute(new Float32Array(1400 * 4), 4); this.inst.setUsage(35048); g.setAttribute('iA', this.inst);
    this.mat = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: `${GLSL}\nin vec3 vP; in vec2 vUv; out vec4 o; uniform sampler2D tM, tNrm;\n${frag}`, uniforms: { ...U, tH: { value: tH }, tM: { value: mask }, tNrm: { value: normals(f) }, uG: { value: { x: f.x, y: f.z, z: f.c, w: N } }, uEye: U.uCam, uLeaf: { value: this.leaf }, ...uniforms } });
    this.mesh = new Mesh(g, this.mat); this.mesh.frustumCulled = false;
  }
  private fr = new Frustum(); private m = new Matrix4(); private bx = new Box3();
  update(cam: Camera & { projectionMatrix: Matrix4; matrixWorldInverse: Matrix4 }, eye: Vector3) {
    this.fr.setFromProjectionMatrix(this.m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let n = 0; const A = this.inst.array as Float32Array, f = this.f, bx = this.bx;
    // Distances are taken on the map, so that a piece and its neighbour always agree about the edge they share
    const far = (x: number, z: number, s: number) => Math.hypot(Math.max(x - eye.x, 0, eye.x - x - s), Math.max(z - eye.z, 0, eye.z - z - s));
    const put = (x: number, z: number, s: number, R: number) => { if (n < 1400) { A[n * 4] = x; A[n * 4 + 1] = z; A[n * 4 + 2] = s; A[n * 4 + 3] = R; n++; } };
    const go = (l: number, i: number, j: number, up: number) => {
      const s = this.leaf * 2 ** l, x = f.x + i * s, z = f.z + j * s, w = N / Q >> l; bx.min.set(x, this.lo[l][j * w + i], z); bx.max.set(x + s, this.hi[l][j * w + i], z + s); if (!this.fr.intersectsBox(bx)) return;
      const R = s * this.detail, d = far(x, z, s); if (up && d > R) { put(x, z, s, -up); return; } if (l === 0 || d > R / 2) { put(x, z, s, R); return; }
      const a = i * 2, b = j * 2; go(l - 1, a, b, R); go(l - 1, a + 1, b, R); go(l - 1, a, b + 1, R); go(l - 1, a + 1, b + 1, R);
    };
    go(this.top, 0, 0, 0); (this.mesh.geometry as InstancedBufferGeometry).instanceCount = this.count = n; this.inst.needsUpdate = true;
  }
}
/** Slopes as a picture, with a measure of hollows (b) and of broad hollows (a). */
function normals(f: Field) {
  const o = new Uint8Array(N * N * 4), h = f.h, c = 2 * f.c; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const l = i ? i - 1 : i, r = i < N - 1 ? i + 1 : i, a = j ? j - 1 : j, b = j < N - 1 ? j + 1 : j, k = j * N, x = (h[k + l] - h[k + r]) / c, z = (h[a * N + i] - h[b * N + i]) / c, s = 127 / Math.sqrt(x * x + 1 + z * z), q = (k + i) * 4;
    o[q] = 128 + x * s; o[q + 1] = 128 + z * s; const L = Math.max(i - 5, 0), R = Math.min(i + 5, N - 1), T = Math.max(j - 5, 0), B = Math.min(j + 5, N - 1), m = h[k + i]; o[q + 2] = Math.max(0, Math.min(255, 128 + ((h[k + l] + h[k + r] + h[a * N + i] + h[b * N + i]) / 4 - m) / f.c * 160)); o[q + 3] = Math.max(0, Math.min(255, 128 + ((h[k + L] + h[k + R] + h[T * N + i] + h[B * N + i]) / 4 - m) / f.c * 32)); }
  const t = new DataTexture(o, N, N, RGBAFormat, UnsignedByteType); t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
