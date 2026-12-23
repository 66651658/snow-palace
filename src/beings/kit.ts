import { BufferGeometry, DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, Object3D, Quaternion, Vector3, type Material } from 'three';
import { forge } from '../build/forge';
import type { C3 } from '../build/shape';
import { Shape } from '../build/shape';
import { clamp, rng } from '../core/math';
import { overMat } from '../render/fx';
import { ink } from '../render/ink';
import { groundAt, roughGround } from '../world/terrain';
import { Prims } from '../world/prims';

export const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
export const land = (x: number, z: number, up = 0) => V(x, groundAt(x, z, roughGround(x, z) + 40) + up, z);
export const ICEBLUE: C3 = [0.2, 0.42, 0.52], STONE: C3 = [0.13, 0.135, 0.145], BRONZE: C3 = [0.11, 0.17, 0.135], WOOD: C3 = [0.085, 0.055, 0.04], BONE: C3 = [0.46, 0.41, 0.32], RAG: C3 = [0.09, 0.085, 0.09], SNOW: C3 = [0.72, 0.79, 0.9], RED: C3 = [0.42, 0.03, 0.02], GOLD: C3 = [0.55, 0.35, 0.08], BLACK: C3 = [0.018, 0.018, 0.022];

export const stoneMat = (o: { sky?: number; snow?: boolean; frag?: string; vert?: string; decl?: string; uniforms?: any; gloss?: number; instanced?: boolean; double?: boolean } = {}) => ink({ sky: o.sky ?? 1, snow: o.snow ?? true, gloss: o.gloss ?? 0.15, instanced: o.instanced, double: o.double, decl: o.decl, uniforms: o.uniforms, vert: o.vert,
  frag: `{ vec3 q = texture(uN3, op * .19).rgb, q2 = texture(uN3, op * .9).rgb; alb *= .55 + .9 * q.r; alb *= 1. - .45 * smoothstep(.09, .0, abs(q2.g - .5)); n = normalize(n + (q2.rgb - .5) * .55); ao = .6 + .6 * q.r; }` + (o.frag ?? '') });
export const bronzeMat = (o: { sky?: number; frag?: string; vert?: string; decl?: string; uniforms?: any; instanced?: boolean; snow?: boolean; double?: boolean } = {}) => ink({ sky: o.sky ?? 0, snow: o.snow, gloss: 0.6, instanced: o.instanced, decl: o.decl, uniforms: o.uniforms, vert: o.vert, double: o.double,
  frag: `{ vec3 q = texture(uN3, op * .23).rgb, q2 = texture(uN3, op * 1.1).rgb; alb = mix(alb, vec3(.04, .19, .15), smoothstep(.45, .75, q.r) * .8); alb = mix(alb, vec3(.42, .25, .08), smoothstep(.62, .8, q2.b) * .35); alb *= .6 + .8 * q2.r; n = normalize(n + (q2.rgb - .5) * .35); }` + (o.frag ?? '') });

