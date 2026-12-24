import { Color, Matrix4, Quaternion, Vector3 } from 'three';
import { clamp, smooth } from '../core/math';
import type { Fire } from './fire';
import type { Hearts } from './hearts';
import { DRAGONS } from './plan';
import type { Crowd, Solo } from './props';
import type { Things } from './things';

const N = 34, S = 9.5, LEN = 1.04 * 2 - 0.62, P = new Vector3(), D = new Vector3(), X = new Vector3(), Z = new Vector3(), M = new Matrix4(), Q = new Quaternion(), UP = new Vector3(0, 1, 0), K = new Vector3(), GREEN = new Color(0.40, 1.0, 0.50);
/** Nine dragons carry a coffin on nine chains. When their lamp burns they draw it up out of the well, and the lid moves. */
export class Nine {
  private links: Crowd; private box: Solo; private lid: Solo; private y = 0; private open = 0; private t = 99; private from: Vector3[] = []; private to: Vector3[] = []; private yaw = 0.35; private swing = 0; onGrind: (k: number) => void = () => {}; onLid: () => void = () => {}; private at = new Vector3(); private wait = 0;
  constructor(private t0: Things, private heart: Vector3) {
    const c = t0.coffin; this.at.copy(c); t0.dragons.forEach((d, i) => { this.from.push(d.at.clone()); const s = i / 9, y = (s < 0.5 ? 1 : -1) * 0, a = Math.atan2(d.dir.x, d.dir.z); void y; void a; const p = P.copy(d.at).sub(c).setY(0).normalize().clone().applyAxisAngle(UP, -this.yaw), k = 1 / Math.max(Math.abs(p.x) / 0.54, Math.abs(p.z) / 1.4); this.to.push(new Vector3(p.x * k, 0.42, p.z * k)); });
    const all: Matrix4[] = []; for (let i = 0; i < 9 * N; i++) all.push(new Matrix4()); this.build(-404, all); this.links = t0.many('link', all, { key: 'nine', reach: 90, grain: 4, cap: 160, solid: false, see: 520 }); const m = this.place(); this.box = t0.one('coffin', m, { grain: S, solid: false, near: 200, up: 0.4 }); this.lid = t0.one('lid', m, { grain: S, solid: false, near: 200, up: 0.2 }); this.settle(false);
  }
  private place() { return new Matrix4().compose(this.at, Q.setFromAxisAngle(UP, this.yaw), K.set(S, S, S)); }
  /** The chains hang from the jaws to the rim of the coffin, taut but heavy. */
  private build(y: number, out: Matrix4[]) { this.at.y = y; const B = this.place(); for (let i = 0; i < 9; i++) { const a = this.from[i], b = P.copy(this.to[i]).applyMatrix4(B).clone(), L = a.distanceTo(b), s = L / N / LEN * 1.02, sag = L * 0.045; let last = a.clone(); for (let k = 0; k < N; k++) { const u = (k + 1) / N, p = a.clone().lerp(b, u); p.y -= 4 * sag * u * (1 - u); D.copy(p).sub(last).normalize(); X.crossVectors(UP, D).normalize(); Z.crossVectors(X, D).normalize(); const m = out[i * N + k]; if (k % 2) M.makeBasis(X, D, Z); else M.makeBasis(Z, D, X.negate()); m.copy(M).scale(K.set(Math.min(2.4, s * 1.3), s, Math.min(2.4, s * 1.3))).setPosition(last.add(p).multiplyScalar(0.5)); last = p; } } }
  settle(lit: boolean) { this.t = lit ? 99 : -1; this.y = lit ? 1 : 0; this.open = lit ? 1 : 0; this.put(); }
  /** The lamp above it burns. */
  wake() { this.t = 0; }
  private put() { const y = -404 + 52 * this.y; this.build(y, this.links.all); this.links.all.forEach((m, i) => this.links.place(i, m)); this.links.soon(); const m = this.place(); m.setPosition(this.at.x + Math.sin(this.swing) * 0.5, y, this.at.z); for (const q of [this.box.mesh, this.box.far!]) q.matrix.copy(m); M.compose(P.set(0.60 * this.open, 0.74 - 0.06 * this.open, 0.34 * this.open), Q.setFromAxisAngle(Z.set(0.05, -0.62, -0.8).normalize(), 0.42 * this.open), K.set(1, 1, 1)); m.multiply(M); for (const q of [this.lid.mesh, this.lid.far!]) q.matrix.copy(m); this.heart.y = y + 19; }
  /** Keeps a bird out of the coffin. */
  shove(p: Vector3) { P.copy(p).sub(this.at).applyAxisAngle(UP, -this.yaw); P.y -= 5; const x = 7.6, y = 7.6, z = 17.2; if (Math.abs(P.x) > x || Math.abs(P.y) > y || Math.abs(P.z) > z) return; const a = x - Math.abs(P.x), b = y - Math.abs(P.y), c = z - Math.abs(P.z); if (a < b && a < c) P.x = Math.sign(P.x || 1) * x; else if (b < c) P.y = Math.sign(P.y || 1) * y; else P.z = Math.sign(P.z || 1) * z; P.y += 5; p.copy(P.applyAxisAngle(UP, this.yaw)).add(this.at); }
  update(dt: number, T: number, seen: boolean, fire: Fire, hearts: Hearts, eye: Vector3) {
    if (this.t >= 0 && this.t < 30) { const was = this.t; this.t += dt; this.y = smooth(1.2, 10.5, this.t); this.open = smooth(11.2, 14.2, this.t); this.swing = Math.sin(this.t * 1.7) * (1 - smooth(10, 16, this.t)); this.wait -= dt; if (this.t > 1 && this.t < 14 && this.wait < 0) { this.wait = 1.5; this.onGrind(clamp(this.t < 10.5 ? 0.9 : 0.6)); } if (was < 11.2 && this.t >= 11.2) this.onLid(); this.put(); }
    if (!seen || this.open < 0.05) return; const o = this.open, burst = this.t < 30 ? Math.exp(-Math.max(0, this.t - 12) * 0.35) : 0; hearts.glow(this.at.x, this.at.y + 11, this.at.z, 80, (190 + 420 * burst) * o, GREEN, eye); const n = 60 + Math.floor(160 * burst); for (let i = 0; i < n; i++) { const h = (i * 0.61803) % 1, u = (T * (0.07 + 0.05 * h + 0.10 * burst) + i * 0.7548) % 1, a = i * 2.4 + T * (0.5 + h) + u * 5, r = (2 + 22 * u * u + 2 * h) * (1 + burst); P.set(this.at.x + Math.cos(a) * r, this.at.y + 7 + (70 + 60 * burst) * u, this.at.z + Math.sin(a) * r); fire.put(P, 0.14 + 0.16 * h, GREEN, 7 * o * Math.sin(3.14 * Math.min(1, u * 1.1))); } fire.put(P.set(this.at.x, this.at.y + 8, this.at.z), 22, GREEN, 0.20 * o);
  }
}
void DRAGONS;
