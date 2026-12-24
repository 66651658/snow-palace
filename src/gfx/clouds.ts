import { GLSL3, LinearFilter, RepeatWrapping, RGBAFormat, UnsignedByteType, WebGL3DRenderTarget, type WebGLRenderer } from 'three';
import { U } from './common';
import { GULLY } from './gully';

/** The sea of clouds, walked through ray by ray at low resolution and gathered over several frames. */
export const CLOUDS = /* glsl */ `
layout(location = 0) out vec4 o; layout(location = 1) out vec4 oI;
uniform sampler2D tDepth, tHist; uniform sampler3D tN3; uniform mat4 uPrev; uniform vec2 uLowRes; uniform float uFrame, uKeep, uSteps; uniform vec4 uAva; uniform vec2 uLead; uniform sampler2D tShade;
${GULLY}
const float HI = 965., LO = 660.;
float topAt(vec2 p){ p += uTime * vec2(2.4, 1.1); float a = texture(tN3, vec3(p.x * .000105, .37, p.y * .000105)).r, b = texture(tN3, vec3(p.x * .00041, .71, p.y * .00041)).r; float H = 712. + 150. * a + 90. * (b - .35);
  // Beyond the saddle the clouds lie deeper, so that the gully is open to the eye
  p -= uTime * vec2(2.4, 1.1); if (p.y < -1340. && p.y > -4400.) { float t = -1400. - p.y; H = mix(H, 270., smoothstep(-40., 240., t) * (1. - smoothstep(3., 8., abs(p.x - gx(p.y)) / gw(p.y))) * (1. - smoothstep(1900., 2900., t))); } return H; }
float dens(vec3 p, float H, bool fine, float far){
  float h = (H - p.y) / 62.; if (h < -1.3) return 0.;
  vec3 w = p + vec3(uTime * 2.4, -uTime * 1.2, uTime * 1.1); float n = texture(tN3, w * vec3(.0026, .0034, .0026)).r; if (far > 0.) n = mix(n, mix(texture(tN3, w * vec3(.00083, .0011, .00083)).r * .8 + .1, .52, smoothstep(.55, 1., far)), smoothstep(0., .5, far)); float d = h + (n - .52) * 3.1; if (d <= 0.) return 0.; d = min(d, 1.);
  if (fine) { vec4 m = texture(tN3, w * .0113); d -= (m.g * .62 + m.b * .38) * .62 * (1. - d * .75); }
  return max(d, 0.);
}
// The slide: a wall of powder that rolls down the gully. uAva: front, how much of it there is, how far it moved since the last picture, how far it has come
float sn;
float slide(vec3 p, bool fine, out float dep){
  float s = p.z - uAva.x, w = gw(p.z) * 1.15, c = (p.x - gx(p.z)) / w, c2 = c * c, fl = gy(min(p.z, -1300.)) + 8. * c2; s += 26. * c2 - 10. + uLead.x * smoothstep(uLead.y, uLead.y + .45, abs(c) + .16 * sin(p.z * .021 + uAva.w * .01));
  float top = fl + uAva.y * (14. + 112. * (1. - exp(-max(s, 0.) / 42.)) - 26. * c2); dep = top - p.y; float d = min(dep / 13., s / 9.); if (d < -1.9) return 0.;
  vec3 q = vec3(p.x, p.y + uTime * 5., p.z + uAva.w * .62); float n = texture(tN3, q * vec3(.0085, .0095, .0085)).r, m = texture(tN3, q * .021 + .3).r; sn = n * .6 + m * .4; d += (n - .5) * 3.4 + (m - .5) * 1.5; if (d <= 0.) return 0.; d = min(d, 1.);
  if (fine) { vec4 k = texture(tN3, vec3(p.x, p.y + uTime * 9., p.z + uAva.w * .55) * .052); d -= (k.g * .6 + k.b * .4) * .75 * (1. - d * .7); }
  return max(d, 0.) * smoothstep(1.35, 1.0, abs(c)) * step(1e-3, uAva.y); }
void main(){
  float z = 0.; vec2 e = .25 / uLowRes; for (int i = 0; i < 4; i++) z = max(z, textureLod(tDepth, vUv + vec2(i & 1, i >> 1) * e * 2. - e, 0.).r);
  vec4 q = uInvVP * vec4(vUv * 2. - 1., 1., 1.); vec3 d = normalize(q.xyz / q.w - uCam); float far = 60000.;
  if (z < 1.) { q = uInvVP * vec4(vec3(vUv, z) * 2. - 1., 1.); far = distance(q.xyz / q.w, uCam); }
  float t = 0.; vec3 col = vec3(0.); float T = 1., mt = 0., mw = 0.;
  if (uCam.y > HI) t = d.y < -1e-4 ? (HI - uCam.y) / d.y : 1e9;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + uFrame * .61803399);
  float c = dot(d, uSun), ph = mix(hg(c, .72), hg(c, -.18), .55) * 4.2, ph2 = hg(c, .28) * 6.;
  float avw = 0.;
  if (uAva.y > .001) {
    float a0 = uCam.z - (uAva.x - 16. - uLead.x * 1.05), t0 = a0 > 0. ? 0. : d.z > 1e-3 ? -a0 / d.z : 1e9, t1 = min(far, t0 + 330.); t0 += j * 4.;
    for (int i = 0; i < 40; i++) { if (t0 > t1 || T < .02) break; vec3 p = uCam + d * t0; float dep, s = slide(p, t0 < 160., dep), st = 2.2 + (t0) * .028;
      if (s > .002) { float dl = distance(p, uLamp), k = s * .28, a = 1. - exp(-k * st), q0, bil = smoothstep(.34, .72, sn), up = slide(p + vec3(-6., 7., -4.), false, q0) * .55 + slide(p + vec3(-15., 17., -9.), false, q0) * .45, sh = exp(-max(dep, 0.) * .030), key = exp(-up * 2.6) * (.08 + 1.15 * bil * bil);
        vec3 S = uSunC * term(p.y + 40.) * .5 * key + ((uSide * 6. + uSunC * .10) * key + uUp * 2.4 * (.20 + .80 * key)) * (.25 + .75 * sh) + uLow * .30 * (.3 + .7 * bil) + uLampC * .20 / (dl * dl + 20.);
        col += T * a * S; mt += T * a * t0; mw += T * a; avw += T * a; T *= 1. - a; }
      else st *= 1.7; t0 += st; } }
  if (t < far && t < 42000. && T > .015) {
    t += j * (10. + t * .02); float n = uSteps; bool hop = false;
    for (float i = 0.; i < n; i++) {
      if (t > far || T < .015 || t > 45000.) break;
      vec3 p = uCam + d * t; if (p.y > HI + 1. && d.y >= 0.) break; if (p.y < LO - 460.) break;
      float H = topAt(p.xz), fr = smoothstep(1800., 26000., t), s = dens(p, H, t < 4200., fr), st = 9. + t * .016;
      if (s > .001) {
        float k = s * .030, tau = 0.; vec3 l = p; float ls = 16.;
        for (int a = 0; a < 4; a++) { l += uSun * ls; tau += dens(l, a < 2 ? H : topAt(l.xz), false, fr) * ls * .030; ls *= 2.3; }
        float dep = clamp((H - p.y) / 150. + .28, 0., 1.);
        float shd = mix(.05, 1., smoothstep(-70., 60., p.y - textureLod(tShade, (p.xz - vec2(-20480., -32000.)) / 40960., 0.).r)); vec3 S = uSunC * term(p.y) * shd * (exp(-tau) * ph + exp(-tau * .22) * .42 * ph2) * (1. - .55 * exp(-s * 5.)) * .95 + mix(uUp * .95 + uSide * .4, uLow * .6, dep * dep);
        float a = 1. - exp(-k * st); col += T * a * S; mt += T * a * t; mw += T * a; T *= 1. - a; t += st;
      } else { float gap = p.y - H - 95.; if (gap > st * .3) { t += max(st, gap * .55 / max(.14, -d.y + .12)); hop = true; } else if (hop) { t += st * (j - .5); hop = false; t += st * .5; } else t += st; }
    }
  }
  float m = mw > .001 ? mt / mw : min(far, 20000.);
  if (mw > .001) { float a = 1. - exp(-air(uCam, d, m)); col = mix(col, hazeCol(d) * (1. - T), a); }
  // Past the last step below the horizon there is only more cloud, lost in haze
  if (z >= 1. && d.y < .004 && T > .015 && uCam.y > 760.) { float k = T * smoothstep(.004, -.012, d.y); col += hazeCol(d) * k; T -= k; }
  vec4 now = vec4(col, T);
  if (uKeep > 0.) { vec3 wp = uCam + d * m; if (avw > mw * .5 && avw > 0.) wp.z += uAva.z * .62; vec4 h = uPrev * vec4(wp, 1.); vec2 uv = h.xy / h.w * .5 + .5; if (h.w > 0. && all(greaterThan(uv, vec2(0.))) && all(lessThan(uv, vec2(1.)))) { vec4 old = textureLod(tHist, uv, 0.); float df = abs(old.a - now.a); now = mix(now, old, uKeep * (1. - smoothstep(.55, 1., df) * .8)); } }
  o = now; oI = vec4(m, far, 0., 1.);
}`;

