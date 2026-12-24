import { BufferAttribute, BufferGeometry, GLSL3, Group, Mesh, RawShaderMaterial, Sphere, Vector3, type Texture } from 'three';
import { GLSL } from '../gfx/common';
import { ALL, DARK } from './under';

export interface Cave { pos: Float32Array; nor: Int8Array; light: Uint8Array; quads: Uint32Array; n: number }
/** Undoes what art/cave.c packed: cells in order, a byte that tells which edges are cut, places within the cell, light. */
export function unpack(buf: ArrayBuffer): Cave {
  const [C, x0, y0, z0] = new Float32Array(buf, 0, 4), [n, sy, ny, nz] = new Int32Array(buf, 16, 4); let o = 32; const take = (k: number) => { const a = new Uint8Array(buf, o, k); o += k; return a; };
  const step = take(n), fl = take(n), X = take(n), Y = take(n), Z = take(n), L = [take(n), take(n), take(n)]; o = (o + 3) & ~3; const nf = new Int32Array(buf, o, 1)[0], far = new Int32Array(buf, o + 4, nf), sz = sy * ny; void nz;
  const cell = new Int32Array(n), pos = new Float32Array(n * 3), light = new Uint8Array(n * 4); for (let i = 0, c = 0, f = 0; i < n; i++) { c += step[i] === 255 ? far[f++] : step[i]; cell[i] = c; const a = c % sy, b = ((c / sy) | 0) % ny, d = (c / sz) | 0; pos[i * 3] = x0 + (a + X[i] / 63) * C; pos[i * 3 + 1] = y0 + (b + Y[i] / 63) * C; pos[i * 3 + 2] = z0 + (d + Z[i] / 63) * C; }
  for (let k = 0; k < 3; k++) for (let i = 0, w = 0; i < n; i++) { w = (w + L[k][i]) & 255; light[i * 4 + k] = w; }
  // Neighbours lie before a cell in the order: walk three fingers along instead of keeping a table of the whole grid
  let nq = 0; for (let i = 0; i < n; i++) nq += (fl[i] & 1) + ((fl[i] >> 1) & 1) + ((fl[i] >> 2) & 1); const quads = new Uint32Array(nq * 4); let q = 0;
  const finger = (d: number) => { let p = 0; return (c: number) => { const w = c - d; while (cell[p] < w) p++; return cell[p] === w ? p : -1; }; };
  const fy = finger(sy), fz = finger(sz), fyz = finger(sy + sz), fx = finger(1), fxz = finger(1 + sz), fxy = finger(1 + sy);
  for (let i = 0; i < n; i++) { const f = fl[i], c = cell[i]; if (!(f & 7)) continue; const y = fy(c), z = fz(c), x = fx(c);
    const put = (a: number, b: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || d < 0) return; if (flip) { quads[q++] = i; quads[q++] = b; quads[q++] = d; quads[q++] = a; } else { quads[q++] = i; quads[q++] = a; quads[q++] = d; quads[q++] = b; } };
    if (f & 1) put(y, z, fyz(c), !!(f & 8)); if (f & 2) put(z, x, fxz(c), !!(f & 16)); if (f & 4) put(x, y, fxy(c), !!(f & 32)); }
  const N = new Float32Array(n * 3); for (let k = 0; k < q; k += 4) { const a = quads[k] * 3, b = quads[k + 1] * 3, c = quads[k + 2] * 3, d = quads[k + 3] * 3, ux = pos[c] - pos[a], uy = pos[c + 1] - pos[a + 1], uz = pos[c + 2] - pos[a + 2], vx = pos[d] - pos[b], vy = pos[d + 1] - pos[b + 1], vz = pos[d + 2] - pos[b + 2], nx = uy * vz - uz * vy, ny2 = uz * vx - ux * vz, nz2 = ux * vy - uy * vx; for (const e of [a, b, c, d]) { N[e] += nx; N[e + 1] += ny2; N[e + 2] += nz2; } }
  const nor = new Int8Array(n * 4); for (let i = 0; i < n; i++) { const a = N[i * 3], b = N[i * 3 + 1], c = N[i * 3 + 2], l = 127 / (Math.hypot(a, b, c) || 1); nor[i * 4] = a * l; nor[i * 4 + 1] = b * l; nor[i * 4 + 2] = c * l; }
  return { pos, nor, light, quads: quads.subarray(0, q), n };
}

