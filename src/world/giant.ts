import { DoubleSide, DynamicDrawUsage, GLSL3, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, RawShaderMaterial, Vector3 } from 'three';
import { GLSL } from '../gfx/common';
import { kit } from './kit';
import { BUILT } from './palace';
import { Path } from './path';
import { ALL, DARK } from './under';

const RINGS = 25, GAP = 1.56, VERT = (kind: 0 | 1 | 2) => /* glsl */ `${GLSL}
in vec3 position, normal; in vec2 aT; in vec4 aL; in mat4 instanceMatrix; in vec2 aI; uniform float uSize, uGait; out vec3 vP, vN, vO; out vec2 vT; flat out vec2 vI; flat out int vC; out float vA;
const float J[7] = float[7](0., .42, .92, 2.55, 4.05, 5.6, 7.2);
void main(){ vec3 p = position * uSize, n = normal; vC = int(aL.w * 255. + .5); vA = aL.x; vT = aT / 64.; vI = aI; vO = p;
${kind === 1 ? `  // A leg: six pieces, each turned a little further down than the last; it swings forward lifted and pushes back on the ground
  float side = aI.x, i = abs(aI.y), ph = uGait - i * .74 + (side > 0. ? 0. : 1.9), sw = sin(ph), up = max(0., cos(ph)), back = aI.y < 0. ? 1. : 0.; float k = vT.x / 8.; int b = int(min(floor(k), 5.)); float yaw = .34 * sw + .30 * (i / 12. - 1.) + back * 1.15;
  float el[6] = float[6](.10, .42 + .30 * up, .78 + .26 * up, -.10 + .20 * up, -.80 - .14 * up, -1.12 - .30 * up); if (back > 0.) { el[1] = .3; el[2] = .25; el[3] = .06; el[4] = -.05; el[5] = -.12; }
  vec2 a = vec2(0.); for (int j = 0; j < b; j++) a += (J[j + 1] - J[j]) * vec2(cos(el[j]), sin(el[j])); float x = p.x - J[b]; vec2 d = vec2(cos(el[b]), sin(el[b])); vec3 q = vec3(a + d * x + vec2(-d.y, d.x) * p.y, p.z); n = vec3(d * n.x + vec2(-d.y, d.x) * n.y, n.z);
  float cy = cos(yaw), sy = sin(yaw); p = vec3(cy * q.x - sy * q.z, q.y, sy * q.x + cy * q.z); n = vec3(cy * n.x - sy * n.z, n.y, sy * n.x + cy * n.z); if (side < 0.) { p.x = -p.x; n.x = -n.x; } p += vec3(side * 1.02, -.10, .05);` : ''}
${kind === 2 ? `  // Feelers: long whips that search the air
  if (aI.x != 0.) { float t = vT.x / 48., w = uGait * .32 + aI.x * 1.3; p.x += aI.x * (.42 + 2.6 * t * t) + 1.5 * t * t * sin(w * 1.7 - t * 2.4); p.y += .18 + 3.0 * t * t * (.55 + .45 * sin(w * 1.1 - t * 1.8 + 1.)); p.z += .95; }` : ''}
  vP = (instanceMatrix * vec4(p, 1.)).xyz; vN = mat3(instanceMatrix) * n; gl_Position = uVP * vec4(vP, 1.); }`;
