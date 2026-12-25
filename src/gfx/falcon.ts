import { BufferAttribute, BufferGeometry, Color, DepthTexture, DoubleSide, FloatType, GLSL3, Group, LinearFilter, Matrix4, Mesh, NearestFilter, OrthographicCamera, RawShaderMaterial, Scene, Vector3, WebGLRenderTarget, type Texture, type WebGLRenderer } from 'three';
import { clamp, lerp } from '../core/math';
import { GLSL, U } from './common';

const SH = new Vector3(0.05, 0.03, -0.068), EL = new Vector3(0.15, 0.04, -0.028), WR = new Vector3(0.285, 0.044, -0.086), NECK = new Vector3(0, 0.02, -0.1), TAIL = new Vector3(0, 0.006, 0.17);
const YAW = [50, -55, 86].map((d) => (d * Math.PI) / 180);
export const LAMP = new Vector3(0, -0.15, 0.112);

const VERT = /* glsl */ `${GLSL}
in vec4 aP, aV, aN; in vec2 aU; in vec4 aB; uniform mat4 uB[9], modelMatrix; uniform vec4 uPose; uniform vec2 uFold; uniform mat4 uSh; uniform float uPass, uHang, uBare; out vec3 vP, vN; out vec2 vU; out vec4 vS; out vec2 vK;
void main(){ vec3 p = aP.xyz, v = aV.xyz, n = aN.xyz; int b = int(aB.x * 255. + .5); bool left = b > 5; float f = aP.w * 4., k = b < 3 ? 1. : left ? uFold.y : uFold.x, w = -f * (b == 2 ? 1. - uPose.x : k);
  // Each feather turns about its own root as the wing shuts; its tip gives way to the air
  if (abs(f) > 0.) { float c = cos(w), s = sin(w); vec3 q = p - v; float r = length(q.xz); p = v + vec3(c * q.x + s * q.z, q.y, -s * q.x + c * q.z); n = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z); if (aB.w > .9) p.y += r * r * (uPose.y * (1. + 1.6 * smoothstep(.2, .34, r)) + .10 * uPose.z * sin(uTime * 31. + v.x * 60. + r * 9.)); }
  // The lamp hangs straight down, however the bird stands
  float kind = (aU.x * 2. - 1.) * 16.; if (uBare > .5 && kind > 4. && kind < 7.) p = vec3(0., -.05, .1); if (uHang != 0. && kind > 4. && kind < 7. && p.y < -.072) { float c = cos(uHang), s = sin(uHang); vec2 q = p.yz - vec2(-.070, .108); p.yz = vec2(-.070, .108) + vec2(c * q.x - s * q.y, s * q.x + c * q.y); n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z); }
  mat4 m = uB[b] * aB.z + uB[int(aB.y * 255. + .5)] * (1. - aB.z); m = modelMatrix * m; vP = (m * vec4(p, 1.)).xyz; vN = mat3(m) * n; vU = aU * 2.; vK = vec2(max(aN.w, 0.), aB.w); vS = uSh * vec4(vP, 1.); vS.xyz = vS.xyz * .5 + .5; gl_Position = uPass > .5 ? uSh * vec4(vP, 1.) : uVP * vec4(vP, 1.); }`;
