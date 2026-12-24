import { BufferAttribute, BufferGeometry, DynamicDrawUsage, GLSL3, InstancedBufferAttribute, InstancedMesh, Matrix4, Quaternion, RawShaderMaterial, Vector3, type Scene, type Texture } from 'three';
import { GLSL, U } from './common';
import { gw, gx, gy, Z0 } from './gully';
import { height, type Field } from './terrain';

export function packed(buf: ArrayBuffer) { const [n, k] = new Uint32Array(buf, 0, 2), g = new BufferGeometry(); let o = 8; g.setAttribute('position', new BufferAttribute(new Int16Array(buf, o, n * 4), 4, true)); o += n * 8; g.setAttribute('normal', new BufferAttribute(new Int8Array(buf, o, n * 4), 4, true)); o += n * 4; g.setAttribute('uv', new BufferAttribute(new Uint16Array(buf, o, n * 2), 2, true)); o += n * 4; g.setIndex(new BufferAttribute(new Uint16Array(buf, o, k), 1)); return g; }
const VERT = `${GLSL}\nin vec4 position, normal; in vec2 uv; in mat4 instanceMatrix; out vec3 vP, vN; out vec2 vU; out vec3 vL; void main(){ vP = (instanceMatrix * vec4(position.xyz, 1.)).xyz; vN = mat3(instanceMatrix) * normal.xyz; vU = uv; vL = position.xyz; gl_Position = uVP * vec4(vP, 1.); }`;
/** Scanned stone. uSnow: how readily snow lies on it; uSun1: whether the sun can reach it; at 1.5 it is all snow. */
const FRAG = /* glsl */ `${GLSL}
in vec3 vP, vN, vL; in vec2 vU; out vec4 o; uniform sampler2D tT, tSnow2; uniform float uSnow, uSun1;
void main(){ vec3 N = normalize(vN), t = texture(tT, vU).rgb, n = vec3(t.gb * 2. - 1., 0.); vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vU), uy = dFdy(vU); vec3 T = normalize(dx * uy.y - dy * ux.y + 1e-6), B = normalize(cross(N, T)) * sign(ux.x * uy.y - ux.y * uy.x + 1e-9); vec3 G = N; N = normalize(N + (T * n.x + B * n.y) * 1.15);
  float sn = smoothstep(.02, .26, uSnow + (t.r - .5) * .5 + (N.y - .55) * .9 + (G.y - .5) * .5); vec3 rock = mix(vec3(.024, .025, .029), vec3(.175, .160, .150), smoothstep(.1, .95, t.r)), V = normalize(uCam - vP);
  N = normalize(mix(N, G, sn * .65)); vec3 alb = mix(rock, vec3(.84, .87, .91) * (.86 + .2 * t.r), sn); float ao = mix(.35 + .9 * t.r, 1., sn * .7) * mix(.55, 1., smoothstep(-.7, .3, G.y)); float f; vec3 lp = lampAt(vP, N, mix(0., .3, sn), f);
  vec3 c = alb * (amb(N) * min(ao, 1.1) + lp + uSunC * max(uSun1, .3 * step(.4, uSunE)) * term(vP.y) * max(0., dot(N, uSun)) * .9); vec3 l = normalize(uLamp - vP), H = normalize(l + V); c += uLampC * f * pow(max(0., dot(N, H)), mix(26., 12., sn)) * mix(.10, .05, sn) * step(0., dot(G, l)); o = vec4(c, 1.); }`;
export const stone = (tex: Texture, snow2: Texture, snow: number, sun = 0) => new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...U, tT: { value: tex }, tSnow2: { value: snow2 }, uSnow: { value: snow }, uSun1: { value: sun } } });

