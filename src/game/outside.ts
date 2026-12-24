import { Color, PerspectiveCamera, Quaternion, Vector3, type WebGLRenderer } from 'three';
import type { Assets } from '../core/assets';
import type { Input } from '../core/input';
import { clamp, damp, lerp, smooth } from '../core/math';
import { U } from '../gfx/common';
import { makeNoise } from '../gfx/clouds';
import { Falcon } from '../gfx/falcon';
import { gw, gx, gy, Z0 } from '../gfx/gully';
import { hour } from '../gfx/hours';
import { Mirage } from '../gfx/mirage';
import { mountains } from '../gfx/mountains';
import type { Pipeline } from '../gfx/pipeline';
import { Blocks, outcrops, packed, STANDING, stone } from '../gfx/rocks';
import { Drift } from '../gfx/snow';
import { height, type Field } from '../gfx/terrain';
import type { Flight } from './flight';
import type { Sound } from './sound';

export type Beat = 'title' | 'glide' | 'crack' | 'run' | 'white';
const POWDER = new Color(0.42, 0.47, 0.55);
const V = new Vector3(), W = new Vector3(), QA = new Quaternion(), QB = new Quaternion(), PA = new Vector3();
/** First act: the last sun on the snow, the palace that is only light, and the mountain letting go. */
export class Outside {
  land!: ReturnType<typeof mountains>; near!: Field; far!: Field; bird!: Falcon; mirage!: Mirage; drift!: Drift; blocks!: Blocks; stones: { visible: boolean }[] = [];
  beat: Beat = 'title'; t = 0; H = 0.1; T = 0; done = false;
  private front = 9999; private gap = 60; private lat = 0; private latV = 0; private alt = 14; private altV = 0; private runZ = 0; private runV = 40; private away = 0; private sheds = 0;
  constructor(private r: WebGLRenderer, private pipe: Pipeline) {}
  async load(A: Assets) {
    const [near, far, nearM, farM, rock, rock2, snow, snow2, sky0, sky1, fTex, fBin] = await Promise.all([A.land('near.bin', -2048, -3548, 2), A.land('far.bin', -20480, -32000, 20), A.tex('near.webp'), A.tex('far.webp'), A.tex('rock.webp', { repeat: true }), A.tex('rock2.webp', { repeat: true }), A.tex('snow.webp', { repeat: true }), A.tex('snow2.webp', { repeat: true }), A.tex('sky0.webp'), A.tex('sky1.webp'), A.tex('feather.webp'), A.bytes('falcon.bin')]);
    const [mir, r1, r2, r3, t1, t2, t3] = await Promise.all([A.tex('mirage.webp'), A.bytes('rock_face_01.bin'), A.bytes('rock_face_02.bin'), A.bytes('moon_rock_03.bin'), A.tex('rock_face_01.webp', { repeat: true }), A.tex('rock_face_02.webp', { repeat: true }), A.tex('moon_rock_03.webp', { repeat: true })]);
    this.near = near; this.far = far; await makeNoise(this.r); const sc = this.pipe.scene; this.land = mountains(sc, near, far, { nearM, farM, rock, rock2, snow, snow2, sky0, sky1 }); this.bird = new Falcon(fBin, fTex); sc.add(this.bird.root);
    this.mirage = new Mirage(this.pipe.over, mir, new Vector3(260, 1660, -5600), 2900); this.drift = new Drift(this.pipe.over); this.stones = outcrops(sc, near, [{ g: packed(r1), m: stone(t1, snow2, 0.02), size: 2.48 }, { g: packed(r2), m: stone(t2, snow2, 0), size: 1.36 }, { g: packed(r3), m: stone(t3, snow2, 0.12), size: 1 }]); this.blocks = new Blocks(sc, packed(r3), stone(t3, snow2, 1.6));
    // How wide the way really is, every ten metres
    for (let i = 0; i < 180; i++) { const z = Z0 - i * 10, c = gx(z), lim = gy(z) + 11; const go = (s: number) => { let d = 6; while (d < 130 && this.ground(c + s * d, z) < lim) d += 2; return d; }; this.lane.push([c - go(-1), c + go(1)]); }
  }
  private lane: [number, number][] = [];
  /** Left and right edge of the open way. */
  private way(z: number): [number, number] { const k = clamp((Z0 - z) / 10, 0, 178.99), i = k | 0, f = k - i, a = this.lane[i], b = this.lane[i + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; }
  ground(x: number, z: number) { return Math.abs(x) < 2030 && Math.abs(z + 1500) < 2030 ? height(this.near, x, z) : height(this.far, x, z); }
  begin(f: Flight) { this.beat = 'title'; this.t = this.T = 0; this.done = false; this.H = 0.12; f.pos.set(0, 1032, 20); f.yaw = f.pitch = f.roll = 0; f.speed = 26; f.base = 50; f.guide.k = 0; this.front = 9999; this.away = 0; this.mirage.gone.value = 0; this.mirage.show.value = 0; this.pipe.fx.uTeal.value = 0; this.blocks.on = 0; U.uAva.value.set(9999, 0, 0, 0); U.uLead.value.set(0, 0.6); U.uThick.value = 0; this.pipe.fx.uWhite.value = 0; this.pipe.fx.uBlur.value = 0; this.pipe.fx.uShake.value.set(0, 0); this.bird.glow = 0.5; }
  hide(on: boolean) { this.land.near.mesh.visible = this.land.far.mesh.visible = this.land.sky.visible = !on; for (const s of this.stones) s.visible = !on; this.blocks.mesh.visible = !on; this.mirage.mesh.visible = !on; this.pipe.clouds = !on; }
  go(b: Beat) { this.beat = b; this.t = 0; }

  update(dt: number, f: Flight, inp: Input, cam: PerspectiveCamera, snd: Sound) {
    this.t += dt; const P = f.pos, fx = this.pipe.fx; let work = 0, tuck = 0; const ava = U.uAva.value, oldFront = this.front;
    if (this.beat === 'title') {
      f.pos.set(0.8 * Math.sin(this.T * 0.31), 1032 + 0.5 * Math.sin(this.T * 0.47), 20); f.yawV = damp(f.yawV, 0.16 * Math.cos(this.T * 0.31), 2, dt); f.pitch = 0.03 * Math.sin(this.T * 0.47); f.speed = 34; this.T += dt; f.animate(dt, 0, 0); this.drift.wind.set(9, -0.8, 30); this.drift.amount.value = 0.25; snd.air(30, 0.5); this.titleEye(cam);
    } else if (this.beat === 'glide') {
      this.T += dt; const prog = clamp((20 - P.z) / 1330), late = smooth(48, 75, this.T); this.H = damp(this.H, Math.max(lerp(0.12, 0.93, prog ** 1.15), Math.min(0.93, this.T / 72)), 1.6, dt);
      // Free to roam, but the way ahead pulls a little, and more the further one strays
      const tz = Math.min(P.z - 260, Z0 - 60), tx = 0, dx = tx - P.x, dz = tz - P.z, want = Math.atan2(-dx, -dz); const off = Math.abs(Math.atan2(Math.sin(want - f.yaw), Math.cos(want - f.yaw))), side = smooth(180, 700, Math.abs(P.x)), hi = smooth(1130, 1330, P.y), lo = smooth(990, 930, P.y) * smooth(-1000, -1300, P.z);
      f.guide.yaw = want; f.guide.pitch = clamp((lerp(1015, 985, prog) - P.y) / 260, -0.3, 0.3); f.guide.k = clamp(0.10 + 0.55 * side + 0.35 * smooth(0.7, 1.8, off) + 0.5 * late + 0.55 * hi + 0.3 * lo + 0.65 * smooth(-1020, -1300, P.z), 0, 0.94);
      f.steer(dt, inp.x, inp.y, inp.beat, this.ground(P.x + f.vel.x * 0.25, P.z + f.vel.z * 0.25)); work = clamp((inp.beat ? 1 : 0) + Math.max(0, f.pitch - 0.12) * 1.8); f.animate(dt, work, tuck);
      this.mirage.show.value = damp(this.mirage.show.value, smooth(0.16, 0.5, prog), 0.9, dt); this.mirage.gone.value = Math.max(this.mirage.gone.value, smooth(0.80, 1.02, prog));
      this.bird.glow = lerp(0.5, 1, smooth(0.5, 0.9, this.H)); this.drift.wind.set(7, -0.8, 5); this.drift.amount.value = 0.3 + 0.35 * prog; snd.air(f.speed, clamp((P.y - 900) / 400)); if (this.t < dt * 1.5) snd.music(true); f.cam.dist = 4.7; f.cam.up = 1.25;
      f.chase(cam, dt); if (this.t < 1.8) { const k = 1 - smooth(0, 1.8, this.t); QA.copy(cam.quaternion); PA.copy(cam.position); const fov = cam.fov; this.titleEye(cam); QB.copy(cam.quaternion); W.copy(cam.position).sub(V.set(0.8 * Math.sin(this.T * 0.31), 1032 + 0.5 * Math.sin(this.T * 0.47), 20)).add(P); cam.position.copy(PA).lerp(W, k); cam.quaternion.copy(QA).slerp(QB, k); cam.fov = lerp(fov, cam.fov, k); }
      if (P.z < Z0 + 40) { this.go('crack'); this.runZ = P.z; this.lat = P.x - gx(P.z); this.alt = P.y - gy(Math.min(P.z, Z0)); this.latV = f.vel.x; this.altV = f.vel.y; this.runV = -f.vel.z; this.front = P.z + 58; this.gap = 58; snd.crack(); f.guide.k = 0; }
    } else {
      // Down the gully: always onward, free from wall to wall
      const run = this.beat !== 'crack', end = this.beat === 'white', [wl, wr] = this.way(this.runZ - 22), mid = (wl + wr) / 2 - gx(this.runZ - 22), w = Math.max(3, (wr - wl) / 2 - 11), off = this.lat - mid, ctl = run ? 1 : 0.25;
      this.H = damp(this.H, run ? 1.36 : 0.86, run ? 0.5 : 1.3, dt); this.mirage.gone.value = Math.min(1, this.mirage.gone.value + dt * 0.5);
      this.runV = damp(this.runV, end ? 50 : 55 + (inp.beat ? 9 : 0) - this.away * 16, 1.4, dt); this.away = damp(this.away, 0, 1.2, dt); this.runZ -= this.runV * dt;
      const wantL = inp.x * 34 * ctl - (Math.abs(off) > w ? (off - Math.sign(off) * w) * 3.4 : 0) - (run ? 0 : off * 0.8), slope = (gy(this.runZ) - gy(this.runZ - 20)) / 20; this.latV = damp(this.latV, wantL, 3.4, dt); this.lat += this.latV * dt;
      const goal = clamp(17 - inp.y * 13 * ctl, 4.5, 34); this.altV = damp(this.altV, (goal - this.alt) * 1.7, 3, dt); this.alt += this.altV * dt; const x = gx(this.runZ) + this.lat; let y = gy(Math.min(this.runZ, Z0)) + this.alt; y = Math.max(y, this.ground(x, this.runZ) + 2.2); W.set(x, y, this.runZ); f.carry(dt, W, 6);
      work = inp.beat ? 0.9 : 0; tuck = run ? 0.30 + 0.12 * Math.sin(this.t * 0.7) : 0.12; f.animate(dt, work, tuck, 1.5); void slope;
      U.uLead.value.set(150 * smooth(0.12, 0.85, clamp((Z0 - this.runZ) / 1560)), lerp(0.62, 0.34, smooth(0.3, 1, (Z0 - this.runZ) / 1560)));
      // The slide keeps coming; it lets nobody go and it fails nobody
      const p = clamp((Z0 - this.runZ) / 1560); const wantGap = end ? -60 : lerp(run ? 74 : 38, 30, smooth(0.0, 0.8, p)) + 9 * Math.sin(this.t * 0.8) + (inp.beat ? 9 : 0) - this.away * 14; this.gap = damp(this.gap, wantGap, end ? 0.9 : 0.8, dt); this.front = this.runZ + this.gap;
      ava.set(this.front, smooth(0, 1.6, this.t + (run ? 9 : 0)), 0, ava.w); ava.z = Math.max(0, oldFront < 9000 ? oldFront - this.front : 0); ava.w -= ava.z; this.blocks.on = smooth(0.3, 1.5, this.t + (run ? 9 : 0)); this.blocks.update(this.T += dt, this.front, 120 + 40 * p);
      U.uThick.value = lerp(0, 0.0035, smooth(0, 0.5, p)) + (end ? 0.05 * smooth(0, 1.3, this.t) : 0); U.uMist.value.copy(U.uUp.value).multiplyScalar(0.85); if (end) { const k = smooth(0.1, 1.2, this.t); U.uMist.value.lerp(POWDER, k); this.bird.glow = 1 - 0.8 * k; } else this.bird.glow = 1; this.drift.wind.set(3, -1.5, -26); this.drift.amount.value = 0.7; this.drift.size.value = 1.25; fx.uTeal.value = 0.25 * smooth(0, 0.5, p);
      const near = clamp(1 - this.gap / 70); const sh = (0.0012 + 0.0045 * near) * (run ? 1 : smooth(0, 0.5, this.t)); fx.uShake.value.set(sh * Math.sin(this.T * 61) * Math.sin(this.T * 17), sh * Math.sin(this.T * 53 + 1)); fx.uBlur.value = 0.05 + 0.08 * near; if (end && this.t > 1.5) snd.quiet(); else { snd.slide(clamp(0.45 + 0.6 * near + (end ? 0.4 : 0))); snd.air(run ? 78 : 50, 0.3); }
      f.cam.dist = 5.2; f.cam.up = 1.5; f.cam.fov = 64; f.chase(cam, dt);
      { const [a, b] = this.way(cam.position.z); if (cam.position.z < Z0 - 60) cam.position.x = clamp(cam.position.x, a + 2.5, b - 2.5); cam.position.y = Math.max(cam.position.y, this.ground(cam.position.x, cam.position.z) + 1.2); }
      if (!run) this.lookBack(cam, f); if (!run && this.t > 3.6) this.go('run');
      if (run && !end) { this.sheds -= dt; if (this.sheds < 0) { this.sheds = 2.2 + Math.random() * 2; snd.shed(); } for (const [z, o, r] of STANDING) if (Math.abs(this.runZ - z) < r * 0.8 && Math.abs(this.lat - o * gw(z)) < r + 1 && this.alt < r * 1.3 && f.bump < 0.2) { f.bump = 1; this.away = 1; this.latV = Math.sign(this.lat - o * gw(z) || 1) * 26; snd.hit(); } }
      if (run && !end && p >= 1) { this.go('white'); snd.swallow(); snd.muffle(true, 0.45); }
      if (end) { fx.uWhite.value = smooth(0.7, 1.7, this.t); if (this.t > 2.3) this.done = true; }
    }
    hour(this.H, this.land); U.uLampC.value.setRGB(1, 0.62, 0.33).multiplyScalar((9 + 30 * smooth(0.75, 1.1, this.H)) * this.bird.glow * (0.94 + 0.06 * Math.sin(this.T * 11) * Math.sin(this.T * 7.3))); U.uLampR.value = 90; U.uLamp.value.copy(this.bird.lamp);
  }
  private titleEye(cam: PerspectiveCamera) { const a = 0.52 + 0.10 * Math.sin(this.T * 0.09), P = V.set(0.8 * Math.sin(this.T * 0.31) * 0.5, 1032, 20); cam.position.set(P.x + Math.sin(a) * 5.0, P.y + 0.55 + 0.25 * Math.sin(this.T * 0.13), P.z + Math.cos(a) * 5.0); cam.up.set(0, 1, 0); cam.lookAt(P.x + 0.4, P.y + 0.55, P.z - 4.2); cam.fov = 52; }
  /** The mountain lets go: the eye swings round to see it. */
  private lookBack(cam: PerspectiveCamera, f: Flight) {
    const k = smooth(0.15, 1.0, this.t) * (1 - smooth(2.55, 3.55, this.t)); if (k <= 0) return; const a = Math.PI * 0.93 * k, P = f.pos; QA.setFromAxisAngle(W.set(0, 1, 0), f.yaw - a); V.set(0, lerp(1.4, 0.15, k), lerp(5.2, 6.6, k)).applyQuaternion(QA); cam.position.copy(P).add(V); cam.position.y = Math.max(cam.position.y, this.ground(cam.position.x, cam.position.z) + 1.4); cam.up.set(0, 1, 0); W.set(1.6 * k, lerp(0.4, 3.9, k), -7).applyQuaternion(QA).add(P); cam.lookAt(W); cam.fov = lerp(64, 70, k); cam.rotateZ(-0.08 * k);
  }
  draw(cam: PerspectiveCamera, all = true) { if (!all) { this.bird.shade(this.r); return; } this.land.cast(this.r); this.land.near.update(cam, cam.position); this.land.far.update(cam, cam.position); const g = this.beat === 'title' || (this.beat === 'glide' && cam.position.z > -900); for (const s of this.stones) s.visible = !g; this.mirage.update(); this.bird.shade(this.r); }
}
