import { BackSide, BufferAttribute, BufferGeometry, ClampToEdgeWrapping, Data3DTexture, DoubleSide, GLSL3, Group, InstancedMesh, LinearFilter, Matrix4, Mesh, Quaternion, RawShaderMaterial, RedFormat, UnsignedByteType, Vector3 } from 'three';
import { clamp, lerp, smooth } from '../core/math';
import { GLSL, U } from './common';

/** Where the child hangs in the ice, and how tall it is (metres). */
export const CHILD = { at: new Vector3(1.5, 12.4, -204.5), tall: 29, turn: 0.10 };
export const WALL = -196; const HALL = -140;
export async function block(buf: ArrayBuffer) { const X = 112, Y = 144, Z = 96, a = new Uint8Array(buf); for (let k = 0; k < Z * Y; k++) for (let i = 1, o = k * X; i < X; i++) a[o + i] = (a[o + i] + a[o + i - 1]) & 255; const t = new Data3DTexture(a, X, Y, Z); t.format = RedFormat; t.type = UnsignedByteType; t.minFilter = t.magFilter = LinearFilter; t.wrapS = t.wrapT = t.wrapR = ClampToEdgeWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t; }

// --- the shape of the cave
const hs = (x: number, y: number, z: number) => { let h = (x * 374761393 + y * 668265263 + z * 2147483647 * 0.37) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const vn = (x: number, y: number, z: number) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = (t: number) => t * t * (3 - 2 * t), a = f(x - i), b = f(y - j), c = f(z - k); const e = (dx: number, dy: number, dz: number) => hs(i + dx, j + dy, k + dz); return lerp(lerp(lerp(e(0, 0, 0), e(1, 0, 0), a), lerp(e(0, 1, 0), e(1, 1, 0), a), b), lerp(lerp(e(0, 0, 1), e(1, 0, 1), a), lerp(e(0, 1, 1), e(1, 1, 1), a), b), c); };
export const midX = (z: number) => 7 * Math.sin(z / 21) * smooth(0, -22, z) * smooth(-138, -112, z);
export const floorY = (z: number) => lerp(-3.4 + 1.1 * Math.sin(z / 13), -5.5, smooth(-120, -150, z));
/** Half width and height of the cleft. */
const wide = (z: number) => { const c = smooth(-112, -156, z); return lerp(6.2 + 1.1 * Math.sin(z / 11.3) + 1.6 * smooth(-6, 14, z), 27, c); };
const high = (z: number) => lerp(15 + 4 * Math.sin(z / 17), 34, smooth(-108, -160, z));
/** Where other ways break through the sides of the hall. grow: how much wider the hole is taken. */
export const holed = (x: number, y: number, z: number, grow = 1) => Math.abs(x) > 12 && z < -140 && z > WALL + 3 && Math.hypot((z + 168) / 11.5, (y - 8) / 10.5) < grow;
/** The ragged grid is drawn to the rim of a hole, so that the rim is round. */
const rim = (P: Float32Array, o: number) => { const x = P[o], y = P[o + 1], z = P[o + 2]; if (Math.abs(x) <= 12) return; const a = (z + 168) / 11.5, b = (y - 8) / 10.5, m = Math.hypot(a, b); if (m >= 0.925 && m < 1.0) { P[o + 2] = -168 + (a / m) * 11.5; P[o + 1] = 8 + (b / m) * 10.5; } };
function cave() {
  const L = 420, A = 168, P = new Float32Array(L * A * 3), p = new Vector3(), ix: number[] = [];
  for (let j = 0; j < L; j++) {
    const s = j / (L - 1), z = s < 0.86 ? lerp(16, WALL + 1, s / 0.86) : WALL, shrink = s < 0.86 ? 1 : 1 - ((s - 0.86) / 0.14) ** 0.8, fl = smooth(8.5, 16, z), w = wide(z) + 10 * fl, h = high(z) + 14 * fl, f = floorY(z) - 6 * fl, m = midX(z), /* the mouth opens like a funnel and covers the edge of the rock */ flat = smooth(WALL + 14, WALL, z);
    for (let i = 0; i < A; i++) {
      const a = (i / A) * Math.PI * 2 - Math.PI / 2, c = Math.cos(a), si = Math.sin(a), hall = smooth(-112, -156, z); // from the floor round
      let x = Math.sign(c) * Math.abs(c) ** lerp(0.55, 0.8, hall) * w, y = si < 0 ? si * 1.0 : si; const top = f + h; y = y < 0 ? f + (1 + y) * h * 0.16 : f + h * 0.16 + y * h * 0.84; x *= lerp(1 - 0.62 * smooth(0.35, 1, (y - f) / h), 1 - 0.25 * smooth(0.5, 1, (y - f) / h), hall); void top;
      const cx = m, cy = f + h * 0.36; x = m + x; x = cx + (x - cx) * shrink; y = cy + (y - cy) * shrink; p.set(x, y, z);
      // Scoops the meltwater left, blocks that broke away, and a floor of fallen snow
      const n = vn(x * 0.19, y * 0.15, z * 0.19), n2 = vn(x * 0.55 + 7, y * 0.38, z * 0.55), n3 = vn(x * 1.5, y * 1.1 + 3, z * 1.5), scoop = Math.abs(vn(x * 0.42 + 40, y * 0.3, z * 0.42) - 0.5) * 2, side = smooth(f + 0.4, f + 2.4, y); let d = ((n - 0.5) * 3.4 + (n2 - 0.5) * 1.5 + (n3 - 0.5) * 0.36 - (1 - scoop) ** 3 * 0.7) * lerp(0.42, 1, side) * lerp(1, 0.10, flat * smooth(0.2, 1, 1 - Math.abs(shrink - 0.5)) * (s >= 0.86 ? 1 : 0)) * lerp(1, 1.5, hall);
      if (s >= 0.86) { d *= 0.32; P[(j * A + i) * 3] = p.x; P[(j * A + i) * 3 + 1] = p.y; P[(j * A + i) * 3 + 2] = z - d * 1.6; continue; }
      const nx = (x - cx) / w, ny = (y - cy) / h, l = Math.hypot(nx, ny) || 1; P[(j * A + i) * 3] = x - (nx / l) * d; P[(j * A + i) * 3 + 1] = y - (ny / l) * d * 0.7; P[(j * A + i) * 3 + 2] = z + (n2 - 0.5) * 0.8 * (1 - flat);
    }
  }
  for (let k = 0; k < L * A; k++) rim(P, k * 3); const gone = (k: number) => holed(P[k * 3], P[k * 3 + 1], P[k * 3 + 2], 0.9999);
  for (let j = 0; j < L - 1; j++) for (let i = 0; i < A; i++) { const a = j * A + i, b = j * A + ((i + 1) % A); for (const [u, v, w] of [[a, a + A, b], [b, a + A, b + A]]) if (gone(u) || gone(v) || gone(w)) ix.push(a, a, a); else ix.push(u, v, w); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
/** Necks of ice between the holes in the hall and the tunnels in the rock: they begin at the very rim, vertex by vertex, and end inside the rock. room: how far the rock is from a place, in a direction (y, z). */
export function necks(P: Float32Array, index: ArrayLike<number>, room: (x: number, y: number, z: number, dy: number, dz: number) => number) {
  const O: number[] = [], ix: number[] = [], edge = new Map<number, number>(), K = 100000, near = (k: number) => Math.abs(P[k * 3]) > 12 && Math.hypot((P[k * 3 + 2] + 168) / 11.5, (P[k * 3 + 1] - 8) / 10.5) < 1.5 && P[k * 3 + 2] > WALL + 4;
  for (let i = 0; i < index.length; i += 3) { const t = [index[i], index[i + 1], index[i + 2]]; if (t[0] === t[1] || !near(t[0]) || !near(t[1]) || !near(t[2])) continue; for (let e = 0; e < 3; e++) { const u = t[e], v = t[(e + 1) % 3]; if (edge.has(v * K + u)) edge.delete(v * K + u); else edge.set(u * K + v, 1); } }
  const next = new Map<number, number>(); for (const e of edge.keys()) { const u = Math.floor(e / K), v = e % K, m = (k: number) => Math.hypot((P[k * 3 + 2] + 168) / 11.5, (P[k * 3 + 1] - 8) / 10.5); if (m(u) < 1.22 && m(v) < 1.22) next.set(u, v); }
  while (next.size) { const s = next.keys().next().value as number, loop = [s]; let c = next.get(s); next.delete(s); while (c !== undefined && c !== s && loop.length < 4000) { loop.push(c); const d = next.get(c); next.delete(c); c = d; } if (loop.length < 40) continue;
    const q = Math.sign(P[s * 3]), X = [0, 0, 29, 33, 36, 39.5], G = [1, 1, 0.95, 0.965, 1.0, 1.12], n = loop.length, o = O.length / 3, cz = (x: number) => -168 - 7 * Math.max(0, (x - 18) / 25) ** 1.2, A = loop.map((k) => Math.atan2((P[k * 3 + 1] - 8) / 10.5, (P[k * 3 + 2] + 168) / 11.5));
    const R = X.map((x) => { if (!x) return null; const w = Math.max(35, x), r = Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * Math.PI * 2; return Math.min(22, room(q * w, 9, cz(w), Math.sin(a), Math.cos(a))); }); return r.map((_, i) => (Math.min(r[i], r[(i + 1) % 72], r[(i + 71) % 72]) * 2 + r[(i + 2) % 72] + r[(i + 70) % 72]) / 4); }), at = (r: number[], a: number) => { const f = ((a / (Math.PI * 2) + 1) % 1) * 72, i = Math.floor(f); return lerp(r[i % 72], r[(i + 1) % 72], f - i); };
    loop.forEach((k, i) => { const x0 = Math.abs(P[k * 3]), y0 = P[k * 3 + 1], z0 = P[k * 3 + 2], a = A[i]; const end = (j: number) => { const r = at(R[j]!, a) * G[j]; return [X[j], 9 + Math.sin(a) * r, cz(X[j]) + Math.cos(a) * r]; }, e = end(2); O.push(q * x0, y0, z0); const h = 0.45; O.push(q * lerp(x0, Math.max(x0 + 0.5, e[0]), h), lerp(y0, e[1], h) - 0.4 * Math.sin(a), lerp(z0, e[2], h) - 0.4 * Math.cos(a)); for (let j = 2; j < X.length; j++) { const p = end(j); O.push(q * Math.max(x0 + j * 0.4, p[0]), p[1], p[2]); } });
    const m = X.length; for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = o + i * m + j, b = o + ((i + 1) % n) * m + j; ix.push(a, a + 1, b, b, a + 1, b + 1); } }
  // The mouth in the west: a brim round its first ring, out into the rock, so that nothing is open between the two
  { const n = 168, o = O.length / 3, F = [[1, 0], [1.16, 0.5], [1.4, 0.8], [1.8, 0.9], [2.3, 0.9]], c = [0, 0]; for (let i = 0; i < n; i++) { c[0] += P[i * 3] / n; c[1] += P[i * 3 + 1] / n; } for (let i = 0; i < n; i++) for (const [f, z] of F) O.push(c[0] + (P[i * 3] - c[0]) * f, c[1] + (P[i * 3 + 1] - c[1]) * f, P[i * 3 + 2] + z); const m = F.length; for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = o + i * m + j, b = o + ((i + 1) % n) * m + j; ix.push(a, b, a + 1, b, b + 1, a + 1); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(O), 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function spike(seed: number) { const n = 9, m = 14, P: number[] = [], ix: number[] = []; for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) { const t = j / m, a = (i / n) * 6.2832, r = 0.13 * (1 - t) ** 1.25 * (1 + 0.28 * Math.sin(t * 38 + seed * 9) * (1 - t) + 0.25 * vn(i * 1.3 + seed * 7, t * 6, 0)) + 0.003; P.push(Math.cos(a) * r + 0.03 * Math.sin(t * 3 + seed) * t, -t, Math.sin(a) * r); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + ((i + 1) % n); ix.push(a, b, a + n, b, b + n, a + n); } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(ix); g.computeVertexNormals(); return g; }

