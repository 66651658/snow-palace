import { Color, Matrix4, Vector3, Vector4, type Texture } from 'three';
import { U } from '../gfx/common';

export const PTS = 8;
/** What every surface inside the mountain knows besides the common things: the light that falls through the crater,
 *  the palace's own light, the few lights standing nearby, and the last picture's depths for the shadows of the lamp. */
export const UU = {
  uSkyC: { value: new Color(0.30, 0.46, 0.72) }, uWarmC: { value: new Color(0, 0, 0) },
  uPt: { value: Array.from({ length: PTS }, () => new Vector4(0, -9999, 0, 1)) }, uPtC: { value: Array.from({ length: PTS }, () => new Vector3()) },
  tLast: { value: null as Texture | null }, uLastVP: { value: new Matrix4() }, tStuff: { value: null as Texture | null }, uPtN: { value: 0 },
};
export const ALL = { ...U, ...UU };
/** Goes after the common part. */
export const DARK = /* glsl */ `
precision highp sampler2DArray;
uniform vec3 uSkyC, uWarmC; uniform vec4 uPt[${PTS}]; uniform vec3 uPtC[${PTS}]; uniform int uPtN; uniform sampler2D tLast; uniform mat4 uLastVP; uniform sampler2DArray tStuff;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// Whether something stands between the lamp and this point, judged by what the eye saw a moment ago
float shaded(vec3 P, vec3 N){ vec3 a = P + N * .10, d = uLamp - a; float L = length(d), s = 1.; if (L < 1.6) return 1.; float e = (L - 1.3) / L, j = ign(gl_FragCoord.xy); vec4 c0 = uLastVP * vec4(a, 1.), c1 = uLastVP * vec4(a + d * e, 1.); float hit = 0.;
  for (int i = 0; i < 14; i++) { float t = (float(i) + j) / 14.; t *= t * .4 + .6; vec4 c = mix(c0, c1, t); if (c.w < .3) break; vec2 q = c.xy / c.w * .5 + .5; if (any(lessThan(q, vec2(0.))) || any(greaterThan(q, vec2(1.)))) break; float z = textureLod(tLast, q, 0.).r, g = c.w - z, m = .06 + c.w * .012; if (g > m && g < 2.4 + L * .06) { vec3 at = mix(a, a + d * e, t), oc = uCam + (at - uCam) * (z / c.w); if (dot(oc - uLamp, oc - uLamp) > 3.4) hit += 1.; } }
  return 1. - clamp(hit * .5, 0., 1.); }
vec3 lampOn(vec3 P, vec3 N, vec3 V, float wrap, float gloss, float spec, out float f){ vec3 l = uLamp - P; float d2 = dot(l, l); f = sq(max(0., 1. - sq(d2 / (uLampR * uLampR)))) / (d2 + 26.); if (f * uLampC.r < .0004) return vec3(0.); l *= inversesqrt(d2); float nl = dot(N, l), k = max(0., (nl + wrap) / (1. + wrap)); float s = k > 0. && f * uLampC.r > .004 ? shaded(P, N) : 1.; f *= s; return uLampC * f * k; }
vec3 lampGlint(vec3 P, vec3 N, vec3 V, float gloss, float f){ return uLampC * f * pow(max(0., dot(N, normalize(normalize(uLamp - P) + V))), gloss) * (gloss + 8.) * .04; }
vec3 near8(vec3 P, vec3 N, vec3 V, float wrap, float gloss, float spec){ vec3 c = vec3(0.); for (int i = 0; i < uPtN; i++) { vec3 l = uPt[i].xyz - P; float d2 = dot(l, l), r = uPt[i].w; if (d2 > r * r) continue; float f = sq(1. - sq(d2 / (r * r))) / (d2 + 2.); l *= inversesqrt(d2); float k = max(0., (dot(N, l) + wrap) / (1. + wrap)); c += uPtC[i] * f * (k + spec * pow(max(0., dot(N, normalize(l + V))), gloss) * (gloss + 8.) * .04); } return c; }
// Scanned stuff: x brightness, yz slope. Looked up from three sides
vec3 stuff(int k, vec2 uv){ vec3 c = texture(tStuff, vec3(uv, float(k))).rgb; return vec3(c.r, c.gb * 2. - 1.); }
vec3 tri(int k, vec3 p, vec3 n, out vec3 bend){ vec3 w = pow(abs(n), vec3(5.)); w = max(w / (w.x + w.y + w.z) - .02, 0.); w /= w.x + w.y + w.z; vec3 q, s = vec3(0.); bend = vec3(0.); /* a side that hardly counts is not looked up */ if (w.x > 0.) { q = stuff(k, p.zy) * w.x; s += q.x; bend += vec3(0., q.z, q.y); } if (w.y > 0.) { q = stuff(k, p.xz) * w.y; s += q.x; bend += vec3(q.y, 0., q.z); } if (w.z > 0.) { q = stuff(k, p.xy) * w.z; s += q.x; bend += vec3(q.y, q.z, 0.); } return s; }
`;
