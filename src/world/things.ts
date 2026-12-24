import { Group, Matrix4, Mesh, Quaternion, Euler, Vector3, type PerspectiveCamera } from 'three';
import type { Hit } from './hit';
import { kit, type Part } from './kit';
import { built } from './palace';
import { Path } from './path';
import { ARMY, BED, BELLS, CHILD, DRAGONS, FACES, FIRE, GATE, GOLD, HALL, inMoat, RIFT, STARS, TREE, WATER } from './plan';
import { Crowd, Lit, Solo, type Look } from './props';
import type { Cave } from './rock';
import type { Sight } from './sight';

const Q = new Quaternion(), E = new Euler(), P = new Vector3(), S = new Vector3(), D = new Vector3(), UP = new Vector3(0, 1, 0), tau = Math.PI * 2;
let seed = 11; export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), R = (a: number, b: number) => a + (b - a) * rnd();
export const mat = (x: number, y: number, z: number, s: number, ry = 0, rx = 0, rz = 0) => new Matrix4().compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), S.set(s, s, s));
/** Everything that stands, hangs or lies in the rooms. */
export class Things {
  /** The head the bird sits on. */
  corner = new Vector3(); group = new Group(); parts: Map<string, Part>; crowds: Record<string, Crowd> = {}; solos: Solo[] = []; /** Where the great lamps burn. */ hearts: Vector3[] = []; big: number[] = []; leaves: Mesh[] = []; roosts: Matrix4[] = []; chains: Vector3[][] = []; /** Which pieces of the walls are the gate. */ gateHit = [-1, -1]; lit: Lit; coffin = new Vector3(); dragons: { at: Vector3; dir: Vector3 }[] = []; pillars: Vector3[] = []; bearers: Matrix4[] = []; /** Laps of those in the niches, ring by ring. */ rings: Vector3[][] = [];
  constructor(a: ArrayBuffer, b: ArrayBuffer, public hit: Hit, public cave: Cave) { this.parts = new Map([...kit(a).parts, ...kit(b).parts]); this.lit = new Lit(cave); }
  floor(x: number, z: number, from: number, add = 0) { return from - this.hit.ray(P.set(x, from, z), D.set(0, -1, 0), 700) + add; }
  /** How far the rock is from a place, in a direction on the level. */
  wall(x: number, y: number, z: number, a: number, max = 400) { return this.hit.ray(P.set(x, y, z), D.set(Math.sin(a), 0, Math.cos(a)), max); }
  private levels(n: string) { const T = this.parts, a = T.get(n)!, m = T.get(n + '_mid'), f = T.get(n + '_far'); return [a, ...(m ? [m] : []), ...(f ? [f] : [])]; }
  many(name: string, all: Matrix4[], o: Look & { solid?: boolean; key?: string; levels?: Part[] } = {}, extra?: (i: number) => number) { const l = o.levels ?? this.levels(name), f = l[l.length - 1]; if (o.solid !== false) for (const m of all) this.hit.add(f.pos, f.index, m); const c = new Crowd(this.group, l, all, this.lit, this.cave.sight, o, extra); this.crowds[o.key ?? name] = c; return c; }
  one(name: string, m: Matrix4, o: Look & { solid?: boolean; near?: number } = {}) { const T = this.parts, a = T.get(name)!, f = T.get(name + '_far') ?? null; if (o.solid !== false) { const p = f ?? a; this.hit.add(p.pos, p.index, m); } const s = new Solo(this.group, a, f, m, this.lit, this.cave.sight, o.near ?? 120, o); this.solos.push(s); return s; }
  private bowl(room: number, x: number, z: number, from: number, s: number) { const y = this.floor(x, z, from); this.bearers.push(mat(x, y, z, s, rnd() * 6)); this.hearts[room] = new Vector3(x, y + 2.15 * s, z); this.big[room] = s / 3; return y; }
  /** Puts everything in its place; the walls must already be in `hit`. */
  stand(child: Vector3) {
    this.hall(); this.army(); this.faces(); this.rift(); this.bed(); this.tree(); this.dragonRoom(); this.fires();
    this.hearts[CHILD] = child; this.big[CHILD] = 0.7; this.hearts[BELLS] = new Vector3(835, this.floor(835, 330, 0) + 14, 330); this.big[BELLS] = 1.1; this.bowl(FIRE, -440, -790, -600, 4.6); this.bowl(STARS, -850, 150, 0, 3.8);
    this.many('brazier', this.bearers, { key: 'great', grain: 3, reach: 120, cap: 12, see: 900 });
  }
  /** Bowls of bronze wherever a fire burns. */
  private fires() {
    const wall: Matrix4[] = [], ground: Matrix4[] = []; for (const e of this.cave.embers) { if (e.kind === 0) { const s = e.zone > 11 ? 2.0 : e.zone === HALL ? 3.6 : 2.3; wall.push(mat(e.x, e.y - 0.1 * s, e.z, s, e.turn)); } else if (e.kind === 1) ground.push(mat(e.x, e.y - 2.0 * 1.55, e.z, 1.55, e.x)); }
    this.many('sconce', wall, { grain: 2.4, reach: 55, cap: 40, see: 330, solid: false }); this.many('brazier', ground, { grain: 2, reach: 60, cap: 24, see: 420, solid: false });
  }
  private hall() {
    // Guardians on the hips of the great roofs; the first at every corner sits right over the edge
    const row: Matrix4[] = []; for (const [X, Y, Z, n] of [[57.3, 132.7, -63.3, 6], [49.3, 143.9, -71.3, 5]]) for (const q of [-1, 1]) for (let i = 0; i < n; i++) { const d = i ? 2.9 + i * 1.75 : 1.55, x = q * (X - d), z = Z - d, y = this.floor(x, z, Y + 7); row.push(mat(x, y - 0.22, z, i ? 1.75 : 2.5, (q * Math.PI) / 4)); if (!i && q > 0 && Y < 140) this.corner = new Vector3(0, 1.0, -0.12).applyMatrix4(row[row.length - 1]); } this.many('beast', row, { reach: 40, grain: 5, cap: 12, dust: 0.6 });
    // The way from the south: men and horses of stone, face to face, and the gate of heaven
    const men: Matrix4[] = [], horses: Matrix4[] = []; [226, 256, 286, 452, 482, 512, 542, 572].forEach((z, i) => { for (const q of [-1, 1]) { const y = this.floor(q * 16.5, z, -20); if (y < WATER) continue; (i % 3 === 1 ? horses : men).push(mat(q * 16.5, y - 0.2, z + R(-0.6, 0.6), i % 3 === 1 ? 6.4 : 6.8, (-q * Math.PI) / 2 + R(-0.04, 0.04))); } });
    this.many('guardian', men, { reach: 75, grain: 6, cap: 16 }); this.many('horse', horses, { reach: 75, grain: 6, cap: 8 }); this.one('heaven', mat(0, this.floor(0, 604, -20) - 0.3, 604, 1.3), { grain: 1 }); this.bowl(HALL, -25, -48, 112, 3.0);
    // Those who went into the moat
    const f1: Matrix4[] = [], f2: Matrix4[] = []; for (let a = -78; a < 78; a += 1.25) for (let k = 0; k < 7; k++) { const t = ((a + (k % 2) * 0.6 + R(-0.1, 0.1)) * Math.PI) / 180, q = 0.935 + 0.0235 * k, x = Math.sin(t) * 282 * q, z = 46 + Math.cos(t) * 318 * q; if (Math.abs(x) < 26 || rnd() < 0.10) continue; if (!inMoat(x, z) || this.floor(x, z, -40) > WATER - 3) continue; const lean = rnd() < 0.05 ? R(0.2, 0.6) : R(0, 0.05); (rnd() < 0.5 ? f1 : f2).push(mat(x, WATER - 2.7 - lean * 2, z, R(3.7, 4.3), Math.atan2(-x, -(z - 46)) + R(-0.08, 0.08), lean, R(-0.05, 0.05))); }
    this.many('figure1', f1, { reach: 46, grain: 4, dust: 0.5, neck: 1.50 }); this.many('figure2', f2, { reach: 46, grain: 4, dust: 0.5, neck: 1.50 });
  }
  private army() {
    const cols = [-53, 53], zs = [816, 873, 930, 987, 1036]; for (const x of cols) for (const z of zs) this.pillars.push(new Vector3(x, this.floor(x, z, -20), z)); const top = this.pillars.map((p) => p.y + this.hit.ray(P.copy(p).setY(p.y + 4), D.set(0, 1, 0), 300) + 4);
    this.many('pillar', this.pillars.map((p, i) => mat(p.x, p.y - 0.3, p.z, (top[i] - p.y + 1.5) / 12, (p.x < 0 ? 1 : -1) * 1.2 + i)), { grain: 12, reach: 170, cap: 8 });
    const a: Matrix4[] = [], b: Matrix4[] = []; for (let z = 800, j = 0; z < 1046; z += 7, j++) for (let x = -184; x <= 184; x += 6.6) { if (Math.abs(x) < 13 || (Math.abs(x) > 93 && Math.abs(x) < 107)) continue; if (this.pillars.some((p) => Math.hypot(p.x - x, p.z - z) < 14)) continue; const y = this.floor(x, z, -30); if (y > -50 || y < -80) continue; const m = mat(x + R(-0.25, 0.25), y - 0.06, z + R(-0.25, 0.25), 3.05 * R(0.96, 1.04), Math.PI + R(-0.05, 0.05)); (j % 4 === 0 || Math.abs(x) > 176 ? b : a).push(m); }
    this.many('soldier1', a, { reach: 34, mid: 95, cap: 46, grain: 4, solid: false, key: 'soldier1', neck: 1.51, helm: true }); this.many('soldier2', b, { reach: 34, mid: 95, cap: 30, grain: 4, solid: false, key: 'soldier2', neck: 1.51, helm: true });
    // Giants in the niches
    const men: Matrix4[] = []; for (let k = 0; k < 6; k++) for (const q of [-1, 1]) { const z = 798 + 52 * k + 26; if (Math.abs(z - 930) < 22) continue; const d = this.wall(q * 196, -20, z, (q * Math.PI) / 2, 60), x = q * (196 + Math.max(2, d - 11)), y = this.floor(x, z, -20); men.push(mat(x, y - 0.3, z, 21, (-q * Math.PI) / 2)); } this.many('guardian', men, { key: 'giants', grain: 15, reach: 190, cap: 8 });
    const y = this.floor(0, 1094, 0); this.one('chariot', mat(0, y, 1098, 6.6, Math.PI), { grain: 4, near: 200 }); this.many('horse', [-1.75, -0.6, 0.6, 1.75].map((q) => mat(q * 7.4, y, 1062, 7.6, Math.PI + q * 0.03)), { key: 'team', grain: 6, as: 8, reach: 150 }); this.bowl(ARMY, 0, 1040, 0, 4.2);
  }
  /** The well of faces: one great figure without a head, and small ones all round. */
  private faces() {
    const y = this.floor(-570, 700, -10), h = 92 - y; this.one('cosmic', mat(-570, y - 1.5, 700, (h + 1.5) / 2, 0.6), { grain: 60, near: 260, up: 1.2 }); this.hearts[FACES] = new Vector3(-570, 97, 700); this.big[FACES] = 3.2;
    // The niches as art/cave.c cut them: sixteen to a ring, every other ring turned by half a step
    const s: Matrix4[] = []; for (let r = 0; r < 7; r++) { const ring: Vector3[] = []; this.rings.push(ring); for (let i = 0; i < 16; i++) { const a = Math.PI / 2 - ((i + 0.5 - 0.5 * (r % 2)) / 16) * tau, Y = -14 + 34 * r, sx = Math.sin(a), cz = Math.cos(a), d = 80 + this.hit.ray(P.set(-570 + sx * 80, Y, 700 + cz * 80), D.set(sx, 0, cz), 80); if (d < 121 || d > 146) continue; const R0 = d - 5.6, x = -570 + sx * R0, z = 700 + cz * R0, f = this.floor(x, z, Y + 2); if (Y - f > 14) continue; s.push(mat(x, f - 0.25, z, 8.6, a + Math.PI)); ring.push(new Vector3(x - sx * 3.0, f + 4.6, z - cz * 3.0)); } } this.many('sitter', s, { reach: 95, cap: 14, grain: 9, solid: true });
  }
  /** The bronze tree: nine storeys, one above the other, each a little narrower. */
  private tree() { const x = 640, z = -470, m: Matrix4[] = [], y0 = this.floor(x, z, -380), q = new Matrix4(); for (let i = 0; i < 9; i++) { const y = -345 + 62 * i - 30, r = 52 - 3 * i; m.push(new Matrix4().compose(P.set(x, y, z), Q.setFromAxisAngle(UP, -(i * 0.7)), S.set(r, 62, r))); } void q; this.many('storey', m, { grain: 40, reach: 230, cap: 9, up: 0.5 }); this.one('roots', new Matrix4().compose(P.set(x, y0, z), Q.identity(), S.set(46, -375 - y0 + 2, 46)), { grain: 40, near: 400 }); const h = new Vector3(0, 0, 0); let b = 1e9; for (let k = 0; k < 5; k++) { const a = k * 1.2566 + 5 * 0.7, r = 37; P.set(x + Math.cos(a) * r, -345 + 62 * 5 - 30 + 0.52 * 62, z + Math.sin(a) * r); if (Math.abs(P.x - 640) + Math.abs(P.z + 433) < b) { b = Math.abs(P.x - 640) + Math.abs(P.z + 433); h.copy(P); } } this.hearts[TREE] = h.clone(); this.big[TREE] = 1.5; }
  /** Nine dragons hold the coffin over the well. */
  private dragonRoom() {
    const c = new Vector3(-770, -372, -430), m: Matrix4[] = []; this.coffin.copy(c); for (let i = 0; i < 9; i++) { const a = (i / 9) * tau + 0.2, d = this.wall(c.x, -330, c.z, a, 260), r = Math.min(d, 175) - 12, x = c.x + Math.sin(a) * r, z = c.z + Math.cos(a) * r; m.push(mat(x, -338, z, 17, a + Math.PI, 0.10)); this.dragons.push({ at: new Vector3(c.x + Math.sin(a) * (r - 24), -334, c.z + Math.cos(a) * (r - 24)), dir: new Vector3(-Math.sin(a), 0, -Math.cos(a)) }); }
    this.many('gong', m, { grain: 26, reach: 160, cap: 9, up: 1 }); this.hearts[DRAGONS] = new Vector3(c.x, -404 + 19, c.z); this.big[DRAGONS] = 1.4;
    const kd = Math.PI / 2, ky = this.floor(-926, -430, -340); this.one('king', mat(-930, ky - 1.5, -430, 34, kd), { grain: 26, near: 260 });
  }
  private rift() {
    // Chains from wall to wall, bells and sleepers on them
    const links: Matrix4[] = [], bells: Matrix4[] = [], X = new Vector3(), up = new Vector3(), side = new Vector3(), M = new Matrix4(), s = 2.5, pitch = 1.30 * s; const at = (p: Vector3, d: Vector3, turn: boolean) => { up.copy(d); side.crossVectors(Math.abs(d.y) > 0.9 ? X.set(1, 0, 0) : UP, d).normalize(); X.crossVectors(d, side); if (turn) M.makeBasis(X.clone(), d.clone(), side.clone().negate()); else M.makeBasis(side.clone(), d.clone(), X.clone()); return M.clone().scale(S.set(s, s, s)).setPosition(p); };
    for (let i = 0; i < 74; i++) {
      const z = R(-400, -955), y = i < 12 ? R(-120, -220) : R(-200, -600), c = P.set(34 * Math.sin((z + 300) / 150), y, z).clone(); if (this.hit.near(c, 8) < 8) continue; const an = R(-0.5, 0.5), d = new Vector3(Math.cos(an), R(-0.22, 0.22), Math.sin(an)).normalize(), l = this.hit.ray(c, d, 260), n = d.clone().negate(), r = this.hit.ray(c, n, 260); if (l > 250 || r > 250) continue; const a = c.clone().addScaledVector(d, l + 3), b = c.clone().addScaledVector(n, r + 3), L = a.distanceTo(b), sag = L * R(0.05, 0.13), N = Math.max(8, Math.round((L * 1.02) / pitch)), pts: Vector3[] = []; for (let k = 0; k <= N; k++) { const t = k / N; pts.push(a.clone().lerp(b, t).add(X.set(0, -4 * sag * t * (1 - t), 0))); } this.chains.push(pts);
      for (let k = 0; k < N; k++) links.push(at(pts[k].clone().add(pts[k + 1]).multiplyScalar(0.5), D.copy(pts[k + 1]).sub(pts[k]).normalize().clone(), k % 2 > 0)); if (i % 3 === 0) for (let j = 0; j < 2; j++) { const p = pts[Math.floor(N * R(0.25, 0.75))]; bells.push(mat(p.x, p.y - 2.2, p.z, R(1.5, 3.1), R(0, 6))); } if (y < -250) for (let j = 0, m = 2 + Math.floor(rnd() * 6), t0 = R(0.15, 0.7); j < m; j++) { const p = pts[Math.floor(N * Math.min(0.92, t0 + j * 0.035))]; this.roosts.push(mat(p.x, p.y - 0.5, p.z, R(2.1, 2.8), an + (rnd() < 0.5 ? 0 : Math.PI) + R(-0.3, 0.3))); }
    }
    this.many('link', links, { reach: 48, grain: 3, cap: 700, solid: false, see: 640 }); this.many('bell', bells, { reach: 60, grain: 3, cap: 8, sway: 0.05, solid: false }); this.many('roost', this.roosts, { reach: 42, grain: 2, cap: 40, solid: false, see: 420, dust: 0, sway: 0.06 });
    // The lamp that hangs in the middle of the chains
    { const p = this.chains.flat().filter((p) => p.y < -250 && p.y > -360 && p.z > -700).sort((a, b) => Math.hypot(a.x + 10, a.z + 560) - Math.hypot(b.x + 10, b.z + 560))[0] ?? new Vector3(-14, -300, -545), m = mat(p.x, p.y - 2.4, p.z, 3.6); this.one('bell', m, { grain: 3 }); this.hearts[RIFT] = p.clone().add(new Vector3(0, -13, 0)); this.big[RIFT] = 1.3; }
  }
  private bed() {
    const bx = 16, bz = -700, by = this.floor(bx, bz, -560) - 1; this.one('bed', mat(bx, by, bz, 1.15), { grain: 1 }); this.hearts[BED] = new Vector3(bx, by + 34, bz); this.big[BED] = 1.6;
    const lf = this.parts.get('leaf')!; for (const q of [-1, 1]) { const m = new Mesh(lf.geo, built(lf.size, { grain: 1.6, dust: 0.4 })); m.matrixAutoUpdate = false; this.leaves.push(m); this.group.add(m); void q; } this.open(0); this.one('frame', mat(GATE.x, GATE.y, GATE.z, 1), { dust: 0.6, grain: 1 }); { const f = this.parts.get('leaf_far')!; this.gateHit = [this.hit.size, 0]; for (const q of [-1, 1]) this.hit.add(f.pos, f.index, this.leafAt(q, 0)); this.gateHit[1] = this.hit.size; }
  }
  private leafAt(q: number, k: number) { const a = k * 1.32; return new Matrix4().compose(P.set(GATE.x + q * 40, GATE.y, GATE.z), Q.setFromAxisAngle(UP, q * a), S.set(-q, 1, 1)); }
  /** 0: shut, 1: wide open. */
  open(k: number) { [-1, 1].forEach((q, i) => this.leaves[i].matrix.copy(this.leafAt(q, k))); }
  update(cam: PerspectiveCamera, dt: number, force = false) { const eye = cam.position, s = this.cave.sight; Crowd.look(cam); for (const k in this.crowds) this.crowds[k].update(eye, s.on, dt, force); for (const o of this.solos) o.update(eye, s); const deep = eye.z < -230 && eye.y < -120; for (const l of this.leaves) l.visible = deep || force; void Path; void GOLD; }
}
