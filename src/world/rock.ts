import { BufferAttribute, BufferGeometry, GLSL3, Group, Mesh, RawShaderMaterial, Sphere, Vector3, type Texture } from 'three';
import { GLSL } from '../gfx/common';
import { Sight } from './sight';
import { AIRLIGHT, ALL, DARK, WAVE } from './under';

/** A place that burns: kind 0 on a wall, 1 on the ground, 2 light without a flame, 3 a cluster of crystal, 4 a flame in a trough. arr: how far from the heart of its zone. */
export interface Ember { x: number; y: number; z: number; zone: number; arr: number; s: number; kind: number; turn: number; /** The brick it stands in, its number, and how long ago it caught. */ b: number; i: number; up?: number }
export interface Cave { pos: Float32Array; nor: Int8Array; light: Uint8Array; when: Uint8Array; quads: Uint32Array; n: number; embers: Ember[]; wet: Int16Array; lo: number[]; cell: number; sight: Sight; air: Air3 }
/** The light of the fires in the air, in cells of 16 m: from where and how much; whose it is, and how far from its heart. */
export interface Air3 { n: number[]; v: Uint8Array; zone: Uint8Array; arr: Uint8Array }
/** Undoes what art/cave.c packed: cells in order, a byte that tells which edges are cut, places within the cell, light. */
export function unpack(buf: ArrayBuffer): Cave {
  const [C, x0, y0, z0] = new Float32Array(buf, 0, 4), [n, sy, ny, nz] = new Int32Array(buf, 16, 4); let o = 32; const take = (k: number) => { const a = new Uint8Array(buf, o, k); o += k; return a; };
  const step = take(n), fl = take(n), X = take(n), Y = take(n), Z = take(n), L = [take(n), take(n), take(n), take(n)], ZN = take(n), AR = take(n), MT = take(n); o = (o + 3) & ~3; const nf = new Int32Array(buf, o, 1)[0], far = new Int32Array(buf, o + 4, nf), sz = sy * ny; o += 4 + 4 * nf; void nz;
  const ne = new Int32Array(buf, o, 1)[0], E = new Float32Array(buf, o + 4, ne * 8), embers: Ember[] = []; o += 4 + 32 * ne; const nw = new Int32Array(buf, o, 1)[0], wet = new Int16Array(buf, o + 4, nw * 2); o += 4 + 4 * nw;
  const e = new Int32Array(buf, o, 9); o += 36; const nb = e[4] * e[5] * e[6], bi = new Int32Array(buf, o, nb); o += 4 * nb; const keys = new Int32Array(buf, o, e[7]); o += 4 * e[7]; const bits = new Uint32Array(e[7] * ((e[8] + 31) >> 5)), rows = new Uint32Array(buf, o, bits.length); for (let w = 0, i = 0; i < bits.length; i++) { if (i % e[7] === 0) w = 0; bits[i] = w ^= rows[i]; } o += 4 * bits.length; const sight = new Sight(e, bi, keys, bits, [x0, y0, z0], C);
  const an = [...new Int32Array(buf, o, 3)]; o += 12; const na = an[0] * an[1] * an[2], plane = () => { const a = new Uint8Array(buf, o, na); o += na; return a; }, used = plane(), v = new Uint8Array(na * 4), az = new Uint8Array(na).fill(255), aa = new Uint8Array(na); for (let k = 0; k < 6; k++) { let w = 0; const a = plane(); for (let i = 0; i < na; i++) { if (!used[i]) continue; w = (w + a[i]) & 255; if (k < 4) v[i * 4 + k] = w; else if (k === 4) az[i] = w; else aa[i] = w; } } const air: Air3 = { n: an, v, zone: az, arr: aa };
  for (let i = 0; i < ne; i++) { const q = i * 8; embers.push({ x: E[q], y: E[q + 1], z: E[q + 2], zone: E[q + 3], arr: E[q + 4], s: E[q + 5], kind: E[q + 6], turn: E[q + 7], b: sight.brick(E[q], E[q + 1], E[q + 2]), i }); }
  const cell = new Int32Array(n), pos = new Float32Array(n * 3), light = new Uint8Array(n * 4), when = new Uint8Array(n * 4); for (let i = 0, w = 0; i < n; i++) { w = (w + AR[i]) & 255; when[i * 4] = w; when[i * 4 + 1] = ZN[i]; when[i * 4 + 2] = MT[i]; } for (let i = 0, c = 0, f = 0; i < n; i++) { c += step[i] === 255 ? far[f++] : step[i]; cell[i] = c; const a = c % sy, b = ((c / sy) | 0) % ny, d = (c / sz) | 0; pos[i * 3] = x0 + (a + X[i] / 63) * C; pos[i * 3 + 1] = y0 + (b + Y[i] / 63) * C; pos[i * 3 + 2] = z0 + (d + Z[i] / 63) * C; }
  for (let k = 0; k < 4; k++) for (let i = 0, w = 0; i < n; i++) { w = (w + L[k][i]) & 255; light[i * 4 + k] = w; }
  // Neighbours lie before a cell in the order: walk three fingers along instead of keeping a table of the whole grid
  let nq = 0; for (let i = 0; i < n; i++) nq += (fl[i] & 1) + ((fl[i] >> 1) & 1) + ((fl[i] >> 2) & 1); const quads = new Uint32Array(nq * 4); let q = 0;
  const finger = (d: number) => { let p = 0; return (c: number) => { const w = c - d; while (cell[p] < w) p++; return cell[p] === w ? p : -1; }; };
  const fy = finger(sy), fz = finger(sz), fyz = finger(sy + sz), fx = finger(1), fxz = finger(1 + sz), fxy = finger(1 + sy);
  for (let i = 0; i < n; i++) { const f = fl[i], c = cell[i]; if (!(f & 7)) continue; const y = fy(c), z = fz(c), x = fx(c);
    const put = (a: number, b: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || d < 0) return; if (flip) { quads[q++] = i; quads[q++] = b; quads[q++] = d; quads[q++] = a; } else { quads[q++] = i; quads[q++] = a; quads[q++] = d; quads[q++] = b; } };
    if (f & 1) put(y, z, fyz(c), !!(f & 8)); if (f & 2) put(z, x, fxz(c), !!(f & 16)); if (f & 4) put(x, y, fxy(c), !!(f & 32)); }
  const N = new Float32Array(n * 3); for (let k = 0; k < q; k += 4) { const a = quads[k] * 3, b = quads[k + 1] * 3, c = quads[k + 2] * 3, d = quads[k + 3] * 3, ux = pos[c] - pos[a], uy = pos[c + 1] - pos[a + 1], uz = pos[c + 2] - pos[a + 2], vx = pos[d] - pos[b], vy = pos[d + 1] - pos[b + 1], vz = pos[d + 2] - pos[b + 2], nx = uy * vz - uz * vy, ny2 = uz * vx - ux * vz, nz2 = ux * vy - uy * vx; for (const e of [a, b, c, d]) { N[e] += nx; N[e + 1] += ny2; N[e + 2] += nz2; } }
  const nor = new Int8Array(n * 4); for (let i = 0; i < n; i++) { const a = N[i * 3], b = N[i * 3 + 1], c = N[i * 3 + 2], l = 127 / (Math.hypot(a, b, c) || 1); nor[i * 4] = a * l; nor[i * 4 + 1] = b * l; nor[i * 4 + 2] = c * l; }
  return { pos, nor, light, when, quads: quads.subarray(0, q), n, embers, wet, lo: [x0, y0, z0], cell: C, sight, air };
}

