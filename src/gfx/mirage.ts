import { CustomBlending, GLSL3, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, RawShaderMaterial, Vector3, type Scene, type Texture } from 'three';
import { GLSL, U } from './common';

/** The palace above the clouds: a picture of the one under the mountain (art/mirage.js). Its body comes out of the evening haze, and window after window lights up as the lights arrive. */
export class Mirage {
  mesh: Mesh; show = { value: 0 }; lit = { value: 0 };
  constructor(over: Scene, tex: Texture, at: Vector3, width: number) {
    const m = new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: { ...U, tM: { value: tex }, uShow: this.show, uLit: this.lit, uAt: { value: at }, uW: { value: width } },
      vertexShader: `${GLSL}\nin vec3 position; uniform vec3 uAt; uniform float uW; out vec2 vU; out vec3 vP; void main(){ vU = position.xy + .5; vec3 f = normalize(vec3(uAt.x - uCam.x, 0., uAt.z - uCam.z)), r = vec3(-f.z, 0., f.x); vP = uAt + r * position.x * uW + vec3(0., position.y * uW * .511, 0.); gl_Position = uVP * vec4(vP, 1.); }`,
      fragmentShader: /* glsl */ `${GLSL}
      in vec2 vU; in vec3 vP; out vec4 o; uniform sampler2D tM, tDepth; uniform sampler3D tN3; uniform float uShow, uLit;
      void main(){ vec3 d = vP - uCam; float t = length(d); d /= t; float z = textureLod(tDepth, gl_FragCoord.xy / uRes, 0.).r; if (z < 1.) { vec4 q = uInvVP * vec4(vec3(gl_FragCoord.xy / uRes, z) * 2. - 1., 1.); if (distance(q.xyz / q.w, uCam) < t) discard; }
        vec4 c = texture(tM, vec2(vU.x, 1. - vU.y)); vec3 k = c.rgb * c.rgb * 4.; float warm = smoothstep(1.5, 3., (k.r + .004) / (k.b + .004)) * smoothstep(.10, .45, k.r);
        // Cloud drifts by before it and washes round its foot
        float n = texture(tN3, vec3(vU * vec2(2.6, 1.7) + vec2(uTime * .004, 0.), uTime * .006)).a, f = texture(tN3, vec3(vU * vec2(9., 6.) + vec2(uTime * .010, 0.), .3)).r, foot = smoothstep(.13, .36, vU.y + (n - .5) * .34 + (f - .4) * .10);
        float body = c.a * foot * smoothstep(0., 1., uShow * 1.7 - n * .7);
        // The stone takes the colour of the evening from the left, where the sun is, and cold light from above
        vec3 stone = k * (uUp * 5.2 + uLow) + k * uSunC * .42 * smoothstep(1.0, .1, vU.x) + vec3(.6, .5, .5) * uSide * (.03 + .10 * lum(k)); float on = smoothstep(0., .22, uLit * 1.25 - texture(tN3, vec3(vU * vec2(4.1, 6.3), .77)).a * 1.02);
        float a = 1. - exp(-air(uCam, d, t)); vec3 col = mix(stone, hazeCol(d), min(.55, a * .75)); col = mix(col, k * vec3(1.15, .92, .72) * (.05 + 3.4 * on), warm); col += k * vec3(1., .55, .22) * .8 * on * (1. - warm);
        float A = max(body, c.a * foot * warm * on); o = vec4(col * A, A); }` });
    this.mesh = new Mesh(new PlaneGeometry(1, 1), m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; over.add(this.mesh);
  }
  update() { this.mesh.visible = this.show.value > 0.001 || this.lit.value > 0.001; }
}
