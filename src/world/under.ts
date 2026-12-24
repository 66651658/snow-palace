import { Color, Matrix4, Vector3, Vector4, type Texture } from 'three';
import { U } from '../gfx/common';
import { LOOK, ZONES } from './plan';

export const PTS = 8;
/** What every surface inside the mountain knows besides the common things: the light that falls through the crater,
 *  the palace's own light, the few lights standing nearby, and the last picture's depths for the shadows of the lamp. */
export const UU = {
  uSkyC: { value: new Color(0.30, 0.46, 0.72) }, uWarmC: { value: new Color(0, 0, 0) },
  uPt: { value: Array.from({ length: PTS }, () => new Vector4(0, -9999, 0, 1)) }, uPtC: { value: Array.from({ length: PTS }, () => new Vector3()) },
  // Every zone: how far its fire has come from the heart (x) and, in a way, from the far end (y), how much burns without anyone (z), how brightly (w)
  uZone: { value: LOOK.map((l) => new Vector4(-99, 9999, l.base ?? 0, 1)) }, uFireC: { value: LOOK.map((l) => new Vector4(...l.c, 0)) }, uStyle: { value: LOOK.map((l) => new Vector4(...l.s)) },
  // A cry goes out as a ring: from where, how far, how strong
  uCry: { value: new Vector4(0, 0, 0, 0) }, uCryC: { value: new Color(0, 0, 0) },
  // Those who watch: from how near they turn their heads, how their eyes burn, and from how near one sees it
  uWatch: { value: new Vector4(34, 0, 60, 0) },
  tLast: { value: null as Texture | null }, uLastVP: { value: new Matrix4() }, tStuff: { value: null as Texture | null }, tAir: { value: null as Texture | null }, uAirN: { value: new Vector4(1, 1, 1, 16) }, uAirLo: { value: new Vector3() }, uPtN: { value: 0 },
};
export const ALL = { ...U, ...UU };
/** For vertex shaders: how much the fire of a zone has reached a point, by the way from its heart. */
export const WAVE = /* glsl */ `
uniform vec4 uZone[${ZONES}], uFireC[${ZONES}], uStyle[${ZONES}];
float burns(int z, float arr){ vec4 q = uZone[z]; float a = smoothstep(arr - 2., arr + 16., q.x), b = smoothstep(q.y - 2., q.y + 16., arr); float edge = exp(-sq((q.x - arr - 12.) / 16.)) + exp(-sq((arr - q.y - 12.) / 16.)); return max(q.z, max(a, b)) * q.w + .9 * edge * max(a, b); }
`;
/** The light of the fires in the air: towards where it comes from (xyz), and how much (w). */
export const AIRLIGHT = /* glsl */ `
uniform mediump sampler3D tAir; uniform vec4 uAirN; uniform vec3 uAirLo;
vec4 airlight(vec3 p){ vec4 c = textureLod(tAir, (p - uAirLo) / (uAirN.w * uAirN.xyz), 0.); return vec4(c.xyz * 2. - 1., c.w * c.w * 3.4); }
`;
/** Goes after the common part. */
export const DARK = /* glsl */ `
precision highp sampler2DArray;
uniform vec3 uSkyC, uWarmC; uniform vec4 uPt[${PTS}]; uniform vec3 uPtC[${PTS}]; uniform int uPtN; uniform sampler2D tLast; uniform mat4 uLastVP; uniform sampler2DArray tStuff;
uniform vec4 uCry; uniform vec3 uCryC;
// The ring of a cry on what it passes
vec3 cry(vec3 P, vec3 N){ if (uCryC.b <= 0.) return vec3(0.); vec3 d = P - uCry.xyz; float l = length(d), x = l - uCry.w; return uCryC * (exp(-sq(x / 2.2)) + .22 * exp(-max(0., -x) / 16.) * step(x, 0.)) * (.25 + .75 * max(0., dot(N, -d / max(l, .1)))) / (1. + l * .012); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// Whether something stands between the lamp and this point, judged by what the eye saw a moment ago
float shaded(vec3 P, vec3 N){ vec3 a = P + N * .10, d = uLamp - a; float L = length(d), s = 1.; if (L < 1.6) return 1.; float e = (L - 1.3) / L, j = ign(gl_FragCoord.xy); vec4 c0 = uLastVP * vec4(a, 1.), c1 = uLastVP * vec4(a + d * e, 1.); float hit = 0.;
  for (int i = 0; i < 14; i++) { float t = (float(i) + j) / 14.; t *= t * .4 + .6; vec4 c = mix(c0, c1, t); if (c.w < .3) break; vec2 q = c.xy / c.w * .5 + .5; if (any(lessThan(q, vec2(0.))) || any(greaterThan(q, vec2(1.)))) break; float z = textureLod(tLast, q, 0.).r, g = c.w - z, m = .06 + c.w * .012; if (g > m && g < 2.4 + L * .06) { vec3 at = mix(a, a + d * e, t), oc = uCam + (at - uCam) * (z / c.w); if (dot(oc - uLamp, oc - uLamp) > 3.4) hit += 1.; } }
  return 1. - clamp(hit * .5, 0., 1.); }
vec3 lampOn(vec3 P, vec3 N, vec3 V, float wrap, float gloss, float spec, out float f){ vec3 l = uLamp - P; float d2 = dot(l, l); f = sq(max(0., 1. - sq(d2 / (uLampR * uLampR)))) / (d2 + 26.); if (f * uLampC.r < .0004) return vec3(0.); l *= inversesqrt(d2); float nl = dot(N, l), k = max(0., (nl + wrap) / (1. + wrap)); float e = f * uLampC.r, s = k > 0. && e > .05 ? mix(1., shaded(P, N), smoothstep(.05, .14, e)) : 1.; f *= s; return uLampC * f * k; }
vec3 lampGlint(vec3 P, vec3 N, vec3 V, float gloss, float f){ return uLampC * f * pow(max(0., dot(N, normalize(normalize(uLamp - P) + V))), gloss) * (gloss + 8.) * .04; }
vec3 near8(vec3 P, vec3 N, vec3 V, float wrap, float gloss, float spec){ vec3 c = vec3(0.); for (int i = 0; i < uPtN; i++) {
#ifdef BAKED
 if (uPt[i].w < 0.) continue;
#endif
 vec3 l = uPt[i].xyz - P; float d2 = dot(l, l), r = uPt[i].w; if (d2 > r * r) continue; float f = sq(1. - sq(d2 / (r * r))) / (d2 + 2.); l *= inversesqrt(d2); float k = max(0., (dot(N, l) + wrap) / (1. + wrap)); c += uPtC[i] * f * (k + spec * pow(max(0., dot(N, normalize(l + V))), gloss) * (gloss + 8.) * .04); } return c; }
// Scanned stuff: x brightness, yz slope. Looked up from three sides
vec3 stuff(int k, vec2 uv){ vec3 c = texture(tStuff, vec3(uv, float(k))).rgb; return vec3(c.r, c.gb * 2. - 1.); }
vec3 tri(int k, vec3 p, vec3 n, out vec3 bend){ vec3 w = pow(abs(n), vec3(5.)); w = max(w / (w.x + w.y + w.z) - .02, 0.); w /= w.x + w.y + w.z; vec3 q, s = vec3(0.); bend = vec3(0.); /* a side that hardly counts is not looked up */ if (w.x > 0.) { q = stuff(k, p.zy) * w.x; s += q.x; bend += vec3(0., q.z, q.y); } if (w.y > 0.) { q = stuff(k, p.xz) * w.y; s += q.x; bend += vec3(q.y, 0., q.z); } if (w.z > 0.) { q = stuff(k, p.xy) * w.z; s += q.x; bend += vec3(q.y, q.z, 0.); } return s; }
`;
