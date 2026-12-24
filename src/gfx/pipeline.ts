import {
  BufferAttribute, BufferGeometry, DepthTexture, FloatType, GLSL3, HalfFloatType, LinearFilter, LinearSRGBColorSpace, Matrix4, Mesh, NearestFilter, NoBlending, NoToneMapping, OrthographicCamera,
  RawShaderMaterial, RGBAFormat, Scene, Vector2, WebGLRenderTarget, type Camera, type PerspectiveCamera, type WebGLRenderer,
} from 'three';
import { GLSL, U, type Uniforms } from './common';
import { CLOUDS } from './clouds';
import { UU } from '../world/under';

const VERT = `precision highp float; in vec3 position; out vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position, 1.); }`;
const tri = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const u = <T>(value: T) => ({ value });

export class Pass {
  scene = new Scene(); mat: RawShaderMaterial; static cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  constructor(frag: string, uniforms: Uniforms, common = false) {
    this.mat = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VERT, fragmentShader: (common ? GLSL : 'precision highp float;\n') + 'in vec2 vUv;\n' + frag, uniforms: common ? { ...U, ...uniforms } : uniforms, depthTest: false, depthWrite: false, blending: NoBlending });
    const m = new Mesh(tri, this.mat); m.frustumCulled = false; this.scene.add(m);
  }
  draw(r: WebGLRenderer, to: WebGLRenderTarget | null) { r.setRenderTarget(to); r.render(this.scene, Pass.cam); }
}
const rt = (w: number, h: number, count = 1, near = false) => new WebGLRenderTarget(w, h, { type: HalfFloatType, format: RGBAFormat, minFilter: near ? NearestFilter : LinearFilter, magFilter: near ? NearestFilter : LinearFilter, depthBuffer: false, count, generateMipmaps: false });

export type Tier = 0 | 1 | 2;
/** Pixels drawn, clouds at 1/n, cloud steps, samples per pixel. */
const TIERS = [{ px: 1.0e6, div: 4, steps: 30, msaa: 2 }, { px: 1.75e6, div: 3, steps: 40, msaa: 4 }, { px: 3.4e6, div: 3.5, steps: 48, msaa: 4 }] as const;

export class Pipeline {
  /** Solid things; then things drawn through the air, which reckon the air for themselves. */
  scene = new Scene(); over = new Scene();
  /** Drawn between the two, able to look at what lies behind (ice). */
  thick = new Scene();
  tier: Tier = 1; scale = 1; clouds = true;
  /** Less than 1 where every point is costly and the picture soft (inside the ice). */
  heavy = 1;
  /** Whether the lamp throws shadows. */
  shadows = false;
  private main!: WebGLRenderTarget; private comp!: WebGLRenderTarget; private last!: WebGLRenderTarget; private cl: WebGLRenderTarget[] = []; private down: WebGLRenderTarget[] = []; private up: WebGLRenderTarget[] = [];
  private flip = 0; private frame = 0; private prev = new Matrix4(); w = 0; h = 0; private cw = 0; private ch = 0;
  private pCloud: Pass; private pComp: Pass; private pDown: Pass; private pUp: Pass; private pGrade: Pass; private pOut: Pass; private pLast: Pass; private seen!: WebGLRenderTarget;
  fx = { uFade: u(0), uWhite: u(0), uBlur: u(0), uShake: u(new Vector2()), uTeal: u(0), uBloom: u(0.06) };
  back = { tBack: u<any>(null), tBackD: u<any>(null) };