const FRAG = /* glsl */ `${GLSL}${DARK}${BUILT}
in vec3 vP, vN, vO; in vec2 vT; flat in vec2 vI; flat in int vC; in float vA; out vec4 o; uniform float uKind, uGlowR, uGait, uStone;
void main(){ vec3 G = normalize(vN), V = uCam - vP; float D = length(V); V /= D; if (dot(G, V) < 0.) G = -G; vec3 b, b2; float close = 1. - smoothstep(60., 220., D); vec3 q = vO + vI.y * 3.1; float t = tri(4, q * .62, G, b).x, t2 = tri(3, q * .33, G, b2).x, ao = vA * vA; vec3 N = normalize(G + (b * .42 + b2 * .30) * (.35 + .65 * close));
  // Wet horn, almost black, with old brown showing at the edges; the legs are ringed
  vec3 alb = mix(vec3(.016, .013, .011), vec3(.115, .070, .036), smoothstep(.35, .95, t2 * .6 + t * .4)); float spec = 1., gloss = 70.; if (vC == 17) { alb = mix(vec3(.05, .032, .022), vec3(.15, .10, .066), t); spec = .4; gloss = 26.; }
  if (uKind > .5 && uKind < 1.5) { float f = fract(vT.x / 8.), ring = smoothstep(.30, .42, f) * smoothstep(.80, .68, f); alb = mix(alb, vec3(.19, .135, .075) * (.5 + .8 * t), ring * .8); }
  vec3 em = vec3(0.); float pulse = .55 + .45 * sin(uTime * 1.7 - vI.y * .55);
  if (vC == 10) { vec2 h = vO.zy * 34.; h.x += .5 * floor(h.y); vec2 c = fract(h) - .5; float cell = 1. - smoothstep(.30, .52, length(c)); alb = vec3(.02, .004, .003); em = vec3(2.6, .10, .035) * (.25 + cell) * (.8 + .2 * pulse) * uGlowR; gloss = 160.; spec = 2.; }
  if (uKind < .5) { vec3 h = vec3(abs(vO.x) - .76, vO.y + .12, abs(vO.z) - .36 + .0 * vO.z); float wave = pow(.5 + .5 * sin(uTime * 1.15 - vI.y * .42), 3.), s = exp(-h.x * h.x * 90. - h.y * h.y * 420. - h.z * h.z * 60.) * (.12 + .88 * wave), line = exp(-sq((abs(vO.x) - .99) / .05)) * smoothstep(-.02, .1, vO.y) * exp(-sq(vO.z / .5)); em += vec3(2.3, .11, .04) * (s * 1.5 + line * .10 * (.2 + wave)) * uGlowR; }
  if (uStone > .5) { alb = mix(vec3(.030, .032, .034), vec3(.17, .165, .155), t * .6 + t2 * .4); spec = .10; gloss = 16.; em *= 0.; }
  float sh = shaftAt(vP), nv = max(0., dot(N, V)), fr = pow(1. - nv, 4.); vec3 R = reflect(-V, N), T = normalize(vec3(${'-56., 420., -70.'}) - vP);
  vec3 c = alb * (uSkyC * (sh * max(0., N.y * .9 + .1) * 3.2 + ao * (.030 + .12 * sh) * (1.1 + .9 * N.y)) + uWarmC * ao * .12) + em;
  c += uSkyC * spec * (pow(max(0., dot(R, T)), 12.) * (sh * 2.2 + .07) + fr * (.06 + .7 * sh) * (.3 + ao) * smoothstep(-.6, .7, R.y)) + uWarmC * fr * .10 * smoothstep(.5, -.5, R.y);
  float f; vec3 lp = lampOn(vP, N, V, .12, gloss, spec, f); c += alb * lp * ao + lampGlint(vP, N, V, gloss, f) * spec * .30 + lampGlint(vP, N, V, 14., f) * spec * .030 * vec3(1., .8, .6); c += alb * near8(vP, N, V, .1, gloss, spec * 1.5) * ao;
  o = vec4(c, 1.); }`;
