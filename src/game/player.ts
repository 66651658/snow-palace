import { PerspectiveCamera, Quaternion, Vector3 } from 'three';
import type { Events } from '../core/events';
import type { Input } from '../core/input';
import { clamp, damp, lerp, smooth } from '../core/math';
import { U } from '../render/shared';
import { WORLD_R } from '../world/places';
import type { World } from '../world/world';
import { Bird } from './bird';

const UP = new Vector3(0, 1, 0);

export class Player {
  pos = new Vector3(); vel = new Vector3(); yaw = 0; pitch = 0;
  /** The way the bird itself points, a little behind the eye. */
  private byaw = 0; private bpitch = 0; private bank = 0;
  bird = new Bird();
  lampOn = true;
  /** 0 out, 1 burning. */
  flame = 1;
  /** 0 firelight, 1 the light of the horn. */
  horn = 0; hornWanted = false;
  perched: Vector3 | null = null;
  still = 0;
  radius = 0.75;
  cruise = 19; fast = 46;
  frozen = false;
  /** Sits on the post and may not leave it yet. */
  tied = false;
  boosting = 0;
  /** A push from outside: wind, blows. */
  shove = new Vector3();
  camDist = 8.8; camKick = 0; shake = 0;
  fwd = new Vector3(0, 0, -1);
  private camPos = new Vector3(); private camReady = false; private fov = 60;
  private n = new Vector3(); private a = new Vector3(); private b = new Vector3(); private q = new Quaternion();
  private lastBump = 0; private wasBoost = false;
  /** Pressing on against something: for how long, from where, and which way round it. */
  private jam = 0; private jamAt = new Vector3(); private hitWall = 0; private round = new Vector3(); private roundT = 0; private safe = new Vector3(); private safeT = 0; private wall = new Vector3();
  hidden = false;
  /** The world turns over: the eye rolls. */
  roll = 0;
  /** Posts one may sit down on. */
  posts: { p: Vector3; name: string }[] = []; private leftAt = 0; onPerch: ((i: number) => void) | null = null;

  constructor(private world: World, private events: Events) {}

  put(x: number, y: number, z: number, yaw = 0, pitch = 0) {
    this.pos.set(x, y, z); this.vel.set(0, 0, 0); this.yaw = this.byaw = yaw; this.pitch = this.bpitch = pitch; this.camReady = false; this.perched = null; this.shove.set(0, 0, 0); this.safe.set(x, y, z); this.jam = 0; this.jamAt.set(x, y, z);
  }

