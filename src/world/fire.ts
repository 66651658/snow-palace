import { AdditiveBlending, DynamicDrawUsage, GLSL3, InstancedBufferAttribute, InstancedBufferGeometry, BufferAttribute, Mesh, RawShaderMaterial, type Color, Vector4, type Scene, type Vector3 } from 'three';
import { GLSL, U } from '../gfx/common';

/** The water that shows lights upside down now: its middle, its height (−9999: none near), how far it reaches. */
export const POOL = { value: new Vector4(0, -9999, 0, 0) };
/** Turns a light into its image in the water. The place where the line of sight meets the water must lie open to the eye. */
export const IMAGE = /* glsl */ `uniform vec4 uPool; uniform sampler2D tDepth;
  bool image(inout vec3 p, out float at, out float how){ if (uPool.y < -9000. || p.y < uPool.y + .05 || uCam.y < uPool.y + .2) return false; float k = (uCam.y - uPool.y) / (uCam.y + p.y - 2. * uPool.y); vec3 m = vec3(p.x, 2. * uPool.y - p.y, p.z), s = mix(uCam, m, k); if (distance(s.xz, uPool.xz) > uPool.w) return false; vec4 c = uVP * vec4(s, 1.); if (c.w < .3) return false; vec2 uv = c.xy / c.w * .5 + .5; if (any(greaterThan(abs(uv - .5), vec2(.499)))) return false; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); if ((uVP * vec4(q.xyz / q.w, 1.)).w < c.w - .1) return false;
    m.x += (sin(s.x * .9 + uTime * 1.7) + sin(s.z * .53 - uTime * 1.1)) * .006 * distance(m, uCam); at = c.w; vec3 d = normalize(m - uCam); how = mix(.34, .95, pow(1. - min(1., -d.y), 3.)) * (.72 + .28 * sin(uTime * 2.3 + s.x * 1.7 + s.z)); p = m; return true; }`;

/** Small flames, embers and points of light: quads that turn towards the eye. Filled anew for every picture. */
export class Fire {
  /** How quickly the air takes the light away with distance. */
  thin = { value: 0.0011 }; mesh: Mesh; image: Mesh | null = null; n = 0; private a: Float32Array; private c: Float32Array; private A: InstancedBufferAttribute; private C: InstancedBufferAttribute; private g: InstancedBufferGeometry;
  constructor(over: Scene, private max = 900, mirror = false) {
    const g = (this.g = new InstancedBufferGeometry()); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); this.a = new Float32Array(max * 4); this.c = new Float32Array(max * 4); this.A = new InstancedBufferAttribute(this.a, 4); this.C = new InstancedBufferAttribute(this.c, 4); this.A.setUsage(DynamicDrawUsage); this.C.setUsage(DynamicDrawUsage); g.setAttribute('iA', this.A); g.setAttribute('iC', this.C);
    const make = (mir: boolean) => { const m = new Mesh(g, new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending, uniforms: { ...U, uThin: this.thin, uPool: POOL },
      vertexShader: `${GLSL}\n${mir ? IMAGE : ''}\nin vec2 position; in vec4 iA, iC; out vec2 vQ; flat out vec4 vC; flat out float vD; flat out float vS; void main(){ vec3 P = iA.xyz; float at = 0., how = 1.; ${mir ? 'if (!image(P, at, how)) { gl_Position = vec4(2., 2., 2., 1.); return; }' : ''} vec4 c = uVP * vec4(P, 1.); vQ = position; vC = iC; vS = fract(dot(iA.xyz, vec3(.13, .37, .71)) * .0 + float(gl_InstanceID) * .618); vD = ${mir ? 'at' : 'c.w'}; vC.rgb *= how; float s = abs(iA.w), k = floor(iC.w); if (c.w < .3) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float px = s * uRes.y / c.w; // never smaller than a point one can see, then dimmer instead
        float r = max(px, k > 0. ? 1.1 : 1.6); vC.rgb *= min(1., px * px / (r * r) + (k > 0. ? 0. : .12)); vec2 q = position * r / uRes${mir ? ' * vec2(1., 2.1)' : ''}; if (k < 1.) q.y += r / uRes.y * .3; gl_Position = vec4(c.xy + q * c.w, c.z, c.w); }`,
      fragmentShader: /* glsl */ `${GLSL}
      in vec2 vQ; flat in vec4 vC; flat in float vD, vS; out vec4 o; uniform sampler2D tDepth; uniform sampler3D tN3; uniform float uThin;
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); float w = (uVP * vec4(q.xyz / q.w, 1.)).w, show = smoothstep(-.8, .4, w - vD); if (show <= 0.) discard; float r2 = dot(vQ, vQ), hazy = exp(-vD * uThin); vec3 c;
        if (vC.w < 1.) { // a flame: a drop of light that never holds still, in its own halo
          vec2 p = vQ * 3.4 + vec2(0., .55); float n = texture(tN3, vec3(p.x * .22 + vS * 7., p.y * .16 - uTime * .85, vS)).r - .5; p.x += n * .9 * smoothstep(-.3, 1.2, p.y); float h = clamp((p.y + .55) / 1.9, 0., 1.), wd = .40 * pow(max(h, 1e-3), .42) * pow(1. - h, .85) * 1.7, f = smoothstep(wd, wd * .35, abs(p.x)) * step(-.55, p.y) * step(p.y, 1.35), core = smoothstep(wd * .62, wd * .1, abs(p.x)) * smoothstep(1., .1, h);
          float fl = .85 + .15 * sin(uTime * 9. + vS * 40.) * sin(uTime * 5.3 + vS * 11.); c = vC.rgb * (f * 2.2 + exp(-r2 * 26.) * .8 + exp(-r2 * 5.) * .07 * smoothstep(1., .6, r2)) * fl + vec3(1., .9, .7) * core * lum(vC.rgb) * 2.5; }
        else if (vC.w > 1.5) { float r = sqrt(r2), w = max(.05, fwidth(r) * 1.3); c = vC.rgb * (smoothstep(w, 0., abs(r - .72)) + .10 * smoothstep(1., .6, r)); }
        else { float a = exp(-r2 * 7.) + .5 * exp(-r2 * 40.); c = vC.rgb * a * smoothstep(1., .55, r2); }
        o = vec4(c * show * hazy, 1.); }` })); m.frustumCulled = false; m.renderOrder = 4; over.add(m); return m; }; this.mesh = make(false); if (mirror) this.image = make(true);
  }
  begin() { this.n = 0; }
  /** kind 0: a flame; 1: a point of light; 2: a ring. */
  put(p: Vector3, size: number, c: Color, k = 1, kind = 1) { if (this.n >= this.max) return; const i = this.n++ * 4; this.a[i] = p.x; this.a[i + 1] = p.y; this.a[i + 2] = p.z; this.a[i + 3] = size; this.c[i] = c.r * k; this.c[i + 1] = c.g * k; this.c[i + 2] = c.b * k; this.c[i + 3] = kind; }
  end() { this.g.instanceCount = this.n; this.A.clearUpdateRanges(); this.C.clearUpdateRanges(); this.A.addUpdateRange(0, this.n * 4); this.C.addUpdateRange(0, this.n * 4); this.A.needsUpdate = this.C.needsUpdate = true; this.mesh.visible = this.n > 0; if (this.image) this.image.visible = this.n > 0 && POOL.value.y > -9000; }
}
