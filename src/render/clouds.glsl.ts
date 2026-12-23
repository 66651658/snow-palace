/** The cloud sea in the basin and in the crater, and the ghost mist at the bottom of the rift: a layer that is walked through at a fraction of the picture's size and held steady over time. */
export const CLOUD_FRAG = /* glsl */ `
in vec2 vUv;
layout(location = 0) out vec4 oCol;
layout(location = 1) out vec4 oInf;
uniform sampler2D tDepth, tHist, tHistInf;
uniform mat4 uInvVP, uPrevVP;
uniform float uFrame, uKeep, uSteps;
uniform sampler2D uWake; uniform vec3 uWakeAt;

vec3 world(vec2 uv, float z){ vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); return q.xyz / q.w; }
float halo(vec3 ro, vec3 rd, vec3 l, float a, float b, float soft){
  vec3 q = l - ro; float m = dot(q, rd); float h = sqrt(max(dot(q, q) - m * m, 0.) + soft);
  return (atan((b - m) / h) - atan((a - m) / h)) / h;
}
/** Top and bottom of the layer over a point. */
float cloudTop(vec2 xz, out float bot){
  vec4 n = textureLod(uN3, vec3(xz.x * .0024 + uTime * .0006, .37 + uTime * .0011, xz.y * .0024), 0.);
  float m = textureLod(uN3, vec3(xz.x * .0093 - uTime * .0014, .71, xz.y * .0093), 0.).r;
  float top;
  if (uSlab.w > .5) {
    float r = length(xz);
    float in_ = 1. - smoothstep(300., 350., r);
    top = mix(36. + (n.r - .5) * 64. + (m - .5) * 24., 184. + (n.r - .5) * 26. + (m - .5) * 13., in_);
    // Over the forest only a thin breath of it
    top -= 70. * smoothstep(800., 960., r);
    bot = mix(-64., 147., in_);
  } else { top = uSlab.y - 10. + (n.r - .5) * 26. + (m - .5) * 10.; bot = uSlab.x; }
  vec2 w = (xz - uWakeAt.xy) / uWakeAt.z; float e = max(abs(w.x), abs(w.y));
  if (e < .5) top -= texture(uWake, w + .5).r * 13. * smoothstep(.5, .42, e);
  return top;
}
float cloudDensity(vec3 p, float top, float bot){
  float d = smoothstep(top + 2., top - 12., p.y) * smoothstep(bot, bot + 9., p.y);
  if (d <= 0.) return 0.;
  vec4 n = textureLod(uN3, p * vec3(.021, .028, .021) + vec3(uTime * .0035, -uTime * .004, 0.), 0.);
  d = sat(d - (1. - d) * n.r * 1.3 - (1. - d) * (1. - n.b) * .45);
  return d * uSlab.z * mix(.1, 1., smoothstep(4., 34., distance(p, uCam)));
}
void main(){
  float z = textureLod(tDepth, vUv, 0.).r;
  vec3 wp = world(vUv, z), far = world(vUv, 1.);
  vec3 ro = uCam, rd = normalize(far - ro);
  float hit = z >= 1. ? 6000. : distance(wp, ro);
  float end = min(hit, 3400.);
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * uFrame, vec2(.06711056, .00583715))));

  float inv = abs(rd.y) < 1e-4 ? 1e4 * (rd.y < 0. ? -1. : 1.) : 1. / rd.y;
  float t1 = (uSlab.x - ro.y) * inv, t2 = (uSlab.y + 4. - ro.y) * inv;
  float in0 = max(min(t1, t2), 0.), in1 = min(max(t1, t2), end);
  if (uSlab.z <= 0.) in1 = -1.;

  vec3 S = vec3(0.); float T = 1., mean = 0., wsum = 0.;
  vec3 hz = hazeCol(rd);
  float lampMist = .26 * min(1., .0022 / max(uAir.x, .0004) + .06);
  float seg = in1 > in0 ? in0 : end;
  { float k = exp(-hazeDepth(ro, ro + rd * seg)); S += hz * (1. - k); T *= k; }

  if (in1 > in0) {
    float mu = max(dot(rd, uMoonDir), 0.);
    float ph = .55 + .5 * pow(mu, 5.) + 1.5 * pow(mu, 42.);
    float t = in0;
    vec3 ambHi = mix(uAmbUp * .9 + skyCol(normalize(vec3(uMoonDir.x, .25, uMoonDir.z))) * .5, uSlabCol, 1. - uSlab.w), ambLo = mix(uAmbDown * .5, uSlabCol * .35, 1. - uSlab.w);
    int steps = int(uSteps);
    for (int i = 0; i < steps; i++) {
      float dt = clamp(t * .05, 1.8, 60.);
      vec3 p = ro + rd * (t + dt * ign);
      float bot, top = cloudTop(p.xz, bot);
      // High above the billows there is nothing to look at
      float gap = p.y - top - 4.;
      if (gap > 0.) dt = max(dt, min(gap * .55 / max(abs(rd.y), .12), 90.));
      dt = min(dt, in1 - t);
      if (dt < .05) break;
      p = ro + rd * (t + dt * ign);
      top = gap > 0. ? cloudTop(p.xz, bot) : top;
      float hzd = hazeAt(p.y), d = cloudDensity(p, top, bot);
      float ka = exp(-(d + hzd) * dt);
      vec3 l;
      if (d > 0.) {
        float bg, up = cloudTop(p.xz + uMoonDir.xz * 26., bg);
        float lean = sat(.5 - (up - top) * .05), deep = max(top - p.y, 0.);
        l = uMoonCol * uSlab.w * exp(-deep * .12) * (.12 + .95 * lean) * ph * .5;
        l += mix(ambLo, ambHi, exp(-deep * .055)) * (.5 + .5 * lean);
        l = mix(hz, l, d / (d + hzd));
      } else l = hz;
      vec3 q = uLampPos - p; float d2 = dot(q, q);
      l += uLampCol * lampFall(d2, 60.) * lampMist;
      for (int k = 0; k < PINGS; k++) if (uPingP[k] > 0.) {
        float w = uPing[k].w - distance(p, uPing[k].xyz);
        l += vec3(1., .66, .3) * uPingP[k] * exp(-w * w / 18.) * .8;
      }
      float g = T * (1. - ka);
      S += l * g; T *= ka;
      mean += (t + dt * ign) * g; wsum += g;
      t += dt;
      if (T < .015 || t >= in1 - .01) break;
    }
    if (t < in1 - 1. && T > .015) { float k = exp(-(in1 - t) * uSlab.z * .08); S += T * (1. - k) * ambHi * .8; T *= k; }
    if (end > in1 && T > .01) {
      float k = exp(-hazeDepth(ro + rd * in1, ro + rd * end));
      S += hz * (1. - k) * T; T *= k;
    }
  }
  // Every lamp gets its own breath of light
  // In a storm the light does not carry: the glow stays close and the night stays blue
  float thick = .0018 + min(uAir.x, .0042) * .36;
  S += uLampCol * halo(ro, rd, uLampPos, 0., end, 2.) * thick;
  for (int i = 0; i < LIGHTS; i++) {
    if (uPL[i].y < -9000.) continue;
    float dl = distance(uPL[i].xyz, ro);
    S += uPC[i] * halo(ro, rd, uPL[i].xyz, 0., end, 2. + uPL[i].w * .05) * thick * .8 * exp(-hazeDepth(ro, uPL[i].xyz));
  }
  if (uFlash.w > .001) S += vec3(.5, .62, 1.) * uFlash.w * halo(ro, rd, uFlash.xyz, 0., end, 400.) * .9;

  float dist = wsum > .02 ? mix(end, mean / wsum, sat(wsum * 1.4)) : end;
  vec4 now = vec4(S, T);
  vec4 c = uPrevVP * vec4(ro + rd * min(dist, 3000.), 1.);
  vec2 pv = c.xy / c.w * .5 + .5;
  if (c.w > 0. && all(greaterThan(pv, vec2(0.))) && all(lessThan(pv, vec2(1.)))) {
    float same = 1. - smoothstep(.04, .16, abs(texture(tHistInf, pv).x - hit) / hit);
    now = mix(now, texture(tHist, pv), uKeep * same);
  }
  oCol = now;
  oInf = vec4(hit, dist, 0., 1.);
}
`;
