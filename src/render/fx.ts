import { BufferAttribute, Color, CustomBlending, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, NormalBlending, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial, Vector3, type IUniform } from 'three';
import { GLSL_COMMON, LIGHTS, U } from './shared';

const quad = () => { const g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };

/** Head of every shader that draws on top of the mist: it has to look at the depth itself. */
export const OVER = GLSL_COMMON + /* glsl */ `
uniform sampler2D tDepth; uniform mat4 uInvVP; uniform vec2 uRes;
float behind(vec3 p, float soft){
  vec2 uv = gl_FragCoord.xy / uRes; float z = textureLod(tDepth, uv, 0.).r; if (z >= 1.) return 1.;
  vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); return clamp((distance(q.xyz / q.w, uCam) - distance(p, uCam)) / soft, 0., 1.);
}
`;
export function overMat(o: { uniforms?: Record<string, IUniform>; vert: string; frag: string; add?: boolean; decl?: string; side?: 0 | 1 | 2 }) {
  return new ShaderMaterial({
    uniforms: { ...U, ...o.uniforms }, transparent: true, depthTest: false, depthWrite: false, side: o.side ?? 2,
    // Colours come multiplied by their cover, so light and smoke can share one blend
    ...(o.add ? { blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor } : { blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor }),
    vertexShader: `uniform float uTime; uniform vec3 uCam; uniform vec4 uAir; ${o.decl ?? ''}\n${o.vert}`, fragmentShader: OVER + (o.decl ?? '') + o.frag,
  });
}
void NormalBlending;

/** A lamp somewhere in the world. */
export interface Lamp { p: Vector3; c: Color; /** reach */ r: number; k: number; /** size of the glow that is drawn */ g: number; flick: number; seed: number; on: boolean; own?: boolean }

