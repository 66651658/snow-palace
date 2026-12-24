import { BufferAttribute, BufferGeometry, GLSL3, Mesh, NoBlending, RawShaderMaterial, type Scene, type Texture } from 'three';
import { GLSL } from '../gfx/common';
import { MOAT, WATER } from './plan';
import { ALL, PTS } from './under';

/** The black moat. What it shows upside down was drawn below it; here it only trembles, darkens and takes the lamps. */
export class Water {
  mesh: Mesh;
  constructor(over: Scene, back: { value: Texture | null }) {
    const P: number[] = [], ix: number[] = [], n = 64; P.push(0, WATER, MOAT.z); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; P.push(Math.sin(a) * MOAT.a * 1.27, WATER, Math.max(MOAT.end, MOAT.z + Math.cos(a) * MOAT.b * 1.27)); ix.push(0, i + 1, ((i + 1) % n) + 1); } const g = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(ix);
    this.mesh = new Mesh(g, new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, side: 2, depthTest: false, depthWrite: false, blending: NoBlending, uniforms: { ...ALL, tBack: back }, vertexShader: `${GLSL}\nin vec3 position; out vec3 vP; void main(){ vP = position; gl_Position = uVP * vec4(position, 1.); }`,
      fragmentShader: /* glsl */ `${GLSL}
      in vec3 vP; out vec4 o; uniform sampler2D tBack, tDepth; uniform sampler3D tN3; uniform vec3 uSkyC, uWarmC; uniform vec4 uPt[${PTS}]; uniform vec3 uPtC[${PTS}];
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec3 V = uCam - vP; float D = length(V); V /= D; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); if (V.y < 0. || distance(q.xyz / q.w, uCam) < D - .02) discard;
        vec2 p = vP.xz; vec3 a = texture(tN3, vec3(p * .031 + uTime * vec2(.006, .004), uTime * .021)).rgb, b = texture(tN3, vec3(p * .117 - uTime * vec2(.011, .017), uTime * .043 + .5)).rgb; vec2 s = ((a.xy - .5) * .9 + (b.yz - .5) * .6); s *= smoothstep(520., 40., D);
        vec3 N = normalize(vec3(s.x * .10, 1., s.y * .10)); vec2 off = s * vec2(.020, .055) * min(1., 14. / D + .22); vec2 w = clamp(uv + off, .002, .998); vec3 r = textureLod(tBack, w, 0.).rgb; if (textureLod(tDepth, w, 0.).r >= 1.) r = uSkyC * (.010 + .022 * (1. - exp(-D * .004))); /* the walls of the hall, which are not drawn a second time */ float nv = max(.02, dot(N, V)), f = .05 + .95 * pow(1. - nv, 4.);
        vec3 c = r * mix(.42, .95, f) + vec3(.0006, .0016, .0019) * (1. + 2. * uSkyC.b); vec3 l = uLamp - vP; float d2 = dot(l, l); vec3 H = normalize(normalize(l) + V); c += uLampC / (d2 + 26.) * (pow(max(0., dot(N, H)), 900.) * .5 + pow(max(0., dot(N, H)), 60.) * .010) * smoothstep(uLampR * uLampR, 0., d2);
        for (int i = 0; i < ${PTS}; i++) { vec3 e = uPt[i].xyz - vP; float g = dot(e, e); H = normalize(normalize(e) + V); c += uPtC[i] / (g + 6.) * pow(max(0., dot(N, H)), 260.) * .5; }
        c = mix(hazeCol(-V), c, exp(-air(uCam, -V, D))); o = vec4(c, 1.); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; over.add(this.mesh);
  }
}