  constructor(public r: WebGLRenderer) {
    r.toneMapping = NoToneMapping; r.outputColorSpace = LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false;
    this.pCloud = new Pass(CLOUDS, { tHist: u(null), uPrev: u(this.prev), uFrame: u(0), uKeep: u(0), uSteps: u(40), uLowRes: u(new Vector2()) }, true);
    this.pComp = new Pass(/* glsl */ `
      out vec4 o; uniform sampler2D tMain, tDepth, tCloud, tInf; uniform vec2 uLow2; uniform float uClouds;
      vec3 at(vec2 uv, float z){
        vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); vec3 P = q.xyz / q.w, d = P - uCam; float t = length(d); d /= t; if (z >= 1.) t = 60000.;
        vec3 c = textureLod(tMain, uv, 0.).rgb; if (z < 1.) c = mix(c, hazeCol(d), 1. - exp(-air(uCam, d, t)));
        if (uClouds > .5) {
          vec2 g = uv * uLow2 - .5, f = fract(g), b = (floor(g) + .5) / uLow2; vec4 s = vec4(0.); float ws = 0.;
          for (int i = 0; i < 4; i++) { vec2 e = vec2(float(i & 1), float(i >> 1)); vec4 k = textureLod(tCloud, b + e / uLow2, 0.); vec2 lm = textureLod(tInf, b + e / uLow2, 0.).rg; float lf = lm.g; if (lm.r > t * 1.4 + 6.) k = vec4(0., 0., 0., 1.); /* cloud that lies behind what is here */ float w = mix(1. - f.x, f.x, e.x) * mix(1. - f.y, f.y, e.y) / (.02 + abs(lf - t) / min(lf, t)) + 1e-5; s += k * w; ws += w; }
          s /= ws; c = c * s.a + s.rgb;
        }
        return max(c, 0.);
      }
      void main(){
        float z = textureLod(tDepth, vUv, 0.).r; vec3 c = at(vUv, z);
        // Clouds are laid on pixel by pixel: where the bird ends before them, the edge is smoothed by hand
        if (uClouds > .5) {
          const float NEAR = .995; vec2 p = 1. / uRes; float zs[8], n = step(z, NEAR); for (int i = 0; i < 8; i++) { int k = i < 4 ? i : i + 1; zs[i] = textureLod(tDepth, vUv + vec2(k % 3 - 1, k / 3 - 1) * p, 0.).r; n += step(zs[i], NEAR); }
          if (n > .5 && n < 8.5) { float w = 4. / (1. + lum(c)); vec3 s = c * w; float ws = w; for (int i = 0; i < 8; i++) { int k = i < 4 ? i : i + 1; vec2 e = vec2(k % 3 - 1, k / 3 - 1); vec3 a = at(vUv + e * p, zs[i]); w = (e.x * e.y == 0. ? 2. : 1.) / (1. + lum(a)); s += a * w; ws += w; } c = s / ws; }
        }
        o = vec4(c, 1.);
      }`, { tMain: u(null), tCloud: u(null), tInf: u(null), uLow2: u(new Vector2()), uClouds: u(1) }, true);
    this.pDown = new Pass(/* glsl */ `out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 g(vec2 e){ vec3 c = texture(t, vUv + px * e).rgb; if (first > .5) { c = min(c, vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .12; } return c; }
      void main(){ vec3 a = g(vec2(0.)) * 4. + g(vec2(-1., -1.)) + g(vec2(1., -1.)) + g(vec2(-1., 1.)) + g(vec2(1., 1.)) + (g(vec2(2., 0.)) + g(vec2(-2., 0.)) + g(vec2(0., 2.)) + g(vec2(0., -2.))) * 2.; o = vec4(a / 16., 1.); }`, { t: u(null), px: u(new Vector2()), first: u(0) });
    this.pUp = new Pass(/* glsl */ `out vec4 o; uniform sampler2D t, below; uniform vec2 px; void main(){ vec3 s = texture(below, vUv).rgb * .25; for (int i = 0; i < 8; i++) { float a = float(i) * .7854; s += texture(below, vUv + vec2(cos(a), sin(a)) * px * (i % 2 == 0 ? 1.2 : 1.7)).rgb * (i % 2 == 0 ? .125 : .0625); } o = vec4(mix(texture(t, vUv).rgb, s, .62), 1.); }`, { t: u(null), below: u(null), px: u(new Vector2()) });
    this.pGrade = new Pass(/* glsl */ `out vec4 o; uniform sampler2D t, bloom; uniform vec2 uShake; uniform float uExpo, uFade, uWhite, uBlur, uTeal, uTime, uBloom;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      // AgX (Troy Sobotka), the fitted curve by Benjamin Wrensch
      vec3 agx(vec3 v){ const mat3 A = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
        v = A * v; v = clamp((log2(max(v, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = v * v, x4 = x2 * x2; v = 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232; return v; }
      vec3 agxEnd(vec3 v){ const mat3 B = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116); return B * v; }
      void main(){ vec2 uv = vUv + uShake, q = uv - .5; vec3 c;
        if (uBlur > .002) { c = vec3(0.); float j = h(gl_FragCoord.xy); for (int i = 0; i < 8; i++) c += texture(t, q * (1. - uBlur * dot(q, q) * .5 * (float(i) + j) / 8.) + .5).rgb; c /= 8.; } else c = texture(t, uv).rgb;
        c = mix(c, texture(bloom, uv).rgb, uBloom); c *= uExpo * (1. - dot(q, q) * .62);
        c = agx(c);
        // A stronger picture than the plain curve: deeper darks, more colour, cold shade
        float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.22)) * vec3(1.05, 1.03, 1.03); c = mix(vec3(l), c, 1.32); c = mix(c, c * vec3(.84, 1., 1.1), (1. - smoothstep(.0, .5, l)) * (.35 + uTeal));
        c = agxEnd(c); c = max(c, 0.); c = mix(c, vec3(.93, .95, .98), uWhite); c *= 1. - uFade; o = vec4(c, l); }`, { t: u(null), bloom: u(null), uExpo: U.uExpo, uTime: U.uTime, ...this.fx });
    // How far away everything was, kept for the next picture
    this.pLast = new Pass(`out vec4 o; uniform sampler2D tDepth; void main(){ vec4 q = uInvVP * vec4(vec3(vUv, textureLod(tDepth, vUv, 0.).r) * 2. - 1., 1.); o = vec4((uVP * vec4(q.xyz / q.w, 1.)).w, 0., 0., 1.); }`, {}, true);
    // To the screen: enlarged with a sharp curve, edges sharpened again, a breath of grain
    this.pOut = new Pass(/* glsl */ `out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float uTime, uSharp;
      vec3 cat(vec2 uv){ vec2 p = uv / px - .5, f = fract(p), i = floor(p) + .5; vec2 w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), s = w1 + w2, k = w2 / s;
        vec2 a = (i - 1.) * px, b = (i + k) * px, c = (i + 2.) * px; vec3 r = texture(t, vec2(b.x, b.y)).rgb * s.x * s.y + texture(t, vec2(b.x, a.y)).rgb * s.x * w0.y + texture(t, vec2(b.x, c.y)).rgb * s.x * w3.y + texture(t, vec2(a.x, b.y)).rgb * w0.x * s.y + texture(t, vec2(c.x, b.y)).rgb * w3.x * s.y; return max(r / (s.x * s.y + s.x * w0.y + s.x * w3.y + w0.x * s.y + w3.x * s.y), 0.); }
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){ vec3 e = cat(vUv), a = texture(t, vUv + vec2(px.x, 0.)).rgb, b = texture(t, vUv - vec2(px.x, 0.)).rgb, c = texture(t, vUv + vec2(0., px.y)).rgb, d = texture(t, vUv - vec2(0., px.y)).rgb;
        vec3 lo = min(min(a, b), min(c, d)), hi = max(max(a, b), max(c, d)), w = -sqrt(clamp(min(lo, 1. - hi) / max(hi, 1e-4), 0., 1.)) * uSharp; vec3 s = (e + (a + b + c + d) * w) / (1. + 4. * w); s = clamp(s, min(lo, e) - .02, max(hi, e) + .02);
        float l = dot(s, vec3(.3, .55, .15)); s = pow(max(s, 0.), vec3(1. / 1.0)); s += (h(gl_FragCoord.xy + fract(uTime * 7.) * 517.) + h(gl_FragCoord.xy + fract(uTime * 5.) * 311. + 9.) - 1.) * .012 * (1. - l * .7); o = vec4(s, 1.); }`, { t: u(null), px: u(new Vector2()), uTime: U.uTime, uSharp: u(0.16) });
  }

