import { Color, Vector3, Vector4 } from 'three';
import { clamp, damp, lerp, smooth } from '../core/math';
import { U } from '../render/shared';
import { GATE_X, ICE, WELL_R } from '../world/places';
import { roughGround } from '../world/terrain';

export type Zone = 'snow' | 'crater' | 'ice' | 'well' | 'cavern' | 'rift' | 'gate' | 'loop' | 'cave';
interface Look { air: [number, number, number, number]; fog: [number, number, number]; slab: [number, number, number, number]; slabCol: [number, number, number]; moon: number; amb: number; aurora: number; snow: number; expo: number }

const LOOKS: Record<Zone, Look> = {
  snow: { air: [0.00072, 70, 170, 1], fog: [0, 0, 0], slab: [-64, 216, 0.06, 1], slabCol: [0, 0, 0], moon: 1, amb: 1, aurora: 0.62, snow: 0.35, expo: 1.35 },
  crater: { air: [0.0006, 190, 150, 1], fog: [0.0005, 0.0006, 0.001], slab: [-64, 216, 0.06, 1], slabCol: [0, 0, 0], moon: 1, amb: 1, aurora: 0.55, snow: 0.25, expo: 1.4 },
  ice: { air: [0.0052, 0, 100, 0], fog: [0.0016, 0.0088, 0.0125], slab: [0, 0, 0, 0], slabCol: [0, 0, 0], moon: 0, amb: 0, aurora: 0, snow: 0.05, expo: 1.5 },
  cave: { air: [0.004, 0, 100, 0], fog: [0.0068, 0.0078, 0.0095], slab: [0, 0, 0, 0], slabCol: [0, 0, 0], moon: 0, amb: 0, aurora: 0, snow: 0, expo: 1.5 },
  well: { air: [0.0034, 0, 100, 0], fog: [0.0046, 0.003, 0.0024], slab: [0, 0, 0, 0], slabCol: [0, 0, 0], moon: 0, amb: 0, aurora: 0, snow: 0, expo: 1.5 },
  cavern: { air: [0.00125, 0, 100, 0], fog: [0.0135, 0.040, 0.050], slab: [-430, -384, 0.03, 0], slabCol: [0.03, 0.058, 0.066], moon: 0, amb: 0, aurora: 0, snow: 0, expo: 1.85 },
  rift: { air: [0.0016, 0, 100, 0], fog: [0.0062, 0.0245, 0.029], slab: [-985, -900, 0.034, 0], slabCol: [0.008, 0.045, 0.046], moon: 0, amb: 0, aurora: 0, snow: 0, expo: 1.85 },
  gate: { air: [0.0013, 0, 100, 0], fog: [0.0066, 0.029, 0.036], slab: [-985, -916, 0.017, 0], slabCol: [0.006, 0.042, 0.05], moon: 0, amb: 0, aurora: 0, snow: 0, expo: 1.85 },
  loop: { air: [0.006, 0, 100, 0], fog: [0.005, 0.0022, 0.0014], slab: [0, 0, 0, 0], slabCol: [0, 0, 0], moon: 0, amb: 0, aurora: 0, snow: 0, expo: 1.5 },
};

const MOON_COL = [0.2, 0.29, 0.46], TOP = [0.0022, 0.0055, 0.0165], MID = [0.0055, 0.0165, 0.041], LOW = [0.019, 0.043, 0.079], GLOW = [0.12, 0.18, 0.28], AUP = [0.011, 0.021, 0.043], ADN = [0.004, 0.0075, 0.0135];

/** The air, the light and the mist of wherever the falcon is. */
export class Env {
  zone: Zone = 'snow';
  below = 0;
  /** 1: a storm in which one sees nothing. */
  storm = 0;
  wind = new Vector3(0.6, -0.1, 0.8);
  flakes = 0.3;
  dim = 1; eyes = 1;
  private slabIs = new Vector4(-64, 216, 0.06, 1);
  private fog = new Color(0, 0, 0);
  private air = new Vector4(0.0008, 70, 170, 1);
  forced: Zone | null = null;

