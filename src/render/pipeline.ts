import {
  BufferAttribute, BufferGeometry, Camera, DepthTexture, FloatType, HalfFloatType, LinearFilter, LinearSRGBColorSpace, Matrix4, Mesh, NearestFilter, NoBlending, NoToneMapping,
  OrthographicCamera, PerspectiveCamera, RawShaderMaterial, GLSL3, RGBAFormat, Scene, Vector2, WebGLRenderer, WebGLRenderTarget, type IUniform,
} from 'three';
import { GLSL_COMMON, U } from './shared';
import { CLOUD_FRAG } from './clouds.glsl';

const VERT = /* glsl */ `in vec3 position; out vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position, 1.); }`;
const tri = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));

export class Pass {
  scene = new Scene();
  mat: RawShaderMaterial;
  static cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  constructor(frag: string, uniforms: Record<string, IUniform>, common = false) {
    this.mat = new RawShaderMaterial({
      glslVersion: GLSL3, vertexShader: `precision highp float;\n${VERT}`, fragmentShader: (common ? GLSL_COMMON : 'precision highp float;\n') + frag,
      uniforms: common ? { ...U, ...uniforms } : uniforms, depthTest: false, depthWrite: false, blending: NoBlending,
    });
    const m = new Mesh(tri, this.mat); m.frustumCulled = false;
    this.scene.add(m);
  }
  draw(r: WebGLRenderer, to: WebGLRenderTarget | null) { r.setRenderTarget(to); r.render(this.scene, Pass.cam); }
}

const u = <T>(value: T) => ({ value });
const rt = (w: number, h: number, count = 1, filter: typeof LinearFilter | typeof NearestFilter = LinearFilter) =>
  new WebGLRenderTarget(w, h, { type: HalfFloatType, format: RGBAFormat, minFilter: filter, magFilter: filter, depthBuffer: false, count, generateMipmaps: false });

export type Tier = 'low' | 'mid' | 'high';
const TIERS = { low: { px: 0.8e6, div: 3, steps: 26, msaa: 0 }, mid: { px: 1.5e6, div: 2.5, steps: 34, msaa: 4 }, high: { px: 2.6e6, div: 2, steps: 44, msaa: 4 } };

export class Pipeline {
  scene = new Scene();
  /** Glowing and see-through things: drawn after the mist, which they work out for themselves. */
  over = new Scene();
  tier: Tier = 'mid';
  scale = 1;
  private main!: WebGLRenderTarget; private comp!: WebGLRenderTarget;
  private cloud: WebGLRenderTarget[] = [];
  private down: WebGLRenderTarget[] = [];
  private up: WebGLRenderTarget[] = [];
  private flip = 0; private frame = 0; private prevVP = new Matrix4();
  private w = 0; private h = 0;
  private pCloud: Pass; private pComp: Pass; private pDown: Pass; private pUp: Pass; private pFinal: Pass;
  final = { uFade: u(0), uTint: u(0), uCold: u(0), uBlur: u(0), uFlashW: u(0), uGrain: u(1) };