  update(dt: number, input: Input, time: number) {
    const [lx, ly] = input.take();
    if (!this.frozen) { this.yaw -= lx; this.pitch = clamp(this.pitch - ly, -1.45, 1.3); }
    const cp = Math.cos(this.pitch), f = this.fwd.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp);
    const on = input.enabled && !this.frozen;
    const F = on ? input.fwd : 0, S = on ? input.side : 0, R = on ? input.rise : 0, boost = on && input.boost && (F > 0 || Math.abs(S) + Math.abs(R) < 0.1);
    if (this.perched) {
      if (on && !this.tied && (F > 0.1 || R > 0.1 || boost)) { this.perched = null; this.leftAt = time; this.vel.set(0, 5, 0).addScaledVector(f, 6); }
      else { this.pos.lerp(this.perched, damp(4, dt)); this.vel.multiplyScalar(Math.exp(-6 * dt)); }
    }
    if (!this.perched) {
      this.boosting += ((boost ? 1 : 0) - this.boosting) * damp(boost ? 2.4 : 1.4, dt);
      // A stoop is faster than any wingbeat, a climb slower
      const slope = f.y < 0 ? 1 + 0.75 * -f.y * (0.45 + 0.55 * this.boosting) : 1 - 0.34 * f.y;
      const sp = (F > 0 ? F : F * 0.5) * lerp(this.cruise, this.fast, this.boosting) * slope;
      const go = this.boosting > 0.5 && F <= 0 && on && input.boost ? this.fast * 0.8 * slope : sp;
      this.a.copy(f).multiplyScalar(go);
      this.b.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      this.a.addScaledVector(this.b, S * this.cruise * 0.72); this.a.y += R * this.cruise * 0.72;
      const active = Math.abs(F) + Math.abs(S) + Math.abs(R) > 0.05 || boost;
      this.vel.lerp(this.a, damp(active ? 1.9 : 1.15, dt));
      this.vel.addScaledVector(this.shove, dt); this.shove.multiplyScalar(Math.exp(-2.2 * dt));
      // The edge of the world: the wind turns against you
      const r = Math.hypot(this.pos.x, this.pos.z);
      if (r > WORLD_R - 70 && !this.world.elsewhere) { const k = smooth(WORLD_R - 70, WORLD_R + 40, r) * 60 * dt; this.vel.x -= (this.pos.x / r) * k; this.vel.z -= (this.pos.z / r) * k; }
      if (this.pos.y > 900 && !this.world.elsewhere) this.vel.y -= (this.pos.y - 900) * 0.4 * dt;
      const steps = Math.max(1, Math.ceil((this.vel.length() * dt) / 0.45));
      for (let i = 0; i < steps; i++) {
        this.pos.addScaledVector(this.vel, dt / steps);
        const d = this.world.solid(this.pos.x, this.pos.y, this.pos.z);
        if (d < this.radius) {
          this.world.normal(this.pos.x, this.pos.y, this.pos.z, this.n);
          this.pos.addScaledVector(this.n, Math.min(1.6, this.radius - d));
          const into = this.vel.dot(this.n);
          if (into < 0) {
            this.vel.addScaledVector(this.n, -into * 1.12); if (Math.abs(this.n.y) < 0.65 && f.dot(this.n) < -0.45) { this.hitWall = 0.25; this.wall.copy(this.n); }
            if (into < -7 && time - this.lastBump > 0.3) { this.lastBump = time; this.shake = Math.min(1, -into / 40); this.events.emit('bump', { speed: -into, pos: this.pos }); }
          }
        }
      }
      this.unstick(dt, active && on);
      if (boost !== this.wasBoost) { this.wasBoost = boost; if (boost) this.events.emit('boost', { on: true }); }
    }
    if (!this.perched && on && !boost && time - this.leftAt > 2.4 && this.vel.lengthSq() < 170) for (let i = 0; i < this.posts.length; i++) { const q = this.posts[i].p; if (q.distanceToSquared(this.pos) < 7.5) { this.perched = q.clone(); this.vel.set(0, 0, 0); this.onPerch?.(i); break; } }
    const v = this.vel.length();
    this.still = v < 1.6 ? this.still + dt : 0;

    // The body turns after the eye, and leans into the turn
    let dy = this.yaw - this.byaw; dy -= Math.round(dy / (Math.PI * 2)) * Math.PI * 2;
    const turn = damp(7, dt);
    this.byaw += dy * turn; this.bpitch += (clamp(v > 2 ? Math.asin(clamp(this.vel.y / v, -1, 1)) * 0.75 + this.pitch * 0.25 : 0, -1.4, 1.1) - this.bpitch) * damp(5, dt);
    const want = clamp(dy * 2.4 - (this.perched ? 0 : S * 0.55), -1.15, 1.15);
    this.bank += (want - this.bank) * damp(5, dt);
    const g = this.bird;
    g.root.position.copy(this.pos);
    g.root.rotation.set(this.bpitch, this.byaw, this.bank, 'YXZ');
    g.root.visible = g.lamp.visible = g.cord.visible = !this.hidden;
    g.update(dt, { speed: v / this.cruise, climb: v > 3 ? this.vel.y / v : 0, bank: this.bank, effort: this.boosting * clamp(1 + f.y * 2), vel: this.vel, perched: !!this.perched });
    g.root.updateMatrixWorld(true);
    g.swing(dt, this.vel, this.perched ? 0.3 : 0.62);

