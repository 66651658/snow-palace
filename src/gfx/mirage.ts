import { CustomBlending, GLSL3, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, RawShaderMaterial, Vector3, type Scene, type Texture } from 'three';
import { GLSL, U } from './common';

/** The palace of light: a picture that stands in the evening haze, trembles, and blows away as gold dust. */
export class Mirage {
  mesh: Mesh; show = { value: 0 }; gone = { value: 0 };
  constructor(over: Scene, tex: Texture, at: Vector3, width: number) {
    const m = new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: { ...U, tM: { value: tex }, uShow: this.show, uGone: this.gone, uAt: { value: at }, uW: { value: width } },
      vertexShader: `${GLSL}\nin vec3 position; uniform vec3 uAt; uniform float uW; out vec2 vU; out vec3 vP; void main(){ vU = position.xy + .5; vec3 f = normalize(vec3(uAt.x - uCam.x, 0., uAt.z - uCam.z)), r = vec3(-f.z, 0., f.x); vP = uAt + r * position.x * uW + vec3(0., position.y * uW * .4704, 0.); gl_Position = uVP * vec4(vP, 1.); }`,
      fragmentShader: /* glsl */ `${GLSL}
      in vec2 vU; in vec3 vP; out vec4 o; uniform sampler2D tM, tDepth; uniform sampler3D tN3; uniform float uShow, uGone;
      void main(){ vec3 d = vP - uCam; float t = length(d); d /= t; float z = textureLod(tDepth, gl_FragCoord.xy / uRes, 0.).r; if (z < 1.) { vec4 q = uInvVP * vec4(vec3(gl_FragCoord.xy / uRes, z) * 2. - 1., 1.); if (distance(q.xyz / q.w, uCam) < t) discard; }
        // Air that shivers, and the wind that takes it
        vec2 u = vU; u.x += (.0016 * sin(u.y * 90. + uTime * 2.2) + .0010 * sin(u.y * 210. - uTime * 3.7)) * (1. + uGone * 5.); vec3 n3 = vec3(u * vec2(2.1, 1.) * 2.2, uTime * .02); float n = texture(tN3, n3).a, f = texture(tN3, n3 * 5.3).a; float e = n * .65 + f * .35;
        u += uGone * vec2(.10, .05) * (e - .3) * smoothstep(.0, 1., uGone); vec4 c = texture(tM, vec2(u.x, 1. - u.y)); if (any(lessThan(u, vec2(.002))) || any(greaterThan(u, vec2(.998)))) c = vec4(0.);
        vec3 col = pow(c.rgb, vec3(2.2)); float l = lum(col);
        // Banks of cloud between the terraces
        float w = texture(tN3, vec3(u.x * 3.1 + uTime * .006, u.y * 2.6, .4)).r, y = u.y, bank = smoothstep(.10, .62, w * .9 + (1. - smoothstep(.03, .26, y)) * .62 + .16 * sin(y * 34. + 1.) - y * .25);
        col = mix(col, vec3(lum(col)) * vec3(1.5, .95, .45), .35) * vec3(1.35, 1.02, .72); vec3 lit = col * 4.6 + smoothstep(.35, .9, l) * vec3(3., 1.5, .5); float edge = smoothstep(.0, .10, vU.x) * smoothstep(1., .90, vU.x);
        float a = c.a * edge * (1. - bank * .92) * smoothstep(1. - uShow * 1.35, 1.35 - uShow * 1.35, e + .35 - y * .1) * .90; float br = uGone * 1.5 - .25; float keep = smoothstep(br - .06, br + .05, e * .7 + .3 * (1. - vU.x)); float rim = keep * (1. - smoothstep(br + .05, br + .16, e * .7 + .3 * (1. - vU.x))) * step(.001, uGone);
        a *= keep; lit += rim * vec3(9., 4., 1.1); o = vec4(lit * a, a * .88); }` });
    this.mesh = new Mesh(new PlaneGeometry(1, 1), m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; over.add(this.mesh);
  }
  update() { this.mesh.visible = this.show.value > 0.001 && this.gone.value < 0.999; }
}
