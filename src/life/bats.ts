import { Matrix4, Vector3 } from 'three';
import { damp } from '../core/math';
import type { Realm } from '../game/realm';
import { trunk } from '../world/plan';
import { Kin, type Beast, type Grip } from './kin';

const P = new Vector3(), D = new Vector3(), X = new Vector3(), Y = new Vector3(), Z = new Vector3(), M = new Matrix4(), UP = new Vector3(0, 1, 0);
interface Bat { home: Vector3; p: Vector3; v: Vector3; fly: number; r: number; g: number; s: number }
/** They hang among the bells and look like them. Light scatters them, a cry sends them all up. */
export class Bats implements Beast {
  id = 'bat'; icon = 'bat'; name = '铃蝠'; awake = true; at = new Vector3(205, 520, -455); all: Bat[] = []; private hang: Kin; private wing: Kin; /** The swarm in the air: where, how many. */ c = new Vector3(205, 560, -455); n = 0; private mass = 0; private held: Bat | null = null; private claw = new Vector3(); private ring = 0; private groups: { c: Vector3; r: number; hot: number }[] = []; private near = false;
  constructor(private w: Realm) {
    this.hang = new Kin(w.things.group, w.things, 'batb', 330, { grain: 7, dust: 0.2 }); this.wing = new Kin(w.things.group, w.things, 'bat', 330, { grain: 5, flap: true }); let k = 3; const R = () => (k = (k * 16807) % 2147483647) / 2147483647, put = (p: Vector3, g: number) => { this.all.push({ home: p.clone(), p: p.clone(), v: new Vector3(), fly: 0, r: R(), g, s: 1.1 + 0.6 * R() }); };
    // Under the branches of twenty trees in the forest, and in two places inside the great tree
    const T = w.dress.trees.filter((_, i) => i === 0 || i % 7 === 3).slice(0, 20); for (const t of T) { const g = this.groups.length; this.groups.push({ c: new Vector3(t.p.x, t.p.y + t.s * 0.6, t.p.z), r: t.s * 0.5, hot: 0 }); for (let i = 0; i < (t.s > 60 ? 34 : 11); i++) { const a = R() * 6.28, r = t.s * (0.14 + 0.30 * R()); put(P.set(t.p.x + Math.cos(a) * r, t.p.y + t.s * (0.5 + 0.28 * R()), t.p.z + Math.sin(a) * r), g); } }
    for (const y of [-215, 60]) { const q = trunk(y), g = this.groups.length; let c: Vector3 | null = null; for (let i = 0; i < 90 && this.all.length < 320; i++) { const a = R() * 6.28, r = q[4] * (0.3 + 0.6 * R()); P.set(q[0] + Math.cos(a) * r, y, q[2] + Math.sin(a) * r); if (w.hit.near(P, 2) < 2) continue; const l = w.hit.ray(P, UP, 120); if (l > 110) continue; P.y += l - 0.4; if (!c) c = P.clone(); if (P.distanceTo(c) < 40) put(P, g); } this.groups.push({ c: c ?? new Vector3(q[0], y, q[2]), r: 34, hot: 0 }); }
  }
  private up(b: Bat, t: number) { if (b.fly <= 0) { b.v.set((Math.random() - 0.5) * 16, -4 - 8 * Math.random(), (Math.random() - 0.5) * 16); } b.fly = Math.max(b.fly, t); }
  heard(p: Vector3) { let any = 0; for (const b of this.all) { if (b.home.distanceTo(p) > 260 || b === this.held) continue; const d = b.home.distanceTo(p); this.up(b, 15 + 7 * b.r + d * 0.02); any++; } if (any > 30) { this.mass = 1; this.w.finds.find('bat2', p); for (let i = 0; i < 9; i++) this.w.snd?.play('bell', 0.12 + 0.1 * Math.random(), { rate: 0.8 + Math.random() * 0.9, at: 0.1 + i * 0.13 + Math.random() * 0.1, pan: Math.random() * 2 - 1, wet: 1 }); for (let i = 0; i < 5; i++) this.w.snd?.play('flap', 0.3, { rate: 1.2 + Math.random(), at: i * 0.1, wet: 0.6 }); } }
  grips(o: Grip[]) { if (!this.near) return; for (const b of this.all) if (b.fly <= 0 && b.p.distanceToSquared(this.w.f.pos) < 60) { o.push({ p: b.p, r: 6, take: () => { this.held = b; b.fly = 1; this.w.snd?.at('screech', b.p, 0.2, { rate: 2.2 }); return { carry: (c) => { this.claw.copy(c); }, drop: (v) => { this.held = null; b.v.copy(v); this.up(b, 7); } }; } }); } }
  update(dt: number) {
    const w = this.w, bird = w.f.pos, L = w.lamp.p, e = w.cam.position; let n = 0; X.set(0, 0, 0); this.near = false; this.ring -= dt; this.mass = damp(this.mass, 0, 0.06, dt); const own = w.lamp.away ? 9 : 13;
    for (const g of this.groups) { const d = g.c.distanceTo(L); if (d < g.r + 30 || g.c.distanceTo(bird) < g.r + 30) { this.near = true; } }
    if (this.near || this.n > 0) for (const b of this.all) {
      if (b === this.held) { b.p.copy(this.claw).y -= 0.6; continue; } if (b.fly <= 0) { if (this.near && b.p.distanceToSquared(L) < own * own) { this.up(b, 5 + 4 * b.r); if (this.ring < 0) { this.ring = 0.12; w.snd?.bell(b.p, 0.25); } w.finds.find('bat1', b.p); } else continue; }
      b.fly -= dt; n++; X.add(b.p); const i = b.r * 1000, t = w.T; // up over the trees in a turning column, and home again
      const home = b.fly < 3.2, a = t * (0.7 + 0.5 * b.r) + i; if (home) D.copy(b.home); else if (this.mass > 0.25) { const h = (b.r * 37) % 1; D.set(this.c.x + Math.cos(a) * (22 + 46 * h), this.c.y + 40 * (h - 0.35) + 8 * Math.sin(t + i), this.c.z + Math.sin(a) * (22 + 46 * h)); } else D.copy(b.home).add(P.set(Math.cos(a * 1.7) * 16, 6 + 8 * Math.sin(a * 1.1 + i), Math.sin(a * 1.7) * 16)); D.sub(b.p); const l = D.length(), top = home ? 8 + l * 1.2 : 26 + 8 * b.r; D.multiplyScalar(Math.min(top, l * 3) / (l + 0.01)); b.v.lerp(D, 1 - Math.exp(-(home ? 4 : 2.2) * dt)); const ll = b.p.distanceToSquared(L); if (ll < 200 && !home) b.v.addScaledVector(P.copy(b.p).sub(L).divideScalar(Math.sqrt(ll) + 0.1), 60 * dt); b.p.addScaledVector(b.v, dt); if (home && l < 1.2) { b.p.copy(b.home); b.fly = 0; } else if (home && b.fly <= 0) b.fly = 0.01;
    }
    this.n = n; if (n > 0) this.at.copy(X.divideScalar(n)); if (n > 60) { const g = this.groups[0].c; this.c.lerp(P.set(g.x, g.y + 45, g.z), 1 - Math.exp(-0.5 * dt)); if (this.at.distanceTo(g) > 260) this.c.copy(this.at); } void e;
  }
  draw(eye: Vector3) {
    this.hang.begin(); this.wing.begin(); let i = 0; for (const b of this.all) { const d = b.p.distanceTo(eye); if (d > (b.fly > 0 ? 900 : 420)) continue; if (i++ % 6 === 0) { this.hang.light(b.p.x, b.p.y, b.p.z); this.wing.same(this.hang); }
      if (b.fly > 0) { Z.copy(b.v); if (b === this.held) Z.copy(this.w.f.vel).addScaledVector(UP, 0.1); if (Z.lengthSq() < 0.01) Z.set(0, 0, 1); Z.normalize(); X.crossVectors(UP, Z).normalize(); Y.crossVectors(Z, X); M.makeBasis(X.multiplyScalar(b.s * 1.5), Y.multiplyScalar(b.s * 1.5), Z.multiplyScalar(b.s * 1.5)).setPosition(b.p); this.wing.put(M, d < 60, 0, b.r); } else { M.makeRotationY(b.r * 6).scale(P.set(b.s, b.s, b.s)).setPosition(b.p); this.hang.put(M, d < 45, 0, b.r); } } this.hang.end(); this.wing.end();
  }
}