  constructor(public r: WebGLRenderer) {
    r.toneMapping = NoToneMapping; r.outputColorSpace = LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false;
    this.pCloud = new Pass(CLOUD_FRAG, { tHist: u(null), tHistInf: u(null), uPrevVP: u(this.prevVP), uFrame: u(0), uKeep: u(0.88), uSteps: u(40) }, true);
    this.pComp = new Pass(/* glsl */ `
      in vec2 vUv; out vec4 o;
      uniform sampler2D tMain, tDepth, tCloud, tInf; uniform mat4 uInvVP; uniform vec2 uRes, uLow;
      float dist(vec2 uv){ float z = textureLod(tDepth, uv, 0.).r; if (z >= 1.) return 6000.; vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); return distance(q.xyz / q.w, uCam); }
      void main(){
        vec3 c = textureLod(tMain, vUv, 0.).rgb;
        float d = dist(vUv);
        // The clouds were drawn small: of the four nearest take those that lie at the same depth
        vec2 g = vUv * uLow - .5, f = fract(g), b = (floor(g) + .5) / uLow, s = 1. / uLow;
        vec4 sum = vec4(0.); float ws = 0.;
        for (int i = 0; i < 4; i++) {
          vec2 e = vec2(float(i & 1), float(i >> 1)), uv = b + e * s;
          float dd = textureLod(tInf, uv, 0.).x;
          float w = mix(1. - f.x, f.x, e.x) * mix(1. - f.y, f.y, e.y) / (.0006 + abs(dd - d) / min(d, dd)) + 1e-5;
          sum += textureLod(tCloud, uv, 0.) * w; ws += w;
        }
        sum /= ws;
        // A thin dark line where near things stand before far ones, as if drawn with a brush
        if (d < 900.) {
          vec2 px = 1.15 / uRes; float m = 0.;
          m = max(max(dist(vUv + vec2(px.x, 0.)), dist(vUv - vec2(px.x, 0.))), max(dist(vUv + vec2(0., px.y)), dist(vUv - vec2(0., px.y))));
          c *= 1. - .42 * smoothstep(.03, .16, (m - d) / d) * smoothstep(900., 100., d) * smoothstep(1.2, 4., d);
        }
        o = vec4(c * sum.a + sum.rgb, 1.);
      }`, { tMain: u(null), tCloud: u(null), tInf: u(null), uLow: u(new Vector2()) }, true);
    this.pDown = new Pass(/* glsl */ `
      in vec2 vUv; out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float first;
      void main(){
        vec3 a = texture(t, vUv + px * vec2(-1., -1.)).rgb, b = texture(t, vUv + px * vec2(1., -1.)).rgb, c = texture(t, vUv + px * vec2(-1., 1.)).rgb, d = texture(t, vUv + px).rgb, e = texture(t, vUv).rgb;
        if (first > .5) { a /= 1. + max(a.r, max(a.g, a.b)) * .25; b /= 1. + max(b.r, max(b.g, b.b)) * .25; c /= 1. + max(c.r, max(c.g, c.b)) * .25; d /= 1. + max(d.r, max(d.g, d.b)) * .25; e /= 1. + max(e.r, max(e.g, e.b)) * .25; }
        vec3 s = (a + b + c + d) * .19 + e * .24;
        if (first > .5) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(.12, 1.1, l); }
        o = vec4(max(s, 0.), 1.);
      }`, { t: u(null), px: u(new Vector2()), first: u(0) });
    this.pUp = new Pass(/* glsl */ `
      in vec2 vUv; out vec4 o; uniform sampler2D t, below; uniform vec2 px;
      void main(){
        vec3 s = texture(below, vUv).rgb * .25;
        for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; s += texture(below, vUv + vec2(cos(a), sin(a)) * px * 1.4).rgb * .125; s += texture(below, vUv + vec2(cos(a + .7854), sin(a + .7854)) * px * 1.7).rgb * .0625; }
        o = vec4(texture(t, vUv).rgb + s * .92, 1.);
      }`, { t: u(null), below: u(null), px: u(new Vector2()) });
    this.pFinal = new Pass(/* glsl */ `
      in vec2 vUv; out vec4 o; uniform sampler2D t, bloom; uniform vec2 px; uniform float uFade, uTint, uCold, uBlur, uFlashW, uGrain, uExpo, uTime;
      float h1(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      // A film with a dark toe: night must stay night
      vec3 film(vec3 x){ x = max(x, 0.) * 1.25; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
      void main(){
        vec2 q = vUv - .5;
        vec3 c;
        if (uBlur > .001) { c = vec3(0.); for (int i = 0; i < 7; i++) { float k = 1. - uBlur * .09 * float(i) / 6.; c += texture(t, q * k + .5).rgb; } c /= 7.; }
        else {
          float ca = dot(q, q) * .0022;
          c = vec3(texture(t, vUv + q * ca).r, texture(t, vUv).g, texture(t, vUv - q * ca).b);
        }
        c += texture(bloom, vUv).rgb * .085;
        c *= uExpo;
        c = mix(c, vec3(dot(c, vec3(.3, .5, .2))) * vec3(.55, .8, 1.25), uCold);
        c *= mix(1., 1. - dot(q, q) * 1.15, .8);
        c = film(c);
        float l = dot(c, vec3(.3, .55, .15));
        // Cold shadows, warm lights
        c = mix(c, c * vec3(.9, .98, 1.12), (1. - smoothstep(0., .4, l)) * .55);
        c = mix(vec3(l), c, 1.1);
        c = pow(c, vec3(1. / 2.2));
        c += (h1(gl_FragCoord.xy + fract(uTime) * 619.) - .5) * .022 * uGrain * (1. - l * .6);
        c = mix(c, vec3(1.), uFlashW);
        c *= 1. - uFade;
        o = vec4(c, 1.);
      }`, { t: u(null), bloom: u(null), px: u(new Vector2()), uExpo: U.uExpo, uTime: U.uTime, ...this.final });
  }

