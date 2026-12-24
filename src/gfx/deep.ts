import { AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, GLSL3, InstancedBufferGeometry, Mesh, RawShaderMaterial, type Scene } from 'three';
import { GLSL, U } from './common';

/** A palace corner in the dark below the ice, lit only by the hole one has fallen through. */
export class Deep {
  mesh: Mesh; shaft: Mesh; uni = { uHole: { value: [0, 0] }, uGleam: { value: 1 } };
  constructor(scene: Scene, over: Scene, buf: ArrayBuffer) {
    const [n, k] = new Uint32Array(buf, 0, 2), g = new InstancedBufferGeometry(); g.instanceCount = 4; g.setAttribute('position', new BufferAttribute(new Int16Array(buf, 8, n * 4), 4)); g.setIndex(new BufferAttribute(new Uint32Array(buf, 8 + n * 8, k), 1));
    this.mesh = new Mesh(g, new RawShaderMaterial({ glslVersion: GLSL3, side: DoubleSide, uniforms: { ...U, tN3: U.tN3, ...this.uni }, vertexShader: `${GLSL}\nin vec4 position; const vec4 AT[4] = vec4[4](vec4(0.), vec4(-74., 6., -92., 1.5708), vec4(66., -34., -118., .0), vec4(-150., -30., 10., 0.)); out vec3 vP; out float vA; flat out int vC; void main(){ vP = position.xyz * ${100 / 32767}; vec4 h = AT[gl_InstanceID]; float c = cos(h.w), s = sin(h.w); vP.xz = mat2(c, s, -s, c) * vP.xz; vP += h.xyz; int w = int(position.w); vC = w / 256; vA = float(w % 256) / 255.; gl_Position = uVP * vec4(vP, 1.); }`,
      fragmentShader: /* glsl */ `${GLSL}
      in vec3 vP; in float vA; flat in int vC; out vec4 o; uniform sampler3D tN3; uniform vec2 uHole; uniform float uGleam;
      void main(){ vec3 V = uCam - vP; float D = length(V); V /= D; vec3 G = normalize(cross(dFdx(vP), dFdy(vP))); if (dot(G, V) < 0.) G = -G; vec3 a = vec3(texture(tN3, vP * .16 + vec3(.03, 0., 0.)).a, texture(tN3, vP * .16 + vec3(0., .03, 0.)).a, texture(tN3, vP * .16 + vec3(0., 0., .03)).a) - texture(tN3, vP * .16).a; vec4 t = texture(tN3, vP * .09);
        vec3 N = normalize(G - a * 2.2); vec3 alb = vC == 0 ? vec3(.13, .17, .15) : vC == 1 ? vec3(.18, .20, .17) : vC == 2 ? vec3(.10, .055, .035) : vC == 3 ? vec3(.20, .045, .03) : vC == 4 ? vec3(.10, .035, .028) : vC == 5 ? vec3(.06, .12, .13) : vC == 6 ? vec3(.10, .12, .08) : vC == 7 ? vec3(.26, .28, .29) : vC == 8 ? vec3(.115, .10, .055) : vec3(.30, .48, .58);
        float big = texture(tN3, vP * .022).a, rime = smoothstep(.50, .66, t.a * .35 + big * .55 + G.y * .26 - .07 + (vC == 7 ? .1 : 0.)); alb = mix(alb, vec3(.58, .68, .76), rime * (vC == 9 ? .3 : .9)); float drip = smoothstep(.35, .65, texture(tN3, vP * vec3(.21, .035, .21)).a);
        // The shaft of moonlight from the hole
        float r = distance(vP.xz, uHole), sh = (exp(-r * r / 330.) * (.55 + .9 * smoothstep(.35, .65, texture(tN3, vec3(vP.x * .03, uTime * .03, vP.z * .03)).a)) + .13 * exp(-r * r / 5000.)) * smoothstep(-70., 45., vP.y), bo = exp(-r * r / 1500.) * smoothstep(48., -4., vP.y) * (.25 + .75 * max(0., -N.y * .6 + .4)); vec3 L = normalize(vec3(uHole.x - vP.x, 46., uHole.y - vP.z)), cold = vec3(.30, .52, .78); float nl = max(0., dot(N, L)); float ao = vA * vA * 1.6 + vA * .3;
        vec3 c = alb * cold * (sh * nl * 3.4 * smoothstep(.0, .25, vA) + ao * (.05 + .55 * sh) + bo * (.10 + .5 * vA) * 1.1); vec3 H = normalize(L + V); float fr = .03 + .97 * pow(1. - max(dot(N, V), 0.), 5.);
        c += cold * sh * (pow(max(0., dot(N, H)), 90.) * 3.5 + pow(max(0., dot(N, H)), 14.) * .22) * (.35 + .65 * drip) * smoothstep(.0, .2, vA) + cold * fr * (.06 + .30 * sh + .35 * bo) * (.2 + vA) * (vC == 9 ? 1.8 : vC == 8 ? 1.5 : .7);
        if (vC == 9) c += cold * (sh * .30 + bo * .16) * (.3 + .7 * vA); if (vC == 8) c += cold * pow(1. - abs(dot(N, V)), 2.) * (.16 + .5 * sh + .4 * bo) * 1.1;
        c *= exp(-D * .009) * uGleam; o = vec4(c, 1.); }` })); scene.add(this.mesh);
    // The light itself, seen in the air it falls through: the integral of a soft column along the line of sight
    this.shaft = new Mesh(new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), new RawShaderMaterial({ glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending, uniforms: { ...U, ...this.uni }, vertexShader: 'in vec3 position; void main(){ gl_Position = vec4(position, 1.); }',
      fragmentShader: /* glsl */ `${GLSL}
      out vec4 o; uniform sampler2D tDepth; uniform sampler3D tN3; uniform vec2 uHole; uniform float uGleam; float er(float x){ return x / sqrt(1. + x * x * .82); }
      float col(vec3 d, float D, float S){ vec2 h = uCam.xz - uHole; float k = max(length(d.xz), .02), t0 = -dot(h, d.xz) / (k * k); vec2 m = h + d.xz * t0; return exp(-dot(m, m) / (S * S)) * S / k * .886 * max(0., er(k * (D - t0) / S) - er(-k * t0 / S)); }
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); vec3 d = q.xyz / q.w - uCam; float D = length(d); d /= D; D = min(D, 260.);
        float y = uCam.y + d.y * min(D, 60.), n = 0.; for (int i = 0; i < 4; i++) { vec3 p = uCam + d * min(D, 60.) * (float(i) + .5 + .5 * h21(gl_FragCoord.xy)) / 4.; n += texture(tN3, vec3(p.x * .021, p.y * .004 - uTime * .02, p.z * .021)).a; } n = smoothstep(.25, .75, n * .25);
        float f = smoothstep(-70., 60., y); vec3 hd = normalize(vec3(uHole.x - uCam.x, 190. - uCam.y, uHole.y - uCam.z)); vec2 hp = vec2(dot(d, normalize(vec3(hd.z, 0., -hd.x) + 1e-4)), dot(d - hd, d - hd)); float a = sqrt(hp.y), hole = (1. - smoothstep(.07, .10, a + .09 * (texture(tN3, d * 2.3).a - .5))) * step(D, 260.1) * step(259., D);
        o = vec4(vec3(.30, .52, .78) * uGleam * (f * (col(d, D, 11.) * .0062 * (.15 + 1.5 * n) + col(d, D, 40.) * .00058) + hole * 2.6 + .28 * exp(-a * 7.)), 1.); }` })); this.shaft.frustumCulled = false; this.shaft.renderOrder = 1; over.add(this.shaft); this.show(false);
  }
  show(on: boolean) { this.mesh.visible = this.shaft.visible = on; }
}
