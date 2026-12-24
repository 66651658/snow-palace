import { Euler, MathUtils, PerspectiveCamera, Quaternion, Vector3 } from 'three';
import { clamp, damp, lerp, smooth } from '../core/math';
import type { Falcon } from '../gfx/falcon';
import type { Hit } from '../world/hit';

const E = new Euler(0, 0, 0, 'YXZ'), Q = new Quaternion(), V = new Vector3(), W = new Vector3();
/** How the bird moves, how its wings follow, and how the eye follows the bird. */
export class Flight {
  pos = new Vector3(0, 1015, 20); yaw = 0; pitch = 0; roll = 0; speed = 40; base = 46; vel = new Vector3();
  yawV = 0; private pitchV = 0; private beatAmt = 0; private lazy = 3; private bursts = 0; private t = 0; tired = 0;
  /** Pull towards a heading: yaw, pitch, strength 0..1 */
  guide = { yaw: 0, pitch: 0, k: 0 }; bump = 0; still = 0;
  onBeat: (a: number) => void = () => {}; private wasUp = false;
  // The eye
  cam = { dist: 4.7, up: 1.25, side: 0, look: 7, fov: 60, stiff: 5.2 }; private eye = new Vector3(); private aim = new Vector3(); private camRoll = 0; private fov = 60; kick = 0;
  constructor(public bird: Falcon) {}
  dir(out = new Vector3()) { return out.set(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch)); }
  /** Free flight. */
  steer(dt: number, x: number, y: number, beat: boolean, ground: number) {
    const g = this.guide; let wantY = -x * 1.05, wantP = -y * 0.62;
    let dy = Math.atan2(Math.sin(g.yaw - this.yaw), Math.cos(g.yaw - this.yaw)); wantY = lerp(wantY, clamp(dy * 1.6, -0.9, 0.9), g.k); wantP = lerp(wantP, g.pitch, g.k);
    this.yawV = damp(this.yawV, wantY, 3.6, dt); this.pitchV = damp(this.pitchV, (wantP - this.pitch) * 2.4, 5, dt); this.yaw += this.yawV * dt; this.pitch = clamp(this.pitch + this.pitchV * dt, -1.05, 0.7);
    this.tired = clamp(this.tired + (beat ? dt * 0.10 : -dt * 0.2)); const want = this.base * (1 - Math.sin(this.pitch) * 0.55) + (beat ? 20 * (1 - this.tired * 0.5) : 0); this.speed = damp(this.speed, want, 1.1, dt);
    this.dir(this.vel).multiplyScalar(this.speed); this.pos.addScaledVector(this.vel, dt);
    const clear = this.pos.y - ground; if (clear < 9) { const k = 1 - clamp((clear - 1.6) / 7.4); this.pitch = Math.max(this.pitch, damp(this.pitch, 0.35 * k, 9 * k, dt)); if (clear < 1.6) { this.pos.y = ground + 1.6; if (this.pitch < 0.05) { this.pitch = 0.12; if (this.speed > 30) this.bump = Math.max(this.bump, 0.6); this.speed *= 0.9; } } }
  }
  // --- under the mountain
  private shut = 0; private out = { yaw: 0, pitch: 0, t: 0 }; private room = 6; private a1 = new Vector3(); private a2 = new Vector3(); private a3 = new Vector3(); private a4 = new Vector3(); low = -9999; high = 9999;
  /** Free flight among walls. The bird leans away from what it would touch, slides along what it does touch, and turns back to open air when it is shut in. */
  roam(dt: number, x: number, y: number, beat: boolean, slow: boolean, hit: Hit) {
    const g = this.guide; let wantY = -x * lerp(1.7, 1.25, smooth(12, 40, this.speed)), wantP = -y * 0.95; const dy = Math.atan2(Math.sin(g.yaw - this.yaw), Math.cos(g.yaw - this.yaw)); wantY = lerp(wantY, clamp(dy * 2, -1.5, 1.5), g.k); wantP = lerp(wantP, g.pitch, g.k);
    if (this.out.t > 0) { this.out.t -= dt; const d = Math.atan2(Math.sin(this.out.yaw - this.yaw), Math.cos(this.out.yaw - this.yaw)); wantY = clamp(d * 3, -2.4, 2.4); wantP = this.out.pitch; }
    // What lies ahead pushes the nose aside
    const n = this.a1, q = this.a2, d = this.a3; this.dir(d); const R = 9; q.copy(this.pos).addScaledVector(d, Math.min(14, this.speed * 0.36)); const near = hit.near(q, R, n); let close = 0;
    if (near < R && n.lengthSq() > 1e-6) { n.normalize(); close = (1 - near / R); const into = -d.dot(n); if (into > -0.2) { const r = close * (0.45 + Math.max(0, into)) * 2.6, side = n.x * Math.cos(this.yaw) - n.z * Math.sin(this.yaw), s = Math.abs(side) < 0.15 && Math.abs(n.y) < 0.5 ? (Math.sin(this.t) > 0 ? 0.4 : -0.4) : side; wantY += -s * r * 1.7; wantP += n.y * r * 0.9; } }
    if (this.pos.y > this.high) wantP = Math.min(wantP, -0.5); if (this.pos.y < this.low + 6) wantP = Math.max(wantP, 0.25 * (1 - (this.pos.y - this.low) / 6));
    this.yawV = damp(this.yawV, wantY, 4.6, dt); this.pitchV = damp(this.pitchV, (clamp(wantP, -1.25, 1.1) - this.pitch) * 2.8, 6, dt); this.yaw += this.yawV * dt; this.pitch = clamp(this.pitch + this.pitchV * dt, -1.3, 1.15);
    this.tired = clamp(this.tired + (beat ? dt * 0.05 : -dt * 0.25)); const want = (slow ? 9 : 21 + (beat ? 21 * (1 - this.tired * 0.35) : 0)) * (1 - Math.sin(this.pitch) * 0.32) * (1 - 0.45 * smooth(0.35, 1, close)); this.speed = damp(this.speed, want, want > this.speed ? 1.7 : 2.4, dt); this.dir(this.vel).multiplyScalar(this.speed);
    const was = this.a4.copy(this.pos); if (!this.free) this.pos.addScaledVector(this.vel, dt); for (let i = 0; i < 3 && !this.free; i++) { const r = hit.near(this.pos, 1.5, n); if (r >= 1.5) break; if (n.lengthSq() < 1e-9) { this.pos.copy(was); break; } this.pos.addScaledVector(n.normalize(), 1.5 - r); if (this.speed > 24 && this.vel.dot(n) < -this.speed * 0.4) this.bump = Math.max(this.bump, 0.7); }
    if (this.pos.y < this.low) this.pos.y = this.low;
    const went = this.pos.distanceTo(was) / Math.max(1e-4, dt); this.shut = went < this.speed * 0.45 ? this.shut + dt : Math.max(0, this.shut - dt * 2); if (this.shut > 0.45 && this.out.t <= 0) { let best = 0; for (let i = 0; i < 26; i++) { const a = i * 2.39996, p = -0.9 + (1.8 * (i + 0.5)) / 26; d.set(-Math.sin(a) * Math.cos(p), Math.sin(p), -Math.cos(a) * Math.cos(p)); let l = hit.ray(this.pos, d, 60); for (const r of [2, 4, 7, 11]) if (l > r && hit.near(q.copy(this.pos).addScaledVector(d, r), 1.8) < 1.7) { l = r * 0.8; break; } l *= 1 - Math.abs(p) * 0.35; if (l > best) { best = l; this.out.yaw = a; this.out.pitch = p; } } this.out.t = 1.3; this.shut = 0; }
    // Wedged in for good: it is carried out into the open, through whatever holds it
    this.jam = went < this.speed * 0.3 ? this.jam + dt : Math.max(0, this.jam - dt * 3); if (this.jam > 1.9) { this.jam = 0; this.free = this.open(this.pos); }
    if (this.free) { d.subVectors(this.free, this.pos); const l = d.length(); this.pos.addScaledVector(d, Math.min(1, (17 * dt) / l)); this.out.yaw = Math.atan2(-d.x, -d.z); this.out.pitch = 0; this.out.t = 0.3; if (l < 1 || hit.near(this.pos, 3) >= 3) this.free = null; }
    return went;
  }
  private jam = 0; private free: Vector3 | null = null; /** A place in the open near p. */ open: (p: Vector3) => Vector3 | null = () => null;
  /** The eye behind it, never on the far side of a wall. */
  follow(cam: PerspectiveCamera, dt: number, hit: Hit, snap = false) { this.chase(cam, dt, snap); const d = this.a1.copy(cam.position).sub(this.pos), l = d.length(); d.divideScalar(l); const free = Math.max(0.9, hit.ray(this.pos, d, l + 0.8) - 0.8); this.room = snap ? free : free < this.room ? damp(this.room, free, 22, dt) : damp(this.room, free, 2.4, dt); if (this.room < l) cam.position.copy(this.pos).addScaledVector(d, this.room); const r = hit.near(cam.position, 0.6, d); if (r < 0.6 && d.lengthSq() > 1e-9) cam.position.addScaledVector(d.normalize(), 0.6 - r); }
  /** Moved from outside: work out heading and lean from where it went. */
  carry(dt: number, to: Vector3, faceK = 8) {
    if (dt <= 0) return; V.copy(to).sub(this.pos).divideScalar(dt); this.pos.copy(to); const l = V.length(); this.vel.lerp(V, 1 - Math.exp(-faceK * dt)); this.speed = l; if (l < 0.5) { this.yawV = damp(this.yawV, 0, 3, dt); return; }
    const y = Math.atan2(-this.vel.x, -this.vel.z), p = Math.atan2(this.vel.y, Math.hypot(this.vel.x, this.vel.z)), d = Math.atan2(Math.sin(y - this.yaw), Math.cos(y - this.yaw)); const o = this.yaw; this.yaw += d * (1 - Math.exp(-faceK * dt)); this.yawV = damp(this.yawV, (this.yaw - o) / dt, 6, dt); this.pitch = damp(this.pitch, p, faceK, dt);
  }
  /** Wings, tail, head. want: how hard it works 0..1; tuck: how far the wings are drawn in */
  animate(dt: number, work: number, tuck: number, lean = 1) {
    const b = this.bird; this.t += dt; this.roll = damp(this.roll, clamp(this.yawV * 0.95 * lean, -1.15, 1.15), 4.2, dt);
    // Now and then a few beats even when it only glides
    this.lazy -= dt; if (this.lazy < 0 && work < 0.2) { this.bursts = 2 + ((this.t * 7) % 3 | 0); this.lazy = 4.5 + ((this.t * 13) % 4); }
    const w = Math.max(work, this.bursts > 0 ? 0.62 : 0); this.beatAmt = damp(this.beatAmt, w, w > this.beatAmt ? 7 : 3.2, dt); const f = 2.7 + 1.2 * work; if (this.beatAmt > 0.03) { const o = b.beat; b.beat += dt * f * Math.PI * 2; if (Math.floor(o / 6.283) !== Math.floor(b.beat / 6.283)) { if (this.bursts > 0) this.bursts--; this.onBeat(this.beatAmt); } } else b.beat = damp(b.beat % 6.283, 0, 2, dt);
    b.power = this.beatAmt; b.fold = damp(b.fold, clamp(tuck + smooth(0.25, 0.9, -this.pitch) * 0.34), 3.4, dt); const y = clamp(this.yawV, -1.2, 1.2); b.foldR = damp(b.foldR, Math.max(0, -y) * 0.16, 4, dt); b.foldL = damp(b.foldL, Math.max(0, y) * 0.16, 4, dt);
    b.load = damp(b.load, 0.25 + Math.abs(y) * 0.45 + clamp(this.pitchV) * 0.5 - smooth(0.3, 1, -this.pitch) * 0.2, 4, dt); b.flutter = clamp((this.speed - 40) / 60, 0, 1) * 0.5 + this.bump * 0.6; b.fan = damp(b.fan, 0.3 + Math.abs(y) * 0.5 + (work > 0.5 && this.speed < 14 ? 0.6 : 0), 3, dt); b.tailRoll = damp(b.tailRoll, y * 0.35, 4, dt); b.tailPitch = damp(b.tailPitch, -this.pitchV * 0.35, 4, dt);
    b.headRoll = -this.roll * 0.55; b.headYaw = damp(b.headYaw, y * 0.32 + 0.05 * Math.sin(this.t * 0.7), 3, dt); b.headPitch = damp(b.headPitch, -this.pitch * 0.2 + this.pitchV * 0.12, 4, dt); this.bump = damp(this.bump, 0, 2.5, dt);
    const bob = Math.sin(b.beat - 1.3) * 0.055 * this.beatAmt; b.root.position.copy(this.pos); b.root.position.y -= bob * 1.9; E.set(this.pitch * 0.9 + 0.03, this.yaw, this.roll + this.bump * 0.25 * Math.sin(this.t * 19)); b.root.quaternion.setFromEuler(E); b.pose();
  }
  /** The eye behind it. */
  chase(cam: PerspectiveCamera, dt: number, snap = false) {
    const c = this.cam; E.set(this.pitch * 0.72, this.yaw, 0); Q.setFromEuler(E); V.set(c.side, c.up, c.dist + clamp((this.speed - 46) / 60, -0.4, 1) * 0.9).applyQuaternion(Q).add(this.pos); W.set(0, 0.25, -c.look).applyQuaternion(Q).add(this.pos);
    if (snap) { this.eye.copy(V).sub(this.pos); this.aim.copy(W).sub(this.pos); this.camRoll = 0; this.fov = c.fov; } else { const k = 1 - Math.exp(-c.stiff * dt); this.eye.lerp(V.sub(this.pos), k); this.aim.lerp(W.sub(this.pos), 1 - Math.exp(-c.stiff * 1.35 * dt)); }
    this.camRoll = damp(this.camRoll, this.roll * 0.30, 3.2, dt); this.fov = damp(this.fov, c.fov + clamp((this.speed - 40) / 50, 0, 1) * 13, 2.2, dt);
    cam.position.copy(this.pos).add(this.eye); cam.up.set(0, 1, 0); cam.lookAt(V.copy(this.pos).add(this.aim)); cam.rotateZ(this.camRoll); cam.fov = this.fov; void MathUtils;
  }
}
