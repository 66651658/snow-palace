import { clamp, smooth } from '../core/math';
/** The way down on the far side of the saddle: middle line, floor, half width. The same as in art/land.c. */
export const Z0 = -1400, Z1 = -3050;
export const gx = (z: number) => { const t = Z0 - z; return t < 0 ? 0 : 105 * Math.sin(t / 265) * smooth(0, 420, t) + 30 * Math.sin(t / 118 + 1) * smooth(200, 700, t); };
export const gy = (z: number) => { const t = clamp((Z0 - z) / 1650); return 934 - 610 * (t + 0.06 * Math.sin(t * 9.4)); };
export const gw = (z: number) => { const t = clamp((Z0 - z) / 1650); return 92 - 55 * smooth(0.05, 0.45, t) + 14 * Math.sin(t * 17) * smooth(0.1, 0.3, t) + 60 * smooth(0.85, 1, t); };
export const GULLY = /* glsl */ `
float gx(float z){ float t = -1400. - z; return t < 0. ? 0. : 105. * sin(t / 265.) * smoothstep(0., 420., t) + 30. * sin(t / 118. + 1.) * smoothstep(200., 700., t); }
float gy(float z){ float t = clamp((-1400. - z) / 1650., 0., 1.); return 934. - 610. * (t + .06 * sin(t * 9.4)); }
float gw(float z){ float t = clamp((-1400. - z) / 1650., 0., 1.); return 92. - 55. * smoothstep(.05, .45, t) + 14. * sin(t * 17.) * smoothstep(.1, .3, t) + 60. * smoothstep(.85, 1., t); }
`;
