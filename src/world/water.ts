import { BufferAttribute, BufferGeometry, GLSL3, Mesh, NoBlending, RawShaderMaterial, Vector4, type Scene, type Texture } from 'three';
import { GLSL } from '../gfx/common';
import { inMoat, WATER } from './plan';
import type { Cave } from './rock';
import { ALL, PTS } from './under';

/** The black water that stands at one height in all the caves. What it shows upside down is looked for in the picture itself; the palace over the moat was drawn below it. */
export class Water {
  mesh: Mesh; private open = new Set<number>(); private lo: number[]; /** Rings on the water: x, z, how old, how strong. */
  rings = { value: Array.from({ length: 6 }, () => new Vector4(0, 0, 9, 0)) }; private next = 0;
  constructor(over: Scene, back: { value: Texture | null }, cave: Cave) {
    this.lo = cave.lo; const P: number[] = [], ix: number[] = [], C = 12, at = new Map<number, number>(), v = (i: number, k: number) => { const q = i + k * 4096; let n = at.get(q); if (n === undefined) { n = P.length / 3; at.set(q, n); P.push(cave.lo[0] + i * C, WATER, cave.lo[2] + k * C); } return n; }; const w = cave.wet; for (let n = 0; n < w.length; n += 2) { const i = w[n], k = w[n + 1]; this.open.add(i + k * 4096); const a = v(i, k), b = v(i + 1, k), c = v(i + 1, k + 1), d = v(i, k + 1); ix.push(a, d, c, a, c, b); }
    const g = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(ix);
    this.mesh = new Mesh(g, new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, side: 2, depthTest: false, depthWrite: false, blending: NoBlending, uniforms: { ...ALL, tBack: back, uRing: this.rings }, vertexShader: `${GLSL}\nin vec3 position; out vec3 vP; void main(){ vP = position; gl_Position = uVP * vec4(position, 1.); }`,
      fragmentShader: /* glsl */ `${GLSL}
      in vec3 vP; out vec4 o; uniform sampler2D tBack, tDepth; uniform sampler3D tN3; uniform vec3 uSkyC, uWarmC; uniform vec4 uPt[${PTS}], uRing[6]; uniform vec3 uPtC[${PTS}];
      float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
      // Along the mirrored line of sight until something stands in the way that the eye has in the picture
      vec4 mirror(vec3 p, vec3 r){ float j = ign(gl_FragCoord.xy + fract(uTime) * 61.), t = 1.2 + j * 1.5, last = 0.; vec2 lq = vec2(-1.); vec4 a = uVP * vec4(p, 1.), d = uVP * vec4(r, 0.);
        for (int i = 0; i < 26; i++) { vec4 c = a + d * t; if (c.w < .3) break; vec2 q = c.xy / c.w * .5 + .5; if (q.x < 0. || q.x > 1. || q.y > 1. || q.y < 0.) { if (q.y < 0.) break; vec2 u = clamp(q, .004, .996) - (step(.5, q) * 2. - 1.) * vec2(.03, .04) * vec2(fract(j * 7.3), fract(j * 13.7)); return vec4(textureLod(tBack, u, 0.).rgb, .7); } float z = textureLod(tDepth, q, 0.).r; vec4 e = uInvVP * vec4(vec3(q, z) * 2. - 1., 1.); float w = (uVP * vec4(e.xyz / e.w, 1.)).w; if (z < 1. && w < c.w - .02 && w > c.w - 5. - t * .22) { float lo = last, hi = t; for (int k = 0; k < 4; k++) { float m = (lo + hi) * .5; vec4 f = a + d * m; vec2 u = f.xy / f.w * .5 + .5; vec4 g = uInvVP * vec4(vec3(u, textureLod(tDepth, u, 0.).r) * 2. - 1., 1.); if ((uVP * vec4(g.xyz / g.w, 1.)).w < f.w) { hi = m; q = u; } else lo = m; } float edge = .7 + .3 * smoothstep(0., .06, q.x) * smoothstep(1., .94, q.x) * smoothstep(1., .93, q.y); return vec4(textureLod(tBack, q, 0.).rgb, edge); } last = t; t *= 1.24; t += .6; lq = q; } return lq.x < 0. ? vec4(0.) : vec4(textureLod(tBack, lq, 0.).rgb, .6); }
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec3 V = uCam - vP; float D = length(V); V /= D; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); float under = distance(q.xyz / q.w, uCam) - D; if (V.y < 0. || under < -.02) discard;
        vec2 p = vP.xz; vec3 a = texture(tN3, vec3(p * .031 + uTime * vec2(.006, .004), uTime * .021)).rgb, b = texture(tN3, vec3(p * .117 - uTime * vec2(.011, .017), uTime * .043 + .5)).rgb; vec2 s = ((a.xy - .5) * .9 + (b.yz - .5) * .6); s *= smoothstep(520., 40., D);
        for (int i = 0; i < 6; i++) { if (uRing[i].w <= 0.) continue; vec2 e = p - uRing[i].xy; float l = length(e), x = l - uRing[i].z * 9.; s += e / max(l, .3) * sin(x * 2.4) * exp(-x * x * .10) * uRing[i].w * 3. / (1. + uRing[i].z * 1.3); }
        vec3 N = normalize(vec3(s.x * .10, 1., s.y * .10)); vec2 off = s * vec2(.020, .055) * min(1., 14. / D + .22); vec2 w = clamp(uv + off, .002, .998); float dz = textureLod(tDepth, w, 0.).r; vec4 e = uInvVP * vec4(vec3(w, dz) * 2. - 1., 1.); vec3 far = vec3(uSkyC * (.006 + .014 * (1. - exp(-D * .004))));
        vec3 r = textureLod(tBack, w, 0.).rgb; if (dz >= 1. || distance(e.xyz / e.w, uCam) < D) r = far; vec3 Rn = reflect(-V, normalize(vec3(s.x * .055, 1., s.y * .055))); Rn.y = max(Rn.y, .01); vec4 m = mirror(vP, normalize(Rn)); if (dz >= 1.) r = mix(r, m.rgb, m.a); else r = max(r, m.rgb * m.a);
        float nv = max(.02, dot(N, V)), f = .05 + .95 * pow(1. - nv, 4.);
        vec3 c = r * mix(.42, .95, f) + vec3(.0006, .0016, .0019) * (1. + 2. * uSkyC.b); vec3 l = uLamp - vP; float d2 = dot(l, l); vec3 H = normalize(normalize(l) + V); c += uLampC / (d2 + 26.) * (pow(max(0., dot(N, H)), 900.) * .5 + pow(max(0., dot(N, H)), 60.) * .010) * smoothstep(uLampR * uLampR, 0., d2);
        for (int i = 0; i < ${PTS}; i++) { vec3 e = uPt[i].xyz - vP; float g = dot(e, e); H = normalize(normalize(e) + V); c += uPtC[i] / (g + 6.) * pow(max(0., dot(N, H)), 260.) * .5; }
        c = mix(hazeCol(-V), c, exp(-air(uCam, -V, D))); o = vec4(c, 1.); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; over.add(this.mesh); void inMoat;
  }
  /** Whether water stands here. */
  at(x: number, z: number) { return this.open.has(Math.floor((x - this.lo[0]) / 12) + Math.floor((z - this.lo[2]) / 12) * 4096); }
  touch(x: number, z: number, k: number) { const r = this.rings.value[this.next++ % 6]; r.x = x; r.y = z; r.z = 0; r.w = k; }
  update(dt: number) { for (const r of this.rings.value) if (r.w > 0) { r.z += dt; r.w -= dt * 0.35; } }
}
