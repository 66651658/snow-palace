import { BufferAttribute, BufferGeometry, GLSL3, Group, Mesh, NormalBlending, RawShaderMaterial, Vector3, type Scene } from 'three';
import { GLSL } from '../gfx/common';
import type { Fire } from './fire';
import { Color } from 'three';
import type { Hit } from './hit';
import { MIRROR } from './mirror';
import { GOLD, LAKE, WATER } from './plan';
import { AIRLIGHT, ALL, DARK, WAVE } from './under';

const P = new Vector3(), D = new Vector3(), DOWN = new Vector3(0, -1, 0), MIST = new Color(0.36, 0.62, 0.8);
/** One stream that falls: the line of its middle, one point every step of time. */
export interface Stream { from: Vector3; out: Vector3; pts: Vector3[]; end: Vector3; wide: number; step: number }
/** Lets something run over an edge and follows it down until it strikes. */
export function drop(hit: Hit, from: Vector3, out: Vector3, v0: number, wide: number, fast = 40, most = 900): Stream {
  const pts = [from.clone()], v = out.clone().multiplyScalar(v0), p = from.clone(), step = 0.14, g = 9.8; for (let i = 0; i < 400; i++) { const dt = step / 4; for (let k = 0; k < 4; k++) { v.y -= (g - (g * v.y * v.y) / (fast * fast)) * dt; v.x *= 1 - 0.06 * dt; v.z *= 1 - 0.06 * dt; P.copy(v).multiplyScalar(dt); const l = P.length(); if (i > 2) { const h = hit.ray(p, D.copy(P).divideScalar(l), l + 0.5); if (h < l) { p.addScaledVector(D, h); pts.push(p.clone()); return { from, out, pts, end: p.clone(), wide, step }; } } p.add(P); } pts.push(p.clone()); if (from.y - p.y > most) break; } return { from, out, pts, end: p.clone(), wide, step };
}
/** Curtains hung along a stream, several behind each other; uv: across and time since the edge. */
function sheets(list: Stream[], layers: number, grow: number) {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], ix: number[] = []; for (const [si, s] of list.entries()) { const X = new Vector3(s.out.z, 0, -s.out.x); for (let l = 0; l < layers; l++) { const n = s.pts.length, across = 6, o = pos.length / 3, u0 = layers > 1 ? l / (layers - 1) - 0.5 : 0; for (let i = 0; i < n; i++) { const t = i * s.step, w = s.wide * (0.5 + 0.5 * Math.min(1, t * 0.5)) * (1 + grow * t) * (1 - 0.16 * Math.abs(u0)); for (let k = 0; k <= across; k++) { const u = (k / across) * 2 - 1, bow = (u0 * (1.4 + t * 1.1) + 0.5 * (1 - u * u)) * Math.min(3, s.wide * 0.12); P.copy(s.pts[i]).addScaledVector(X, (u * w) / 2).addScaledVector(s.out, bow); pos.push(P.x, P.y, P.z); nor.push(s.out.x + X.x * u * 0.7, 0.15, s.out.z + X.z * u * 0.7); uv.push(u, t, l + si * 7.3, w); if (i && k) { const c = o + i * (across + 1) + k, a = c - across - 2; ix.push(a, a + 1, c, a, c, c - 1); } } } } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); g.setAttribute('uvs', new BufferAttribute(new Float32Array(uv), 4)); g.setIndex(ix); return g;
}
/** The two waters run over: from the moat past the palace rock, and from the lake of stars into the depth. */
export class Falls {
  streams: Stream[] = []; mesh: Mesh; /** Where one can hide behind the upper one. */ nook = new Vector3(); nookOut = new Vector3();
  constructor(over: Scene, hit: Hit) {
    for (const [cx, cz, a, y, r0, r1] of [[10, 40, 1.12, WATER, 330, 520], [-10, 60, 1.35, LAKE, 330, 520]] as const) { const out = new Vector3(Math.sin(a), 0, Math.cos(a)); let r: number = r1; for (let q: number = r0; q < r1; q += 1.5) { P.set(cx + out.x * q, y + 8, cz + out.z * q); if (hit.ray(P, DOWN, 90) > 74) { r = q; break; } } const from = new Vector3(cx + out.x * (r - 3), y - 0.2, cz + out.z * (r - 3)); this.streams.push(drop(hit, from, out, 9, y === WATER ? 30 : 36, 38)); }
    const f = this.streams[0]; P.set(10 + f.out.x * 398, WATER - 37, 40 + f.out.z * 398); const d = hit.ray(P, D.copy(f.out).negate(), 60); this.nook.copy(P).addScaledVector(f.out, -Math.min(d, 26)); this.nookOut.copy(f.out);
    this.mesh = new Mesh(sheets(this.streams, 3, 0.035), new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, side: 2, depthTest: false, depthWrite: false, blending: NormalBlending, uniforms: ALL, vertexShader: `${GLSL}\nin vec3 position, normal; in vec4 uvs; out vec3 vP, vN; out vec4 vU; void main(){ vP = position; vN = normal; vU = uvs; vP.xz += normal.zx * vec2(1., -1.) * sin(uvs.y * 3. - uTime * 2.6 + uvs.z) * .16 * uvs.y; gl_Position = uVP * vec4(vP, 1.); }`,
      fragmentShader: /* glsl */ `${GLSL}${DARK}${AIRLIGHT}
      in vec3 vP, vN; in vec4 vU; out vec4 o; uniform sampler2D tDepth; uniform sampler3D tN3;
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); vec3 V = uCam - vP; float D = length(V); V /= D; float room = distance(q.xyz / q.w, uCam) - D; if (room < 0.) discard;
        float t = vU.y - uTime, x = vU.x * vU.w * .5; vec3 a = texture(tN3, vec3(x * .055 + vU.z * .37, t * .20, vU.z * .31 + uTime * .02)).rgb, b = texture(tN3, vec3(x * .19 + vU.z * .11, t * .61, vU.z * .7)).rgb; vec3 e = texture(tN3, vec3(x * .60 + vU.z * .23, t * 1.5, vU.z * .17)).rgb; float n = a.r * .48 + b.g * .32 + e.r * .20, young = smoothstep(2.4, .0, vU.y);
        float side = smoothstep(1., .55, abs(vU.x) + (a.b - .5) * .5), d = smoothstep(.36 - .20 * young, .82, n) * side; d = mix(d, side * .8, young * .5); float alpha = d * smoothstep(0., 2.5, room) * smoothstep(1.5, 9., D) * .82; if (alpha < .004) discard;
        vec3 N = normalize(vN + vec3(b.r - .5, a.g - .5, b.b - .5) * 1.6), L = uLamp - vP; if (dot(N, V) < 0.) N = -N; float d2 = dot(L, L); vec4 al = airlight(vP); vec3 c = vec3(.030, .078, .108) * (.7 + 2.4 * n * n * 1.6) + uSkyC * .050 * n + vec3(.5, .85, 1.) * al.w * .16 * n; float f = sq(max(0., 1. - sq(d2 / (uLampR * uLampR)))) / (d2 + 26.); c += uLampC * f * (.35 + .65 * max(0., dot(N, normalize(L)))) * (.4 + n) * .24; c += near8(vP, N, V, .6, 20., .3) * .4; c += cry(vP, N);
        c = mix(hazeCol(-V), c, exp(-air(uCam, -V, D))); o = vec4(c, alpha); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 3; over.add(this.mesh);
  }
  /** Mist where they strike. */
  draw(f: Fire, t: number, eye: Vector3) { for (const [k, s] of this.streams.entries()) { const e = s.end, d = e.distanceTo(eye); if (d > 1300) continue; for (let i = 0; i < 14; i++) { const u = (t * 0.11 + i * 0.618) % 1, a = i * 2.4 + k; P.set(e.x + Math.cos(a) * (6 + 34 * u), e.y + 2 + 26 * Math.sin(u * 2.2) * ((i * 0.37) % 1), e.z + Math.sin(a) * (6 + 34 * u)); f.put(P, 9 + 24 * u, MIST, 0.075 * Math.sin(u * Math.PI)); } } }
}
/** Streams of gold, thick as a tree, out of the cracks of the rock. */
export class GoldFalls {
  group = new Group();
  constructor(public streams: Stream[], heart: Vector3) {
    const m = new Mesh(sheets(streams, 3, 0.02), new RawShaderMaterial({ glslVersion: GLSL3, side: 2, uniforms: ALL, vertexShader: `${GLSL}\n${WAVE}in vec3 position, normal; in vec4 uvs; out vec3 vP, vN, vF; out vec4 vU; void main(){ vP = position; vN = normal; vU = uvs; vF = uFireC[${GOLD}].rgb * burns(${GOLD}, distance(position, vec3(${heart.toArray().map((q) => q.toFixed(1)).join(', ')}))); gl_Position = uVP * vec4(vP, 1.); }`,
      fragmentShader: /* glsl */ `${GLSL}${DARK}${AIRLIGHT}${MIRROR}
      in vec3 vP, vN, vF; in vec4 vU; out vec4 o; uniform sampler3D tN3; float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){ vec3 V = uCam - vP; float D = length(V); V /= D; float t = vU.y - uTime, x = vU.x * vU.w * .5; vec3 a = texture(tN3, vec3(x * .09 + vU.z * .37, t * .28, vU.z * .31)).rgb; float edge = smoothstep(1.02, .62, abs(vU.x) + (a.b - .5) * .7);
        vec2 p = vec2(x * 2.4, t * 13.) + vU.z * 3.1; p.y += h1(vec2(floor(p.x), vU.z)) * 7.; vec2 g = floor(p), w = fwidth(vec2(x * 2.4, t * 13.)); float h = h1(g), k = h1(g + 7.7), far = smoothstep(.35, 1.1, max(w.x, w.y)); vec2 q = fract(p) - .5 - (vec2(h, k) - .5) * .4; float coin = smoothstep(.46, .38, length(q * vec2(1., .55 + .4 * k))); float some = mix(coin, .62, far) * edge; if (some * (.35 + a.r) < .16 + .20 * smoothstep(.4, 4., vU.y) * (.4 + h * .6 * (1. - far))) discard;
        vec3 N = normalize(vN + (vec3(h, k, h1(g + 3.3)) - .5) * mix(2.1, .7, far) + (a - .5) * .9); if (dot(N, V) < 0.) N = -N; vec4 al = airlight(vP + vN * 4.); vec3 fire = vF * al.w, f0 = mix(vec3(1., .60, .20), vec3(1., .78, .40), h); float f; vec3 lp = lampOn(vP, N, V, .3, 60., 1., f);
        vec3 c = f0 * (mirrored(reflect(-V, N), al.xyz, fire) * 1.15 + fire * .12 + lp * .22 + lampGlint(vP, N, V, 40., f) * 1.4 + near8(vP, N, V, .3, 40., 2.2) * .6 + uSkyC * .01 + cry(vP, N)); c += f0 * step(.965, h1(g + floor(uTime * 7.))) * (fire * 5. + uLampC * f * 6.) * (1. - far * .6); c *= .55 + .7 * a.r;
        o = vec4(c, 1.); }` })); m.frustumCulled = false; m.matrixAutoUpdate = false; this.group.add(m);
  }
}
