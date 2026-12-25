import { Euler, Matrix4, Vector3 } from 'three';
import { clamp, damp } from '../core/math';
import type { Realm } from '../game/realm';
import { BOUGH } from '../world/dress';
import { Kin, type Beast, type Grip } from './kin';

const P = new Vector3(), C = new Vector3(), T = new Vector3(), U = new Vector3(), S = new Vector3(), N = new Vector3(), F = new Vector3(), M = new Matrix4(), A = new Matrix4(), B = new Matrix4(), UP = new Vector3(0, 1, 0), E = new Euler(), ONE = new Vector3(), SIZE = 2.7;
/** height of the hips, lean, neck, left arm, right arm, elbows, thighs, knees, arms to the side, tail */
type Pose = number[];
const SIT: Pose = [0.15, 0.30, -0.25, -0.55, -0.5, -0.75, -0.8, -1.95, -1.85, 2.25, 2.2, 0.12, 0.12, 0.5], REACH: Pose = [0.58, -0.10, -0.55, -2.75, -2.5, -0.25, -0.35, -0.12, 0.16, 0.22, 0.12, 0.25, 0.25, 0.2], EARS: Pose = [0.17, 0.55, 0.25, -2.35, -2.35, -2.05, -2.05, -2.0, -2.0, 2.3, 2.3, 0.62, 0.62, 0.9], LEAP: Pose = [0.45, 0.95, -0.75, -2.35, -2.2, -0.2, -0.3, 0.55, 0.85, 0.35, 0.5, 0.2, 0.2, -0.3], FACE: Pose = [0.30, 0.35, 0.35, -1.75, -1.7, -1.75, -1.7, -1.2, -1.1, 1.7, 1.6, -0.1, -0.1, 0.7];
interface Monkey { b: number; s: number; a: number; p: Vector3; up: Vector3; f: Vector3; q: Pose; mode: 'sit' | 'run' | 'leap'; to: number; t: number; go: number; from: Vector3; land: { b: number; s: number; a: number; p: Vector3; up: Vector3 } | null; k: number; long: number; ears: number; bare: number; lamp: boolean; tired: number; ph: number; step: number; look: number; leaps: number; reach: number }
/** They live in the crown, each behind a mask of bronze. Whatever shines is theirs. */
export class Monkeys implements Beast {
  id = 'monkey'; icon = 'mask'; name = '面具猴'; awake = true; at = new Vector3(660, 400, 0); all: Monkey[] = []; private k: Record<string, Kin> = {}; private spots: { b: number; s: number; a: number; p: Vector3; up: Vector3 }[] = []; private seed = 5; thief: Monkey | null = null; private wait = 0; private loose: { p: Vector3; v: Vector3; t: number } | null = null; private chat = 3;
  constructor(private w: Realm, n = 14) {
    for (const [p, m] of [['mbody', 1], ['mhead', 1], ['mmask', 1], ['marm', 2], ['mfore', 2], ['mthigh', 2], ['mshin', 2], ['mtail', 1]] as const) this.k[p] = new Kin(w.things.group, w.things, p, n * m + 2, { grain: p === 'mmask' ? 6 : 2 });
    // Every place where one can sit
    BOUGH.forEach((b, i) => { if (i < 3 || i === 5 || i === 6) return; for (let s = b.length * (i < 7 ? 0.35 : 0.12); s < b.length - 5; s += 7) for (const a of [0, 0.5, -0.5]) { const q = { b: i, s, a, p: new Vector3(), up: new Vector3() }; if (this.on(i, s, a, q.p, q.up)) this.spots.push(q); } });
    for (let i = 0; i < n; i++) { const c = i < 11 ? this.spots.filter((q) => q.b >= 7) : this.spots.filter((q) => q.b < 7), q = c[Math.floor(this.r() * c.length)]; this.all.push({ b: q.b, s: q.s, a: q.a, p: q.p.clone(), up: q.up.clone(), f: new Vector3(this.r() - 0.5, 0, this.r() - 0.5).normalize(), q: SIT.slice(), mode: 'sit', to: q.s, t: this.r() * 5, go: 2 + this.r() * 5, from: new Vector3(), land: null, k: 0, long: 1, ears: 0, bare: 0, lamp: false, tired: 0, ph: this.r() * 6, step: 0, look: 0, leaps: 0, reach: 0 }); }
  }
  private r() { return (this.seed = (this.seed * 16807) % 2147483647) / 2147483647; }
  /** A place on the bark of a bough, and which way is up there. */
  private on(b: number, s: number, a: number, o: Vector3, up: Vector3) { const r = BOUGH[b].at(s, C, T); U.copy(UP).addScaledVector(T, -T.y).normalize(); S.crossVectors(T, U); N.copy(U).multiplyScalar(Math.cos(a)).addScaledVector(S, Math.sin(a)); o.copy(C).addScaledVector(N, r + 9); F.copy(N).negate(); const l = this.w.hit.ray(o, F, r + 12); if (l > r + 11.5 || l < 0.5) return false; o.addScaledVector(F, l); up.copy(N).lerp(UP, 0.35).normalize(); return true; }
  private leap(m: Monkey, to: Monkey['land']) { if (!to) return; m.mode = 'leap'; m.from.copy(m.p); m.land = to; m.k = 0; m.long = clamp(m.p.distanceTo(to.p) / 27, 0.45, 2.6); m.leaps++; this.w.snd?.at('gust', m.p, 0.10, { rate: 1.9 }); }
  /** The best spot one leap away. */
  private spot(m: Monkey, score: (p: Vector3) => number, reach = 58) { let b = -1e9, o: Monkey['land'] = null; for (const q of this.spots) { const d = q.p.distanceTo(m.p); if (d > reach || d < 9) continue; const s = score(q.p); if (s <= b) continue; P.copy(m.p).addScaledVector(m.up, 3); N.copy(q.p).addScaledVector(q.up, 3).sub(P); const l = N.length(); if (this.w.hit.ray(P, N.divideScalar(l), l) < l - 1) continue; b = s; o = q; } return o; }
  heard(p: Vector3) { for (const m of this.all) { const d = m.p.distanceTo(p); if (d > 95) continue; m.ears = 2.6 + this.r(); if (m.lamp) { this.lose(m); this.w.finds.find('monkey2', m.p); } } this.w.snd?.at('chitter', this.all[0].p, 0.4, { rate: 1.1, reach: 40 }); }
  private lose(m: Monkey) { m.lamp = false; this.thief = null; this.wait = 16; if (this.w.lamp.mode === 'taken') { this.w.lamp.p.copy(this.hand(m)); this.w.lamp.drop(P.set(0, 2, 0)); } }
  private hand(m: Monkey) { return F.copy(m.p).addScaledVector(m.up, 1.18 * SIZE).addScaledVector(m.f, 0.45 * SIZE); }
  grips(o: Grip[]) {
    for (const m of this.all) { if (m.p.distanceToSquared(this.w.f.pos) > 900) continue; const h = new Vector3().copy(m.p).addScaledVector(m.up, 0.85 * SIZE).addScaledVector(m.f, 0.3 * SIZE);
      if (m.lamp) o.push({ p: h, r: 9, take: () => { m.lamp = false; this.thief = null; this.wait = 14; m.ears = 0; m.reach = 1.5; this.w.lamp.back(); this.w.snd?.at('chitter', m.p, 0.6); this.w.finds.find('monkey2', m.p); return null; } });
      else if (m.bare <= 0) o.push({ p: h, r: 6.5, take: () => { m.bare = 45; this.w.snd?.at('screech', m.p, 0.35, { rate: 1.5 }); this.w.finds.find('monkey3', m.p); const q = { p: h, v: new Vector3(), t: -1 }; this.loose = q; const to = this.spot(m, (p) => p.distanceTo(this.w.f.pos), 45); this.leap(m, to); return { carry: (c) => { q.p.copy(c); q.t = 0; }, drop: (v) => { q.v.copy(v); q.t = 0.01; } }; } }); }
  }
  update(dt: number) {
    const w = this.w, bird = w.f.pos, L = w.lamp; this.wait -= dt; let near = 1e9; this.at.copy(this.thief ? this.thief.p : this.all[0].p);
    // A lamp that hangs alone does not hang there for long
    if (!this.thief && this.wait < 0 && L.away && L.mode !== 'taken' && L.mode !== 'fall' && L.t > 4) { let b = 190; for (const m of this.all) { const d = m.p.distanceTo(L.p); if (d < b && m.mode !== 'leap') { b = d; this.thief = m; } } if (this.thief) { this.thief.leaps = 0; this.wait = 25; w.snd?.at('chitter', this.thief.p, 0.5, { reach: 50 }); } }
    if (this.thief && !this.thief.lamp && (!L.away || L.mode === 'taken' || this.thief.leaps > 14)) { this.thief = null; this.wait = 8; } if (this.thief?.lamp && L.mode !== 'taken') { this.thief.lamp = false; this.thief = null; this.wait = 14; }
    const V = w.swarm; for (const m of this.all) {
      const d = m.p.distanceTo(bird); if (d < near) near = d; m.t += dt; m.ears -= dt; m.bare -= dt; m.reach = damp(m.reach, 0, 0.6, dt); m.tired = Math.max(0, m.tired - dt * 0.12); if (d > 620 && !m.lamp && m !== this.thief) continue; const old = P.copy(m.p).clone(); let want = SIT, run = false;
      if (m.mode === 'leap') {
        const q = m.land!; m.k += dt / m.long; const u = Math.min(1, m.k), h = 4 + m.from.distanceTo(q.p) * 0.16; m.p.lerpVectors(m.from, q.p, u); m.p.y += 4 * h * u * (1 - u); m.up.lerp(u < 0.75 ? UP : q.up, 1 - Math.exp(-6 * dt)).normalize(); want = LEAP; if (u >= 1) { m.mode = 'sit'; m.b = q.b; m.s = q.s; m.a = q.a; m.up.copy(q.up); m.t = 0; m.go = m === this.thief ? 0.25 + 0.3 * m.tired : 1 + this.r() * 5; m.land = null; if (m === this.thief && !m.lamp && L.away && L.mode !== 'taken' && m.p.distanceTo(L.p) < 6) { m.lamp = true; L.take(); w.snd?.at('chitter', m.p, 0.8, { rate: 1.2, reach: 60 }); w.finds.hear('monkey2', bird, m.p, '树冠里有猴子的叫声'); m.go = 1.2; } }
      } else if (m.mode === 'run') {
        const s = Math.sign(m.to - m.s), v = m === this.thief ? 19 : 12; m.s += s * v * dt; if ((m.to - m.s) * s <= 0 || !this.on(m.b, m.s, m.a, P, N)) { m.mode = 'sit'; m.t = 0; m.go = 1.5 + this.r() * 5; } else { m.p.lerp(P, 1 - Math.exp(-14 * dt)); m.up.lerp(N, 1 - Math.exp(-6 * dt)).normalize(); BOUGH[m.b].at(m.s, C, T); F.copy(T).multiplyScalar(s); m.f.lerp(F, 1 - Math.exp(-9 * dt)).normalize(); } run = true;
      } else {
        const worms = V && V.n > 0 && V.c.distanceTo(m.p) < 55; if (worms) { F.copy(V.c).sub(m.p).setY(0).normalize(); if (d < 260 && V.n > 200) { w.finds.find('worm3', m.p); } } else F.copy(m.lamp ? bird : d < 90 ? bird : m.f).sub(m.lamp || d < 90 ? m.p : C.set(0, 0, 0)).setY(0).normalize(); m.f.lerp(F, 1 - Math.exp(-3 * dt)).normalize(); want = worms ? REACH : m.reach > 0.3 ? REACH : m.ears > 0 ? EARS : m.bare > 30 ? FACE : SIT;
        if (m === this.thief && m.ears <= 0) {
          if (!m.lamp) { if (m.t > m.go) { const l = m.p.distanceTo(L.p); P.copy(m.p).addScaledVector(m.up, 3); N.copy(L.p).sub(P).normalize(); if (l < 48 && w.hit.ray(P, N, l) > l - 2.5) { this.leap(m, { b: m.b, s: m.s, a: m.a, p: C.copy(L.p).addScaledVector(UP, -0.6).clone(), up: UP.clone() }); } else { const o = this.spot(m, (p) => -p.distanceTo(L.p)); if (o && o.p.distanceTo(L.p) < l - 4) this.leap(m, o); else { m.leaps = 99; } } } }
          else { L.p.copy(this.hand(m)); L.t = 0; want = d < 60 ? SIT : REACH; // it gets away, but not for ever
            if (d < 20 + 8 * (1 - m.tired) && m.t > m.go + m.tired * 1.1) { m.tired = Math.min(1.6, m.tired + 0.3); this.leap(m, this.spot(m, (p) => Math.min(80, p.distanceTo(bird)) - Math.abs(p.y - m.p.y) * 0.2 + this.r() * 12, 52)); } else if (d > 120 && m.t > 9) { const o = this.spot(m, (p) => -p.distanceTo(bird) + this.r() * 40); this.leap(m, o); } }
        } else if (m.t > m.go && m.ears <= 0 && !worms) { if (this.r() < 0.55) { const b = BOUGH[m.b]; m.to = clamp(m.s + (this.r() < 0.5 ? -1 : 1) * (10 + 34 * this.r()), b.length * 0.1, b.length - 7); m.mode = 'run'; } else this.leap(m, this.spot(m, () => this.r(), 46)); m.t = 0; m.go = 2 + this.r() * 6; if (d < 140 && (this.chat -= 1) < 0) { this.chat = 3 + this.r() * 4; w.snd?.at('chitter', m.p, 0.22, { rate: 0.9 + this.r() * 0.4, reach: 30 }); } }
      }
      if (m.mode === 'leap') { F.copy(m.p).sub(old).setY(0); if (F.lengthSq() > 1e-6) m.f.lerp(F.normalize(), 1 - Math.exp(-10 * dt)).normalize(); if (m.lamp) L.p.copy(this.hand(m)); }
      if (m.mode === 'run') m.ph += dt * (m === this.thief ? 17 : 13); const k = 1 - Math.exp(-(m.mode === 'leap' ? 12 : 8) * dt); if (run) { const c = Math.sin(m.ph), e = Math.sin(m.ph + 0.9), g = 0.06 * Math.sin(m.ph * 2); want = [0.44 + g, 1.12 + 0.12 * c, -0.95, -1.15 + 0.75 * c, -1.15 + 0.75 * Math.sin(m.ph + 0.5), -0.25, -0.25, -1.1 - 0.8 * c, -1.1 - 0.8 * e, 1.0 + 0.5 * e, 1.0 + 0.5 * c, 0.05, 0.05, -0.5 + 0.3 * c]; }
      if (m.lamp && !run && m.mode !== 'leap') { want = want.slice(); want[4] = -2.3; want[6] = -0.4; } for (let i = 0; i < 14; i++) m.q[i] += (want[i] - m.q[i]) * k;
    }
    if (near < 26) w.finds.find('monkey1', bird); { const q = this.loose; if (q && q.t > 0) { q.t += dt; q.v.y -= 15 * dt; q.p.addScaledVector(q.v, dt); if (w.hit.near(q.p, 0.8) < 0.8) { q.v.multiplyScalar(0.2); q.p.addScaledVector(UP, 0.05); } if (q.t > 6) this.loose = null; } }
  }
  /** Body and limbs, joint by joint. */
  draw(eye: Vector3) {
    const k = this.k; for (const n in k) k[n].begin(); const rot = (o: Matrix4, x: number, z = 0) => o.makeRotationFromEuler(E.set(x, 0, z)), part = (n: string, from: Matrix4, x: number, y: number, z: number, rx: number, rz: number, near: boolean) => { B.multiplyMatrices(from, A.makeTranslation(x, y, z)); B.multiply(rot(A, rx, rz)); k[n].put(B, near); return B.clone(); };
    for (const m of this.all) { const d = m.p.distanceTo(eye); if (d > 620) continue; const near = d < 55, q = m.q, L = k.mbody.light(m.p.x, m.p.y + 4, m.p.z); for (const n in k) k[n].same(L); U.copy(m.up); S.crossVectors(U, m.f).normalize(); F.crossVectors(S, U); M.makeBasis(S, U, F).scale(ONE.set(SIZE, SIZE, SIZE)).setPosition(P.copy(m.p).addScaledVector(U, (q[0] + 0.02) * SIZE)); const br = 0.02 * Math.sin(this.w.T * 2.2 + m.ph), body = part('mbody', M, 0, 0, 0, q[1] + br, 0, near), look = clamp(q[2] - 0.0, -1.2, 0.9), head = part('mhead', body, 0, 0.76, 0.14, look, 0, near); if (m.bare <= 0) part('mmask', head, 0, 0, 0, 0, 0, near);
      for (const e of [0, 1]) { const sx = e ? 1 : -1, arm = part('marm', body, sx * 0.2, 0.6, 0.0, q[3 + e] - q[1], sx * q[11 + e], near); part('mfore', arm, 0, -0.33, 0, q[5 + e], -sx * q[11 + e] * 0.7, near); const th = part('mthigh', M, sx * 0.11, 0.02, 0, q[7 + e], sx * 0.12, near); part('mshin', th, 0, -0.31, 0, q[9 + e], 0, near); } part('mtail', body, 0, 0.02, -0.13, q[13] - q[1] * 0.5 + 0.15 * Math.sin(this.w.T * 1.3 + m.ph), 0.15 * Math.sin(this.w.T * 0.9 + m.ph), near); }
    { const q = this.loose; if (q) { const L = k.mmask.light(q.p.x, q.p.y, q.p.z); void L; M.makeRotationX(q.t * 3).scale(ONE.set(SIZE, SIZE, SIZE)).setPosition(q.p); k.mmask.put(M, true); } } for (const n in k) k[n].end();
  }
}