    const lit = this.lampOn ? this.flame : 0;
    this.horn += ((this.hornWanted ? 1 : 0) - this.horn) * damp(4, dt);
    const fl = 1 + 0.07 * Math.sin(time * 11) * Math.sin(time * 6.1);
    g.flame.value += (lit * fl - g.flame.value) * damp(9, dt); g.hue.value = this.horn;
    const e = g.flame.value * 1.0;
    U.uLampCol.value.setRGB(lerp(2.7, 0.35, this.horn) * e, lerp(1.32, 1.9, this.horn) * e, lerp(0.44, 1.5, this.horn) * e);
    U.uGhost.value = this.horn * lit;
  }

  /** Nobody stays pinned to a wall: the falcon finds its way round, and in the worst case back to where it last was free. */
  private unstick(dt: number, want: boolean) {
    const p = this.pos, w = this.world, room = (d: Vector3, far: number) => w.solid(p.x + this.wall.x * 1.2 + d.x * far, p.y + this.wall.y * 1.2 + d.y * far, p.z + this.wall.z * 1.2 + d.z * far);
    if ((this.safeT -= dt) < 0) { this.safeT = 0.7; if (w.solid(p.x, p.y, p.z) > 2.6) this.safe.copy(p); }
    this.hitWall -= dt; this.roundT -= dt;
    if (!want || p.distanceToSquared(this.jamAt) > 6) { this.jam = 0; this.jamAt.copy(p); } else this.jam += dt;
    if (want && this.hitWall > 0 && (this.jam > 0.35 || this.roundT > 0)) {
      if (this.roundT <= 0 || room(this.round, 5) < 1.2) { const n = this.wall, s = new Vector3(n.z, 0, -n.x).normalize(), l: [Vector3, number][] = [[UP, 1.25], [s, 1], [s.clone().negate(), 1], [new Vector3(0, -1, 0), 0.6]]; let b = -1e9; for (const [d, k] of l) { const v = Math.min(room(d, 5), 6) * k + Math.min(room(d, 14), 9) * k + this.fwd.dot(d) * 3; if (v > b) { b = v; this.round.copy(d); } } }
      this.roundT = 0.9; this.vel.addScaledVector(this.round, 30 * dt);
    }
    if (this.jam > 3.2) { const d = new Vector3(), best = new Vector3(0, 1, 0); let b = -1e9; for (let i = 0; i < 26; i++) { const y = 1 - (i / 25) * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; d.set(Math.cos(a) * r, y, Math.sin(a) * r); const v = w.solid(p.x + d.x * 3, p.y + d.y * 3, p.z + d.z * 3) + w.solid(p.x + d.x * 7, p.y + d.y * 7, p.z + d.z * 7); if (v > b) { b = v; best.copy(d); } } this.vel.addScaledVector(best, 60 * dt); }
    if ((this.jam > 6 || w.solid(p.x, p.y, p.z) < -4) && this.safe.lengthSq() > 0) { this.jam = 0; const { yaw, pitch } = this; this.put(this.safe.x, this.safe.y, this.safe.z, yaw, pitch); }
  }
  /** Moved without anyone noticing. */
  jump(dz: number) { this.camPos.z += dz; this.bird.root.position.z += dz; this.bird.lamp.position.z += dz; this.bird.cord.position.z += dz; U.uLampPos.value.z += dz; }

  camera(cam: PerspectiveCamera, dt: number, input: Input) {
    const f = this.fwd, v = this.vel.length();
    const dist = this.camDist + clamp(v / 46) * 1.6 + this.camKick;
    const t = this.a.copy(this.pos).addScaledVector(f, -dist).addScaledVector(UP, 1.9 + clamp(-f.y) * 0.8);
    // Come nearer when there is rock behind
    this.b.copy(this.pos).addScaledVector(UP, 0.7);
    const dx = t.x - this.b.x, dy = t.y - this.b.y, dz = t.z - this.b.z, L = Math.hypot(dx, dy, dz);
    let k = 1; for (let s = 0.6; s < L;) { const d = this.world.solid(this.b.x + (dx * s) / L, this.b.y + (dy * s) / L, this.b.z + (dz * s) / L); if (d < 0.42) { k = Math.max(0.12, (s - 0.3) / L); break; } s += Math.max(0.3, d * 0.7); }
    t.set(this.b.x + dx * k, this.b.y + dy * k, this.b.z + dz * k);
    if (!this.camReady) { this.camPos.copy(t); this.camReady = true; } else {
      // Rigid along the view, soft across it
      this.camPos.addScaledVector(this.vel, dt); this.camPos.lerp(t, damp(k < 0.98 ? 16 : 8.5, dt));
    }
    cam.position.copy(this.camPos);
    this.shake = Math.max(0, this.shake - dt * 1.4);
    const s = this.shake * this.shake * 0.5, w = performance.now() / 1000;
    cam.position.x += Math.sin(w * 61) * s; cam.position.y += Math.sin(w * 47 + 1) * s;
    cam.rotation.set(this.pitch, this.yaw, this.roll + this.bank * 0.09 + Math.sin(w * 53) * s * 0.02, 'YXZ');
    this.fov += (60 + 17 * smooth(20, 74, v) - this.fov) * damp(3, dt);
    cam.fov = this.fov * (cam.aspect < 1 ? 1.25 : 1); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    void input; void this.q;
  }
}