const T = new Vector3(), A = new Vector3(), B = new Vector3(), X = new Vector3(), Y = new Vector3(), M = new Matrix4(), O = new Matrix4();
/** Longer than the great hall is wide. It wants nothing from a bird; it only passes. */
export class Giant {
  group = new Group(); path!: Path; s = -9999; size: number; gait = { value: 0 }; glow = { value: 1 }; on = false; head = new Vector3(); tail = new Vector3(); private sets: { near: InstancedMesh; far: InstancedMesh }[] = []; private ups: Vector3[] = []; private hd: InstancedMesh; private fl: InstancedMesh;
  constructor(buf: ArrayBuffer, size = 5.6, private rings = RINGS, stone = 0) {
    this.size = size; const k = kit(buf).parts, mk = (name: string, kind: 0 | 1 | 2, n: number, I: (i: number) => [number, number]) => { const p = k.get(name)!, m = new InstancedMesh(p.geo, new RawShaderMaterial({ glslVersion: GLSL3, side: DoubleSide, vertexShader: VERT(kind), fragmentShader: FRAG, uniforms: { ...ALL, uSize: { value: p.size }, uGait: this.gait, uKind: { value: kind }, uGlowR: this.glow, uStone: { value: stone } } }), n), a = new Float32Array(n * 2); for (let i = 0; i < n; i++) a.set(I(i), i * 2); m.geometry = p.geo.clone(); m.geometry.setAttribute('aI', new InstancedBufferAttribute(a, 2)); m.instanceMatrix.setUsage(DynamicDrawUsage); m.frustumCulled = false; m.renderOrder = 0; this.group.add(m); return m; };
    const n = rings, both = (nm: string, kind: 0 | 1, c: number, I: (i: number) => [number, number]) => this.sets.push({ near: mk(nm, kind, c, I), far: mk(nm + '_far', kind, c, I) }); both('ring', 0, n, (i) => [0, i]); both('leg', 1, n * 2, (i) => [i & 1 ? 1 : -1, (i >> 1) * ((i >> 1) >= n - 1 ? -1 : 1)]); this.hd = mk('head', 2, 1, () => [0, 0]); this.fl = mk('feeler', 2, 2, (i) => [i ? 1 : -1, 0]); this.show(false);
  }
  get length() { return this.rings * GAP * this.size; }
  show(on: boolean) { this.on = on; this.group.visible = on; }
  /** ups: which way its back points at each point of the way. */
  set(path: Path, ups: Vector3[], s = 0) { this.path = path; this.ups = ups; this.s = s; }
  private up(s: number, o: Vector3) { const n = this.ups.length, t = Math.min(n - 1.001, Math.max(0, (s / this.path.length) * (n - 1))), i = Math.floor(t); return o.copy(this.ups[i]).lerp(this.ups[i + 1], t - i); }
  private frame(s: number, o: Matrix4, big = 1) { const e = this.size * 0.8; this.path.at(s, A); this.path.at(s + e, T); this.path.at(s - e, B); T.sub(B).normalize(); this.up(s, Y); X.crossVectors(Y, T).normalize(); Y.crossVectors(T, X); const k = this.size * big; X.multiplyScalar(k); Y.multiplyScalar(k); T.multiplyScalar(k); return o.makeBasis(X, Y, T).setPosition(A); }
  update(eye: Vector3, forward = true) {
    if (!this.on) return; const gap = GAP * this.size; this.path.at(this.s, this.head); this.path.at(this.s - this.length, this.tail); let near = false; for (let i = 0; i < 6; i++) near ||= this.path.at(this.s - (i / 5) * this.length, B).distanceTo(eye) < 170; void forward;
    for (const s of this.sets) { s.near.visible = near; s.far.visible = !near; } const [r, l] = this.sets.map((s) => (near ? s.near : s.far)); this.gait.value = this.s / (this.size * 1.15);
    for (let i = 0; i < this.rings; i++) { const w = i < 2 ? 0.86 + i * 0.07 : 1 - 0.42 * Math.max(0, i / this.rings - 0.6) ** 1.3 * 2; this.frame(this.s - i * gap, M, w); r.setMatrixAt(i, M); O.copy(M); l.setMatrixAt(i * 2, O); l.setMatrixAt(i * 2 + 1, O); } r.instanceMatrix.needsUpdate = l.instanceMatrix.needsUpdate = true;
    this.frame(this.s + gap * 0.86, M, 0.92); this.hd.setMatrixAt(0, M); this.fl.setMatrixAt(0, M); this.fl.setMatrixAt(1, M); this.hd.instanceMatrix.needsUpdate = this.fl.instanceMatrix.needsUpdate = true;
  }
}