  setTier(t: Tier) { this.tier = t; this.w = 0; }

  resize(cssW: number, cssH: number) {
    const T = TIERS[this.tier], dpr = Math.min(devicePixelRatio || 1, 2);
    const full = cssW * cssH * dpr * dpr, k = Math.min(1, Math.sqrt(T.px / full)) * this.scale;
    const w = Math.max(320, Math.round((cssW * dpr * k) / 2) * 2), h = Math.max(200, Math.round((cssH * dpr * k) / 2) * 2);
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.r.setPixelRatio(1); this.r.setSize(w, h, false);
    [this.main, this.comp, ...this.cloud, ...this.down, ...this.up].forEach((t) => t?.dispose());
    this.main = new WebGLRenderTarget(w, h, { type: HalfFloatType, format: RGBAFormat, samples: T.msaa, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: true, generateMipmaps: false });
    this.main.depthTexture = new DepthTexture(w, h, FloatType);
    this.comp = rt(w, h);
    const lw = Math.round(w / T.div), lh = Math.round(h / T.div);
    this.cloud = [rt(lw, lh, 2), rt(lw, lh, 2)];
    for (const c of this.cloud) c.textures[1].minFilter = c.textures[1].magFilter = NearestFilter;
    this.down = []; this.up = [];
    let a = w, b = h;
    for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.down.push(rt(a, b)); if (i < 5) this.up.push(rt(a, b)); }
    U.tDepth.value = this.main.depthTexture; U.uRes.value.set(w, h);
    this.pCloud.mat.uniforms.uSteps.value = T.steps;
    this.frame = 0;
  }
  get size() { return [this.w, this.h] as const; }

  render(cam: PerspectiveCamera) {
    const r = this.r;
    r.info.reset();
    cam.updateMatrixWorld();
    U.uCam.value.setFromMatrixPosition(cam.matrixWorld);
    U.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    U.uInvVP.value.copy(U.uVP.value).invert();
    r.setRenderTarget(this.main); r.clear();
    r.render(this.scene, cam as Camera);
    const now = this.cloud[this.flip], old = this.cloud[1 - this.flip];
    this.flip = 1 - this.flip;
    const c = this.pCloud.mat.uniforms;
    c.tHist.value = old.textures[0]; c.tHistInf.value = old.textures[1]; c.uFrame.value = this.frame % 64; c.uKeep.value = this.frame < 2 ? 0 : 0.88;
    this.pCloud.draw(r, now);
    const m = this.pComp.mat.uniforms;
    m.tMain.value = this.main.texture; m.tCloud.value = now.textures[0]; m.tInf.value = now.textures[1]; m.uLow.value.set(now.width, now.height);
    this.pComp.draw(r, this.comp);
    r.render(this.over, cam as Camera);
    let src = this.comp;
    this.down.forEach((d, i) => { const q = this.pDown.mat.uniforms; q.t.value = src.texture; q.px.value.set(1 / src.width, 1 / src.height); q.first.value = i ? 0 : 1; this.pDown.draw(r, d); src = d; });
    for (let i = 4; i >= 0; i--) { const q = this.pUp.mat.uniforms; q.t.value = this.down[i].texture; q.below.value = src.texture; q.px.value.set(1 / src.width, 1 / src.height); this.pUp.draw(r, this.up[i]); src = this.up[i]; }
    const f = this.pFinal.mat.uniforms;
    f.t.value = this.comp.texture; f.bloom.value = src.texture; f.px.value.set(1 / this.w, 1 / this.h);
    this.pFinal.draw(r, null);
    this.prevVP.copy(U.uVP.value);
    this.frame++;
  }
}