const FRAG = /* glsl */ `${GLSL}
#define BAKED
${DARK}${AIRLIGHT}
in vec3 vP, vN; in vec3 vL, vF; in vec4 vS; in float vB; out vec4 o; uniform sampler2D tRock, tRock2, tSnow; uniform sampler3D tN3;
vec3 det(sampler2D t, vec2 uv){ vec3 c = texture(t, uv).rgb; return vec3(c.r, c.gb * 2. - 1.); }
vec3 three(sampler2D t, vec3 p, vec3 w, out vec3 b){ vec3 q, s = vec3(0.); b = vec3(0.); if (w.x > 0.) { q = det(t, p.zy) * w.x; s += q.x; b += vec3(0., q.z, q.y); } if (w.y > 0.) { q = det(t, p.xz) * w.y; s += q.x; b += vec3(q.y, 0., q.z); } if (w.z > 0.) { q = det(t, p.xy) * w.z; s += q.x; b += vec3(q.y, q.z, 0.); } return s; }
void main(){ vec3 G = normalize(vN), V = uCam - vP; float D = length(V); V /= D; vec3 w = pow(abs(G), vec3(4.)); w = max(w / (w.x + w.y + w.z) - .03, 0.); w /= w.x + w.y + w.z; vec3 L = vL * vL;
  vec3 b1, b2, b3; float r0 = three(tRock, vP / 83., w, b3).x, r1 = three(tRock, vP / 21. + .37, w, b1).x, r2 = .5; float close = 1. - smoothstep(30., 140., D); b2 = vec3(0.); if (close > 0.) r2 = three(tRock2, vP / 4.7, w, b2).x; float mid = 1. - smoothstep(160., 520., D);
  float r = r0 * .42 + r1 * .26 + mix(.5, r2, close) * .34; vec3 N = normalize(G + b3 * .75 + b1 * .85 * mid + b2 * .62 * close);
  // Black stone from the fire, brown where water has run over it, pale where it broke
  vec3 alb = mix(vec3(.030, .032, .036), vec3(.165, .158, .150), smoothstep(.22, .84, r)); float stain = smoothstep(.52, .72, r0 * .6 + r1 * .4 + .10 * sin(vP.y * .19 + r1 * 5.)); alb = mix(alb, alb * vec3(1.22, .98, .74), stain * .7);
  // Snow has come in through the crater for a thousand years: deep under it, a dusting further out
  float lie = smoothstep(.40, .82, G.y * .80 + N.y * .20 + (r0 - .5) * .30), high = smoothstep(120., 640., vP.y + 70. * (r0 - .5)), deep = clamp(smoothstep(.02, .22, L.y) * smoothstep(-420., -40., vP.y) + high * .9, 0., 1.), sn = lie * smoothstep(.0, .55, deep * 1.25 - .28 * r - .16 * r2 * close - .10 * (1. - deep)); sn = clamp(sn, 0., .96); alb = mix(alb, vec3(.60, .66, .74), sn * mix(.45, 1., deep)); N = normalize(mix(N, G, sn * .65));
  // The tree: bronze, brown where hands and wings have been, green where the wet runs down, in folds that go up with it
  if (vB > .01) { vec3 b4, b5, q3 = vP * vec3(1., .13, 1.); float g1 = tri(3, q3 / 13. + r0 * .11, G, b4).x, g2 = close > 0. ? tri(4, vP / 5.3, G, b5).x : .5; float fold = r0 * .35 + g1 * .65, green = smoothstep(.34, .70, g1 * .55 + r1 * .35 + .22 * (1. - L.x) + .10 * G.y), pale = smoothstep(.62, .86, r1 * .6 + g2 * .4) * green; vec3 br = mix(vec3(.030, .022, .014), vec3(.215, .128, .054), fold * .8 + g2 * .2), ve = mix(vec3(.012, .040, .034), vec3(.090, .205, .165), fold * .75 + g2 * .25); vec3 a4 = mix(mix(br, ve, green), vec3(.20, .33, .27), pale * .5); alb = mix(alb, a4, vB); N = normalize(mix(N, normalize(G + b4 * vec3(1.15, .4, 1.15) * (.35 + .65 * mid) + b1 * .35 * mid + b5 * .45 * close), vB)); }
  float metal = vB * (1. - sn);
  // Hewn by hand: courses of blocks; ice: blue and clear; basalt: black, with fire in the cracks low down; wet: dark and shining
  if (vS.x * (1. - vB) > .01) { vec3 bb; float q = tri(G.y > .7 ? 5 : 2, vP / (G.y > .7 ? 9.5 : 11.), G, bb).x; vec3 a2 = mix(vec3(.040, .036, .032), vec3(.205, .182, .155), smoothstep(.12, .85, q * .75 + r1 * .25)); float k = vS.x * (1. - sn) * (1. - vB); alb = mix(alb, a2, k); N = normalize(mix(N, normalize(G + bb * 1.1 * (.35 + .65 * mid) + b1 * .25 + b2 * .25 * close), k)); }
  float ice = vS.y * smoothstep(.25, .6, vS.y + .5 * (r1 - .5)) * (1. - vB) * (1. - .85 * sn); if (ice > .01) { alb = mix(alb, mix(vec3(.030, .085, .13), vec3(.50, .66, .78), smoothstep(.40, .85, r1 * .5 + r2 * .5 + .25 * N.y)), ice * .9); N = normalize(mix(N, G, ice * .45)); }
  if (vS.z > .01) alb = mix(alb, vec3(.018, .017, .018) + .05 * r, vS.z * .85);
  float ao = L.x * mix(.45 + .9 * r, 1., sn * .7), wet = (1. - sn) * smoothstep(.35, .75, 1. - r + .2 * stain) * (1. + 1.6 * vS.w) + 2.2 * ice + 1.1 * metal;
  // The slope of the stone against the fires it looks at
  vec3 fd = airlight(vP + G * 9.).xyz; float rel = 1.; { float k = clamp(1. - D / 420., .25, 1.); rel = clamp((dot(N, fd) + .20) / (max(dot(G, fd), 0.) + .20), .12, 2.6); rel = mix(1., rel, k); }
  vec3 c = alb * (uSkyC * (L.y * 3.2 * (.4 + .6 * clamp(N.y * .8 + .4, 0., 1.)) + .34 * ao * (1.10 + .90 * N.y)) + uWarmC * L.z * 1.5 + vF * rel);
  c += cry(vP, N) * (.35 + 2. * alb);
  if (vS.z > .01 && vP.y < -1130.) { /* glowing seams between the blocks of black stone, widest near the lake of fire, none high up */ vec3 q = (vP + (textureLod(tN3, vP * .021, 1.).rgb - .5) * 7.) / vec3(15., 24., 15.), g = floor(q), h = fract(q); float f1 = 9., f2 = 9.; for (int i = 0; i < 27; i++) { vec3 e = vec3(i % 3 - 1, (i / 3) % 3 - 1, i / 9 - 1), k = g + e; vec3 u = e + fract(sin(vec3(dot(k, vec3(127.1, 311.7, 74.7)), dot(k, vec3(269.5, 183.3, 246.1)), dot(k, vec3(113.5, 271.9, 124.6)))) * 43758.5453) - h; float d = dot(u, u); if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d; } float low = smoothstep(-1130., -1275., vP.y), n1 = texture(tN3, vP * .0047 + .4).a, wd = .012 + .055 * low * smoothstep(.4, .7, n1) + distance(uCam, vP) * .00010, cr = smoothstep(wd, wd * .25, sqrt(f2) - sqrt(f1)) * smoothstep(.40, .60, n1 + low * .10); c += vec3(3.4, .62, .07) * vS.z * cr * vF.r * .42 * low * (.6 + .8 * (1. - r)); }
  c += vF * wet * pow(1. - max(0., dot(N, V)), 4.) * .35;
  float f; vec3 lit = lampOn(vP, N, V, .06, 40., .2, f); c += alb * lit + lampGlint(vP, N, V, 46., f) * wet * .055; c += alb * near8(vP, N, V, .1, 40., wet * .4);
  c += uSkyC * L.y * wet * pow(max(0., dot(reflect(-V, N), normalize(vec3(640., 1000., 0.) - vP))), 14.) * .5;
  o = vec4(c, 1.); }`;

