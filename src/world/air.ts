import { AdditiveBlending, BufferAttribute, BufferGeometry, GLSL3, Mesh, RawShaderMaterial, type Scene } from 'three';
import { GLSL } from '../gfx/common';
import { THROAT } from './plan';
import { ALL, PTS, UU } from './under';

export { THROAT };
/** Light seen in the air itself: the shaft from the crater, halos round nearby lights, the glow over the palace. */
export class Air {
  mesh: Mesh; uni = { uShaft: { value: 1 }, uPal: { value: 0 }, uHaze0: { value: 0.035 } };
  constructor(over: Scene) {
    this.mesh = new Mesh(new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending, uniforms: { ...ALL, ...this.uni }, vertexShader: 'in vec3 position; void main(){ gl_Position = vec4(position, 1.); }',
      fragmentShader: /* glsl */ `${GLSL}
      out vec4 o; uniform sampler2D tDepth; uniform sampler3D tN3; uniform vec3 uSkyC, uWarmC; uniform vec4 uPt[${PTS}]; uniform vec3 uPtC[${PTS}]; uniform float uShaft, uPal, uHaze0; uniform int uPtN;
      float er(float x){ return x / sqrt(1. + x * x * .82); }
      // Light in a soft column, added up along the line of sight
      float col(vec3 d, float D, float S){ vec2 h = uCam.xz - vec2(${THROAT.x}., ${THROAT.z}.); float k = max(length(d.xz), .02), t0 = -dot(h, d.xz) / (k * k); vec2 m = h + d.xz * t0; return exp(-dot(m, m) / (S * S)) * S / k * .886 * max(0., er(k * (D - t0) / S) - er(-k * t0 / S)); }
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; float z = textureLod(tDepth, uv, 0.).r; vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); vec3 d = q.xyz / q.w - uCam; float D = length(d); d /= D; D = min(D, 2200.); vec3 c = vec3(0.);
        // The far side of the hall fades into a little blue, so that what is near stands out against it
        { float y = uCam.y + d.y * min(D, 500.) * .5; c += uSkyC * uHaze0 * (1. - exp(-D * .0024)) * (.22 + .78 * smoothstep(-700., 700., y)); }
        if (uShaft > 0.) { vec2 h = vec2(${THROAT.x}., ${THROAT.z}.) - uCam.xz; float k = max(dot(d.xz, d.xz), 1e-4), tm = clamp(dot(h, d.xz) / k, 0., D), y = uCam.y + d.y * tm; float n = 0., j = h21(gl_FragCoord.xy); for (int i = 0; i < 5; i++) { float t = clamp(tm + (float(i) + j - 2.5) * 34., 0., D); vec3 p = uCam + d * t; n += texture(tN3, vec3(p.x * .0062, p.y * .0011 + uTime * .006, p.z * .0062)).a; } n = smoothstep(.30, .70, n * .2);
          float f = smoothstep(-650., 760., y); f *= f; c += uSkyC * uShaft * f * (col(d, D, 74.) * .00090 * (.30 + 1.15 * n) + col(d, D, 240.) * .00016); /* the sky stands only over the mouth, never in a chink of the rock */ if (z >= 1. && d.y > .1) { vec2 e = uCam.xz + d.xz * (1010. - uCam.y) / d.y - vec2(${THROAT.x}., ${THROAT.z}.); c += uSkyC * uShaft * 1.6 * smoothstep(190., 150., length(e)); } }
        for (int i = 0; i < uPtN; i++) { float g = caught(uCam, d, min(D, 900.), uPt[i].xyz); /* the light of the open gate comes from all of it, not from one point */ if (uPt[i].w > 300.) g /= 1. + g * 12.; c += uPtC[i] * g * .00055; }
        c += uWarmC * uPal * (caught(uCam, d, D, vec3(0., 120., -80.)) * .9 + caught(uCam, d, D, vec3(0., 60., 10.)) * .6);
        o = vec4(c, 1.); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1; over.add(this.mesh); void UU;
  }
}
