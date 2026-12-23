import { Color, Data3DTexture, LinearFilter, LinearMipmapLinearFilter, Matrix4, RGBAFormat, RepeatWrapping, Texture, UnsignedByteType, Vector2, Vector3, Vector4 } from 'three';
import { rng } from '../core/math';
import { MOON } from '../world/places';

export const LIGHTS = 10;
export const PINGS = 4;
const u = <T>(value: T) => ({ value });

/** One set of uniforms for everything that is drawn: light, weather and the rings of the bell. */
export const U = {
  uTime: u(0),
  uCam: u(new Vector3()),
  uMoonDir: u(new Vector3(...MOON)),
  uMoonCol: u(new Color(0, 0, 0)),
  uSkyTop: u(new Color(0, 0, 0)), uSkyMid: u(new Color(0, 0, 0)), uSkyLow: u(new Color(0, 0, 0)), uGlow: u(new Color(0, 0, 0)),
  uAmbUp: u(new Color(0, 0, 0)), uAmbDown: u(new Color(0, 0, 0)),
  uDay: u(0), uDark: u(0),
  uLampPos: u(new Vector3()), uLampCol: u(new Color(0, 0, 0)),
  uPL: u(Array.from({ length: LIGHTS }, () => new Vector4(0, -9999, 0, 1))),
  uPC: u(Array.from({ length: LIGHTS }, () => new Color(0, 0, 0))),
  uPing: u(Array.from({ length: PINGS }, () => new Vector4(0, 0, 0, -100))),
  uPingP: u(Array.from({ length: PINGS }, () => 0)),
  uFlash: u(new Vector4(0, 0, 0, 0)),
  uN3: u<Data3DTexture | null>(null),
  uWake: u<Texture | null>(null), uWakeAt: u(new Vector3(0, 0, 320)),
  /** Mist round the camera: density, height above which it thins out, how fast, share of open sky. */
  uAir: u(new Vector4(0.0012, 60, 160, 1)),
  uFog: u(new Color(0, 0, 0)),
  /** The layer that is walked through: bottom, top, thickness, 1 when it is the cloud sea. */
  uSlab: u(new Vector4(-60, 216, 0.06, 1)),
  uSlabCol: u(new Color(0, 0, 0)),
  uAurora: u(0.6), uSnow: u(1), uExpo: u(1), uGhost: u(0), uBreath: u(0),
  tDepth: u<Texture | null>(null), uRes: u(new Vector2(1, 1)), uInvVP: u(new Matrix4()), uVP: u(new Matrix4()),
};