const VERT = `${GLSL}\n${WAVE}in vec3 position; in vec4 normal, aL, aW; out vec3 vP, vN, vL, vF; out vec4 vS; out float vB; void main(){ vP = position; vB = aW.z / 255.; vN = normal.xyz; vL = aL.xyz; int z = int(aW.y + .5); float a = aW.x * 3.; vS = uStyle[z]; vF = uFireC[z].rgb * (pow(aL.w, 2.7) * 2.9 * burns(z, a)) * (.93 + .07 * sin(uTime * 7. + a * .31 + position.x * .05) * sin(uTime * 4.3 + position.z * .07)); gl_Position = uVP * vec4(position, 1.); }`;
/** Only the pieces that are not gone. */
export function keep(quads: Uint32Array, pos: Float32Array, gone: (x: number, y: number, z: number) => boolean) { const o = new Uint32Array(quads.length); let n = 0; for (let q = 0; q < quads.length; q += 4) { let x = 0, y = 0, z = 0; for (let i = 0; i < 4; i++) { const k = quads[q + i] * 3; x += pos[k]; y += pos[k + 1]; z += pos[k + 2]; } if (gone(x / 4, y / 4, z / 4)) continue; for (let i = 0; i < 4; i++) o[n++] = quads[q + i]; } return o.slice(0, n); }
/** Fewer triangles over the same points: those that lie together inside a brick are drawn into one; the points on its rim stay, so that no gap opens to the next. */
function coarser(ix: Uint32Array, pos: Float32Array, nor: Int8Array, rim: Uint8Array, C: number, to: Int32Array): Uint32Array {
  const at = new Map<number, number>(), used: number[] = []; const key = (i: number) => { const x = Math.floor(pos[i * 3] / C) & 1023, y = Math.floor(pos[i * 3 + 1] / C) & 1023, z = Math.floor(pos[i * 3 + 2] / C) & 1023, a = nor[i * 4], b = nor[i * 4 + 1], c = nor[i * 4 + 2], A = Math.abs(a), B = Math.abs(b), D = Math.abs(c), m = A > B && A > D ? (a > 0 ? 0 : 1) : B > D ? (b > 0 ? 2 : 3) : c > 0 ? 4 : 5; return (x + y * 1024 + z * 1048576) * 6 + m; };
  for (let k = 0; k < ix.length; k++) { const i = ix[k]; if (to[i] >= 0) continue; used.push(i); if (rim[i]) { to[i] = i; continue; } const q = key(i), r = at.get(q); if (r === undefined) { at.set(q, i); to[i] = i; } else to[i] = r; }
  const o = new Uint32Array(ix.length); let n = 0; for (let k = 0; k < ix.length; k += 3) { const a = to[ix[k]], b = to[ix[k + 1]], c = to[ix[k + 2]]; if (a === b || b === c || a === c) continue; o[n++] = a; o[n++] = b; o[n++] = c; } for (const i of used) to[i] = -1; return o.slice(0, n);
}
/** From how far the plainer shapes are enough. */
const PLAIN = [210, 600];
/** The rock itself, cut into cubes so that only what is in view is drawn, the far ones plainly. */
export class Rock {
  group = new Group(); mat: RawShaderMaterial; list: Mesh[] = []; brick: number[] = []; private shapes: BufferGeometry[][] = [];
  /** gone: pieces that are not to be drawn (what lies under the water). */
  constructor(public cave: Cave, t: Record<'tRock' | 'tRock2' | 'tSnow', Texture>, gone: (x: number, y: number, z: number) => boolean = () => false) {
    const { pos, nor, light, n } = cave, quads = keep(cave.quads, pos, gone); this.mat = new RawShaderMaterial({ glslVersion: GLSL3, uniforms: { ...ALL, tRock: { value: t.tRock }, tRock2: { value: t.tRock2 }, tSnow: { value: t.tSnow } }, vertexShader: VERT, fragmentShader: FRAG });
    const P = new BufferAttribute(pos, 3), N = new BufferAttribute(nor, 4, true), L = new BufferAttribute(light, 4, true), A = new BufferAttribute(cave.when, 4, false), key = new Int32Array(quads.length / 4), count = new Map<number, number>(), of = new Int32Array(n).fill(-2), rim = new Uint8Array(n);
    for (let q = 0; q < quads.length; q += 4) { const i = quads[q] * 3, k = (key[q >> 2] = cave.sight.brick(pos[i], pos[i + 1], pos[i + 2])); count.set(k, (count.get(k) ?? 0) + 1); for (let e = 0; e < 4; e++) { const v = quads[q + e]; if (of[v] === -2) of[v] = k; else if (of[v] !== k) rim[v] = 1; } }
    const at = new Map<number, { ix: Uint32Array; o: number; lo: Vector3; hi: Vector3 }>(); for (const [k, m] of count) at.set(k, { ix: new Uint32Array(m * 6), o: 0, lo: new Vector3(1e9, 1e9, 1e9), hi: new Vector3(-1e9, -1e9, -1e9) });
    for (let q = 0; q < quads.length; q += 4) { const a = quads[q], b = quads[q + 1], c = quads[q + 2], d = quads[q + 3], e = at.get(key[q >> 2])!, x = e.ix; let o = e.o;
      // Cut along the shorter way across
      const l1 = (pos[a * 3] - pos[c * 3]) ** 2 + (pos[a * 3 + 1] - pos[c * 3 + 1]) ** 2 + (pos[a * 3 + 2] - pos[c * 3 + 2]) ** 2, l2 = (pos[b * 3] - pos[d * 3]) ** 2 + (pos[b * 3 + 1] - pos[d * 3 + 1]) ** 2 + (pos[b * 3 + 2] - pos[d * 3 + 2]) ** 2;
      if (l1 < l2) { x[o++] = a; x[o++] = b; x[o++] = c; x[o++] = a; x[o++] = c; x[o++] = d; } else { x[o++] = b; x[o++] = c; x[o++] = d; x[o++] = b; x[o++] = d; x[o++] = a; } e.o = o; for (let u = 0; u < 4; u++) { const v = quads[q + u] * 3, X = pos[v], Y = pos[v + 1], Z = pos[v + 2]; if (X < e.lo.x) e.lo.x = X; if (Y < e.lo.y) e.lo.y = Y; if (Z < e.lo.z) e.lo.z = Z; if (X > e.hi.x) e.hi.x = X; if (Y > e.hi.y) e.hi.y = Y; if (Z > e.hi.z) e.hi.z = Z; } }
    const to = new Int32Array(n).fill(-1); for (const [k, e] of at) { const ball = new Sphere(e.lo.clone().add(e.hi).multiplyScalar(0.5), e.lo.distanceTo(e.hi) / 2), shape = (ix: Uint32Array) => { const g = new BufferGeometry(); g.setAttribute('position', P); g.setAttribute('normal', N); g.setAttribute('aL', L); g.setAttribute('aW', A); g.setIndex(new BufferAttribute(ix, 1)); g.boundingSphere = ball; return g; }; const all = [shape(e.ix), shape(coarser(e.ix, pos, nor, rim, cave.cell * 2, to)), shape(coarser(e.ix, pos, nor, rim, cave.cell * 4, to))]; const m = new Mesh(all[0], this.mat); m.matrixAutoUpdate = false; m.renderOrder = 2; this.shapes.push(all); this.list.push(m); this.brick.push(k); this.group.add(m); }
  }
  see(s: Sight) { this.list.forEach((m, i) => (m.visible = this.brick[i] < 0 || s.on[this.brick[i]] > 0)); }
  /** How finely every piece is drawn, by how far it is from the eye. */
  fine(e: Vector3) { for (let i = 0; i < this.list.length; i++) { const m = this.list[i]; if (!m.visible) continue; const b = m.geometry.boundingSphere!, d = b.center.distanceTo(e) - b.radius, k = d < PLAIN[0] ? 0 : d < PLAIN[1] ? 1 : 2; m.geometry = this.shapes[i][k]; m.renderOrder = 2 + Math.min(0.9, Math.max(0, d) / 3000); } }
  /** The shapes for the map: the plainest will do. */
  get plain() { return this.shapes.map((s) => s[2]); }
}