const FRAG = /* glsl */ `${GLSL}${DARK}
in vec3 vP, vN; in vec3 vL; out vec4 o; uniform sampler2D tRock, tRock2, tSnow;
vec3 det(sampler2D t, vec2 uv){ vec3 c = texture(t, uv).rgb; return vec3(c.r, c.gb * 2. - 1.); }
vec3 three(sampler2D t, vec3 p, vec3 w, out vec3 b){ vec3 q, s = vec3(0.); b = vec3(0.); if (w.x > 0.) { q = det(t, p.zy) * w.x; s += q.x; b += vec3(0., q.z, q.y); } if (w.y > 0.) { q = det(t, p.xz) * w.y; s += q.x; b += vec3(q.y, 0., q.z); } if (w.z > 0.) { q = det(t, p.xy) * w.z; s += q.x; b += vec3(q.y, q.z, 0.); } return s; }
void main(){ vec3 G = normalize(vN), V = uCam - vP; float D = length(V); V /= D; vec3 w = pow(abs(G), vec3(4.)); w = max(w / (w.x + w.y + w.z) - .03, 0.); w /= w.x + w.y + w.z; vec3 L = vL * vL;
  vec3 b1, b2, b3; float r0 = three(tRock, vP / 83., w, b3).x, r1 = three(tRock, vP / 21. + .37, w, b1).x, r2 = .5; float close = 1. - smoothstep(30., 140., D); b2 = vec3(0.); if (close > 0.) r2 = three(tRock2, vP / 4.7, w, b2).x; float mid = 1. - smoothstep(160., 520., D);
  float r = r0 * .42 + r1 * .26 + mix(.5, r2, close) * .34; vec3 N = normalize(G + b3 * .75 + b1 * .85 * mid + b2 * .62 * close);
  // Black stone from the fire, brown where water has run over it, pale where it broke
  vec3 alb = mix(vec3(.030, .032, .036), vec3(.165, .158, .150), smoothstep(.22, .84, r)); float stain = smoothstep(.52, .72, r0 * .6 + r1 * .4 + .10 * sin(vP.y * .19 + r1 * 5.)); alb = mix(alb, alb * vec3(1.22, .98, .74), stain * .7);
  // Snow has come in through the crater for a thousand years: deep under it, a dusting further out
  float lie = smoothstep(.40, .82, G.y * .80 + N.y * .20 + (r0 - .5) * .30), deep = smoothstep(.015, .30, L.y) * step(-120., vP.y), sn = lie * smoothstep(.0, .55, deep * 1.25 - .28 * r - .16 * r2 * close - .10 * (1. - deep)); sn = clamp(sn, 0., .96); alb = mix(alb, vec3(.60, .66, .74), sn * mix(.45, 1., deep)); N = normalize(mix(N, G, sn * .65));
  float ao = L.x * mix(.45 + .9 * r, 1., sn * .7), wet = (1. - sn) * smoothstep(.35, .75, 1. - r + .2 * stain);
  vec3 c = alb * (uSkyC * (L.y * 3.2 * (.4 + .6 * clamp(N.y * .8 + .4, 0., 1.)) + .19 * ao * (1.15 + .85 * N.y)) + uWarmC * L.z * 1.5);
  float f; vec3 lit = lampOn(vP, N, V, .06, 40., .2, f); c += alb * lit + lampGlint(vP, N, V, 46., f) * wet * .055; c += alb * near8(vP, N, V, .1, 40., wet * .4);
  c += uSkyC * L.y * wet * pow(max(0., dot(reflect(-V, N), normalize(vec3(-56., 420., -70.) - vP))), 14.) * .5;
  o = vec4(c, 1.); }`;