const VERT = (inst: boolean) => `${GLSL}\nin vec3 position, normal; ${inst ? 'in mat4 instanceMatrix;' : ''} out vec3 vP, vN; void main(){ ${inst ? 'vP = (instanceMatrix * vec4(position, 1.)).xyz; vN = mat3(instanceMatrix) * normal;' : 'vP = position; vN = normal;'} gl_Position = uVP * vec4(vP, 1.); }`;
/** Ice one can look into: the eye's ray is bent, then walked through the ice, gathering what the lamp gives back. */
const FRAG = /* glsl */ `${GLSL}
in vec3 vP, vN; out vec4 o; uniform sampler3D tN3, tChild; uniform vec3 uAt, uHeartC; uniform float uTall, uTurn, uHeart, uCrack, uSky1; uniform vec3 uRoomP, uRoomC; const float uClear = CLEAR_;
float kid(vec3 p, out vec3 q){ p -= uAt; float c = cos(uTurn), s = sin(uTurn); p = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z) / uTall; q = p; vec3 u = p / vec3(.84, 1.08, .72) + .5; vec3 e = max(abs(p) - vec3(.41, .53, .35), 0.); float out1 = length(e); return ((texture(tChild, clamp(u, .004, .996)).r - .5) * .2 + out1) * uTall; }
// Cracks: walls of a loose honeycomb, thin and bright
float crack(vec2 p, float w){ vec2 i = floor(p), f = p - i; vec2 mr = vec2(0.); float md = 8.; vec2 mg = vec2(0.); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(x, y), r = g + vec2(h21(i + g), h21(i + g + 31.7)) - f; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = g; } } md = 8.; for (int y = -2; y < 3; y++) for (int x = -2; x < 3; x++) { vec2 g = mg + vec2(x, y), r = g + vec2(h21(i + g), h21(i + g + 31.7)) - f; if (dot(mr - r, mr - r) > 1e-5) md = min(md, dot(.5 * (mr + r), normalize(r - mr))); } return 1. - smoothstep(0., w, md); }
void main(){
  vec3 V = uCam - vP; float D = length(V); V /= D; vec3 N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec3 G = N;
  // Its skin: broad scoops are in the mesh, fine ones here
  vec3 s1 = texture(tN3, vP * .07).rga, s2 = texture(tN3, vP * .24 + .2).rga; const vec2 E = vec2(.034, 0.); vec3 a1 = vec3(texture(tN3, vP * .07 + E.xyy).a, texture(tN3, vP * .07 + E.yxy).a, texture(tN3, vP * .07 + E.yyx).a) - s1.z, a2 = vec3(texture(tN3, vP * .24 + E.xyy).a, texture(tN3, vP * .24 + E.yxy).a, texture(tN3, vP * .24 + E.yyx).a) - s2.z;
  float cl = smoothstep(-166., -190., vP.z); float near = 1. - smoothstep(8., 40., D); N = normalize(N - (a1 * 1.3 + a2 * .8 * near) * mix(1., .16, cl)); if (dot(N, V) < .02) N = normalize(N + V * (.03 - dot(N, V)));
  float snow = smoothstep(.50, .80, G.y + (s1.x - .5) * .7 + (s2.x - .5) * .3) * (1. - cl); float rime = smoothstep(.50, 1.05, s1.x * .7 + s2.x * .35 + G.y * .25) * .10 * (1. - snow) * (1. - cl);
  float f; vec3 lit = lampAt(vP, N, .1, f), L = normalize(uLamp - vP), H = normalize(L + V); float nv = max(dot(N, V), .02), fr = .02 + .98 * pow(1. - nv, 5.);
  // Into the ice
  vec3 R = refract(-V, N, .763); float far = mix(6., 17., uClear), T = 1.; vec3 col = vec3(0.), ab = vec3(.46, .125, .045) * mix(1.25, .42, cl); int n = uClear > .5 ? 32 : 7; float st = uClear > .5 ? .55 : far / float(n), j = h21(gl_FragCoord.xy + floor(uTime * 60.) * vec2(17.3, 9.1)), t = st * j; float ldep = max(.25, dot(uLamp - vP, G)); bool hit = false; vec4 b = vec4(.5);
  for (int i = 0; i < n; i++) {
    vec3 p = vP + R * t; vec3 q; if (t > far || T < .025) break; float kd = uClear > .5 ? kid(p, q) : 9.; float dt = uClear > .5 ? clamp(kd * .62, .13, st + max(0., kd - 2.) * .16 + t * .02) : st;
    vec3 dl = uLamp - p; float d2 = dot(dl, dl), d = sqrt(d2), inIce = max(0., -dot(p - vP, G)), path = inIce * d / (ldep + inIce); // how far the lamp's light has come through ice
    vec3 li = uLampC * vec3(.60, .92, 1.62) / (d2 + 2.); vec3 lb = li * exp(-ab * (path + t) * .42); li *= exp(-ab * (path + t));
    if (kd < .04) { // flesh
      vec3 g; vec3 z; float e = .22; g = vec3(kid(p + vec3(e, 0., 0.), z) - kid(p - vec3(e, 0., 0.), z), kid(p + vec3(0., e, 0.), z) - kid(p - vec3(0., e, 0.), z), kid(p + vec3(0., 0., e), z) - kid(p - vec3(0., 0., e), z)); g = normalize(g + 1e-5); float nl = dot(g, dl / d), ve = texture(tN3, p * .16).a; vec3 skin = mix(vec3(.30, .20, .17), vec3(.17, .07, .075), smoothstep(.25, .95, ve));
      col += T * (skin * li * (max(0., nl * .82 + .18) * 2.6) + pow(max(0., dot(g, normalize(dl / d - R))), 18.) * li * .35 + uHeartC * uHeart * exp(-ab * t) * exp(-length((q - vec3(-.02, -.02, 0.)) * vec3(1., 1., .6)) * 4.6) * (.35 + .65 * pow(1. - abs(dot(g, R)), 2.))); hit = true; T = 0.; break; }
    if (uClear < .5 || (i & 1) == 0) b = texture(tN3, p * vec3(.060, .028, .060)); float haze = mix(.018 + .30 * sq(smoothstep(.42, .86, b.a)) + (uClear > .5 ? .02 : .10 * sq(smoothstep(.45, .9, texture(tN3, p * .17 + .4).g))), .016 + .03 * smoothstep(.5, .8, b.a), cl), plane = 0.;
    // Old cracks, healed, that flash as the lamp goes by
    float w1 = abs(fract(dot(p, vec3(.061, .043, .022)) + b.a * .16) - .5), w2 = abs(fract(dot(p, vec3(-.047, .031, .058)) + b.r * .12) - .5); plane = smoothstep(.009, .0, w1) * smoothstep(.45, .65, b.g) + smoothstep(.007, .0, w2) * smoothstep(.42, .6, b.a);
    // Behind the child the ice is milky and gives the light back, so that it stands dark before it
    float milk = uClear > .5 ? smoothstep(uAt.z + 3., uAt.z - 5., p.z) * .13 * (.75 + .5 * b.a) : 0.; col += T * (1. - exp(-milk * dt)) * (lb * 6. + uHeartC * uHeart * .55 * exp(-ab * t * .5) * exp(-length((p - uAt) * vec3(1., .72, .4)) * .16));
    float sc = haze + plane * .8; float a = 1. - exp(-sc * dt * .55);
    col += T * a * li * mix(4.2, 6., cl); col += T * a * uHeartC * uHeart * exp(-ab * t) * exp(-max(kd, 0.) * .22) * .9 * step(.5, uClear); col += T * a * uSky1 * vec3(.10, .24, .34) * exp(-ab * (t + max(0., 24. - p.y) * .35)); T *= (1. - a * .8) * exp(-milk * dt * .8); t += dt;
  }
  vec3 ice = col; vec3 white = vec3(.84, .9, .96); vec3 c = ice * (1. - fr);
  c = mix(c, c * .35 + white * (lit * .9 + amb(N)), max(snow, rime)); float gl = mix(1., .25, max(snow, rime));
  // Wet shine: the lamp itself, and its long smear
  c += uLampC * f * (pow(max(0., dot(N, H)), 420.) * 9. + pow(max(0., dot(N, H)), 48.) * .55) * gl * step(0., dot(G, L)) * mix(.24, .09, cl); c += fr * (uLampC * .006 / (1. + .02 * D * D) + uSky1 * vec3(.08, .16, .22)) * gl + amb(N) * .25;
  if (snow > .01) { vec2 g = vP.xz * 11.; float r = h21(floor(g)); c += snow * step(.93, r) * pow(max(0., dot(normalize(N + (vec3(r, h21(floor(g) + 3.), h21(floor(g) + 9.)) - .5) * 1.4), H)), 60.) * uLampC * f * 3.; }
  if (uCrack > 0. && uClear > .5) { vec2 p = vP.xy - vec2(uAt.x, uAt.y - 2.); float r = length(p), k = smoothstep(uCrack * 46., uCrack * 46. - 7., r + (s1.x - .5) * 14.); vec2 bend = (s2.xy - .5) * .014 + (s1.xy - .5) * .10; float wide = .0035 + .0065 * uCrack;
    // A few long splits, and round them the ice gone white with small ones
    float big = crack(vP.xy * vec2(.085, .060) + bend, wide), halo = crack(vP.xy * vec2(.085, .060) + bend, .16), small = crack(vP.xy * vec2(.42, .29) + bend * 2.6 + 7., .022) * halo * halo * smoothstep(.15, .7, uCrack);
    float fade = exp(-r * .045), dust = halo * halo * halo * smoothstep(.35, .8, s2.z) * .10 * uCrack; c += ((big * 1.5 + small * .45) * (uHeartC * (.10 + uHeart * .55) + vec3(.55, .85, 1.) * (.10 + .55 * uCrack)) + dust * (vec3(.35, .55, .65) + uHeartC * uHeart * .4)) * k * fade; }
  // The light of the great lamp in the whole hall
  { vec3 q = uRoomP - vP; float d2 = dot(q, q), nl = dot(N, q / sqrt(d2)); c += uRoomC * (vec3(.10, .20, .26) * (.5 + .8 * s1.z) * (.45 + .55 * max(0., nl)) + white * .55 * max(snow, rime) * max(0., nl + .2) + vec3(.5, .8, 1.) * pow(max(0., dot(N, normalize(q / sqrt(d2) + V))), 40.) * .5) * mix(1., .30, cl) / (d2 + 160.); }
  o = vec4(max(c, 0.), 1.);
}`;
export class Ice {
  /** The walls: 420 rounds of 168 points. */
  pos: Float32Array; group = new Group(); uni = { tN3: U.tN3, tChild: { value: null as Data3DTexture | null }, uAt: { value: CHILD.at }, uTall: { value: CHILD.tall }, uTurn: { value: CHILD.turn }, uHeart: { value: 0 }, uHeartC: { value: new Vector3(2.4, 0.42, 0.16) }, uCrack: { value: 0 }, uSky1: { value: 0 }, uRoomP: { value: new Vector3(0, 0, 0) }, uRoomC: { value: new Vector3(0, 0, 0) } }; neck!: BufferGeometry; /** Every triangle drawn. */ index: Uint32Array; join: (room: Parameters<typeof necks>[2]) => void;
  /** own: replaces the common uniforms where the ice lies elsewhere than at the middle of the world; clear: those of the last, clear wall. */
  constructor(child: Data3DTexture, own: Record<string, { value: unknown }> = {}, clear: Record<string, { value: unknown }> = {}) {
    this.uni.tChild.value = child; const mk = (cl: number, inst = false) => new RawShaderMaterial({ glslVersion: GLSL3, side: inst ? DoubleSide : BackSide, vertexShader: VERT(inst), fragmentShader: FRAG.replace('CLEAR_', cl ? '1.' : '0.'), uniforms: { ...U, ...this.uni, ...own, ...(cl ? clear : {}) } });
    const g = cave(); this.pos = (g.attributes.position as BufferAttribute).array as Float32Array; const ix = g.index!.array as Uint32Array, cut = 6 * 168 * Math.floor(420 * 0.80), g2 = g.clone(); g.setIndex(new BufferAttribute(new Uint32Array(ix.subarray(0, cut)), 1)); g2.setIndex(new BufferAttribute(new Uint32Array(ix.subarray(cut)), 1)); const a = new Mesh(g, mk(0)), b = new Mesh(g2, mk(1)); a.frustumCulled = b.frustumCulled = false; (a.material as RawShaderMaterial).side = (b.material as RawShaderMaterial).side = DoubleSide; this.group.add(a, b); this.index = ix.slice(); this.join = (room) => { this.neck = necks(this.pos, this.index, room); const q = new Mesh(this.neck, a.material); q.frustumCulled = false; q.renderOrder = 3; this.group.add(q); };
    // Icicles from the roof and the ledges
    const im = new InstancedMesh(spike(1), mk(0, true), 260), M = new Matrix4(), Q = new Quaternion(), S = new Vector3(), P = new Vector3(), pos = g.attributes.position as BufferAttribute, nor = g.attributes.normal as BufferAttribute; let n = 0; for (let k = 0; k < 9000 && n < 260; k++) { const i = Math.floor(hs(k, 3, 1) * cut / 6); const z = pos.getZ(i), y = pos.getY(i); if (Math.abs(nor.getY(i)) < 0.45 || y < floorY(z) + high(z) * 0.45) continue; const l = 0.5 + 3.6 * hs(k, 9, 2) ** 2.2; P.set(pos.getX(i) + hs(k, 1, 7) - 0.5, y + 0.25, z + hs(k, 2, 7) - 0.5); S.set(0.55 + l * 0.42, l, 0.55 + l * 0.42); M.compose(P, Q.setFromAxisAngle(new Vector3(0, 1, 0), k), S); im.setMatrixAt(n++, M); } im.count = n; im.frustumCulled = false; this.group.add(im); this.group.traverse((o) => (o.renderOrder = 3)); void clamp; void HALL;
  }
}
