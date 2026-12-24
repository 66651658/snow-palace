import { Color, PerspectiveCamera, Vector3 } from 'three';
import type { Assets } from '../core/assets';
import type { Input } from '../core/input';
import { clamp, damp, lerp, smooth } from '../core/math';
import { U } from '../gfx/common';
import { block, CHILD, floorY, Ice, midX } from '../gfx/ice';
import { Deep } from '../gfx/deep';
import type { Pipeline } from '../gfx/pipeline';
import type { Flight } from './flight';
import type { Outside } from './outside';
import type { Sound } from './sound';

export type Beat = 'wake' | 'cleft' | 'hall' | 'dark' | 'break' | 'fall';
const POWDER = new Color(0.30, 0.34, 0.40), W = new Vector3(), HOLD = -178;
/** Second act: under the snow there is ice, and in the ice there is a child five storeys tall. */
export class Inside {
  ice!: Ice; deep!: Deep; beat: Beat = 'wake'; t = 0; T = 0; done = false; private z = 6; private v = 6; private lat = 0; private latV = 0; private alt = 0; private altV = 0; private lamp = 1; private pulse = 0; private nextBeat = 0; private beats = 0; private x = 0; private y = 0; private eye = new Vector3(); private seen = 0; private creak = 4;
  constructor(private pipe: Pipeline) {}
  async load(A: Assets) { this.ice = new Ice(await block(await A.bytes('child.bin'))); this.ice.group.visible = false; this.pipe.scene.add(this.ice.group); this.deep = new Deep(this.pipe.scene, this.pipe.over, await A.bytes('deep.bin')); }
  begin(f: Flight, out: Outside) {
    this.beat = 'wake'; this.t = this.T = 0; this.done = false; this.z = 10; this.v = 5; this.lat = this.alt = this.latV = this.altV = 0; this.lamp = 1; this.pulse = 0; this.beats = 0; this.nextBeat = 0; this.seen = 0; out.hide(true); this.ice.group.visible = true; this.pipe.clouds = false; this.pipe.heavy = 0.76; this.pipe.cut();
    U.uSunC.value.setRGB(0, 0, 0); U.uUp.value.setRGB(0.024, 0.040, 0.058); U.uSide.value.setRGB(0, 0, 0); U.uLow.value.setRGB(0.008, 0.010, 0.013); U.uHaze.value.setRGB(0, 0, 0); U.uGlow.value.setRGB(0, 0, 0); U.uAir.value.x = 0; U.uTerm.value = -9999; U.uExpo.value = 0.95; U.uMist.value.setRGB(0.004, 0.009, 0.013); U.uAva.value.y = 0; const fx = this.pipe.fx; fx.uShake.value.set(0, 0); fx.uBlur.value = 0; fx.uTeal.value = 0.1; this.ice.uni.uCrack.value = 0; this.ice.uni.uHeart.value = 0;
    f.pos.set(midX(this.z), floorY(this.z) + 5, this.z); f.yaw = f.pitch = f.roll = 0; f.vel.set(0, 0, -5); f.cam.dist = 4.2; f.cam.up = 1.0; f.cam.fov = 60; this.rang = false; out.drift.wind.set(0.2, -0.5, 0.2); out.drift.size.value = 1; this.snap = true;
  }
  private snap = false; private rang = false;
  go(b: Beat) { this.beat = b; this.t = 0; }
  update(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera, snd: Sound, out: Outside) {
    this.t += dt; this.T += dt; const u = this.ice.uni, fx = this.pipe.fx, b = f.bird; let work = 0;
    out.drift.amount.value = lerp(0.9, 0.10, smooth(0, 7, this.T)); U.uThick.value = lerp(0.12, 0.0014, smooth(0, 5, this.T)); U.uMist.value.setRGB(0.004, 0.009, 0.013).lerp(POWDER, 1 - smooth(0, 2.6, this.T)); fx.uWhite.value = 1 - smooth(0, 1.8, this.T); u.uSky1.value = 0.10 * (1 - smooth(10, -40, -this.z)) + 0.012;
    if (this.T === dt) snd.cave(); this.creak -= dt; if (this.creak < 0) { this.creak = 3 + Math.random() * 5; snd.creak(); }
    if (this.beat === 'fall') { this.fall(dt, f, cam, out); snd.fall(this.t); if (!this.rang && this.t > 1.75) { this.rang = true; snd.bell(); } b.glow = 0; U.uLampC.value.setRGB(0, 0, 0); return; }
    if (this.beat === 'wake' || this.beat === 'cleft') {
      this.v = damp(this.v, 12 + (inp.beat ? 5 : 0) - 4 * smooth(-128, -160, this.z), 0.9, dt); this.z -= this.v * dt; const w = 1.7 + 14 * smooth(-122, -160, this.z);
      this.latV = damp(this.latV, inp.x * 6.5 - (Math.abs(this.lat) > w ? (this.lat - Math.sign(this.lat) * w) * 5 : 0), 3.4, dt); this.lat += this.latV * dt; const goal = clamp(1.6 - inp.y * 3.4, -1.6, 5); this.altV = damp(this.altV, (goal - this.alt) * 1.8, 3, dt); this.alt += this.altV * dt;
      W.set(midX(this.z) + this.lat, floorY(this.z) + 4.2 + this.alt, this.z); f.carry(dt, W, 5); work = inp.beat ? 0.8 : 0.12 + 0.35 * smooth(1.2, 0, (this.T * 0.5) % 2); f.animate(dt, work, 0.10, 1.3); f.chase(cam, dt, this.snap); this.snap = false;
      { const m = midX(cam.position.z), lim = 2.4 + 16 * smooth(-122, -150, cam.position.z); cam.position.x = clamp(cam.position.x, m - lim, m + lim); }
      if (this.beat === 'wake' && this.T > 2.5) this.go('cleft'); if (this.z < HOLD + 14) { this.go('hall'); this.x = f.pos.x; this.y = f.pos.y; this.eye.copy(cam.position); this.nextBeat = 1.2; }
    } else {
      // Before the wall of ice: the bird is the player's lamp, and shows as much as it is carried to
      const lost = this.beat !== 'hall', ctl = lost ? 0.2 : 1; this.x = damp(this.x, clamp(this.x + inp.x * 7, -13, 15), 1.5 * ctl, dt); this.y = damp(this.y, clamp(this.y - inp.y * 6 + (inp.beat ? 2 : 0), 0.5, 25), 1.4 * ctl, dt); this.z = damp(this.z, HOLD - 10.5, 0.6, dt);
      if (!lost) { const idle = 1 - smooth(0.05, 0.4, Math.hypot(inp.x, inp.y)), k = this.t * 0.42; this.x = damp(this.x, CHILD.at.x - 5 + 9 * Math.sin(k), 0.55 * idle, dt); this.y = damp(this.y, 12 + 8 * Math.sin(k * 0.8 + 0.4), 0.5 * idle, dt); }
      const fall = this.beat === 'break' ? this.t * this.t * 9 : 0; W.set(this.x, this.y - fall, this.z); const vx = (W.x - f.pos.x) / Math.max(dt, 1e-3), vy = (W.y - f.pos.y) / Math.max(dt, 1e-3); f.pos.copy(W); f.vel.set(vx, vy, 0); f.speed = Math.abs(vx); f.yawV = damp(f.yawV, clamp(-vx * 0.10, -0.7, 0.7), 4, dt); f.yaw = damp(f.yaw, clamp(-vx * 0.05, -0.5, 0.5), 3, dt); f.pitch = damp(f.pitch, 0.22 + clamp(vy * 0.03, -0.3, 0.3), 3, dt); work = 0.55 + clamp(vy * 0.05, 0, 0.3); f.animate(dt, work, 0.04, 1);
      const back = smooth(0, 5, this.t + (lost ? 9 : 0)); W.set(lerp(f.pos.x, CHILD.at.x - 1, 0.62 * back), lerp(f.pos.y + 1, 10.5, 0.68 * back) - fall * 0.8, this.z + lerp(4.2, 24, back)); this.eye.lerp(W, 1 - Math.exp(-(fall ? 9 : 1.5) * dt)); cam.position.copy(this.eye); cam.up.set(0, 1, 0); cam.lookAt(lerp(f.pos.x, CHILD.at.x - 0.5, 0.7 * back), lerp(f.pos.y, 12.4, 0.7 * back) - fall * 0.95, -200); cam.fov = damp(cam.fov, 62, 1.5, dt);
      // The heart: far apart at first, then sooner and sooner
      this.nextBeat -= dt; if (this.nextBeat < 0 && this.beat !== 'break') { this.beats++; this.pulse = 1; const k = clamp(this.beats / 11); snd.heart(lerp(0.35, 1, k)); this.nextBeat = this.beat === 'dark' ? 1.25 : lerp(1.75, 0.95, k); if (this.beat === 'dark' && this.t > 1.2) { this.seen++; u.uCrack.value = Math.max(u.uCrack.value, [0, 0.10, 0.34, 0.72][Math.min(3, this.seen)]); if (this.seen > 0) snd.crackle(this.seen); if (this.seen >= 3) this.go('break'); } }
      this.pulse = damp(this.pulse, 0, 3.0, dt); const glow = this.beat === 'hall' ? 0.10 * smooth(5, 12, this.t) : this.beat === 'dark' ? smooth(0.9, 1.6, this.t) : 1; u.uHeart.value = glow * (0.16 + 1.5 * this.pulse); fx.uShake.value.set((Math.random() - 0.5) * 0.004 * this.pulse * glow, (Math.random() - 0.5) * 0.004 * this.pulse * glow);
      if (this.beat === 'hall') { const k = smooth(10.5, 14, this.t); this.lamp = 1 - 0.75 * k * (Math.sin(this.T * 23) * Math.sin(this.T * 9.7) > 0.1 - k * 0.5 ? 1 : 0); if (this.t > 14.2) { this.go('dark'); this.seen = -1; snd.lampOut(); } } else this.lamp = damp(this.lamp, 0, 9, dt);
      if (this.beat === 'break') { u.uCrack.value = Math.min(1.4, u.uCrack.value + dt * 1.5); fx.uShake.value.multiplyScalar(4).x += 0.006 * Math.sin(this.T * 70); if (this.t < dt * 1.5) snd.collapse(); fx.uFade.value = smooth(0.75, 1.25, this.t); if (this.t > 1.35) this.plunge(f, out); }
    }
    b.glow = this.lamp; U.uLamp.value.copy(b.lamp); const fl = 0.94 + 0.06 * Math.sin(this.T * 11) * Math.sin(this.T * 7.3), hall = smooth(-120, -165, this.z); U.uLampC.value.setRGB(1, 0.6, 0.29).multiplyScalar(lerp(11, 38, hall) * this.lamp * fl); U.uLampR.value = 120;
  }
  private plunge(f: Flight, out: Outside) { this.go('fall'); this.ice.group.visible = false; this.deep.show(true); this.pipe.heavy = 1; this.pipe.cut(); this.pipe.fx.uShake.value.set(0, 0); f.pos.set(36, 78, 44); f.yaw = 0.5; f.pitch = -0.4; f.vel.set(0, -20, 0); this.deep.uni.uHole.value = [43, 27]; out.drift.amount.value = 0.8; out.drift.size.value = 1.5; U.uUp.value.setRGB(0.05, 0.085, 0.13); U.uLow.value.setRGB(0.004, 0.006, 0.01); U.uSun.value.set(-0.25, 0.95, -0.2).normalize(); U.uSunC.value.setRGB(0.5, 0.86, 1.3); this.pipe.fx.uTeal.value = 0; }
  /** Falling past what was built under the ice, long enough to know that it is there. */
  private fall(dt: number, f: Flight, cam: PerspectiveCamera, out: Outside) {
    const t = this.t, y = 66 - 8 * t - 4.2 * t * t, fx = this.pipe.fx, b = f.bird, k = smooth(1.0, 2.1, t), far = smooth(2.2, 3.4, t);
    f.pos.set(47.6 + 0.8 * Math.sin(t * 1.3), y - 1.2 + 0.9 * Math.sin(t * 1.7), lerp(31.5, 27.6, k) + 0.8 * Math.cos(t * 1.1)); f.yaw = 2.2 + 1.3 * Math.sin(t * 0.9); f.pitch = -0.7 + 0.5 * Math.sin(t * 2.3); f.yawV = 1.5 * Math.sin(t * 2.9); f.speed = 60; f.animate(dt, 0.25 + 0.5 * Math.max(0, Math.sin(t * 2.1)), 0.42, 1.5);
    // Down over the ridges; level with the beast at the corner; then back up at it, dark against the light
    cam.position.set(lerp(53, 54.5, k) + 0.3 * Math.sin(t * 7), y + 1.5, lerp(38, 25.5, smooth(0.6, 2.0, t)) + 0.25 * Math.sin(t * 5.3)); cam.up.set(0, 1, 0); cam.lookAt(lerp(30, 42, k), lerp(lerp(y - 20, 23.5, k), 27, far), lerp(14, 22.6, k)); cam.rotateZ(0.16 * Math.sin(t * 0.8 - 0.4)); cam.fov = 66; this.lamp = 0; out.drift.wind.set(0.5, -9, 0.5); U.uThick.value = 0; fx.uWhite.value = 0;
    fx.uFade.value = 1 - smooth(0, 0.4, t) * (1 - smooth(3.0, 3.9, t)); fx.uBlur.value = 0.10; if (t > 5.6) this.done = true;
  }
  /** Draws the fall once, so that it is ready. */
  warm(f: Flight, out: Outside, cam: PerspectiveCamera) { this.plunge(f, out); this.t = 1.6; this.rang = true; this.fall(0.016, f, cam, out); }
  leave() { this.pipe.heavy = 1; this.ice.group.visible = false; this.deep.show(false); this.pipe.fx.uFade.value = 0; this.pipe.fx.uBlur.value = 0; }
}