export const GLSL_COMMON = /* glsl */ `
precision highp float;
precision highp sampler3D;
#define LIGHTS ${LIGHTS}
#define PINGS ${PINGS}
uniform float uTime, uDay, uDark, uAurora, uSnow, uGhost, uBreath;
uniform vec3 uCam, uMoonDir, uMoonCol, uSkyTop, uSkyMid, uSkyLow, uGlow, uAmbUp, uAmbDown, uLampPos, uLampCol, uFog, uSlabCol;
uniform vec4 uAir, uSlab;
uniform vec4 uPL[LIGHTS]; uniform vec3 uPC[LIGHTS];
uniform vec4 uPing[PINGS]; uniform float uPingP[PINGS];
uniform vec4 uFlash;
uniform sampler3D uN3;

float hash1(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float sat(float x){ return clamp(x, 0., 1.); }

/** The sky without what stands in it. */
vec3 skyCol(vec3 d){
  float h = d.y;
  vec3 c = mix(uSkyMid, uSkyTop, smoothstep(.04, .6, h));
  c = mix(uSkyLow, c, smoothstep(-.08, .3, h));
  float m = max(dot(d, uMoonDir), 0.);
  return c + uGlow * (pow(m, 5.) * .16 + pow(m, 30.) * .34 + pow(m, 240.) * .7);
}
float hazeAt(float y){ return uAir.x * mix(1., exp(-max(y - uAir.y, 0.) / uAir.z), uAir.w); }
float hazeDepth(vec3 a, vec3 b){
  float l = distance(a, b), s = 0.;
  for (int i = 0; i < 4; i++) s += hazeAt(mix(a.y, b.y, (float(i) + .5) / 4.));
  return s / 4. * l;
}
vec3 hazeCol(vec3 d){
  vec3 up = skyCol(normalize(vec3(d.x, max(d.y, 0.) * .5 + .03, d.z)));
  return mix(uFog, up * .8 + uFog, uAir.w);
}
/** Rough transmittance between two points, clouds included: for the glowing things that are drawn on top. */
float seeThrough(vec3 a, vec3 b){
  float t = hazeDepth(a, b), mid = (a.y + b.y) * .5, lo = min(min(a.y, b.y), mid - .5), hi = max(max(a.y, b.y), mid + .5), l = distance(a, b);
  float r = length(b.xz), top = uSlab.w > .5 ? (r < 320. ? 180. : 34.) : uSlab.y - 8., bot = uSlab.w > .5 ? (r < 320. ? 152. : -60.) : uSlab.x;
  float in_ = max(0., min(hi, top) - max(lo, bot)) / (hi - lo);
  return exp(-t - in_ * l * uSlab.z * .7);
}
float lampFall(float d2, float r){ float w = sat(1. - d2 / (r * r)); return w * w / (1. + d2 / 90.) * mix(.46, 1., sat(d2 / 110.)); }

/** What a ring of the whistle draws on whatever it passes. x: the front, y: the trail behind it. */
vec2 pingAt(vec3 p){
  vec2 o = vec2(0.);
  for (int i = 0; i < PINGS; i++) {
    if (uPingP[i] <= 0.) continue;
    float w = uPing[i].w - distance(p, uPing[i].xyz);
    o.x = max(o.x, uPingP[i] * exp(-w * w / 6.));
    o.y = max(o.y, uPingP[i] * smoothstep(0., 3., w) * exp(-max(w, 0.) / 40.));
  }
  return o;
}

/** What hangs right by the lamp takes only a part of it. */
float gLamp = 1.;
/** Moon, sky, lantern and the lamps near by. sh is the baked shadow, sky how much of the sky is seen. */
vec3 inkLight(vec3 p, vec3 n, vec3 v, vec3 alb, float ao, float sh, float sky, float wrap, float gloss){
  float nl = max((dot(n, uMoonDir) + wrap) / (1. + wrap), 0.);
  vec3 amb = mix(uAmbDown, uAmbUp, n.y * .5 + .5) * sky;
  amb += uMoonCol * .07 * max(.5 - n.y * .5, 0.) * sky;
  // Under the earth the light comes from below, off the quicksilver and the mist
  amb += uFog * mix(1.75 - 1.35 * n.y, .22 * (.6 + .4 * n.y), uAir.w);
  amb += vec3(.05, .42, .24) * uAurora * .055 * sky * (n.y * .5 + .5);
  vec3 c = alb * (amb * (.18 + .82 * ao * ao) + uMoonCol * nl * sh);
  float fr = pow(1. - max(dot(n, v), 0.), 4.);
  c += uMoonCol * fr * .16 * sh * (.25 + .75 * max(dot(-v, uMoonDir), 0.)) * (.3 + alb);
  c += uMoonCol * gloss * pow(max(dot(n, normalize(uMoonDir + v)), 0.), mix(10., 120., gloss)) * sh * .8;
  vec3 L = uLampPos - p; float d2 = dot(L, L); L *= inversesqrt(d2 + .01);
  float f = lampFall(d2, 95.) * (.35 + .65 * ao) * exp(-sqrt(d2) * min(uAir.x * 3.2, .07)) * gLamp;
  c += alb * uLampCol * f * max((dot(n, L) + .22 + wrap * .3) / (1.22 + wrap * .3), 0.);
  c += uLampCol * gloss * pow(max(dot(n, normalize(L + v)), 0.), 46.) * f * .6;
  for (int i = 0; i < LIGHTS; i++) {
    vec3 q = uPL[i].xyz - p; float e2 = dot(q, q), r = uPL[i].w;
    if (e2 > r * r) continue;
    float w = 1. - e2 / (r * r);
    q *= inversesqrt(e2 + .01);
    w = w * w / (1. + e2 * 7. / (r * r)) * (.4 + .6 * ao) * mix(.4, 1., sat(e2 / (r * r * .05)));
    c += alb * uPC[i] * w * max((dot(n, q) + .3) / 1.3, 0.);
    c += uPC[i] * gloss * pow(max(dot(n, normalize(q + v)), 0.), 40.) * w * .5;
  }
  vec3 fl = uFlash.xyz - p; float fd = dot(fl, fl);
  c += alb * vec3(.62, .74, 1.) * uFlash.w * max(dot(n, normalize(fl)) * .6 + .4, 0.) / (1. + fd / 26000.);
  return c;
}
`;