let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), R = (a: number, b: number) => a + (b - a) * rnd();
const M = new Matrix4(), Q = new Quaternion(), P = new Vector3(), S = new Vector3(), X = new Vector3(), Y = new Vector3(), Z = new Vector3();
/** Boulders in the way: where along the gully, how far to the side (of its half width), how big. */
export const STANDING = [[-1850, 0.3, 9], [-2010, -0.4, 8], [-2180, 0.12, 7], [-2330, -0.3, 8], [-2480, 0.4, 9], [-2620, -0.1, 7], [-2780, 0.35, 10]] as const;
/** Outcrops along both sides of the gully. */
export function outcrops(scene: Scene, near: Field, kinds: { g: BufferGeometry; m: RawShaderMaterial; size: number }[]) {
  const put: Matrix4[][] = kinds.map(() => []);
  for (let z = Z0 - 60; z > -3020; z -= R(6, 13)) for (const s of [-1, 1]) {
    const k = rnd() < 0.55 ? 0 : 1, q = rnd() < 0.72 ? R(0.94, 1.12) : R(1.15, 1.7), x = gx(z) + s * gw(z) * q, big = R(1.4, 3.6) * (q > 1.13 ? 1.5 : 1), size = kinds[k].size * big; P.set(x, height(near, x, z) + size * R(-0.12, 0.16), z);
    Z.set(-s, R(-0.1, 0.35), R(-0.5, 0.5)).normalize(); X.set(0, 1, 0).applyAxisAngle(Z, R(-0.5, 0.5)); Y.copy(X); X.crossVectors(Y, Z).normalize(); Y.crossVectors(Z, X); M.makeBasis(X, Y, Z); Q.setFromRotationMatrix(M); S.setScalar(size); put[k].push(new Matrix4().compose(P, Q, S));
  }
  // A few stand in the way, to be flown round
  for (const [z, o, r] of STANDING) { const x = gx(z) + o * gw(z); P.set(x, height(near, x, z) + r * 0.25, z); Q.setFromAxisAngle(Y.set(0.2, 1, 0.1).normalize(), z); S.set(r, r * 1.25, r); put[2].push(new Matrix4().compose(P, Q, S)); }
  return kinds.map((k, i) => { const m = new InstancedMesh(k.g, k.m, put[i].length); put[i].forEach((a, j) => m.setMatrixAt(j, a)); m.frustumCulled = false; scene.add(m); return m; });
}
/** Blocks of snow thrown ahead by the slide. */
export class Blocks {
  mesh: InstancedMesh; private b: { x: number; ds: number; r: number; w: Vector3; a: number; f: number; v: number }[] = []; on = 0;
  constructor(scene: Scene, g: BufferGeometry, m: RawShaderMaterial, n = 90) { this.mesh = new InstancedMesh(g, m, n); this.mesh.instanceMatrix.setUsage(DynamicDrawUsage); this.mesh.frustumCulled = false; scene.add(this.mesh); for (let i = 0; i < n; i++) this.b.push({ x: R(-1, 1), ds: R(0, 1), r: R(0.25, 1) ** 2 * 1.9 + 0.12, w: new Vector3(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(), a: R(0, 6), f: R(1.1, 2.4), v: R(0.85, 1.25) }); void InstancedBufferAttribute; }
  update(t: number, front: number, reach: number) {
    this.mesh.visible = this.on > 0; if (!this.on) return;
    this.b.forEach((b, i) => { const run = (b.ds + t * 0.16 * b.v) % 1, z = front + 14 - run * reach, x = gx(z) + b.x * gw(z) * 0.82, hop = Math.abs(Math.sin(t * b.f * 2 + b.a)) * (2.4 + 4 * b.v) * (1 - run * 0.5); P.set(x, gy(z) + 9 * b.x * b.x * 0.67 + b.r * 0.5 + hop, z); Q.setFromAxisAngle(b.w, t * 5 * b.f + b.a); S.setScalar(b.r * this.on * Math.min(1, run * 8, (1 - run) * 6)); this.mesh.setMatrixAt(i, M.compose(P, Q, S)); }); this.mesh.instanceMatrix.needsUpdate = true;
  }
}