const FRAG = /* glsl */ `${GLSL}
in vec3 vP, vN; in vec2 vU; in vec4 vS; in vec2 vK; out vec4 o; uniform sampler2D tF, tSh; uniform float uPass, uGlowL, uTexel; uniform mat4 modelMatrix; uniform vec3 uRoomC, uRoomD;
float shade(vec3 q){ if (any(lessThan(q, vec3(0.))) || any(greaterThan(q, vec3(1.)))) return 1.; float s = 0.; float a = 6.283 * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); for (int i = 0; i < 8; i++) { float r = sqrt((float(i) + .5) / 8.) * 2.6, t = a + float(i) * 2.4; s += step(q.z - .006, textureLod(tSh, q.xy + vec2(cos(t), sin(t)) * r * uTexel, 0.).r); } return s / 8.; }
void main(){
  vec3 N = normalize(vN), V = normalize(uCam - vP); bool solid = vU.x > 1.; vec3 alb, em = vec3(0.); float a = 1., gloss = 24., spec = .05, metal = 0.;
  if (solid) { int k = int((vU.x - 1.) * 16.);
    if (k == 0) { alb = vec3(.045, .05, .062); spec = .25; gloss = 60.; } else if (k == 1) { alb = vec3(.62, .43, .10); spec = .12; gloss = 30.; } else if (k == 2) { alb = vec3(.012, .006, .003); spec = 1.6; gloss = 500.; } else if (k == 3) alb = vec3(.62, .60, .56);
    else if (k == 4) { alb = mix(vec3(.30, .17, .06), vec3(.09, .14, .11), smoothstep(.45, .8, h21(floor(vP.xy * 0.) + vU))); alb = vec3(.27, .155, .06); spec = .9; gloss = 40.; metal = 1.; } else if (k == 5) { alb = vec3(.5, .3, .12); em = vec3(9., 4.2, 1.2) * uGlowL; } else alb = vec3(.16, .04, .03); }
  else { vec4 t = texture(tF, vU); vec2 sz = vec2(2048.), dx = dFdx(vU) * sz, dy = dFdy(vU) * sz; float lod = max(0., .5 * log2(max(dot(dx, dx), dot(dy, dy)))); a = t.a * (1. + lod * .22); alb = pow(t.rgb, vec3(2.2)); }
  if (uPass > .5) { if (a < .5) discard; o = vec4(1.); return; }
  if (!solid) a = clamp((a - .5) / max(fwidth(a), .02) + .5, 0., 1.); if (a < .02) discard;
  if (dot(N, V) < 0.) N = -N;
  float ao = vK.x, thin = vK.y, sh = shade(vS.xyz) * term(vP.y), nl = dot(N, uSun); ao = mix(ao, 1., .12);
  vec3 c = alb * (uSunC * sh * max(0., (nl + .12) / 1.12) * .92 + amb(N) * ao * 1.05);
  // Low sun comes through the long feathers
  c += alb * alb * vec3(1.0, .72, .45) * uSunC * sh * max(0., -nl * .8 + .25) * thin * .55;
  vec3 H = normalize(uSun + V); float fr = pow(1. - max(0., dot(N, V)), 4.); c += mix(vec3(1.), alb * 3., metal) * uSunC * sh * step(0., nl) * pow(max(0., dot(N, H)), gloss) * spec; c += amb(reflect(-V, N)) * ao * (fr * .16 + metal * alb * 1.6);
  c += uSunC * sh * fr * .10 * max(0., dot(-V, uSun) * .6 + .4) * (solid ? 0. : 1.);
  float f; vec3 lp = lampAt(vP, N, .25, f); c += alb * lp * ao * (metal > .5 ? .4 : 1.); c += em;
  { // Fires all round, and a cool gleam from above so that every feather can be told from the dark
    vec3 k = uRoomC, cool = vec3(.014, .020, .030); float up = N.y * .5 + .5, edge = pow(1. - max(0., dot(N, V)), 3.); c += alb * ao * (k * (.30 + 1.1 * max(0., dot(N, uRoomD) + .2)) + cool * (.5 + 2.2 * up * up)) * (metal > .5 ? 1.6 : 1.) + (k * .16 + cool * .35 * up) * edge * ao * (.35 + .65 * thin); c += alb * uLampC * .0007 * ao * (1. - up); }
  o = vec4(c, a);
}`;