  setTier(t: Tier) { this.tier = t; this.w = 0; }
  /** How large a picture is drawn before it is spread over the screen. */
  get size(): [number, number] { return [this.w, this.h]; }
  resize(cssW: number, cssH: number) {
    const T = TIERS[this.tier], dpr = Math.min(devicePixelRatio || 1, 2), full = cssW * cssH * dpr * dpr, k = Math.min(1, Math.sqrt(T.px / full)) * this.scale * this.heavy;
    const o = Math.min(1, Math.sqrt(4.2e6 / full)), cw = Math.round(cssW * dpr * o), ch = Math.round(cssH * dpr * o), w = Math.max(320, Math.round((cssW * dpr * k) / 2) * 2), h = Math.max(200, Math.round((cssH * dpr * k) / 2) * 2);
    if (w === this.w && h === this.h && cw === this.cw && ch === this.ch) return;
    this.w = w; this.h = h; this.cw = cw; this.ch = ch; this.r.setPixelRatio(1); this.r.setSize(cw, ch, false);
    [this.main, this.comp, this.last, this.seen, ...this.cl, ...this.down, ...this.up].forEach((t) => t?.dispose());
    this.main = new WebGLRenderTarget(w, h, { type: HalfFloatType, format: RGBAFormat, samples: T.msaa, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false }); this.main.depthTexture = new DepthTexture(w, h, FloatType);
    this.comp = rt(w, h); this.last = new WebGLRenderTarget(w, h, { minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
    this.seen = rt(w >> 1, h >> 1, 1, true); UU.tLast.value = this.seen.texture;
    const lw = Math.ceil(w / T.div), lh = Math.ceil(h / T.div); this.cl = [rt(lw, lh, 2), rt(lw, lh, 2)]; for (const c of this.cl) c.textures[1].minFilter = c.textures[1].magFilter = NearestFilter; this.down = []; this.up = [];
    let a = w, b = h; for (let i = 0; i < 7; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.down.push(rt(a, b)); if (i < 6) this.up.push(rt(a, b)); }
    U.tDepth.value = this.main.depthTexture; this.back.tBack.value = this.main.texture; U.uRes.value.set(w, h); this.pCloud.mat.uniforms.uSteps.value = T.steps; this.frame = 0;
  }
  cut() { this.frame = 0; }

  render(cam: PerspectiveCamera) {
    const r = this.r; r.info.reset(); cam.updateMatrixWorld(); U.uCam.value.setFromMatrixPosition(cam.matrixWorld); U.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); U.uInvVP.value.copy(U.uVP.value).invert();
    r.setRenderTarget(this.main); r.clear(); r.render(this.scene, cam as Camera);
    if (this.shadows) { this.pLast.draw(r, this.seen); UU.uLastVP.value.copy(U.uVP.value); }
    const m = this.pComp.mat.uniforms; m.uClouds.value = this.clouds ? 1 : 0;
    if (this.clouds) {
      const now = this.cl[this.flip], old = this.cl[1 - this.flip]; this.flip = 1 - this.flip; const c = this.pCloud.mat.uniforms;
      c.tHist.value = old.textures[0]; c.uFrame.value = this.frame % 64; c.uKeep.value = this.frame < 2 ? 0 : 0.9; c.uLowRes.value.set(now.width, now.height); this.pCloud.draw(r, now); m.tCloud.value = now.textures[0]; m.tInf.value = now.textures[1]; m.uLow2.value.set(now.width, now.height);
    }
    m.tMain.value = this.main.texture; this.pComp.draw(r, this.comp);
    r.render(this.over, cam as Camera);
    let src = this.comp; this.down.forEach((d, i) => { const q = this.pDown.mat.uniforms; q.t.value = src.texture; q.px.value.set(1 / src.width, 1 / src.height); q.first.value = i ? 0 : 1; this.pDown.draw(r, d); src = d; });
    for (let i = 5; i >= 0; i--) { const q = this.pUp.mat.uniforms; q.t.value = this.down[i].texture; q.below.value = src.texture; q.px.value.set(1 / src.width, 1 / src.height); this.pUp.draw(r, this.up[i]); src = this.up[i]; }
    const g = this.pGrade.mat.uniforms; g.t.value = this.comp.texture; g.bloom.value = src.texture; this.pGrade.draw(r, this.last);
    const f = this.pOut.mat.uniforms; f.t.value = this.last.texture; f.px.value.set(1 / this.w, 1 / this.h); this.pOut.draw(r, null);
    this.prev.copy(U.uVP.value); this.frame++;
  }
}