const NOISE = /* glsl */ `out vec4 o; uniform float uZ;
vec3 hh(vec3 p, float n){ p = mod(p, n); p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float wo(vec3 p, float n){ p *= n; vec3 i = floor(p), f = p - i; float m = 1.; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 g = vec3(x, y, z), r = g + hh(i + g, n) - f; m = min(m, dot(r, r)); } return 1. - sqrt(m); }
float pe(vec3 p, float n){ p *= n; vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.); float v[8]; for (int k = 0; k < 8; k++) { vec3 c = vec3(k & 1, (k >> 1) & 1, k >> 2); v[k] = dot(hh(i + c, n) * 2. - 1., f - c); } return mix(mix(mix(v[0], v[1], u.x), mix(v[2], v[3], u.x), u.y), mix(mix(v[4], v[5], u.x), mix(v[6], v[7], u.x), u.y), u.z); }
void main(){ vec3 p = vec3(vUv, uZ); float f = 0., a = 1., n = 4.; for (int i = 0; i < 5; i++) { f += a * pe(p + float(i) * .17, n); a *= .52; n *= 2.; } f = clamp(f * .72 + .5, 0., 1.);
  float w = wo(p, 5.) * .62 + wo(p, 11.) * .26 + wo(p, 23.) * .12, w2 = wo(p, 9.) * .62 + wo(p, 18.) * .26 + wo(p, 34.) * .12;
  o = vec4(clamp((f - (1. - w) * .72) / (1. - (1. - w) * .72) * 1.25, 0., 1.), 1. - w2, 1. - wo(p, 30.), f); }`;

export async function makeNoise(r: WebGLRenderer, size = 128) {
  const { Pass } = await import('./pipeline');
  const t = new WebGL3DRenderTarget(size, size, size, { format: RGBAFormat, type: UnsignedByteType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, generateMipmaps: false }); const x = t.texture; x.wrapS = x.wrapT = x.wrapR = RepeatWrapping;
  const p = new Pass(NOISE, { uZ: { value: 0 } }); for (let i = 0; i < size; i++) { p.mat.uniforms.uZ.value = (i + 0.5) / size; r.setRenderTarget(t, i); r.render(p.scene, Pass.cam); }
  r.setRenderTarget(null); U.tN3.value = x; void GLSL3;
}
