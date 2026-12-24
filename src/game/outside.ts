import { Color, PerspectiveCamera, Vector3, type Texture, type WebGLRenderer } from 'three';
import type { Assets } from '../core/assets';
import type { Input } from '../core/input';
import { clamp, lerp, smooth } from '../core/math';
import { U } from '../gfx/common';
import type { Falcon } from '../gfx/falcon';
import { hour } from '../gfx/hours';
import { Mirage } from '../gfx/mirage';
import { mountains } from '../gfx/mountains';
import type { Pipeline } from '../gfx/pipeline';
import type { Drift } from '../gfx/snow';
import { height, type Field } from '../gfx/terrain';
import type { Fire } from '../world/fire';
import type { Flight } from './flight';
import type { Sound } from './sound';

const V = new Vector3(), W = new Vector3(), GOLD = new Color(1, 0.62, 0.26), FROM = new Vector3(-3000, 1075, 4000), AT = new Vector3(-6330, 1500, 780);
export const LATE = ['far.bin', 'far.webp', 'sky0.webp', 'sky1.webp', 'mirage.webp'];
/** The end: out of the mountain into the last sun. Everything that was gathered goes up, and becomes the palace above the clouds. */
export class Outside {
  land!: ReturnType<typeof mountains>; far!: Field; mirage!: Mirage; ready = false; t = 0; done = false; name = false; private H = 0.1; private lights: { a: number; r: number; up: number; to: Vector3; t0: number; d: number }[] = [];
  constructor(private r: WebGLRenderer, private pipe: Pipeline, private bird: Falcon, private drift: Drift, private fire: Fire) {}
  async load(A: Assets, own: Record<'rock' | 'rock2' | 'snow2', Texture>) {
    if (this.ready) return; const { rock, rock2, snow2 } = own;
    const [far, farM, sky0, sky1, mir] = await Promise.all([A.land('far.bin', -20480, -32000, 20), A.tex('far.webp'), A.tex('sky0.webp'), A.tex('sky1.webp'), A.tex('mirage.webp')]);
    this.far = far; this.land = mountains(this.pipe.scene, far, { farM, rock, rock2, snow2, sky0, sky1 }); this.mirage = new Mirage(this.pipe.over, mir, AT, 3500); this.show(false); this.ready = true;
  }
  ground(x: number, z: number) { return height(this.far, x, z); }
  show(on: boolean) { this.land.far.mesh.visible = this.land.sky.visible = on; this.mirage.mesh.visible = on; if (on) this.pipe.clouds = true; }
  begin(f: Flight, count: number) {
    this.t = 0; this.done = this.name = false; this.H = 0.26; this.show(true); this.pipe.shadows = false; this.pipe.heavy = 1; this.pipe.cut(); f.pos.copy(FROM); f.yaw = f.eyeYaw = Math.atan2(FROM.x - AT.x, FROM.z - AT.z) + 0.16; f.roll = 0; f.pitch = f.eyePitch = 0.02; f.speed = 60; f.base = 52; f.guide.k = 0; f.cam.dist = 4.8; f.cam.up = 1.25; f.cam.fov = 58; this.bird.hang = 0; this.bird.lampC.value.copy(U.uLampC.value); this.bird.glow = 1; const fx = this.pipe.fx; fx.uTeal.value = 0; fx.uShake.value.set(0, 0); fx.uFade.value = 0; fx.uWhite.value = 1; U.uExpo.value = 1; this.mirage.lit.value = 0; this.mirage.show.value = 0; this.fire.thin.value = 0.00012; this.lights = []; const n = Math.max(60, count) * 5, side = V.set(AT.z - FROM.z, 0, FROM.x - AT.x).normalize().clone();
    // Each has its own place in the palace; they leave in a long stream, the last ones all together
    for (let i = 0; i < n; i++) { const q = (i * 0.618034) % 1, h = (i * 0.754878) % 1, w = (q - 0.5) * 2500 * (1 - 0.55 * h); this.lights.push({ a: i * 2.39996, r: 3 + 15 * Math.sqrt((i % 41) / 41), up: 60 + 330 * ((i * 0.569840) % 1), to: AT.clone().addScaledVector(side, w).add(W.set(0, -470 + 820 * h, 0)), t0: 1.2 + 17 * (i / n) ** 0.72, d: 7.5 + 3.5 * ((i * 0.29) % 1) }); }
  }
  update(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera, snd: Sound) {
    const t0 = this.t; this.t += dt; const t = this.t, fx = this.pipe.fx, P = f.pos; if (t0 === 0) snd.dawn(); fx.uWhite.value = 1 - smooth(0.2, 3.4, t); this.H = lerp(0.26, 1.04, smooth(4, 33, t));
    const tx = AT.x - P.x, tz = AT.z - P.z, want = Math.atan2(-tx, -tz) + 0.14, off = Math.abs(Math.atan2(Math.sin(want - f.eyeYaw), Math.cos(want - f.eyeYaw))); f.guide.yaw = want; f.guide.pitch = clamp((1062 - P.y) / 200, -0.3, 0.3); f.guide.k = clamp(0.25 + 0.5 * smooth(0.35, 1.0, off) + 0.5 * smooth(1130, 1260, P.y) + 0.5 * smooth(1020, 985, P.y), 0, 0.95) * smooth(0, 1.5, t); f.glide(dt, inp.take(), inp.side, inp.fast, this.ground(P.x + f.vel.x * 0.25, P.z + f.vel.z * 0.25)); f.animate(dt, clamp((inp.fast ? 1 : 0) + Math.max(0, f.pitch - 0.12) * 1.8), 0); f.cam.dist = lerp(4.8, 8.5, smooth(6, 20, t)); f.cam.up = lerp(1.25, 1.7, smooth(6, 20, t)); f.follow(cam, dt, null, t0 === 0);
    this.mirage.show.value = smooth(4, 17, t); this.mirage.lit.value = clamp((t - 11.5) / 17); this.drift.wind.set(7, -0.8, 5); this.drift.amount.value = 0.12; this.drift.size.value = 1; snd.open(f.speed); this.name = t > 28 && t < 38; fx.uFade.value = smooth(39.5, 44, t); if (t > 45) this.done = true;
    hour(this.H, this.land); U.uLampC.value.setRGB(1, 0.62, 0.33).multiplyScalar((9 + 30 * smooth(0.75, 1.1, this.H)) * 0.8); this.bird.lampC.value.copy(U.uLampC.value).multiplyScalar(lerp(1, 0.3, smooth(0.5, 0.9, this.H))); U.uLampR.value = 90; U.uLamp.value.copy(this.bird.lamp); const F = this.fire; F.begin();
    for (const l of this.lights) { const k = (t - l.t0) / l.d; if (k <= -0.12 || k >= 1.06) continue;
      for (let i = 0; i < 7; i++) { const q = clamp(k - i * 0.0026), u = q * q * (0.35 + 0.65 * q), a = l.a + q * 5, r = l.r * (0.35 + 2.6 * q + 26 * u * (1 - u)); // round the bird first, then away in a wide arc
        V.copy(P).addScaledVector(f.vel, 0.05 * (1 - q)).lerp(l.to, u); V.x += Math.cos(a) * r; V.z += Math.sin(a) * r; V.y += Math.sin(a * 0.8 + 1) * r * 0.55 + l.up * 1.7 * u * (1 - u); const far = V.distanceTo(cam.position), lit = smooth(-0.12, 0.04, k - i * 0.0026) * (1 - smooth(0.97, 1.05, k)); if (far < 3) continue; F.put(V, (0.12 + far * 0.0040) * (1 - i * 0.10), GOLD, (i ? 14 / (i + 1) : 26) * lit * smooth(2, 7, far)); if (!i) F.put(V, 0.5 + far * 0.020, GOLD, 1.1 * lit * smooth(4, 30, far)); if (q >= 1) break; } }
    { const k = this.mirage.lit.value, b = 0.9 + 0.1 * Math.sin(t * 1.3); F.put(V.copy(AT).setY(AT.y - 60), 2600, GOLD, 0.05 * k * b); F.put(V.setY(AT.y + 330), 900, GOLD, 0.06 * k * b); }
    F.end();
  }
  draw(cam: PerspectiveCamera) { this.land.cast(this.r); this.land.far.update(cam, cam.position); this.mirage.update(); this.bird.shade(this.r); }
}