/** A 3-D noise that repeats: R billows, G fine billows, B cells, A plain. */
export function makeNoise(): Data3DTexture {
  const N = 64, out = new Uint8Array(N * N * N * 4);
  const r = rng(99);
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = r.int(i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const G = [[1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0], [1, 0, 1], [-1, 0, 1], [1, 0, -1], [-1, 0, -1], [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1]];
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const grad = (ix: number, iy: number, iz: number, x: number, y: number, z: number) => { const g = G[perm[perm[perm[ix] + iy] + iz] % 12]; return g[0] * x + g[1] * y + g[2] * z; };
  const tile = (x: number, y: number, z: number, m: number) => {
    const x0 = Math.floor(x), y0 = Math.floor(y), z0 = Math.floor(z), fx = x - x0, fy = y - y0, fz = z - z0;
    const a = x0 % m, b = y0 % m, c = z0 % m, a1 = (a + 1) % m, b1 = (b + 1) % m, c1 = (c + 1) % m;
    const U_ = fade(fx), V = fade(fy), W = fade(fz), L = (s: number, t: number, k: number) => s + (t - s) * k;
    return L(
      L(L(grad(a, b, c, fx, fy, fz), grad(a1, b, c, fx - 1, fy, fz), U_), L(grad(a, b1, c, fx, fy - 1, fz), grad(a1, b1, c, fx - 1, fy - 1, fz), U_), V),
      L(L(grad(a, b, c1, fx, fy, fz - 1), grad(a1, b, c1, fx - 1, fy, fz - 1), U_), L(grad(a, b1, c1, fx, fy - 1, fz - 1), grad(a1, b1, c1, fx - 1, fy - 1, fz - 1), U_), V), W);
  };
  const CELLS = 7, pts = new Float32Array(CELLS ** 3 * 3).map(() => r());
  const cell = (x: number, y: number, z: number) => {
    x *= CELLS; y *= CELLS; z *= CELLS;
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    let d = 9;
    for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const q = ((X + i + CELLS) % CELLS + ((Y + j + CELLS) % CELLS) * CELLS + ((Z + k + CELLS) % CELLS) * CELLS * CELLS) * 3;
      const e = (X + i + pts[q] - x) ** 2 + (Y + j + pts[q + 1] - y) ** 2 + (Z + k + pts[q + 2] - z) ** 2;
      if (e < d) d = e;
    }
    return 1 - Math.sqrt(d);
  };
  let o = 0;
  for (let k = 0; k < N; k++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i / N, y = j / N, z = k / N;
    const a = tile(x * 4, y * 4, z * 4, 4), b = tile(x * 8, y * 8, z * 8, 8), c = tile(x * 16, y * 16, z * 16, 16);
    const w = cell(x, y, z);
    out[o++] = Math.max(0, Math.min(255, (0.5 + 0.56 * a + 0.27 * b + 0.12 * c) * 255));
    out[o++] = Math.max(0, Math.min(255, (0.5 + 0.55 * b + 0.42 * c) * 255));
    out[o++] = Math.max(0, Math.min(255, w * 255));
    out[o++] = Math.max(0, Math.min(255, (0.5 + 0.8 * c) * 255));
  }
  const t = new Data3DTexture(out, N, N, N);
  t.format = RGBAFormat; t.type = UnsignedByteType;
  t.wrapS = t.wrapT = t.wrapR = RepeatWrapping;
  t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter;
  t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
