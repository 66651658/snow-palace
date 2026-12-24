import { Color, Matrix4, Texture, Vector2, Vector3, Vector4, type IUniform } from 'three';

const u = <T>(value: T): IUniform<T> => ({ value });
/** What every shader knows: the hour, the light, the air. */
export const U = {
  uTime: u(0), uCam: u(new Vector3()), uVP: u(new Matrix4()), uInvVP: u(new Matrix4()), uRes: u(new Vector2(1, 1)),
  tDepth: u<Texture | null>(null), tN3: u<Texture | null>(null), tBlue: u<Texture | null>(null),
  // Sun: direction, light, height above the horizon, and the height below which the earth's own shadow lies
  uSun: u(new Vector3(-0.956, 0.12, -0.292).normalize()), uSunC: u(new Color()), uSunE: u(0.12), uTerm: u(-9999),
  uUp: u(new Color()), uSide: u(new Color()), uLow: u(new Color()),
  // Air: thin haze over everything, and thick weather near the ground
  uHaze: u(new Color()), uGlow: u(new Color()), uAir: u(new Vector4(0.00004, 700, 900, 0)), uMist: u(new Color()), uThick: u(0),
  uLamp: u(new Vector3()), uLampC: u(new Color()), uLampR: u(60), uExpo: u(1), uAva: u(new Vector4(9999, 0, 0, 0)), uLead: u(new Vector2(0, 0.6)),
  // Ground heights near and far, for shadows on things that move
  tNear: u<Texture | null>(null), tFar: u<Texture | null>(null),
  // How high the mountains' shadow reaches over every place
  tShade: u<Texture | null>(null),
};
export type Uniforms = Record<string, IUniform>;

export const GLSL = /* glsl */ `
precision highp float; precision highp int; precision highp sampler2D; precision mediump sampler3D;
uniform float uTime, uSunE, uTerm, uThick, uLampR, uExpo; uniform vec3 uCam, uSun, uSunC, uUp, uSide, uLow, uHaze, uGlow, uMist, uLamp, uLampC; uniform vec4 uAir; uniform vec2 uRes; uniform mat4 uVP, uInvVP;
#define PI 3.14159265
float sq(float x){ return x * x; }
float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; return fract(p * (p + p)); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 h33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float hg(float c, float g){ float g2 = g * g; return (1. - g2) / (12.566 * pow(max(1. + g2 - 2. * g * c, 1e-4), 1.5)); }
// Light from the whole sky and from what lies below
vec3 amb(vec3 n){ vec2 s = normalize(uSun.xz); float up = n.y * .5 + .5; return mix(uLow, uUp, smoothstep(.0, .95, up)) + uSide * sq(max(0., dot(n.xz, s) * .5 + .5)) * (1. - .5 * abs(n.y)); }
// The earth's shadow climbs the peaks as the sun goes
float term(float y){ return smoothstep(uTerm - 60., uTerm + 160., y); }
vec3 lampAt(vec3 p, vec3 n, float wrap, out float f){ vec3 l = uLamp - p; float d2 = dot(l, l), d = sqrt(d2); f = sq(max(0., 1. - sq(d2 / (uLampR * uLampR)))) / (d2 + 1.2); return uLampC * f * max(0., (dot(n, l / d) + wrap) / (1. + wrap)); }
// How much of a point light is caught by the air between the eye and a point
float caught(vec3 o, vec3 d, float far, vec3 l){ vec3 q = o - l; float b = dot(d, q), c = dot(q, q), s = 1. / sqrt(max(c - b * b, .02)); return s * (atan((far + b) * s) - atan(b * s)); }
// Haze: exponential in height, worked out exactly along the ray
float air(vec3 o, vec3 d, float t){ float k = 1. / uAir.z, a = max(o.y - uAir.y, -300.), e = exp(-a * k), v = d.y * k; return uAir.x * e * (abs(v * t) < 1e-3 ? t : (1. - exp(-clamp(v * t, -8., 60.))) / v); }
vec3 hazeCol(vec3 d){ float c = max(0., dot(d, uSun)); return uHaze + uGlow * (pow(c, 3.) * .35 + pow(c, 24.) * .9); }
`;
