import { AdditiveBlending, BufferAttribute, CustomBlending, GLSL3, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, OneFactor, OneMinusSrcAlphaFactor, RawShaderMaterial, Vector3, type Scene } from 'three';
import { GLSL, U } from './common';

/** Fine snow in the air round the eye. Each grain is drawn as the short path it makes while the shutter is open. */
export class Drift {
  mesh: Mesh; wind = new Vector3(6, -0.6, 2); amount = { value: 0.5 }; size = { value: 1 }; private uOff = { value: new Vector3() }; private uVel = { value: new Vector3() }; private last = new Vector3(); box = { value: 26 };
  constructor(over: Scene, n = 9000) {
    const g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); const s = new Float32Array(n * 4); let k = 9; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647); for (let i = 0; i < n * 4; i++) s[i] = r(); g.setAttribute('iS', new InstancedBufferAttribute(s, 4)); g.instanceCount = n;
    const m = new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: { ...U, uOff: this.uOff, uVel: this.uVel, uAmt: this.amount, uSize: this.size, uBox: this.box },
      vertexShader: `${GLSL}\nin vec2 position; in vec4 iS; uniform vec3 uOff, uVel; uniform float uAmt, uSize, uBox; out vec2 vQ; out vec4 vC; flat out float vD;
      void main(){ vC = vec4(0.); if (iS.w > uAmt) { gl_Position = vec4(2., 2., 2., 1.); return; } vec3 p = fract(iS.xyz + (uOff - uCam) / uBox); p = (p - .5) * uBox; float e = 1. - smoothstep(.36, .5, max(abs(p.x), max(abs(p.y), abs(p.z))) / uBox); p += .35 * sin(uTime * (1. + iS.w * 2.) + iS.yzx * 40.) ; vec3 P = uCam + p;
        vec4 a = uVP * vec4(P, 1.), b = uVP * vec4(P - uVel / 260., 1.); if (a.w < .25 || b.w < .1) { gl_Position = vec4(2., 2., 2., 1.); return; } vec2 A = a.xy / a.w * uRes * .5, B = b.xy / b.w * uRes * .5, d = A - B; float L = length(d); vec2 t = L > .01 ? d / L : vec2(1., 0.), n = vec2(-t.y, t.x);
        float s = (.003 + .006 * iS.w * iS.x * iS.x) * uSize * uRes.y / a.w; float r = max(s, .85), al = min(1., s * s / (r * r) * 2.) * min(1., 3. * r / (L + 3. * r)); L = min(L, uRes.y * .011);
        vec2 q = A - t * L * .5 + t * position.x * (L * .5 + r) + n * position.y * r; gl_Position = vec4(q / uRes * 2. * a.w, a.z, a.w); vQ = position * vec2(L * .5 + r, r) / r; vC.w = L * .5 / r; vD = length(p);
        float c = max(0., dot(normalize(p), uSun)), dl = distance(P, uLamp); vC.rgb = (uSunC * term(P.y) * (.10 + 1.1 * pow(c, 8.)) + uUp * 1.6 + uLampC * .35 / (dl * dl + 2.)) * al * e * smoothstep(1.2, 4., a.w); }`,
      fragmentShader: `${GLSL}\nin vec2 vQ; in vec4 vC; flat in float vD; out vec4 o; uniform sampler2D tDepth; void main(){ vec2 q = vQ; q.x = max(0., abs(q.x) - vC.w); float a = 1. - smoothstep(.2, 1., length(q)); vec2 uv = gl_FragCoord.xy / uRes; vec4 w = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); if (distance(w.xyz / w.w, uCam) < vD) discard; o = vec4(vC.rgb * a, a * .25 * min(1., lum(vC.rgb))); }` });
    this.mesh = new Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; over.add(this.mesh); void AdditiveBlending;
  }
  update(dt: number, cut = false) { const c = U.uCam.value; this.uOff.value.addScaledVector(this.wind, dt); if (cut || dt <= 0) this.uVel.value.copy(this.wind); else this.uVel.value.copy(this.wind).sub(c).add(this.last); if (!cut && dt > 0) { this.uVel.value.copy(c).sub(this.last).divideScalar(-dt).add(this.wind); } this.last.copy(c); this.mesh.visible = this.amount.value > 0.002; }
}