  at(p: Vector3): Zone {
    if (this.forced) return this.forced;
    const r = Math.hypot(p.x, p.z);
    if (r < WELL_R + 3 && p.y < 224 && p.y > -192) return 'well';
    if (p.y > roughGround(p.x, p.z) - 14 || (r < 330 && p.y > 120)) return r < 345 && p.y < 470 ? 'crater' : 'snow';
    if (Math.hypot((p.x - ICE.x) / 220, (p.z - ICE.z) / 210) < 1 && p.y > -90) return 'ice';
    if (p.y < -640 && p.x > GATE_X - 250) return 'gate';
    if (p.y < -432) return 'rift';
    if (p.y < 20 && r < 520) return 'cavern';
    return 'cave';
  }

  update(p: Vector3, dt: number, snap = false) {
    this.zone = this.at(p);
    const L = LOOKS[this.zone], k = snap ? 1 : damp(1.5, dt), kf = snap ? 1 : damp(3, dt);
    this.below += ((L.moon ? 0 : 1) - this.below) * kf;
    const s = this.storm;
    const a = this.air;
    a.x = lerp(a.x, L.air[0] + s * 0.0165, k); a.y = lerp(a.y, L.air[1] + s * 400, k); a.z = L.air[2]; a.w = lerp(a.w, L.air[3], kf);
    U.uAir.value.copy(a);
    this.fog.r = lerp(this.fog.r, L.fog[0] + s * 0.017, k); this.fog.g = lerp(this.fog.g, L.fog[1] + s * 0.03, k); this.fog.b = lerp(this.fog.b, L.fog[2] + s * 0.05, k);
    U.uFog.value.copy(this.fog).multiplyScalar(this.dim);
    // The layer cannot be blended from one place to the other: let it thin out, then put it elsewhere
    const q = this.slabIs, same = q.w === L.slab[3] && Math.abs(q.x - L.slab[0]) < 1 && Math.abs(q.y - L.slab[1]) < 1;
    if (!same) { q.z = Math.max(0, q.z - dt * 0.12); if (q.z <= 0 || snap) q.set(L.slab[0], L.slab[1], snap ? L.slab[2] : 0.0001, L.slab[3]); } else q.z = lerp(q.z, L.slab[2] * (1 - s * 0.9), k);
    U.uSlab.value.copy(q);
    const c = U.uSlabCol.value; c.r = lerp(c.r, L.slabCol[0], k); c.g = lerp(c.g, L.slabCol[1], k); c.b = lerp(c.b, L.slabCol[2], k);
    const day = U.uDay.value, m = (1 - s * 0.72) * this.dim;
    const mix = (t: Color, n: number[], d: number[], f: number) => t.setRGB(lerp(n[0], d[0], day) * f, lerp(n[1], d[1], day) * f, lerp(n[2], d[2], day) * f);
    mix(U.uMoonCol.value, MOON_COL, [1.9, 1.05, 0.56], m); mix(U.uSkyTop.value, TOP, [0.05, 0.13, 0.3], m); mix(U.uSkyMid.value, MID, [0.3, 0.3, 0.42], m); mix(U.uSkyLow.value, LOW, [0.95, 0.45, 0.24], m);
    mix(U.uGlow.value, GLOW, [1.1, 0.6, 0.3], m); mix(U.uAmbUp.value, AUP, [0.12, 0.15, 0.24], m); mix(U.uAmbDown.value, ADN, [0.09, 0.06, 0.06], m);
    U.uAurora.value = lerp(U.uAurora.value, L.aurora * (1 - s) * (1 - day), k);
    this.flakes = lerp(this.flakes, L.snow + s * 1.4, k);
    U.uExpo.value = lerp(U.uExpo.value, L.expo * lerp(1, 0.72, day) * this.eyes, k);
    U.uSnow.value = 1;
    void clamp; void smooth;
  }
}
