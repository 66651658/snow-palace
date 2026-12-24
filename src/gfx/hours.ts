import { Color, Vector3 } from 'three';
import { clamp, lerp, smooth } from '../core/math';
import { U } from './common';

type C = readonly [number, number, number];
interface Hour { sun: C; el: number; term: number; up: C; side: C; low: C; haze: C; glow: C; air: number; sky: number; dim: number; stars: number; expo: number }
/** Gold, rose, the last light on the peaks, blue, night. */
const HOURS: [number, Hour][] = [
  [0, { sun: [11, 5.2, 1.9], el: 0.115, term: -9999, up: [0.23, 0.31, 0.56], side: [0.34, 0.19, 0.12], low: [0.2, 0.15, 0.18], haze: [0.5, 0.42, 0.56], glow: [3.2, 1.5, 0.5], air: 0.000034, sky: 0, dim: 0.92, stars: 0, expo: 0.62 }],
  [0.5, { sun: [9.5, 3.3, 1.0], el: 0.07, term: 300, up: [0.19, 0.24, 0.47], side: [0.3, 0.12, 0.1], low: [0.15, 0.11, 0.17], haze: [0.42, 0.28, 0.42], glow: [2.8, 0.95, 0.36], air: 0.00004, sky: 0.2, dim: 0.74, stars: 0, expo: 0.62 }],
  [0.78, { sun: [8, 2.0, 0.75], el: 0.045, term: 1900, up: [0.2, 0.25, 0.48], side: [0.2, 0.09, 0.12], low: [0.11, 0.1, 0.17], haze: [0.27, 0.21, 0.36], glow: [1.1, 0.4, 0.3], air: 0.000045, sky: 0.7, dim: 0.4, stars: 0.1, expo: 0.68 }],
  [1, { sun: [6, 1.2, 0.6], el: 0.03, term: 4200, up: [0.075, 0.105, 0.2], side: [0.04, 0.03, 0.05], low: [0.035, 0.042, 0.075], haze: [0.07, 0.085, 0.16], glow: [0.2, 0.12, 0.14], air: 0.00005, sky: 1, dim: 0.12, stars: 0.7, expo: 0.85 }],
  // A moment with no light of its own; then the moon
  [1.12, { sun: [0, 0, 0], el: 0.03, term: 5200, up: [0.034, 0.05, 0.1], side: [0.01, 0.01, 0.02], low: [0.014, 0.018, 0.034], haze: [0.026, 0.036, 0.075], glow: [0, 0, 0], air: 0.00005, sky: 1, dim: 0.05, stars: 1.2, expo: 1.05 }],
  [1.121, { sun: [0, 0, 0], el: 0.42, term: -9999, up: [0.034, 0.05, 0.1], side: [0.01, 0.01, 0.02], low: [0.014, 0.018, 0.034], haze: [0.026, 0.036, 0.075], glow: [0, 0, 0], air: 0.00005, sky: 1, dim: 0.05, stars: 1.2, expo: 1.05 }],
  [1.35, { sun: [0.36, 0.5, 0.78], el: 0.42, term: -9999, up: [0.030, 0.044, 0.084], side: [0.012, 0.016, 0.028], low: [0.012, 0.015, 0.026], haze: [0.022, 0.032, 0.062], glow: [0.02, 0.028, 0.045], air: 0.00006, sky: 1, dim: 0.045, stars: 1.5, expo: 1.0 }],
  [1.5, { sun: [0.36, 0.5, 0.78], el: 0.42, term: -9999, up: [0.030, 0.044, 0.084], side: [0.012, 0.016, 0.028], low: [0.012, 0.015, 0.026], haze: [0.022, 0.032, 0.062], glow: [0.02, 0.028, 0.045], air: 0.00006, sky: 1, dim: 0.045, stars: 1.5, expo: 1.0 }],
];
const set = (c: Color, a: C, b: C, k: number) => c.setRGB(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k));
const AZ = new Vector3(-0.956, 0, -0.292).normalize();

export function hour(t: number, sky: { uSky: { value: number }; uDim: { value: number }; uStars: { value: number } }) {
  let i = 0; while (i < HOURS.length - 2 && t > HOURS[i + 1][0]) i++;
  const [ta, a] = HOURS[i], [tb, b] = HOURS[i + 1], k = smooth(0, 1, clamp((t - ta) / (tb - ta)));
  set(U.uSunC.value, a.sun, b.sun, k); set(U.uUp.value, a.up, b.up, k); set(U.uSide.value, a.side, b.side, k); set(U.uLow.value, a.low, b.low, k); set(U.uHaze.value, a.haze, b.haze, k); set(U.uGlow.value, a.glow, b.glow, k);
  const e = lerp(a.el, b.el, k); U.uSunE.value = e; U.uSun.value.copy(AZ).multiplyScalar(Math.cos(e)).setY(Math.sin(e)); U.uTerm.value = a.term < -999 ? (b.term < -999 ? -9999 : lerp(-900, b.term, k)) : b.term < -999 ? a.term : lerp(a.term, b.term, k); U.uAir.value.x = lerp(a.air, b.air, k);
  sky.uSky.value = lerp(a.sky, b.sky, k); sky.uDim.value = lerp(a.dim, b.dim, k); sky.uStars.value = lerp(a.stars, b.stars, k); U.uExpo.value = lerp(a.expo, b.expo, k);
}