/** Ten lamps can light things at once: the ones that matter most from here. */
export class Lamps {
  all: Lamp[] = [];
  private pick: { l: Lamp; w: number }[] = [];
  private geo = quad(); private a: InstancedBufferAttribute; private b: InstancedBufferAttribute;
  mesh: Mesh;
  private max = 700;
  constructor() {
    this.a = new InstancedBufferAttribute(new Float32Array(this.max * 4), 4).setUsage(DynamicDrawUsage) as InstancedBufferAttribute;
    this.b = new InstancedBufferAttribute(new Float32Array(this.max * 4), 4).setUsage(DynamicDrawUsage) as InstancedBufferAttribute;
    this.geo.setAttribute('iP', this.a); this.geo.setAttribute('iC', this.b);
    this.mesh = new Mesh(this.geo, overMat({ add: true, decl: 'varying vec2 vQ; varying vec3 vP; varying vec3 vK;',
      vert: `attribute vec4 iP, iC; void main(){ vQ = position.xy; vK = iC.rgb; vec4 v = viewMatrix * vec4(iP.xyz, 1.); vP = iP.xyz; float d = length(v.xyz); v.xy += position.xy * iP.w * (1. + d * .0022); gl_Position = projectionMatrix * v; }`,
      frag: `void main(){ float r = length(vQ); if (r > 1.) discard; float g = exp(-r * r * 7.) * .5 + exp(-r * r * 60.) * 2.2 - .0006; g *= behind(vP, 2.5) * seeThrough(uCam, vP); gl_FragColor = vec4(vK * max(g, 0.), 1.); }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
  }
  add(p: Vector3 | readonly [number, number, number], c: readonly [number, number, number], r = 30, g = 1.4, k = 1, flick = 0.12): Lamp {
    const l: Lamp = { p: p instanceof Vector3 ? p : new Vector3(...p), c: new Color(...c), r, k, g, flick, seed: Math.random() * 99, on: true };
    this.all.push(l); return l;
  }
  drop(l: Lamp) { const i = this.all.indexOf(l); if (i >= 0) this.all.splice(i, 1); }
  update(eye: Vector3, fwd: Vector3, t: number) {
    const pick = this.pick; pick.length = 0;
    let n = 0; const a = this.a.array as Float32Array, b = this.b.array as Float32Array;
    for (const l of this.all) {
      if (!l.on || l.k <= 0.003) continue;
      const dx = l.p.x - eye.x, dy = l.p.y - eye.y, dz = l.p.z - eye.z, d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > 1.7e6) continue;
      const k = l.k * (1 - l.flick * (0.5 + 0.5 * Math.sin(t * 9.1 + l.seed) * Math.sin(t * 5.3 + l.seed * 2)));
      if (l.g > 0 && n < this.max) { a[n * 4] = l.p.x; a[n * 4 + 1] = l.p.y; a[n * 4 + 2] = l.p.z; a[n * 4 + 3] = l.g; b[n * 4] = l.c.r * k; b[n * 4 + 1] = l.c.g * k; b[n * 4 + 2] = l.c.b * k; n++; }
      if (l.r <= 0) continue;
      const d = Math.sqrt(d2), front = d < l.r * 1.4 ? 1 : 0.35 + 0.65 * Math.max(0, (dx * fwd.x + dy * fwd.y + dz * fwd.z) / d);
      pick.push({ l, w: (l.r * l.k * front) / (d + l.r * 0.5) });
    }
    this.geo.instanceCount = n; this.a.needsUpdate = this.b.needsUpdate = true;
    pick.sort((x, y) => y.w - x.w);
    for (let i = 0; i < LIGHTS; i++) {
      const q = pick[i], P = U.uPL.value[i], C = U.uPC.value[i];
      if (!q) { P.set(0, -9999, 0, 1); C.setRGB(0, 0, 0); continue; }
      const l = q.l, edge = pick[LIGHTS] ? Math.min(1, (q.w / pick[LIGHTS].w - 1) * 4) : 1;
      const k = l.k * edge * (1 - l.flick * (0.5 + 0.5 * Math.sin(t * 9.1 + l.seed) * Math.sin(t * 5.3 + l.seed * 2)));
      P.set(l.p.x, l.p.y, l.p.z, l.r); C.setRGB(l.c.r * k, l.c.g * k, l.c.b * k);
    }
  }
}

/** Snow that falls round the eye, stretched by the wind and by one's own speed. */
export class Flakes {
  mesh: Mesh; vel = { value: new Vector3() }; amount = { value: 0.3 }; shift = { value: new Vector3() }; ash = { value: 0 };
  constructor(n = 7000) {
    const g = quad(), s = new Float32Array(n * 4);
    for (let i = 0; i < s.length; i++) s[i] = Math.random();
    g.setAttribute('iS', new InstancedBufferAttribute(s, 4)); g.instanceCount = n;
    this.mesh = new Mesh(g, overMat({ uniforms: { uVel: this.vel, uAmt: this.amount, uShift: this.shift, uAsh: this.ash }, decl: 'varying vec2 vQ; varying float vA; varying vec3 vP;',
      vert: `attribute vec4 iS; uniform vec3 uVel, uShift; uniform float uAmt;
        void main(){
          vec3 B = vec3(64., 44., 64.); if (iS.w < .4) B *= .42;
          vec3 p = iS.xyz * B + uShift * (.75 + iS.w * .5) + vec3(sin(uTime * 1.3 + iS.w * 60.), 0., cos(uTime * 1.1 + iS.w * 80.)) * .5;
          p = mod(p - uCam + B * .5, B) - B * .5 + uCam; vP = p; vQ = position.xy;
          vA = step(iS.w * 1.6 + .02, uAmt * 1.15 + .02) * smoothstep(1.6, 6., distance(p, uCam)) * smoothstep(B.x * .5, B.x * .36, distance(p, uCam));
          vec4 v = viewMatrix * vec4(p, 1.); vec3 w = mat3(viewMatrix) * uVel; vec2 d = w.xy - v.xy * (w.z / min(v.z, -.5)) ; float L = length(d);
          vec2 ax = L > .01 ? d / L : vec2(1., 0.); float s = .009 + .014 * fract(iS.w * 17.), l = s + min(L * .0075, .7);
          v.xy += ax * position.x * l + vec2(-ax.y, ax.x) * position.y * s; gl_Position = vA > 0. ? projectionMatrix * v : vec4(2., 2., 2., 1.);
        }`,
      frag: `uniform float uAsh; void main(){ float a = smoothstep(1., .1, length(vQ)) * vA * behind(vP, .8); float d2 = dot(uLampPos - vP, uLampPos - vP);
        vec3 c = uMoonCol * .85 + uAmbUp * 2. + uFog * 2.2 + uLampCol * lampFall(d2, 40.) * .8; c = mix(c, c * vec3(.8, .7, .6), uAsh); gl_FragColor = vec4(c, 1.) * a * mix(.75, .35, uAsh); }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 20;
  }
}

/** Short-lived things: sparks, breath, smoke, blown snow. Born here, moved by the shader. */
export class Puffs {
  mesh: Mesh; private i = 0; private n: number; private at: InstancedBufferAttribute[]; private lo = 1e9; private hi = -1;
  constructor(n = 3600) {
    this.n = n; const g = quad();
    this.at = ['iA', 'iB', 'iC'].map((k) => { const a = new InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(DynamicDrawUsage); g.setAttribute(k, a); return a; });
    (this.at[1].array as Float32Array).fill(-1e6); g.instanceCount = n;
    // A: position, birth. B: velocity, life. C: colour packed, size, kind (0 light, 1 smoke), growth
    this.at.push(new InstancedBufferAttribute(new Float32Array(n * 4), 4)); g.setAttribute('iD', this.at[3]);
    (this.at[0].array as Float32Array).fill(-1e6);
    this.mesh = new Mesh(g, overMat({ decl: 'varying vec2 vQ; varying vec3 vP, vK; varying vec4 vI;',
      vert: `attribute vec4 iA, iB, iC, iD; void main(){
        float t = uTime - iA.w, k = t / iB.w; if (t < 0. || k > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float e = iD.y; vec3 p = iA.xyz + iB.xyz * (e > 0. ? (1. - exp(-e * t)) / e : t) + vec3(0., iD.x, 0.) * t * t * .5; p += vec3(sin(t * 2.1 + iD.w * 60.), sin(t * 1.7 + iD.w * 30.), cos(t * 1.9 + iD.w * 90.)) * iD.z * t;
        vP = p; float s = iC.w * (floor(iD.w) > .5 ? .35 + 1.65 * sqrt(k) : 1.); float a = iD.w * 40.; float c = cos(a), n = sin(a);
        vQ = position.xy; vK = iC.rgb; vI = vec4(k, floor(iD.w), fract(iD.w), s); vec4 v = viewMatrix * vec4(p, 1.); v.xy += mat2(c, n, -n, c) * position.xy * s; gl_Position = projectionMatrix * v; }`,
      frag: `void main(){ float r = length(vQ); if (r > 1.) discard; float k = vI.x;
        if (vI.y < .5) { float a = (exp(-r * r * 9.) + exp(-r * r * 70.) * 2.) * (1. - k) * smoothstep(0., .06, k); a *= behind(vP, .5) * seeThrough(uCam, vP); gl_FragColor = vec4(vK * a, 0.); }
        else { float n = texture(uN3, vec3(vQ * .22 + vI.z * 7., k * .25 + vI.z)).r, m = texture(uN3, vec3(vQ * .62 + vI.z * 3., k * .4)).g, a = smoothstep(1., .2, r + (n - .5) * 1.1 + (m - .5) * .5) * smoothstep(1., .74, r) * (1. - k) * smoothstep(0., .1, k); a *= behind(vP, 1.5 + vI.w * .25) * smoothstep(.5 + vI.w * .12, 5. + vI.w * .8, distance(vP, uCam)); float T = seeThrough(uCam, vP);
          float d2 = dot(uLampPos - vP, uLampPos - vP); vec3 c = vK * (uMoonCol * (.6 + .5 * n) + uAmbUp * 2.2 + uFog * 3. + uLampCol * lampFall(d2, 60.) * .26); c *= .72 + .7 * smoothstep(.3, .75, m) * smoothstep(-.8, .7, vQ.y); if (vK.g > 1.2) { T = sqrt(T); c = vK * vec3(.3, .325, .37) * (.22 + 1.05 * smoothstep(-.75, .8, vQ.y + (m - .5) * 1.7)) * (.6 + .8 * fract(vI.z * 7.3)); } a *= vK.g > 1.2 ? .82 : .62; gl_FragColor = vec4(mix(hazeCol(normalize(vP - uCam)), c, T) * a, a); } }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 10;
  }
  one(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, c: readonly [number, number, number], smoke = false, grav = 0, drag = 0, wob = 0, delay = 0) {
    const i = this.i; this.i = (i + 1) % this.n;
    this.at[0].setXYZW(i, x, y, z, U.uTime.value + delay); this.at[1].setXYZW(i, vx, vy, vz, life); this.at[2].setXYZW(i, c[0], c[1], c[2], size); this.at[3].setXYZW(i, grav, drag, wob, (smoke ? 1 : 0) + Math.random() * 0.999);
    this.lo = Math.min(this.lo, i); this.hi = Math.max(this.hi, i);
  }
  burst(p: Vector3, n: number, speed: number, life: number, size: number, c: readonly [number, number, number], smoke = false, grav = 0, drag = 1.5) {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u), v = speed * (0.3 + 0.7 * Math.random()); this.one(p.x, p.y, p.z, Math.cos(a) * s * v, u * v, Math.sin(a) * s * v, life * (0.5 + Math.random() * 0.5), size * (0.6 + 0.8 * Math.random()), c, smoke, grav, drag, 0.2); }
  }
  flush() { if (this.hi < 0) return; for (const a of this.at) { a.clearUpdateRanges(); if (this.hi - this.lo < this.n * 0.6) a.addUpdateRange(this.lo * 4, (this.hi - this.lo + 1) * 4); a.needsUpdate = true; } this.lo = 1e9; this.hi = -1; }
}
