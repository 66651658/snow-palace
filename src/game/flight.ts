import { Euler, PerspectiveCamera, Vector3 } from 'three';
import { clamp, damp, lerp, smooth } from '../core/math';
import type { Falcon } from '../gfx/falcon';
import type { Hit } from '../world/hit';

const E = new Euler(0, 0, 0, 'YXZ'), V = new Vector3(), W = new Vector3();
/** How the bird moves, how its wings follow, and how the eye follows the bird. */
export class Flight {
  pos = new Vector3(0, 1015, 20); yaw = 0; pitch = 0; roll = 0; speed = 40; base = 46; vel = new Vector3();
  yawV = 0; private pitchV = 0; private beatAmt = 0; private lazy = 3; private bursts = 0; private t = 0; tired = 0;
  /** Pull towards a heading: yaw, pitch, strength 0..1 */
  guide = { yaw: 0, pitch: 0, k: 0 }; bump = 0; still = 0;
  onBeat: (a: number) => void = () => {}; private wasUp = false;
  // The eye
  cam = { dist: 5.6, up: 1.35, fov: 62 }; private fov = 62;
  constructor(public bird: Falcon) {}
  dir(out = new Vector3()) { return out.set(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch)); }
  // --- the eye leads, the bird follows
  /** Where the eye looks. */
  eyeYaw = 0; eyePitch = 0; low = -9999; high = 9999; /** 0 … 1: how much it hurries, and how much it hangs in the air on beating wings. */ haste = 0; hover = 0; cruise = 24; fast = 62; private shift = 0; /** What the wall it last touched is like. */ onBump: (k: number) => void = () => {};
  /** The eye goes with the hand, but never faster than a large bird can come about: a swing right round takes about a second and a half. */
  turn(dt: number, look: [number, number]) { const c = (v: number, m: number) => clamp(v, -m, m), q = this.owed; q[0] = c(q[0] + look[0], 0.34); q[1] = c(q[1] + look[1], 0.26); const a = c(q[0], this.rate * dt), b = c(q[1], this.rate * 0.85 * dt); q[0] -= a; q[1] -= b; this.eyeYaw -= a; this.eyePitch = clamp(this.eyePitch - b, -1.45, 1.38); }
  private owed: [number, number] = [0, 0]; rate = 2.0; /** Moving air that takes the bird along. */ wind = new Vector3();
  /** Flies the way the hands say; looks where the mouse looks. Slides along whatever it touches, and finds its way round when it is held up. */
  fly(dt: number, look: [number, number], fwd: number, side: number, rise: number, fast: boolean, hit: Hit) {
    this.turn(dt, look); const f = this.view(this.a1), v = this.vel, g = this.guide; let on = Math.abs(fwd) + Math.abs(side) + Math.abs(rise); const hurry = fast && (fwd > 0 || on < 0.1); if (hurry && on < 0.1) { fwd = 1; on = 1; }
    this.haste = damp(this.haste, hurry ? 1 : 0, hurry ? 2.6 : 1.5, dt); const slope = f.y < 0 ? 1 - 0.55 * f.y * (0.45 + 0.55 * this.haste) : 1 - 0.28 * f.y, sp = (fwd > 0 ? fwd : fwd * 0.6) * lerp(this.cruise, this.fast, this.haste) * slope; const w = this.a2.copy(f).multiplyScalar(sp); w.x += Math.cos(this.eyeYaw) * side * this.cruise * 0.8; w.z -= Math.sin(this.eyeYaw) * side * this.cruise * 0.8; w.y += rise * this.cruise * 0.75; w.add(this.wind);
    if (g.k > 0) { if (Math.abs(look[0]) + Math.abs(look[1]) < 1e-4) { const t = 1 - Math.exp(-g.k * 1.15 * dt); this.eyeYaw += Math.atan2(Math.sin(g.yaw - this.eyeYaw), Math.cos(g.yaw - this.eyeYaw)) * t; this.eyePitch += (clamp(g.pitch, -0.5, 0.4) - 0.05 - this.eyePitch) * t; } const c = Math.cos(g.pitch); w.lerp(this.a3.set(-Math.sin(g.yaw) * c, Math.sin(g.pitch), -Math.cos(g.yaw) * c).multiplyScalar(this.cruise * 1.15), g.k); on = Math.max(on, g.k); }
    v.lerp(w, 1 - Math.exp(-(on > 0.05 ? 2.5 : 1.7) * dt)); const l0 = v.length(), n = Math.max(1, Math.ceil((l0 * dt) / 0.7)), was = this.a4.copy(this.pos), N = this.a3, R = 1.35;
    for (let i = 0; i < n && !this.free; i++) { this.pos.addScaledVector(v, dt / n); for (let k = 0; k < 3; k++) { const d = hit.near(this.pos, R, N); if (d >= R) break; if (N.lengthSq() < 1e-9) { this.pos.copy(was); break; } this.pos.addScaledVector(N.normalize(), Math.min(1.2, R - d)); const into = v.dot(N); if (into < 0) { v.addScaledVector(N, -into * 1.08); if (into < -9) { this.bump = Math.max(this.bump, Math.min(1, -into / 34)); this.onBump(-into); } } } }
    if (this.pos.y < this.low) { this.pos.y = this.low; if (v.y < 0) v.y *= -0.1; } if (this.pos.y > this.high) { this.pos.y = this.high; if (v.y > 0) v.y = 0; }
    // Held up although it wants to go: along the wall to where there is most room; at the very last back into the open
    const went = this.pos.distanceTo(was) / Math.max(1e-4, dt), want = w.length(); this.jam = want > 6 && went < want * 0.16 ? this.jam + dt : Math.max(0, this.jam - dt * 2.5);
    if (this.jam > 0.45) { let best = -1; const q = this.shoveTo, d = this.a3; if (this.shoveT <= 0) { for (let i = 0; i < 30; i++) { const y = 1 - (2 * (i + 0.5)) / 30, r = Math.sqrt(1 - y * y), a = i * 2.39996; d.set(Math.cos(a) * r, y, Math.sin(a) * r); const l = Math.min(26, hit.ray(this.pos, d, 26)) * (1 + 0.55 * d.dot(w) / want); if (l > best) { best = l; q.copy(d); } } this.shoveT = 0.7; this.tight = best < 9; } v.addScaledVector(q, 34 * dt); if (Math.abs(look[0]) + Math.abs(look[1]) < 1e-4) { const h = Math.hypot(q.x, q.z), t = 1 - Math.exp(-2.4 * dt); if (h > 0.25) { const y = Math.atan2(-q.x, -q.z) - this.eyeYaw; this.eyeYaw += Math.atan2(Math.sin(y), Math.cos(y)) * t; } this.eyePitch += (clamp(Math.atan2(q.y, h), -0.7, 0.6) - this.eyePitch) * t; } } this.shoveT -= dt;
    if (this.jam > (this.tight ? 1.8 : 6)) { this.jam = 0; this.free = this.open(this.pos); } if (this.free) { const d = this.a3.subVectors(this.free, this.pos), l = d.length(); this.pos.addScaledVector(d, Math.min(1, ((l > 40 ? 160 : 20) * dt) / l)); if (l < 1 || (hit.near(this.pos, 3) >= 3 && hit.ray(this.pos, d.divideScalar(l), l) > l - 0.5)) { this.free = null; this.vel.multiplyScalar(0.3); } }
    this.body(dt, fwd, side, rise, on); return went;
  }
  /** Back to a place that is surely in the open. */
  rescue(to: Vector3) { this.free = to.clone(); }
  private shoveTo = new Vector3(); private shoveT = 0; private a1 = new Vector3(); private a2 = new Vector3(); private a3 = new Vector3(); private a4 = new Vector3(); private jam = 0; /** No room on any side. */ private tight = false; private free: Vector3 | null = null; /** A place in the open near p. */ open: (p: Vector3) => Vector3 | null = () => null;
  view(o = new Vector3()) { const c = Math.cos(this.eyePitch); return o.set(-Math.sin(this.eyeYaw) * c, Math.sin(this.eyePitch), -Math.cos(this.eyeYaw) * c); }
  /** The bird itself turns after the eye, leans into the turn, and stands up in the air when it stands still. */
  private body(dt: number, fwd: number, side: number, rise: number, on: number) {
    const v = this.vel, l = v.length(), o = this.yaw, d = Math.atan2(Math.sin(this.eyeYaw - this.yaw), Math.cos(this.eyeYaw - this.yaw)); this.yaw += d * (1 - Math.exp(-4.6 * dt)); this.shift = damp(this.shift, side, 4, dt); const y = clamp((this.yaw - o) / Math.max(1e-3, dt), -3.2, 3.2) * 0.42 - this.shift * 0.62; this.yawV = damp(this.yawV, y, 9, dt); this.speed = l;
    this.hover = damp(this.hover, smooth(10, 3.5, l) + 0.55 * smooth(-0.2, -0.8, fwd), 3.2, dt); const p = l > 2 ? Math.asin(clamp(v.y / l, -1, 1)) * smooth(2, 12, l) * 0.8 + this.eyePitch * 0.2 : 0, op = this.pitch; this.pitch = damp(this.pitch, clamp(p + this.hover * 0.55, -1.35, 1.1), 5.5, dt); this.pitchV = damp(this.pitchV, (this.pitch - op) / Math.max(1e-3, dt), 6, dt); void rise; void on;
  }
  /** The end, over the clouds: always onward, wherever the eye turns. */
  glide(dt: number, look: [number, number], side: number, fast: boolean, ground: number) {
    this.eyeYaw -= look[0] + side * dt * 0.9; this.eyePitch = clamp(this.eyePitch - look[1], -0.7, 0.6); const g = this.guide, dy = Math.atan2(Math.sin(g.yaw - this.eyeYaw), Math.cos(g.yaw - this.eyeYaw)); this.eyeYaw += dy * (1 - Math.exp(-g.k * 1.1 * dt)); this.eyePitch += (g.pitch - this.eyePitch) * (1 - Math.exp(-g.k * 1.1 * dt));
    const d = Math.atan2(Math.sin(this.eyeYaw - this.yaw), Math.cos(this.eyeYaw - this.yaw)), o = this.yaw; this.yaw += d * (1 - Math.exp(-2.6 * dt)); this.yawV = damp(this.yawV, (this.yaw - o) / Math.max(1e-3, dt), 6, dt); const op = this.pitch; this.pitch = damp(this.pitch, this.eyePitch, 2.6, dt); this.pitchV = damp(this.pitchV, (this.pitch - op) / Math.max(1e-3, dt), 6, dt); this.haste = damp(this.haste, fast ? 1 : 0, 2, dt); this.hover = 0; this.speed = damp(this.speed, this.base * (1 - Math.sin(this.pitch) * 0.5) + 24 * this.haste, 1.2, dt); this.dir(this.vel).multiplyScalar(this.speed); this.pos.addScaledVector(this.vel, dt); if (this.pos.y < ground + 3) { this.pos.y = ground + 3; this.eyePitch = Math.max(this.eyePitch, 0.12); }
  }
  /** The eye behind it, never on the far side of a wall. */
  private room = 6; private at = new Vector3(); private ready = false; private lean = 0;
  follow(cam: PerspectiveCamera, dt: number, hit: Hit | null, snap = false) {
    const c = this.cam, f = this.view(this.a1), t = V.copy(this.pos).addScaledVector(f, -(c.dist + 1.1 * smooth(18, 60, this.speed))); t.y += c.up + Math.max(0, -f.y) * 0.7; const b = W.copy(this.pos); b.y += 0.55; const d = this.a2.subVectors(t, b), l = d.length(); d.divideScalar(l);
    if (hit) { const free = Math.max(0.7, hit.ray(b, d, l + 0.7) - 0.7); this.room = snap ? free : free < this.room ? damp(this.room, free, 26, dt) : damp(this.room, free, 3, dt); if (this.room < l) t.copy(b).addScaledVector(d, this.room); }
    // Stiff along the line of sight, soft across it
    if (snap || !this.ready) { this.at.copy(t); this.ready = true; } else { this.at.addScaledVector(this.vel, dt); this.at.lerp(t, 1 - Math.exp(-(this.room < l ? 20 : 10.5) * dt)); } cam.position.copy(this.at); if (hit) { const r = hit.near(cam.position, 0.5, this.a3); if (r < 0.5 && this.a3.lengthSq() > 1e-9) cam.position.addScaledVector(this.a3.normalize(), 0.5 - r); }
    this.lean = damp(this.lean, this.roll * 0.11, 4, dt); this.fov = snap ? c.fov : damp(this.fov, c.fov + 15 * smooth(20, 72, this.speed), 3, dt); E.set(this.eyePitch, this.eyeYaw, this.lean); cam.quaternion.setFromEuler(E); cam.up.set(0, 1, 0); cam.fov = this.fov;
  }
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
    const w = Math.max(work, this.bursts > 0 ? 0.62 : 0); this.beatAmt = damp(this.beatAmt, w, w > this.beatAmt ? 7 : 3.2, dt); const f = 2.7 + 1.2 * work + 0.7 * this.hover; if (this.beatAmt > 0.03) { const o = b.beat; b.beat += dt * f * Math.PI * 2; if (Math.floor(o / 6.283) !== Math.floor(b.beat / 6.283)) { if (this.bursts > 0) this.bursts--; this.onBeat(this.beatAmt); } } else b.beat = damp(b.beat % 6.283, 0, 2, dt);
    b.power = this.beatAmt; b.fold = damp(b.fold, clamp(tuck + smooth(0.25, 0.9, -this.pitch) * 0.34), 3.4, dt); const y = clamp(this.yawV, -1.2, 1.2); b.foldR = damp(b.foldR, Math.max(0, -y) * 0.16, 4, dt); b.foldL = damp(b.foldL, Math.max(0, y) * 0.16, 4, dt);
    b.load = damp(b.load, 0.25 + Math.abs(y) * 0.45 + clamp(this.pitchV) * 0.5 - smooth(0.3, 1, -this.pitch) * 0.2, 4, dt); b.flutter = clamp((this.speed - 40) / 60, 0, 1) * 0.5 + this.bump * 0.6; b.fan = damp(b.fan, 0.3 + Math.abs(y) * 0.5 + 0.65 * this.hover, 3, dt); b.tailRoll = damp(b.tailRoll, y * 0.35, 4, dt); b.tailPitch = damp(b.tailPitch, -this.pitchV * 0.35, 4, dt);
    b.headRoll = -this.roll * 0.55; b.headYaw = damp(b.headYaw, y * 0.32 + 0.05 * Math.sin(this.t * 0.7), 3, dt); b.headPitch = damp(b.headPitch, -this.pitch * 0.2 + this.pitchV * 0.12, 4, dt); this.bump = damp(this.bump, 0, 2.5, dt);
    const bob = Math.sin(b.beat - 1.3) * 0.055 * this.beatAmt; b.root.position.copy(this.pos); b.root.position.y -= bob * 1.9; E.set(this.pitch * 0.9 + 0.03, this.yaw, this.roll + this.bump * 0.25 * Math.sin(this.t * 19)); b.root.quaternion.setFromEuler(E); b.pose();
  }
}