/** Light without a body: one soft disc, or many. */
export function glows(pts: readonly (readonly [number, number, number])[], size: number | ((i: number) => number), col: C3, o: { flick?: number; k?: { value: number }; wave?: { value: number } } = {}) {
  const g = new BufferGeometry(), n = pts.length, P = new Float32Array(n * 12), Q = new Float32Array(n * 16), I: number[] = [];
  pts.forEach((p, i) => { const s = typeof size === 'number' ? size : size(i), r = Math.random(); for (let c = 0; c < 4; c++) { P.set(p, (i * 4 + c) * 3); Q.set([c === 0 || c === 3 ? -1 : 1, c < 2 ? -1 : 1, s, r], (i * 4 + c) * 4); } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
  g.setAttribute('position', new InstancedBufferAttribute(P, 3)); (g.attributes.position as any).isInstancedBufferAttribute = false; g.setAttribute('aQ', new InstancedBufferAttribute(Q, 4)); (g.attributes.aQ as any).isInstancedBufferAttribute = false; g.setIndex(I);
  const m = new Mesh(g, overMat({ add: true, uniforms: { uK: o.k ?? { value: 1 }, uCol: { value: V(...col) }, uW: o.wave ?? { value: 1e9 }, uFl: { value: o.flick ?? 0.25 } }, decl: 'varying vec2 vQ; varying vec3 vP; varying float vR;',
    vert: `attribute vec4 aQ; uniform float uW; void main(){ vQ = aQ.xy; vR = aQ.w; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; if (float(gl_VertexID / 4) > uW) { gl_Position = vec4(2.,2.,2.,1.); return; } vec4 v = viewMatrix * w; v.xy += aQ.xy * aQ.z * (1. + length(v.xyz) * .0025); gl_Position = projectionMatrix * v; }`,
    frag: `uniform float uK, uFl; uniform vec3 uCol; void main(){ float r = length(vQ); if (r > 1.) discard; float a = exp(-r * r * 7.) * .45 + exp(-r * r * 70.) * 2.4 - .0005; a *= uK * (1. - uFl * (.5 + .5 * sin(uTime * (3. + vR * 5.) + vR * 90.))) * behind(vP, 1.) * seeThrough(uCam, vP); gl_FragColor = vec4(uCol * max(a, 0.), 0.); }` }));
  m.frustumCulled = false; m.renderOrder = 4; return m;
}

export interface Pose { h?: number; robe?: number; c?: C3; skin?: C3; armL?: readonly [number, number, number]; armR?: readonly [number, number, number]; lean?: number; hat?: 'none' | 'helm' | 'fur' | 'crown' | 'cap'; hatC?: C3; armour?: C3; legs?: boolean; pack?: boolean }
/** A standing person, one unit tall, looking towards +z. Hands go where they are told. j.x is the height for the walk, j.y the side. */
export function person(p: Prims, o: Pose = {}, at: readonly [number, number, number] = [0, 0, 0], s = 1) {
  const c = o.c ?? RAG, sk = o.skin ?? c, X = at[0], Y = at[1], Z = at[2], L = o.lean ?? 0;
  const q = (x: number, y: number, z: number): [number, number, number] => [X + x * s, Y + y * s, Z + (z + L * y) * s];
  const k = 0.035 * s, R = o.robe ?? 0.15;
  if (o.legs) for (const e of [-1, 1]) { p.cone(q(e * 0.055, 0.47, 0), q(e * 0.06, 0.24, 0.01), 0.062 * s, 0.045 * s, { c, k, j: [0.5, e, 0, 0] }); p.cone(q(e * 0.06, 0.24, 0.01), q(e * 0.06, 0.03, 0), 0.044 * s, 0.032 * s, { c, k, j: [1, e, 0, 0] }); p.egg(q(e * 0.06, 0.02, 0.03), [0.035 * s, 0.022 * s, 0.065 * s], { c, k: k * 0.5, j: [1, e, 0, 0] }); }
  if (R > 0) p.cone(q(0, 0.52, 0), q(0, o.legs ? 0.32 : 0.06, 0), 0.1 * s, R * s, { c, k });
  p.cone(q(0, 0.52, 0), q(0, 0.74, 0), 0.098 * s, 0.112 * s, { c: o.armour ?? c, k }); p.egg(q(0, 0.76, 0), [0.145 * s, 0.062 * s, 0.08 * s], { c: o.armour ?? c, k });
  p.cone(q(0, 0.8, 0), q(0, 0.86, 0.005), 0.042 * s, 0.038 * s, { c: sk, k: k * 0.6 }); p.egg(q(0, 0.915, 0.012), [0.062 * s, 0.08 * s, 0.071 * s], { c: sk, k: k * 0.4 });
  for (const [e, t] of [[-1, o.armL ?? [0.17, 0.42, 0.04]], [1, o.armR ?? [0.17, 0.42, 0.04]]] as const) {
    const A = [e * 0.14, 0.77, 0], B = [e * t[0], t[1], t[2]], M = [(A[0] + B[0]) / 2 + e * 0.045, (A[1] + B[1]) / 2 - 0.02, (A[2] + B[2]) / 2 - 0.05];
    p.cone(q(A[0], A[1], A[2]), q(M[0], M[1], M[2]), 0.046 * s, 0.042 * s, { c: o.armour ?? c, k }); p.cone(q(M[0], M[1], M[2]), q(B[0], B[1], B[2]), 0.044 * s, R > 0.1 ? 0.056 * s : 0.03 * s, { c, k: k * 0.6 }); p.ball(q(B[0], B[1] - 0.01, B[2] + 0.02), 0.03 * s, { c: sk, k: k * 0.4 });
  }
  const H = o.hatC ?? c;
  if (o.hat === 'helm') p.egg(q(0, 0.955, 0), [0.078 * s, 0.07 * s, 0.085 * s], { c: H, k: k * 0.2 }).cone(q(0, 1.0, 0), q(0, 1.09, 0), 0.022 * s, 0.008 * s, { c: H, k: k * 0.5 }).cone(q(0, 0.93, -0.05), q(0, 0.82, -0.07), 0.07 * s, 0.085 * s, { c: H, k: k * 0.4 });
  if (o.hat === 'fur') p.egg(q(0, 0.965, -0.005), [0.088 * s, 0.055 * s, 0.09 * s], { c: H, k: k * 0.5 }).cone(q(-0.07, 0.95, 0), q(-0.075, 0.86, 0), 0.03 * s, 0.024 * s, { c: H, k }).cone(q(0.07, 0.95, 0), q(0.075, 0.86, 0), 0.03 * s, 0.024 * s, { c: H, k });
  if (o.hat === 'crown') p.cone(q(0, 0.97, 0), q(0, 1.09, -0.02), 0.07 * s, 0.045 * s, { c: H, k: k * 0.2 }).egg(q(0, 1.1, 0.01), [0.075 * s, 0.012 * s, 0.13 * s], { c: H, k: 0.004 * s });
  if (o.hat === 'cap') p.egg(q(0, 0.975, 0.005), [0.07 * s, 0.045 * s, 0.075 * s], { c: H, k: k * 0.3 });
  if (o.pack) p.egg(q(0, 0.68, -0.14), [0.12 * s, 0.15 * s, 0.08 * s], { c: [0.16, 0.12, 0.05], k: k * 0.3 });
  return p;
}

export interface BeastSpec { L: number; H: number; body: number; neck: readonly [number, number, number]; head: number; snout: number; leg: number; c: C3; belly?: C3; tail?: number; ear?: number; tuck?: number }
/** A beast on four legs that looks towards +z. j: weight of the stride, phase, height of the hip, share of the head's nod. */
export function beast(p: Prims, o: BeastSpec) {
  const { L, H, body: b, c } = o, k = b * 0.55, h2 = L / 2;
  p.cone([0, H, -h2 * 0.75], [0, H + b * 0.06, h2 * 0.65], b * 0.86, b, { c, k }); p.egg([0, H - b * 0.25, h2 * 0.35], [b * 0.8, b * 0.95, b * 1.1], { c, k }); if (o.belly) p.egg([0, H - b * 0.62, 0], [b * 0.6, b * 0.5, h2 * 0.7], { c: o.belly, k });
  const N: [number, number, number] = [0, H + o.neck[1], h2 * 0.8 + o.neck[2]]; p.cone([0, H + b * 0.35, h2 * 0.7], N, b * 0.72, o.head * 0.9, { c, k, j: [0, 0, 0, 0.5] });
  p.egg(N, [o.head * 0.86, o.head * 0.92, o.head * 1.1], { c, k: k * 0.4, j: [0, 0, 0, 1] }); p.cone([N[0], N[1] - o.head * 0.15, N[2] + o.head * 0.6], [N[0], N[1] - o.head * 0.5, N[2] + o.head * 0.7 + o.snout], o.head * 0.55, o.head * 0.34, { c, k: k * 0.35, j: [0, 0, 0, 1] });
  if (o.ear) for (const e of [-1, 1]) p.cone([e * o.head * 0.5, N[1] + o.head * 0.6, N[2] - o.head * 0.2], [e * o.head * 0.85, N[1] + o.head * 0.7 + o.ear, N[2] - o.head * 0.4], o.head * 0.24, o.head * 0.07, { c, k: k * 0.2, j: [0, 0, 0, 1] });
  for (const [e, f, ph] of [[-1, 1, 0], [1, 1, 3.14], [-1, -1, 3.6], [1, -1, 0.46]] as const) {
    const x = e * b * 0.52, z = f * h2 * 0.68, r = o.leg, J = (w: number) => [w, ph, H, 0] as const, back = f < 0 ? -1 : 0.25;
    p.cone([x, H - b * 0.1, z], [x, H * 0.52, z + back * -r * 1.4], b * (f < 0 ? 0.62 : 0.5), r * 1.15, { c, k: k * 0.7, j: J(0.45) }); p.cone([x, H * 0.52, z + back * -r * 1.4], [x, H * 0.2, z + back * r * 1.3], r * 1.1, r * 0.8, { c, k: r * 0.5, j: J(0.8) }); p.cone([x, H * 0.2, z + back * r * 1.3], [x, r * 0.5, z + r * 0.3], r * 0.78, r * 0.85, { c, k: r * 0.4, j: J(1) }); p.egg([x, r * 0.45, z + r * 0.6], [r * 0.95, r * 0.5, r * 1.3], { c, k: r * 0.4, j: J(1) });
  }
  if (o.tail) p.chain([[0, H + b * 0.4, -h2 * 1.0, b * 0.3], [0, H - o.tail * 0.15, -h2 - o.tail * 0.55, b * 0.24], [0, H - o.tail * 0.5, -h2 - o.tail, b * 0.1]], { c, k: k * 0.4 });
  return N;
}
/** The stride: legs swing about the hip. uGait is the phase per time, uStride how far. For instanced ones iA.x shifts the phase, iA.y is the pace. */
export const STRIDE = (inst: boolean) => `{ float ph = ${inst ? 'uTime * iA.y + iA.x' : 'uGait'} + aJ.y, w = aJ.x; float a = sin(ph) * w * ${inst ? 'iA.z' : 'uStride'}; float lift = max(cos(ph), 0.) * w * w * ${inst ? 'iA.z' : 'uStride'} * .35 * aJ.z; pos.z += a * (aJ.z - pos.y) * .8; pos.y += lift; pos.y += sin(ph * 2.) * .02 * aJ.z * (1. - w) ; }`;

/** A long thing made of many like parts that follows a line through the air. */
export class Serpent {
  mesh: InstancedMesh; head = new Group();
  private m = new Matrix4(); private x = V(); private y = V(); private z = V(); private p = V(); private q = V();
  /** (distance from the head, time) → where, and which way is up. */
  constructor(geo: Promise<BufferGeometry> | BufferGeometry, mat: Material, public n: number, public gap: number, public path: (s: number, out: Vector3, up: Vector3) => void, public size: (k: number) => number) {
    this.mesh = new InstancedMesh(new BufferGeometry(), mat, n); this.mesh.instanceMatrix.setUsage(DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.visible = false;
    const a = new Float32Array(n * 4); for (let i = 0; i < n; i++) { a[i * 4] = i; a[i * 4 + 1] = i / n; a[i * 4 + 2] = Math.random(); }
    const set = (g: BufferGeometry) => { const c = new BufferGeometry(); for (const k in g.attributes) c.setAttribute(k, g.attributes[k]); c.setIndex(g.index); c.setAttribute('iA', new InstancedBufferAttribute(a, 4)); this.mesh.geometry = c; this.mesh.visible = true; };
    if (geo instanceof BufferGeometry) set(geo); else void geo.then(set);
  }
  /** Lays the body out with its head at s. */
  lay(s: number) {
    const up = this.y;
    for (let i = 0; i < this.n; i++) {
      const d = s - i * this.gap; this.path(d, this.p, up); this.path(d + 0.6, this.q, this.x);
      this.z.copy(this.q).sub(this.p).normalize(); this.x.crossVectors(up, this.z).normalize(); up.crossVectors(this.z, this.x); const k = this.size(i / this.n);
      this.m.makeBasis(this.x, up, this.z).scale(this.q.set(k, k, k)).setPosition(this.p); this.mesh.setMatrixAt(i, this.m);
      if (i === 0) { this.head.position.copy(this.p); this.head.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(this.x, up, this.z)); this.head.scale.setScalar(k); }
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

const o = new Object3D();
/** Many of the same thing: x, y, z, turn, size, and four numbers for the shader. */
export function many(geo: BufferGeometry | Promise<BufferGeometry>, mat: Material, list: readonly { x: number; y: number; z: number; ry?: number; rx?: number; rz?: number; s?: number; a?: readonly [number, number, number, number] }[], cull = true) {
  const m = new InstancedMesh(new BufferGeometry(), mat, list.length), a = new Float32Array(list.length * 4); m.visible = false;
  list.forEach((p, i) => { o.position.set(p.x, p.y, p.z); o.rotation.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0, 'YXZ'); o.scale.setScalar(p.s ?? 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); a.set(p.a ?? [Math.random(), Math.random(), Math.random(), Math.random()], i * 4); });
  const set = (g: BufferGeometry) => { const c = new BufferGeometry(); for (const k in g.attributes) c.setAttribute(k, g.attributes[k]); c.setIndex(g.index); c.setAttribute('iA', new InstancedBufferAttribute(a, 4)); m.geometry = c; m.visible = true; m.computeBoundingSphere(); m.frustumCulled = cull; };
  if (geo instanceof BufferGeometry) set(geo); else void geo.then(set);
  return m;
}
export const iA = (m: InstancedMesh) => m.geometry.getAttribute('iA') as InstancedBufferAttribute | undefined;

/** Two wings and a body: enough for a flock. j.x how far out on the wing. Looks towards +z. */
export function flapper(c: C3, tip: C3, o: { neck?: number; legs?: number; span?: number; tail?: number } = {}) {
  const s = new Shape(), w = o.span ?? 1, n = o.neck ?? 0.2;
  s.tube([[0, 0, -0.34, 0.02], [0, 0.01, -0.15, 0.085], [0, 0, 0.1, 0.1], [0, 0.02, 0.27, 0.055], [0, 0.03, 0.3 + n * 0.6, 0.032], [0, 0.03, 0.32 + n, 0.045], [0, 0.02, 0.36 + n, 0.035], [0, 0.005, 0.47 + n, 0.004]], 6, c);
  for (const e of [-1, 1]) s.sheet((a, t) => { const x = t * w; return [e * x, 0.03 * Math.sin(t * 3), (a - 0.5) * (0.42 - 0.28 * t * t) - 0.1 * t * t - (t > 0.85 ? (a - 0.5) * 0.1 : 0)]; }, 2, 6, (_, t) => (t > 0.62 ? tip : c), { flip: e < 0, j: (_, t) => [t, e, 0, 0] });
  s.sheet((a, t) => [(a - 0.5) * (0.07 + 0.2 * t), 0, -0.28 - t * (o.tail ?? 0.24)], 2, 1, tip, { flip: true });
  if (o.legs) for (const e of [-1, 1]) s.tube([[e * 0.04, -0.05, -0.1, 0.012], [e * 0.04, -0.06, -0.25 - o.legs, 0.008]], 4, tip);
  return s.geo();
}
export const FLAP = `{ float w = aJ.x, ph = uTime * iA.y + iA.x * 60.; float a = (sin(ph) * .75 + sin(ph - w * 1.4) * .35) * iA.z; float c_ = cos(a), s_ = sin(a); float x = abs(pos.x); pos.y += w * x * a * .8; pos.x *= mix(1., c_ * .3 + .7, w); }`;

/** Moves a flock through paths of its own. */
export class Flock {
  mesh: InstancedMesh; pos: Vector3[]; vel: Vector3[]; private m = new Matrix4(); private q = new Quaternion(); private s = V(); private t = V(); private o = new Object3D();
  constructor(geo: BufferGeometry, mat: Material, public n: number, public scale: number, rate = 9, amp = 0.8) {
    this.mesh = many(geo, mat, Array.from({ length: n }, () => ({ x: 0, y: 0, z: 0, a: [Math.random(), rate * (0.85 + Math.random() * 0.3), amp, Math.random()] as const })), false); this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.pos = Array.from({ length: n }, () => V()); this.vel = Array.from({ length: n }, () => V(0, 0, 1));
  }
  set(i: number, p: Vector3, dir: Vector3, bank = 0, k = 1) { const o = this.o; o.position.copy(p); this.t.copy(p).add(dir); o.up.set(0, 1, 0); o.lookAt(this.t); if (bank) o.rotateZ(bank); o.scale.setScalar(this.scale * k); o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix); }
  done() { this.mesh.instanceMatrix.needsUpdate = true; void this.m; void this.q; void this.s; }
}
export const R = (seed: number) => rng(seed);
export const near01 = (d: number, a: number, b: number) => 1 - clamp((d - a) / (b - a));
export { Prims, Shape };