export class Falcon {
  root = new Group(); lampC = { value: U.uLampC.value }; mesh: Mesh; mat: RawShaderMaterial; lamp = new Vector3(); glow = 1; scale = 1.9;
  /** 0 open … 1 shut, per wing; beat; how hard the air presses; tail; head */
  fold = 0; foldL = 0; foldR = 0; beat = 0; power = 0; load = 0; fan = 0.35; tailPitch = 0; tailRoll = 0; headYaw = 0; headPitch = 0; headRoll = 0; raise = 0.1; flutter = 0; lampSwing = 0;
  private B = Array.from({ length: 9 }, () => new Matrix4()); private shadow = new WebGLRenderTarget(768, 768, { minFilter: NearestFilter, magFilter: NearestFilter }); private sc = new Scene(); private cam = new OrthographicCamera(); private m2: Mesh; private uSh = { value: new Matrix4() };
  constructor(buf: ArrayBuffer, tex: Texture) {
    const [n, k] = new Uint32Array(buf, 0, 2), g = new BufferGeometry(); let o = 8; const at = (name: string, C: any, size: number, bytes: number) => { g.setAttribute(name, new BufferAttribute(new C(buf, o, n * size), size, true)); o += n * size * bytes; };
    at('aP', Int16Array, 4, 2); at('aV', Int16Array, 4, 2); at('aN', Int8Array, 4, 1); at('aU', Uint16Array, 2, 2); at('aB', Uint8Array, 4, 1); g.setIndex(new BufferAttribute(new Uint16Array(buf, o, k), 1));
    this.shadow.depthTexture = new DepthTexture(768, 768, FloatType); void LinearFilter; tex.anisotropy = 8;
    const mk = (pass: number) => new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: FRAG, side: DoubleSide, alphaToCoverage: !pass, uniforms: { ...U, uLampC: this.lampC, tF: { value: tex }, tSh: { value: pass ? null : this.shadow.depthTexture }, uSh: this.uSh, uB: { value: this.B }, uPose: this.uPose, uFold: this.uFold, uPass: { value: pass }, uGlowL: this.uGlowL, uTexel: { value: 1 / 768 }, uHang: this.uHang, uBare: this.bare, uRoomC: this.roomC, uRoomD: this.roomD } });
    this.mat = mk(0); this.mesh = new Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -1; this.root.add(this.mesh); this.m2 = new Mesh(g, mk(1)); this.m2.frustumCulled = false; this.m2.matrixAutoUpdate = false; this.sc.add(this.m2);
  }
  /** How far the lamp swings from the bird's own down, so that it hangs straight. */
  hang = 0; /** 1: the lamp is somewhere else. */ bare = { value: 0 }; /** The light of the room where it flies: colour, and from where. */ roomC = { value: new Color(0, 0, 0) }; roomD = { value: new Vector3(0, 1, 0) }; private uHang = { value: 0 }; private uPose = { value: { x: 0, y: 0, z: 0, w: 0 } }; private uFold = { value: { x: 0, y: 0 } }; private uGlowL = { value: 1 };
  private a = new Matrix4(); private b = new Matrix4();
  private about(o: Matrix4, p: Vector3, rx: number, ry: number, rz: number) { const a = this.a, b = this.b; a.makeTranslation(p.x, p.y, p.z); o.multiply(a); o.multiply(b.makeRotationZ(rz)); o.multiply(b.makeRotationX(rx)); o.multiply(b.makeRotationY(ry)); o.multiply(a.makeTranslation(-p.x, -p.y, -p.z)); return o; }
  pose() {
    const B = this.B, s = Math.sin(this.beat), c = Math.cos(this.beat), k = this.power; B[0].identity(); this.about(B[1].identity(), NECK, this.headPitch, this.headYaw, this.headRoll); this.about(B[2].identity(), TAIL, this.tailPitch, 0, this.tailRoll);
    const s1 = Math.sin(this.beat - 0.55), s2 = Math.sin(this.beat - 1.05), up = Math.max(0, -Math.cos(this.beat - 0.35)); // the wing half shuts on its way up
    for (const w of [1, -1]) {
      const f = clamp(this.fold + (w > 0 ? this.foldR : this.foldL) + k * 0.42 * up), i = w > 0 ? 3 : 6, P = (v: Vector3) => new Vector3(v.x * w, v.y, v.z), lift = this.raise * (1 - f * 0.6) + k * (0.62 * s + 0.08);
      this.about(B[i].identity(), P(SH), -k * 0.30 * c * -1 * 0.6 + f * 0.1, -w * YAW[0] * f, w * lift);
      this.about(B[i + 1].copy(B[i]), P(EL), 0, -w * (YAW[1] - YAW[0]) * f, w * (k * 0.34 * s1 - this.raise * 0.55 - f * 0.10));
      this.about(B[i + 2].copy(B[i + 1]), P(WR), 0, -w * (YAW[2] - YAW[1]) * f, w * (k * 0.42 * s2 - this.raise * 0.35 + f * 0.05));
      if (w > 0) this.uFold.value.x = f; else this.uFold.value.y = f;
    }
    const p = this.uPose.value; p.x = this.fan; p.y = this.load * 1.1 + k * (0.75 * Math.cos(this.beat - 1.2) * -1 + 0.15); p.z = this.flutter; this.uGlowL.value = this.glow;
    this.root.scale.setScalar(this.scale); this.root.updateMatrixWorld(true); this.uHang.value = this.hang; const hc = Math.cos(this.hang), hs = Math.sin(this.hang), hy = LAMP.y + 0.07, hz = LAMP.z - 0.108; this.lamp.set(LAMP.x, -0.07 + hc * hy - hs * hz, 0.108 + hs * hy + hc * hz).applyMatrix4(this.root.matrixWorld);
  }
  /** The bird's shadow on itself. */
  shade(r: WebGLRenderer) {
    if (U.uSunC.value.r < 0.02) return; const c = this.cam, R = this.scale * 0.78, p = new Vector3().setFromMatrixPosition(this.root.matrixWorld); c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 0; c.far = R * 2; c.position.copy(p).addScaledVector(U.uSun.value, R); c.lookAt(p); c.updateMatrixWorld(); c.updateProjectionMatrix(); this.uSh.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    this.m2.matrixWorld.copy(this.mesh.matrixWorld); this.m2.matrixWorldAutoUpdate = false; r.setRenderTarget(this.shadow); r.clear(); r.render(this.sc, c); r.setRenderTarget(null); void lerp;
  }
}
