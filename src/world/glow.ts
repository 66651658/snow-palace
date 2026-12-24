import { AdditiveBlending, BufferAttribute, GLSL3, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, RawShaderMaterial, type Scene, type Vector3, Vector4 } from 'three';
import { GLSL, U } from '../gfx/common';

/** Small lives that shine on the rock like stars, and go dark when a lamp comes near. */
export class Glow {
  mesh!: Mesh; /** A wave that makes them shine brighter as it passes: from where, and how far it has come. */ wake = { value: new Vector4(0, 0, 0, -999) }; private A: number[] = []; private C: number[] = [];
  add(p: Vector3, size: number, r: number, g: number, b: number) { this.A.push(p.x, p.y, p.z, size); this.C.push(r, g, b, Math.random()); }
  done(over: Scene) {
    const g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iA', new InstancedBufferAttribute(new Float32Array(this.A), 4)); g.setAttribute('iC', new InstancedBufferAttribute(new Float32Array(this.C), 4)); g.instanceCount = this.A.length / 4;
    this.mesh = new Mesh(g, new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending, uniforms: { ...U, uWake: this.wake },
      vertexShader: `${GLSL}\nin vec2 position; in vec4 iA, iC; out vec2 vQ; flat out vec3 vC; uniform sampler2D tDepth; uniform vec4 uWake; void main(){ vec4 c = uVP * vec4(iA.xyz, 1.); vQ = position; float D = c.w; vec3 l = iA.xyz - uLamp; float k = smoothstep(9., 34., length(l)) * exp(-D * .0016) * (.55 + .45 * sin(uTime * (.5 + iC.w) + iC.w * 40.)); if (c.w < .4 || k < .01 || D > 900.) { gl_Position = vec4(2., 2., 2., 1.); return; } vec2 uv = c.xy / c.w * .5 + .5; if (any(greaterThan(abs(uv - .5), vec2(.499)))) { gl_Position = vec4(2., 2., 2., 1.); return; } /* whole or not at all: a star cut by the rock it sits on looks like a scrap of paper */ vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); if ((uVP * vec4(q.xyz / q.w, 1.)).w < D - 3. - D * .012) { gl_Position = vec4(2., 2., 2., 1.); return; } float px = min(iA.w * uRes.y / c.w, uRes.y * .011), r = max(px, 1.25); float wk = uWake.w - distance(iA.xyz, uWake.xyz); vC = iC.rgb * k * (1. + (wk > 0. ? 7. * exp(-wk / 45.) + .7 : 0.)) * min(1., px * px / (r * r) + .10); gl_Position = vec4(c.xy + position * r / uRes * c.w, c.z, c.w); }`,
      fragmentShader: `${GLSL}\nin vec2 vQ; flat in vec3 vC; out vec4 o; void main(){ float r2 = dot(vQ, vQ); o = vec4(vC * (exp(-r2 * 6.) + .8 * exp(-r2 * 36.)) * smoothstep(1., .5, r2), 1.); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 3; over.add(this.mesh); this.A = this.C = [];
  }
}
