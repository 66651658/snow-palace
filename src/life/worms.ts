import { Color, Vector3 } from 'three';
import { damp, smooth } from '../core/math';
import type { Realm } from '../game/realm';
import { Fire } from '../world/fire';
import { LAKE, trunk } from '../world/plan';
import type { Beast, Grip } from './kin';

const P = new Vector3(), D = new Vector3(), HUE = [new Color(0.30, 0.95, 1), new Color(0.45, 1, 0.75), new Color(0.75, 0.95, 1)], MAX = 2600;
/** Where the light lies that wakes them: in the middle of the lake. */
export const HEARTLIGHT = new Vector3(-30, LAKE + 1.6, 70);
/** Worms of light. They lie on the lake like stars until one is touched; then the whole lake gets up. */
export class Worms implements Beast {
  id = 'worm'; icon = 'worm'; name = '星光虫'; awake = false; at = new Vector3().copy(HEARTLIGHT); /** The middle of the swarm, and how many are in it. */ c = new Vector3().copy(HEARTLIGHT); n = 0; private p = new Float32Array(MAX * 3); private v = new Float32Array(MAX * 3); private s = new Float32Array(MAX); private fire: Fire; private wave = -1; private burst = 0; private held: number[] = []; private claw = new Vector3(); private road: Vector3[] = []; private leg = 0; private loose = 0; private round = 0; private vis = 0;
  constructor(private w: Realm) {
    this.fire = new Fire(w.over, MAX + 400, true); this.fire.thin.value = 0.0006; const R = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
    for (let i = 0, j = 0; i < MAX && j < 9000; j++) { const r = 255 * Math.sqrt(R(j, 1)), a = R(j, 2) * 6.2832, x = HEARTLIGHT.x + Math.cos(a) * r, z = HEARTLIGHT.z + Math.sin(a) * r; if (w.water.under(x, LAKE + 5, z) < -9000) continue; this.p.set([x, LAKE + 0.25, z], i * 3); this.s[i] = R(j, 3); i++; }
    // Their round when nobody holds a light: from the lake up along the tree into the crown, and down again
    for (const [y, a] of [[-250, 0.4], [-120, 1.2], [20, 2.2], [160, 3.2], [290, 4.2], [400, 5.0], [470, 5.8], [420, 7.0], [250, 8.4], [60, 9.4], [-140, 10.2]]) { const t = trunk(y), r = t[3] + 60; this.road.push(new Vector3(t[0] + Math.cos(a) * r, y, t[2] + Math.sin(a) * r)); } this.road.push(new Vector3(120, -250, 60), new Vector3(-20, -290, 60));
  }
  wake(quiet = false) { if (this.awake) return; this.awake = true; this.wave = quiet ? 9999 : 0; if (quiet) { this.n = MAX; for (let i = 0; i < MAX; i++) this.p[i * 3 + 1] += 25 * this.s[i]; return; } const w = this.w; w.glow.wake.value.set(HEARTLIGHT.x, HEARTLIGHT.y, HEARTLIGHT.z, 0); w.snd?.play('choir', 0.3, { rate: 1.3, wet: 1 }); [62, 69, 74, 81, 86].forEach((m, i) => w.snd?.play('zhong', 0.2, { rate: 2 ** ((m - 62) / 12), at: i * 0.22, wet: 1 })); w.finds.find('worm1', HEARTLIGHT); }
  heard(p: Vector3) { if (this.awake && this.c.distanceTo(p) < 120) { this.burst = 1; this.w.snd?.at('chime', this.c, 0.4, { rate: 1.5, wet: 1 }); } }
  grips(o: Grip[]) { const f = this.w.f.pos; if (!this.awake || this.held.length || this.c.distanceTo(f) > 60) return; let n = 0; for (let i = 0; i < MAX; i += 3) { const x = this.p[i * 3] - f.x, y = this.p[i * 3 + 1] - f.y, z = this.p[i * 3 + 2] - f.z; if (x * x + y * y + z * z < 90) n++; } if (n < 6) return;
    o.push({ p: f.clone().addScaledVector(this.w.f.vel, 0.05).setY(f.y - 1.5), r: 5, take: () => { const l: { i: number; d: number }[] = []; for (let i = 0; i < MAX; i++) l.push({ i, d: (this.p[i * 3] - f.x) ** 2 + (this.p[i * 3 + 1] - f.y) ** 2 + (this.p[i * 3 + 2] - f.z) ** 2 }); l.sort((a, b) => a.d - b.d); this.held = l.slice(0, 46).map((q) => q.i); this.w.snd?.play('chime', 0.25, { rate: 1.8, wet: 0.9 }); return { carry: (c) => { this.claw.copy(c); }, drop: () => { this.held = []; this.burst = 0.4; } }; } }); }
  /** How many have gathered round a place. */
  private around(p: Vector3, r: number) { let n = 0; for (let i = 0; i < MAX; i += 4) if ((this.p[i * 3] - p.x) ** 2 + (this.p[i * 3 + 1] - p.y) ** 2 + (this.p[i * 3 + 2] - p.z) ** 2 < r * r) n += 4; return n; }
  update(dt: number) {
    const w = this.w, L = w.lamp; if (this.wave >= 0 && this.wave < 900) { this.wave += dt * (46 + this.wave * 0.35); w.glow.wake.value.w = this.wave; if (this.wave < 260 && Math.random() < dt * 5) w.water.touch(HEARTLIGHT.x + (Math.random() - 0.5) * this.wave, HEARTLIGHT.z + (Math.random() - 0.5) * this.wave, 0.8); } else if (this.wave >= 900) w.glow.wake.value.w = -999; if (!this.awake) return; this.burst = Math.max(0, this.burst - dt * 0.45);
    // What they follow: a lamp near by, else their own round
    const far = this.c.distanceTo(L.p), hung = L.away, love = far < (hung ? 210 : 75); this.loose = damp(this.loose, love ? 1 : 0, 1, dt); if (this.wave > 200 || this.wave > 9000) { if (love) { D.copy(L.p); if (!hung) D.addScaledVector(w.f.vel, -0.45).y += 4; } else { D.copy(this.road[this.leg]); if (this.c.distanceTo(D) < 26) this.leg = (this.leg + 1) % this.road.length; } D.sub(this.c); const l = D.length(), v = Math.min(l * 1.2, love ? (hung ? 34 : 30) : 9); if (l > 0.1) this.c.addScaledVector(D, (v * dt) / l); } this.at.copy(this.c); this.vis = this.c.distanceTo(w.cam.position); this.round += dt;
    const near = this.vis < 700, every = near ? 1 : 4, h = this.held, hs = new Set(h), R = love && hung ? 11 : 26, t = w.T; let up = 0; if (!near) dt *= 4; const k0 = Math.floor(t * 60) % every;
    for (let i = k0; i < MAX; i += every) {
      const j = i * 3, s = this.s[i], p = this.p, v = this.v; if (this.wave < 9000) { const d = Math.hypot(p[j] - HEARTLIGHT.x, p[j + 2] - HEARTLIGHT.z); if (d > this.wave - 12 - s * 50) { p[j + 1] = LAKE + 0.25 + 0.1 * Math.sin(t * 1.5 + i); continue; } } up += every;
      // Each has its own ring round the middle, and some stay behind on theirs
      const a = t * (0.5 + 0.9 * s) * (i & 1 ? 1 : -1) + i * 2.4, q = (i * 0.754877) % 1, r = R * (0.35 + 1.5 * q * q) * (1 + 2.4 * this.burst), y = (((i * 0.56984) % 1) - 0.5) * R * (love && hung ? 1.5 : 1.0); let tx = this.c.x + Math.cos(a) * r, ty = this.c.y + y + 3 * Math.sin(t * 0.7 + i), tz = this.c.z + Math.sin(a) * r, pull = 1.5 + 2 * s;
      if (h.length && hs.has(i)) { const b = t * 3 + i, e = 0.5 + 0.9 * s; tx = this.claw.x + Math.cos(b) * e; ty = this.claw.y - 0.3 + Math.sin(b * 1.7) * e * 0.7; tz = this.claw.z + Math.sin(b) * e; pull = 22; } const sk = w.snakeAt?.(i); if (sk && !love && !hs.has(i)) { tx = sk.x; ty = sk.y; tz = sk.z; pull = 5; }
      const ax = tx - p[j], ay = ty - p[j + 1], az = tz - p[j + 2], l = Math.sqrt(ax * ax + ay * ay + az * az) + 0.01, top = pull > 20 ? 90 : (sk ? 30 : 13 + 16 * s + 26 * this.burst), f = Math.min(top, l * pull) / l, m = 1 - Math.exp(-(pull > 20 ? 20 : 1.6 + 1.5 * s) * dt); v[j] += (ax * f - v[j]) * m; v[j + 1] += (ay * f - v[j + 1]) * m; v[j + 2] += (az * f - v[j + 2]) * m; p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt; if (p[j + 1] < LAKE + 0.3 && p[j + 1] > LAKE - 12) p[j + 1] = LAKE + 0.3;
    }
    if (near || this.n === 0) this.n = up; if (hung && love && L.mode !== 'taken' && this.around(L.p, 24) > 500) w.finds.find('worm2', L.p); if (this.wave < 9000 && this.wave > 900) this.wave = 9999;
  }
  draw(eye: Vector3) {
    const f = this.fire, p = this.p, t = this.w.T; f.begin(); const d = this.c.distanceTo(eye);
    if (!this.awake) { const e = HEARTLIGHT.distanceTo(eye); if (e < 900 && eye.y < -40) for (let i = 0; i < MAX; i += e > 350 ? 3 : 1) { P.fromArray(p, i * 3); f.put(P, 0.16 + 0.14 * this.s[i], HUE[i % 3], (0.5 + 0.5 * Math.sin(t * (0.6 + this.s[i]) + i)) * 2.2); } f.end(); return; }
    if (d < 1500) { const st = d > 600 ? 2 : 1, lift = this.wave < 9000 ? 1.5 : 1, b = 1 + 3 * this.burst; for (let i = 0; i < MAX; i += st) { P.fromArray(p, i * 3); const tw = 0.6 + 0.4 * Math.sin(t * (3 + 4 * this.s[i]) + i); f.put(P, (0.24 + 0.34 * this.s[i] ** 3) * (st > 1 ? 1.5 : 1), HUE[i % 3], 4.2 * tw * lift * b); if (i % 9 === 0) f.put(P, 3.2, HUE[i % 3], 0.22 * b); } } f.end();
    const n = Math.min(1, this.n / 1200) * smooth(1200, 200, d); if (n > 0.02) { for (let k = 0; k < 3; k++) { const i = (k * 811 + 40) * 3; this.w.lights.glow(p[i], p[i + 1], p[i + 2], 75, 170 * n * (1 + 2 * this.burst), HUE[0], eye); } } if (this.held.length) this.w.lights.glow(this.claw.x, this.claw.y, this.claw.z, 40, 90, HUE[0], eye);
  }
}
