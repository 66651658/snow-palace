import { Color, Vector3 } from 'three';
import { clamp, damp, smooth } from '../core/math';
import type { Fire } from './fire';
import type { Hearts } from './hearts';
import { Path } from './path';

const P = new Vector3(), D = new Vector3(), S = new Vector3(), U = new Vector3(), Q = new Vector3(), UP = new Vector3(0, 1, 0), WHITE = new Color(1, 0.86, 0.62);
interface Spirit { path: Path; s: number; v: number; c: Color; size: number; wait: number; guide: boolean; hist: Float32Array; n: number; k: number; t: number; out: boolean; step: number; m: number }
export interface Way { v?: number; c: Color; size?: number; wait?: number; /** Goes no farther ahead than one can follow, and shows the way. */ guide?: boolean }
const TAIL = 44;
/** Birds of light. They leave a great lamp when it catches and light whatever little lamp they pass; one of them knows the way to the next. */
export class Spirits {
  all: Spirit[] = []; onWing: (p: Vector3) => void = () => {}; /** Whether one can see from here to there. */ sees: (a: Vector3, b: Vector3) => boolean = () => true; private look = 0; private clear2 = true; /** How far along its way the falcon has come. */ near = 0;
  constructor(private fire: Fire, private hearts: Hearts) {}
  clear() { this.all.length = 0; }
  fly(p: Vector3[] | Path, o: Way) { if (!(p instanceof Path)) { if (p.length < 2) return; p = new Path(p, 10); } this.all.push({ path: p, s: 0, v: o.v ?? 55, c: o.c, size: (o.size ?? 1) * 1.55, wait: o.wait ?? 0, guide: !!o.guide, hist: new Float32Array(TAIL * 3), n: 0, k: 0, t: Math.random() * 9, out: false, step: 0, m: 0 }); }
  /** The one that shows the way, if there is one now. */
  get guide() { return this.all.find((q) => q.guide && !q.out) ?? null; }
  dismiss() { for (const q of this.all) if (q.guide) q.out = true; }
  update(dt: number, bird: Vector3, eye: Vector3) {
    for (let j = this.all.length - 1; j >= 0; j--) {
      const q = this.all[j]; if ((q.wait -= dt) > 0) continue; if (!q.n) this.onWing(q.path.at(0, P)); q.t += dt;
      let v = q.v; if (q.guide) { const d = q.path.at(q.s, P).distanceTo(bird), near = (this.near = q.path.nearest(bird, Math.max(0, q.s - 170), 200)), ahead = q.s - near; this.look -= dt; if (this.look < 0) { this.look = 0.2; this.clear2 = this.sees(bird, P); } v = ahead > 74 ? lerpTo(q.v, 5, smooth(74, 105, ahead)) : ahead < 36 ? q.v * 1.9 : this.clear2 ? q.v * 1.15 : 4; if (d > 330) q.out = true; }
      if (q.guide && q.s > q.path.length - 6) v = 0; /* it waits there until the lamp burns */ q.s += v * dt; if (q.s > q.path.length) q.out = true; q.k = damp(q.k, q.out ? 0 : 1, q.out ? 2.2 : 4, dt); if (q.out && q.k < 0.02) { this.all.splice(j, 1); continue; }
      // When it has to wait for the falcon it circles on the spot rather than hanging there
      const slow = q.guide ? 1 - smooth(8, 40, v) : 0; q.path.at(q.s, P); q.path.at(q.s + 2.5, D).sub(P).normalize(); S.crossVectors(D, UP).normalize(); U.crossVectors(S, D); const w = q.t * 2.1, r = 1.6 + 5.5 * slow; P.addScaledVector(S, Math.sin(w) * r).addScaledVector(U, Math.cos(w * 0.8) * r * 0.55 + 1); if (slow > 0.2) D.addScaledVector(S, Math.cos(w) * slow * 1.5).normalize(), S.crossVectors(D, UP).normalize(), U.crossVectors(S, D);
      q.step -= dt; if (q.step <= 0 || !q.n) { q.step = 0.022; q.m++; q.hist.copyWithin(3, 0, (TAIL - 1) * 3); q.n = Math.min(TAIL, q.n + 1); } q.hist[0] = P.x; q.hist[1] = P.y; q.hist[2] = P.z; if (!q.out) this.hearts.call(P, 13); const e2 = P.distanceToSquared(eye); if (e2 > 700 * 700) continue; this.shape(q, P, eye);
    }
  }
  private shape(q: Spirit, p: Vector3, eye: Vector3) {
    const f = this.fire, z = q.size, k = q.k, beat = Math.sin(q.t * 11), far = clamp(p.distanceTo(eye) / 160, 1, 2.2); f.put(p, 0.55 * z * far, WHITE, 9 * k); f.put(p, 3.2 * z * far, q.c, 0.75 * k); f.put(p, 9 * z, q.c, 0.10 * k); this.hearts.glow(p.x, p.y, p.z, 60, 130 * k * z, q.c, eye);
    // Two wings of sparks, bent back at the tips, and a head before them
    f.put(Q.copy(p).addScaledVector(D, 1.0 * z), 0.32 * z * far, WHITE, 8 * k); for (const a of [-1, 1]) for (let i = 1; i <= 9; i++) { const u = i / 9, up = (0.35 + beat * 1.15) * u * u * 2.0 - 0.25 * u; Q.copy(p).addScaledVector(S, a * u * 3.6 * z * (1 - 0.18 * Math.abs(beat))).addScaledVector(U, up * z).addScaledVector(D, (0.5 * Math.sin(u * 3.1) - 1.9 * u * u) * z); f.put(Q, (0.46 - 0.26 * u) * z * far, i < 5 ? WHITE : q.c, (7 - 3 * u) * k); if (i % 3 === 0) f.put(Q, 1.5 * z, q.c, 0.4 * k); }
    // What it leaves in the air behind it
    const h = q.hist; for (let i = 2; i < q.n; i++) { const u = i / TAIL, l = i * 3, J = (0.25 + 1.7 * u) * z, e = ((q.m - i) % 997 + 997) % 997, x = Math.sin(e * 7.3) * J, y = Math.cos(e * 5.1) * J; Q.set(h[l] + x, h[l + 1] + y - 2.4 * u * u, h[l + 2] + Math.sin(e * 3.7) * J); f.put(Q, (0.14 + 0.30 * ((e * 0.618) % 1)) * (1 - 0.5 * u) * z * far, i < 9 ? WHITE : q.c, 7 * (1 - u) ** 1.3 * k); if (i % 5 === 0) f.put(Q, 1.7 * z * (1 - u * 0.5), q.c, 0.28 * (1 - u) * k); }
  }
}
const lerpTo = (a: number, b: number, k: number) => a + (b - a) * k;