/** Only the pieces that are not gone. */
export function keep(quads: Uint32Array, pos: Float32Array, gone: (x: number, y: number, z: number) => boolean) { const o = new Uint32Array(quads.length); let n = 0; for (let q = 0; q < quads.length; q += 4) { let x = 0, y = 0, z = 0; for (let i = 0; i < 4; i++) { const k = quads[q + i] * 3; x += pos[k]; y += pos[k + 1]; z += pos[k + 2]; } if (gone(x / 4, y / 4, z / 4)) continue; for (let i = 0; i < 4; i++) o[n++] = quads[q + i]; } return o.slice(0, n); }
/** The rock itself, cut into cubes so that only what is in view is drawn. */
export class Rock {
  group = new Group(); mat: RawShaderMaterial; list: Mesh[] = [];
  /** gone: pieces that are not to be drawn (what lies under the water). */
  constructor(public cave: Cave, t: Record<'tRock' | 'tRock2' | 'tSnow', Texture>, gone: (x: number, y: number, z: number) => boolean = () => false) {
    const { pos, nor, light, n } = cave, quads = keep(cave.quads, pos, gone); this.mat = new RawShaderMaterial({ glslVersion: GLSL3, uniforms: { ...ALL, tRock: { value: t.tRock }, tRock2: { value: t.tRock2 }, tSnow: { value: t.tSnow } }, vertexShader: `${GLSL}\nin vec3 position; in vec4 normal, aL; out vec3 vP, vN, vL; void main(){ vP = position; vN = normal.xyz; vL = aL.xyz; gl_Position = uVP * vec4(position, 1.); }`, fragmentShader: FRAG });
    const P = new BufferAttribute(pos, 3), N = new BufferAttribute(nor, 4, true), L = new BufferAttribute(light, 4, true), S = 150, key = (i: number) => (((pos[i * 3] + 1200) / S) | 0) + (((pos[i * 3 + 1] + 900) / S) | 0) * 32 + (((pos[i * 3 + 2] + 1200) / S) | 0) * 1024, count = new Map<number, number>(); void n;
    for (let q = 0; q < quads.length; q += 4) { const k = key(quads[q]); count.set(k, (count.get(k) ?? 0) + 1); }
    const at = new Map<number, { ix: Uint32Array; o: number; lo: Vector3; hi: Vector3 }>(); for (const [k, m] of count) at.set(k, { ix: new Uint32Array(m * 6), o: 0, lo: new Vector3(1e9, 1e9, 1e9), hi: new Vector3(-1e9, -1e9, -1e9) }); const v = new Vector3();
    for (let q = 0; q < quads.length; q += 4) { const a = quads[q], b = quads[q + 1], c = quads[q + 2], d = quads[q + 3], e = at.get(key(a))!, x = e.ix; let o = e.o;
      // Cut along the shorter way across
      const l1 = (pos[a * 3] - pos[c * 3]) ** 2 + (pos[a * 3 + 1] - pos[c * 3 + 1]) ** 2 + (pos[a * 3 + 2] - pos[c * 3 + 2]) ** 2, l2 = (pos[b * 3] - pos[d * 3]) ** 2 + (pos[b * 3 + 1] - pos[d * 3 + 1]) ** 2 + (pos[b * 3 + 2] - pos[d * 3 + 2]) ** 2;
      if (l1 < l2) { x[o++] = a; x[o++] = b; x[o++] = c; x[o++] = a; x[o++] = c; x[o++] = d; } else { x[o++] = b; x[o++] = c; x[o++] = d; x[o++] = b; x[o++] = d; x[o++] = a; } e.o = o; for (const i of [a, b, c, d]) { v.fromArray(pos, i * 3); e.lo.min(v); e.hi.max(v); } }
    for (const e of at.values()) { const g = new BufferGeometry(); g.setAttribute('position', P); g.setAttribute('normal', N); g.setAttribute('aL', L); g.setIndex(new BufferAttribute(e.ix, 1)); g.boundingSphere = new Sphere(e.lo.clone().add(e.hi).multiplyScalar(0.5), e.lo.distanceTo(e.hi) / 2); const m = new Mesh(g, this.mat); m.matrixAutoUpdate = false; m.renderOrder = 2; this.list.push(m); this.group.add(m); }
  }
}
