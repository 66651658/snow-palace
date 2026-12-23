import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial } from 'three';
import { GLSL_COMMON, U } from './shared';

export function makeSky() {
  const g = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const m = new ShaderMaterial({
    uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: /* glsl */ `varying vec2 vP; void main(){ vP = position.xy; gl_Position = vec4(position.xy, 1., 1.); }`,
    fragmentShader: GLSL_COMMON + /* glsl */ `
      uniform mat4 uInvVP; varying vec2 vP;
      float ridge(float a, float k, float s){ float n = textureLod(uN3, vec3(cos(a) * k, sin(a) * k, s), 0.).r, m = textureLod(uN3, vec3(cos(a) * k * 3.7, sin(a) * k * 3.7, s + .4), 0.).r; return n * .72 + (1. - abs(m * 2. - 1.)) * .28; }
      vec3 stars(vec3 d){
        vec3 c = vec3(0.);
        for (int i = 0; i < 2; i++) {
          vec3 q = d * (i == 0 ? 150. : 320.), id = floor(q), f = fract(q) - .5;
          float h = hash13(id + float(i) * 71.);
          if (h > (i == 0 ? .987 : .972)) {
            vec3 o = vec3(hash13(id + 3.), hash13(id + 7.), hash13(id + 11.)) - .5;
            float r = length(f - o * .5), tw = .65 + .35 * sin(uTime * (1. + h * 3.) + h * 900.);
            c += mix(vec3(.7, .82, 1.), vec3(1., .86, .7), hash13(id + 19.)) * smoothstep(.17, 0., r) * (i == 0 ? 1.5 : .5) * tw;
          }
        }
        return c;
      }
      vec3 aurora(vec3 d){
        if (d.y < .02) return vec3(0.);
        vec3 c = vec3(0.); float j = hash1(gl_FragCoord.xy + fract(uTime) * 91.);
        for (int i = 0; i < 16; i++) {
          float h = (float(i) + j) / 16.;
          vec2 p = d.xz / (d.y + .13) * (1. + h * .55);
          vec2 w = vec2(textureLod(uN3, vec3(p * .10, uTime * .004), 0.).r, textureLod(uN3, vec3(p * .10 + .5, uTime * .004 + .3), 0.).r) - .5;
          float n = textureLod(uN3, vec3(p * vec2(.055, .11) + w * .34 + vec2(uTime * .0011, 0.), .22 + uTime * .0016), 0.).r;
          float b = pow(sat(1. - abs(n - .52) * 9.), 3.);
          b *= .35 + .65 * textureLod(uN3, vec3(p * 1.1 + w * 2., uTime * .02), 0.).g * 1.6;
          vec3 k = mix(vec3(.10, 1., .48), vec3(.42, .22, 1.), smoothstep(.12, .85, h));
          c += k * b * exp(-h * 2.4) * smoothstep(0., .1, h + .04);
        }
        return c / 16. * smoothstep(.02, .22, d.y) * uAurora;
      }
      void main(){
        vec4 q = uInvVP * vec4(vP, 1., 1.); vec3 d = normalize(q.xyz / q.w - uCam);
        vec3 c = skyCol(d);
        float mu = dot(d, uMoonDir);
        c += stars(d) * smoothstep(-.02, .25, d.y) * (1. - smoothstep(.975, .999, mu)) * .5;
        // The river of stars
        float band = dot(d, normalize(vec3(.72, .42, .55))); float g = exp(-band * band * 16.);
        vec3 gn = textureLod(uN3, d * 1.3, 0.).rgb, gm = textureLod(uN3, d * 4.1, 0.).rgb;
        c += vec3(.36, .46, .72) * g * sat(gn.r * 1.6 - .5) * (.35 + gm.g) * .10 * smoothstep(-.05, .3, d.y);
        c += aurora(d) * 2.6;
        // The moon
        float r = acos(clamp(mu, -1., 1.)) / .043;
        if (r < 1.3) {
          vec3 u_ = normalize(cross(vec3(0., 1., 0.), uMoonDir)), v_ = cross(uMoonDir, u_);
          vec2 s = vec2(dot(d, u_), dot(d, v_)) / .043;
          float n = textureLod(uN3, vec3(s * .16 + .3, .5), 0.).r * .7 + textureLod(uN3, vec3(s * .5, .1), 0.).g * .3;
          c = mix(c, vec3(1.0, 1.02, .98) * (1.9 - .9 * smoothstep(.45, .66, n)) * (.72 + .28 * sqrt(max(1. - r * r, 0.))), smoothstep(1.02, .97, r));
        }
        // Range behind range, each paler than the one before it
        float a = atan(d.x, -d.z), e = d.y + .006 * (uCam.y - 100.) / 120.;
        for (int i = 0; i < 4; i++) {
          float f = float(i), h = .010 + (3. - f) * .021 + (ridge(a, .55 + f * .32, f * .23 + .1) - .42) * (.24 - f * .035);
          float w = smoothstep(h + .0018, h - .0018, e);
          vec3 k = mix(skyCol(normalize(vec3(d.x, .05, d.z))) * .92, uSkyTop * .8 + uSkyLow * .16, .26 + f * .15);
          k = mix(k, k * 1.35 + uMoonCol * .016, sat((h - e) * -30. + .9) * .5);
          c = mix(c, mix(skyCol(normalize(vec3(d.x, .02, d.z))), k, smoothstep(-.05, h, e) * .85 + .1), w);
        }
        float k = exp(-uAir.x * 1500. * mix(1., .25 + .75 * exp(-max(d.y, 0.) * 5.), uAir.w));
        c = mix(uFog, c, uAir.w);
        gl_FragColor = vec4(c, 1.); // the mist is laid over this by the clouds
      }`,
  });
  const mesh = new Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = -1000;
  return mesh;
}
