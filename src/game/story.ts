import { Group, Mesh, Vector3, type PerspectiveCamera } from 'three';
import { BRAZIERS } from '../beings/palace';
import { HORN_AT, LOOP, loopSdf, PALM, TREE_AT } from '../beings/below';
import { flapper, FLAP, Flock, glows, GOLD, land, person, Prims, RED, Shape, SNOW, V, WOOD, BONE } from '../beings/kit';
import { woodMat } from '../beings/snow';
import { cast } from '../build/forge';
import { clamp, damp, lerp, smooth } from '../core/math';
import { overMat, type Lamp } from '../render/fx';
import { ink } from '../render/ink';
import { U } from '../render/shared';
import { DEEP_Y, GATE_X, GORGE, HALL_FLOOR, KING, riftZ, S } from '../world/places';
import { groundAt, roughGround } from '../world/terrain';
import type { Ctx } from './ctx';
import type { Thing } from './realm';

type Stage = 'intro' | 'perch' | 'gorge' | 'slide' | 'leap' | 'free' | 'palace' | 'well' | 'below' | 'loop' | 'horn' | 'rift' | 'gate' | 'choice' | 'after';
const HUT = V(40, 0, 1120), CELLAR = V(90, -300, -410);
/** Length along the gorge, for the avalanche. */
const LEN = GORGE.map(() => 0); for (let i = 1; i < GORGE.length; i++) LEN[i] = LEN[i - 1] + Math.hypot(GORGE[i][0] - GORGE[i - 1][0], GORGE[i][2] - GORGE[i - 1][2]);
const along = (p: Vector3) => { let b = 1e9, s = 0; for (let i = 0; i + 1 < GORGE.length; i++) { const A = GORGE[i], B = GORGE[i + 1], dx = B[0] - A[0], dz = B[2] - A[2], t = clamp(((p.x - A[0]) * dx + (p.z - A[2]) * dz) / (dx * dx + dz * dz)), d = Math.hypot(p.x - A[0] - dx * t, p.z - A[2] - dz * t); if (d < b) { b = d; s = LEN[i] + t * Math.hypot(dx, dz); } } return s; };
const point = (s: number, o: Vector3) => { let i = 0; while (i < GORGE.length - 2 && LEN[i + 1] < s) i++; const t = (s - LEN[i]) / (LEN[i + 1] - LEN[i]); return o.set(lerp(GORGE[i][0], GORGE[i + 1][0], t), lerp(GORGE[i][1], GORGE[i + 1][1], t), lerp(GORGE[i][2], GORGE[i + 1][2], t)); };

export class Story {
  stage: Stage; target: Vector3 | null = null;
  /** The bronze gate, 0 shut. The dead army, 0 unseen. */
  gate = 0; march = 0;
  loop: { turns: number; light: number } | null = null;
  slow = 1; fade = 1; private fadeTo = 1; private fadeRate = 1;
  private t = 0; private cool = 0; private outT = 0; private calls = 0; private wave = -200; private still = 0; private threat = 0; private threatIn = 0; private last = 0; private said = new Set<string>(); private asleep = 0; private flash = 0; private lead = 0; private fell = 0;
  /** For those who lose the way: how long without coming nearer, and how near they were. */
  private lost = 0; private best = 1e9; private callIn = 0; private dark = 0; private due = 0; private kind = 0; private fails = 0; private gateT = 0; private pick = 0;
  /** A camera that is not the falcon's: where, at what, and how much of it. */
  private shot: { p: Vector3; l: Vector3; k: number; to: number; rate: number; move?: (p: Vector3, l: Vector3, t: number) => void; t: number } | null = null;
  private stones: Lamp[] = []; private master: Mesh | null = null; private birdOver: { f: Flock; t: number } | null = null; private owlWait = 0;

  constructor(private c: Ctx) {
    this.stage = c.save.d.stage as Stage; const { me, whistle } = c;
    const w = (p: Vector3, name: string) => me.posts.push({ p, name });
    w(V(HUT.x, groundAt(HUT.x, HUT.z, 180) + 3.85, HUT.z), '猎户屋'); w(land(0, 786, 4), '断崖'); w(V(0, 220.4, 176), '南台'); w(V(24, HALL_FLOOR + 4, 14), '天井边'); w(land(S.hamlet[0] + 8, S.hamlet[1] - 6, 4), '屯子'); w(land(S.spring[0] - 34, S.spring[1], 4), '鹤汤'); w(land(S.deer[0], S.deer[1], 4), '鹿原'); w(land(S.army[0], S.army[1], 4), '石人阵');
    w(V(-14, -196, 34), '倒悬宫'); w(PALM, '掌心'); w(TREE_AT.clone().add(V(0, 82, 0)), '铜树'); w(V(120, groundAt(120, riftZ(120), -500) + 4, riftZ(120)), '裂谷底'); w(V(GATE_X - 200, DEEP_Y + 5, riftZ(GATE_X - 200) + 30), '铜阙前'); w(land(-640, 262, 4), '冰川');
    me.onPerch = (i) => { if (c.save.d.perch !== i || this.stage !== 'intro') { c.save.d.perch = i; c.save.write(); c.audio.play('clink', { gain: 0.6 }); this.once('perch', () => c.ui.say('歇脚的地方，它会记得。', 3)); } };
    whistle.onAnswer = () => { if (this.stage === 'choice') return; if (this.c.save.flag('told')) return; if (this.stage === 'free') { c.save.d.flags.told = 1; c.ui.say('哨声从山肚子里传出来。', 3.2); } };
    c.events.on('ping', () => this.ping()); c.events.on('bump', (e) => { c.audio.play('bump', { gain: clamp(e.speed / 30, 0.2, 1) }); });
    this.build();
  }
  private once(k: string, f: () => void) { if (this.said.has(k) || this.c.save.flag('s_' + k)) return; this.said.add(k); this.c.save.d.flags['s_' + k] = 1; f(); }
  fadeOut(to: number, sec: number) { this.fadeTo = to; this.fadeRate = 1 / Math.max(sec, 0.01); }
  private look(p: Vector3, l: Vector3, sec: number, move?: (p: Vector3, l: Vector3, t: number) => void, snap = false) { this.shot = { p, l, k: snap ? 1 : 0, to: 1, rate: 1.1, move, t: 0 }; if (sec) this.c.after(sec, () => { if (this.shot) this.shot.to = 0; }); }

  /** Perches with a red cloth, the horn lamp on its stone, and she who waits. */
  private build() {
    const c = this.c, s = new Shape(), cloth = new Shape(), pts: [number, number, number][] = [];
    c.me.posts.forEach((q, i) => { if (q.name === '掌心' || q.name === '铜树') return; const p = q.p; { s.tube([[p.x, p.y - 4.8, p.z, 0.14], [p.x + 0.04, p.y - 0.65, p.z, 0.11]], 6, WOOD); s.tube([[p.x - 0.9, p.y - 0.62, p.z, 0.09], [p.x + 0.9, p.y - 0.58, p.z, 0.09]], 6, WOOD); } for (const e of [-0.75, 0.75]) cloth.sheet((a, t) => [p.x + e + (a - 0.5) * 0.28, p.y - 0.65 - t * 1.5, p.z + 0.1], 2, 6, RED, { j: (_, t) => [t, i + e, 0, 0] }); s.lathe(p.x + 0.45, p.y - 1.1, p.z, [[0.13, 0], [0.11, 0.2], [0.03, 0.32]], 8, GOLD); pts.push([p.x + 0.45, p.y - 1.05, p.z]); });
    const posts = new Mesh(s.geo(), woodMat(false, 0.6)), flag = new Mesh(cloth.geo(), ink({ double: true, sky: 0.6, wrap: 0.5, vert: 'pos.z += sin(uTime * 3. + aJ.x * 3. + aJ.y * 9.) * aJ.x * .35;' })); posts.frustumCulled = flag.frustumCulled = false; c.scene.add(posts, flag); c.over.add(glows(pts, 1.1, [1, 0.55, 0.18], { flick: 0.4 }));
    const y = groundAt(CELLAR.x, CELLAR.z, CELLAR.y + 2), T: Thing[] = [{ id: 'horn', at: V(CELLAR.x, y + 3.4, CELLAR.z), see: 260, r: 0, under: true, make: (cc) => {
      const q = new Shape(); q.lathe(CELLAR.x, y - 0.4, CELLAR.z, [[1.5, 0], [1.4, 0.7], [0.75, 1.0], [0.7, 2.1], [1.1, 2.4], [0, 2.4]], 8, [0.13, 0.13, 0.14]); const h = new Shape(); h.tube([[0, 0, 0, 0.34], [0.05, 0.4, 0.05, 0.28], [0.18, 0.8, 0.1, 0.19], [0.42, 1.15, 0.12, 0.09], [0.66, 1.34, 0.12, 0.02]], 10, BONE); const m = new Mesh(h.geo(), ink({ wrap: 0.8, gloss: 0.6, frag: 'glow = vec3(.12, .8, .62) * (.5 + .5 * sin(uTime * 1.4 + op.y * 3.)) * .7;' })); m.position.set(CELLAR.x, y + 2.05, CELLAR.z); const L = cc.lamps.add(V(CELLAR.x, y + 3.4, CELLAR.z), [0.3, 1.7, 1.35], 40, 3.6, 1, 0.2); cc.lamps.drop(L);
      return { solid: [new Mesh(q.geo(), ink({ frag: 'alb *= .6 + .8 * texture(uN3, op * .8).r;' })), m], lamps: [L], update: (dt, d) => { const got = cc.save.flag('horn'); m.visible = !got; L.k += ((got ? 0 : 1) - L.k) * damp(2, dt); m.rotation.y += dt * 0.5; if (!got && d < 9) this.takeHorn(L.p); } };
    } }, { id: 'master', entry: null, at: V(GATE_X - 46, DEEP_Y + 6, riftZ(GATE_X - 46)), see: 420, r: 0, under: true, make: (cc) => {
      const m = cast('master', () => person(new Prims(), { c: [0.2, 0.11, 0.07], hat: 'fur', hatC: [0.3, 0.24, 0.18], robe: 0.16, skin: [0.5, 0.35, 0.26], armL: [0.27, 0.78, 0.22], legs: true, pack: true }), 0.017, ink({ sky: 0, wrap: 0.4, uniforms: {}, frag: `{ float q = texture(uN3, op * 3.1).r, q2 = texture(uN3, op * vec3(26., 9., 26.)).r; float y = op.y; alb = mix(alb, vec3(.075, .05, .042), step(.2, y) * step(y, .84)); alb = mix(alb, vec3(.30, .035, .025), smoothstep(.022, .014, abs(y - .53))); float fur = max(max(smoothstep(.034, .02, abs(y - .22)), smoothstep(.034, .022, abs(y - .83))), smoothstep(.95, .97, y)); alb = mix(alb, vec3(.34, .27, .20) * (.35 + 1.1 * q2), fur * .9); alb *= .65 + .7 * q; n = normalize(n + (texture(uN3, op * 21.).rgb - .5) * .5 * fur + (texture(uN3, op * 5.).rgb - .5) * .25); float fr = smoothstep(.35, .8, n.y + (q - .5) * .7); alb = mix(alb, vec3(.62, .72, .8), fr * .85); glow += alb * vec3(1., .5, .2) * .07; }` })); m.scale.setScalar(4.4); const x = GATE_X - 46, z = riftZ(x); m.position.set(x, groundAt(x, z, DEEP_Y + 20), z); m.rotation.y = Math.PI / 2; const L = cc.lamps.add(V(x + 2.4, m.position.y + 4.6, z - 3.4), [2.6, 1.15, 0.38], 64, 1.9, 0, 0.15); cc.lamps.drop(L); this.master = m;
      return { solid: [m], lamps: [L], update: (dt, d) => { const on = this.stage === 'choice' ? 1 : 0; L.k += (on - L.k) * damp(0.8, dt); m.visible = L.k > 0.02; m.rotation.y = lerp(Math.PI / 2, -Math.PI / 2, smooth(0, 3, this.calls)); void d; } };
    } }]; c.realm.add(...T); c.realm.thing('horn')!.id;
  }

  // ---- The way in
  begin(fresh: boolean) {
    const c = this.c; if (fresh) { c.save.wipe(); this.stage = 'intro'; this.said.clear(); }
    if (this.stage === 'intro' || this.stage === 'perch' || this.stage === 'gorge' || this.stage === 'slide' || this.stage === 'leap') { c.save.d.flags = {}; this.stage = 'intro'; this.t = 0; this.fade = this.fadeTo = 1; c.ui.hud(false); c.me.lampOn = false; c.env.storm = 0.8; c.input.enabled = false; const p = c.me.posts[0].p; c.me.put(p.x, p.y, p.z, 0, 0.05); c.me.perched = p.clone(); c.audio.silence(60); c.audio.muteMusic = true;
      c.after(0.9, () => c.ui.say('十二年前，七个人进了这座山。', 3)); c.after(4.6, () => c.ui.say('养鹰的那个把灯系在你脚上，说：天黑透了，就来找我。', 4.6)); c.after(10, () => this.stage === 'intro' && this.wake()); return; }
    this.resume();
  }
  /** The nearest post that the falcon may already know. */
  private nearPost() { const c = this.c, p = c.me.pos; let k = c.save.d.perch, b = 1e9; c.me.posts.forEach((q, i) => { if (((i === 11 || i === 12) && !c.save.flag('horn')) || (i === 3 && !c.save.flag('open'))) return; const d = q.p.distanceTo(p) * ((q.p.y < 0) === (p.y < 0) ? 1 : 3); if (d < b) { b = d; k = i; } }); return k; }
  get canRest() { return !['intro', 'perch', 'gorge', 'slide', 'leap', 'choice'].includes(this.stage) && !this.asleep && !this.shot; }
  /** Asked for from the menu: back to a post. */
  rest() { if (this.canRest) this.fall('歇一歇，再飞。'); }
  /** The falcon's own lamp takes light again, whatever put it out. */
  relight() { const m = this.c.me; if (m.lampOn && m.flame > 0.5) return; m.lampOn = true; m.flame = 1; this.outT = 0; this.c.audio.play('lampon', { gain: 0.8 }); }
  private resume() {
    const c = this.c; this.fade = 1; this.fadeOut(0, 1.8); c.me.lampOn = true; if (this.stage === 'palace' && c.save.d.perch < 2) c.save.d.perch = 2; const q = c.me.posts[c.save.d.perch] ?? c.me.posts[0]; c.me.put(q.p.x, q.p.y, q.p.z, Math.atan2(q.p.x, q.p.z)); c.me.perched = q.p.clone(); c.env.storm = 0; c.save.d.lamps.forEach((i) => { c.up.light(i, 1); c.down.light(i, 1); this.stone(i); }); if (this.stage === 'choice') this.stage = 'gate'; if (this.stage === 'loop') this.stage = 'below'; c.ui.hud(true); this.aim(); if (!c.save.flag('sawtitle')) c.save.d.flags.sawtitle = 1;
  }
  private wake() {
    const c = this.c; this.set('perch'); c.ui.hush(); c.audio.play('answer', { gain: 0.8, wet: 2, rate: 0.98 }); c.after(2.4, () => c.ui.say('今晚，山里有人吹哨。', 3.2)); this.fadeOut(0, 3.6); const p = c.me.posts[0].p; let a = 0;
    this.look(V(), V(), 0, (P, L, t) => { a = -0.62 + t * 0.03; const r = 6.6 - Math.min(2.6, t * 0.17); P.set(p.x + Math.sin(a) * r, p.y + 0.75 - Math.min(0.5, t * 0.03), p.z - Math.cos(a) * r); L.set(p.x + 0.9, p.y + 0.5, p.z); }, true); c.after(4.4, () => { c.input.enabled = true; c.ui.hint('e', 'E', c.input.touch ? '点「哨」，应一声' : '应一声'); });
  }
  private set(s: Stage) { this.stage = s; this.t = 0; this.still = 0; const post = ({ palace: 2, below: 8, gate: 12 } as Partial<Record<Stage, number>>)[s]; if (post !== undefined) this.c.save.d.perch = post; this.c.save.d.stage = s; this.aim(); this.c.save.write(); }
  /** Whither the other whistle calls, and what is asked. */
  private aim() {
    const c = this.c, goal = (t: string | null, p: Vector3 | null) => { if (!p || !this.target || !p.equals(this.target)) { this.lost = 0; this.best = 1e9; } this.target = p; c.whistle.answer = p; c.guide.aim(p); c.ui.goal(t); };
    if (this.stage === 'perch') goal(null, V(0, 200, 300)); else if (this.stage === 'gorge' || this.stage === 'slide') goal('跟着红旗，穿过峡谷', V(0, 150, 700)); else if (this.stage === 'leap') goal(null, null);
    else if (this.stage === 'free') goal('哨声在五峰中间，火山口里', V(0, 262, 200));
    else if (this.stage === 'palace') { const b = this.unlit(); const n = BRAZIERS.filter((q) => c.save.flag('b_' + q.id)).length; goal(b ? `点亮四方的大铜灯　${'一两三四'[n - 1] ? '已亮' + '一两三四'[n - 1] + '盏' : ''}` : '正殿的地开了，往下飞', b ? b.fire : V(0, 120, 0)); }
    else if (this.stage === 'well') goal('顺着天井往下', V(0, -200, 0)); else if (this.stage === 'below') goal('哨声从北壁的门洞里传出来', V(-90, -300, -406)); else if (this.stage === 'loop') goal('往前飞', null); else if (this.stage === 'horn') goal('石台上有一点青光', c.realm.thing('horn')!.at);
    else if (this.stage === 'rift') goal('点着犀角，下到裂谷里去', V(GATE_X - 90, DEEP_Y + 60, riftZ(GATE_X - 90))); else if (this.stage === 'gate') goal('点上犀角灯，看清楚', V(GATE_X - 60, DEEP_Y + 40, 0)); else if (this.stage === 'choice') goal('飞进门里。或者，对她吹三声哨', V(GATE_X - 46, DEEP_Y + 8, riftZ(GATE_X - 46))); else if (this.stage === 'after') goal(null, null);
  }
  /** The nearest great lamp that still waits; does not change its mind for a small difference. */
  private unlit() { const c = this.c; let b: (typeof BRAZIERS)[number] | null = null, m = 1e9; for (const q of BRAZIERS) if (!c.save.flag('b_' + q.id)) { const d = q.fire.distanceTo(c.me.pos) * (this.target === q.fire ? 0.7 : 1); if (d < m) { m = d; b = q; } } return b; }
  private ping() {
    const c = this.c; this.still = 0; if (this.stage === 'perch' && c.input.enabled) { c.ui.unhint('e'); c.me.lampOn = true; c.audio.play('lampon', { gain: 0.9 }); c.me.flame = 1; c.puffs.burst(U.uLampPos.value, 24, 3, 1.2, 0.18, [1.8, 0.8, 0.2]); if (this.shot) { this.shot.to = 0; this.shot.rate = 0.75; } c.after(3.8, () => { c.ui.hud(true); this.set('gorge'); c.ui.hint('w', c.input.touch ? '' : 'W', c.input.touch ? '推左边，起飞；划右边，转头' : '起飞　鼠标转头'); }); return; }
    if (this.stage === 'choice' && this.master && c.me.pos.distanceTo(this.master.position) < 130) { this.calls++; if (this.calls < 3) { c.audio.play('answer', { pos: this.master.position.clone().add(V(0, 5, 0)), gain: 0.5 + this.calls * 0.3, delay: 1.2, rate: 1 }); c.ui.say(this.calls === 1 ? '她的手指动了一下。' : '她侧过了脸。', 2.6); } else this.end('home'); }
  }

  brazier(id: string, at: Vector3, self = false) {
    const c = this.c, n = BRAZIERS.filter((q) => c.save.flag('b_' + q.id)).length; c.audio.play('beacon', { pos: at, ref: 60, gain: 1 }); c.puffs.burst(at, 110, 15, 2.2, 0.5, [2, 0.8, 0.2]); c.whistle.ring(at, 1.1, 150, 800); c.me.shake = 0.6; void id; this.kind = 9; this.due = 0;
    c.ui.say(self ? '第四盏，不是你点的。' : ['第一盏。远处的窗，一扇一扇地亮了。', '第二盏。脚下的石头沉了一寸。', '第三盏。影子都转向了正殿。', '第四盏。'][n - 1] ?? '', 3.4); if (this.stage === 'free') this.set('palace'); this.aim(); c.save.write();
    if (n === 1) c.after(4.6, () => this.once('thread', () => c.ui.say('没点的灯，都立着一线白光。', 3.6)));
  }
  /** Three are enough: the last one is lit by someone else. */
  private lastLamp() {
    const c = this.c, b = this.unlit(); if (!b) return; const f = b.fire, o = { south: V(4, 5, 40), north: V(9, 5, 40), east: V(-38, 5, 7), west: V(38, 5, 7) }[b.id]!; c.me.frozen = true; this.look(f.clone().add(o), f.clone().add(V(0, 3, 0)), 5.4, (p) => { p.addScaledVector(o, -0.0011); }); if (this.shot) this.shot.rate = 0.9;
    c.after(2.3, () => { if (c.save.flag('b_' + b.id)) return; c.save.d.flags['b_' + b.id] = 1; this.brazier(b.id, f, true); }); c.after(6.2, () => { c.me.frozen = false; });
  }
  /** The bronze floor of the great hall opens, and the falcon is before it. */
  private openFloor() {
    const c = this.c; c.save.d.flags.open = 1; c.save.d.perch = 3; c.save.write(); c.journal.find('braziers', V(0, HALL_FLOOR, 0)); c.audio.play('door', { pos: V(0, HALL_FLOOR, 0), ref: 160, gain: 1 }); c.audio.theme(16, 24, 0.8); c.me.frozen = true; this.look(V(0, HALL_FLOOR + 21, 25), V(0, HALL_FLOOR - 6, -1), 7.4, (p, _l, t) => { p.z = 25 - t; });
    c.after(3.4, () => { c.me.put(0, HALL_FLOOR + 10, 31, 0, -0.42); this.relight(); }); c.after(6.6, () => c.ui.say('地开了。', 2.4)); c.after(7.6, () => { c.me.frozen = false; }); this.aim();
  }
  private takeHorn(at: Vector3) {
    const c = this.c; c.save.d.flags.horn = 1; c.journal.find('horn', at); c.audio.play('gong', { gain: 0.6, rate: 1.3 }); c.puffs.burst(at, 60, 6, 1.8, 0.3, [0.3, 1.7, 1.3]); c.me.lampOn = true; c.me.hornWanted = true; c.after(4, () => c.ui.hint('f', 'F', '换灯：火光 → 犀角 → 灭灯')); c.after(12, () => c.ui.unhint('f')); c.after(7, () => c.ui.say('犀角的光，照得见不该在这里的东西。', 4)); this.set('rift');
  }
  /** Something struck. */
  hurt(from: Vector3, power: number, sound: string, out = false) {
    const c = this.c; if (this.cool > 0 || this.kind > 0 || this.asleep || this.shot || c.me.frozen || ['intro', 'perch', 'gorge', 'slide', 'leap'].includes(this.stage)) return; this.cool = 5.6; c.me.shove.copy(c.me.pos).sub(from).setLength(power * 2.6); c.me.perched = null; c.me.shake = c.save.set.gentle ? 0.4 : 1; this.flash = 0.7; c.audio.play(sound, { gain: 1 }); c.audio.play('bump', { gain: 0.9 });
    if (out || power > 20) this.blowOut('灯灭了。');
    // They want fire: the falcon learns to change its light
    if (c.save.flag('horn') && !c.me.hornWanted && (c.env.zone === 'rift' || c.env.zone === 'gate')) c.after(2, () => { c.me.hornWanted = c.me.lampOn = true; c.ui.say('它们只认火光。灯换成了犀角。', 3); });
  }
  private blowOut(t: string) { const c = this.c; this.outT = 4.2; c.me.flame = 0; c.audio.play('lampoff', { gain: 1 }); c.ui.say(t, 2); c.puffs.burst(U.uLampPos.value, 8, 1.4, 1.6, 0.6, [0.3, 0.3, 0.32], true, 1); }
  private fall(t: string) { const c = this.c; if (this.asleep) return; this.asleep = 1; this.fadeOut(1, 0.7); c.audio.play('gust', { gain: 0.5 }); c.after(1.1, () => { c.ui.say(t, 2.4); this.leaveSpace(); const q = c.me.posts[this.nearPost()]; c.me.put(q.p.x, q.p.y, q.p.z, Math.atan2(q.p.x, q.p.z)); c.me.perched = q.p.clone(); c.me.flame = 1; c.me.lampOn = true; c.me.roll = 0; this.outT = 0; c.after(1.6, () => { this.asleep = 0; this.fadeOut(0, 1.6); }); }); }
  danger(v: number) { this.threatIn = Math.max(this.threatIn, v); }

  private enterLoop() { const c = this.c; this.set('loop'); this.loop = { turns: 0, light: 1 }; this.fadeOut(1, 0.35); c.audio.silence(120); c.after(0.4, () => { c.world.elsewhere = loopSdf; c.env.forced = 'loop'; const v = c.me.vel.length(); c.me.put(0, LOOP.y, 30, 0, 0); c.me.vel.set(0, 0, -v); c.env.update(c.me.pos, 0.1, true); this.last = 30; this.fadeOut(0, 0.8); }); }
  private leaveSpace() { this.c.world.elsewhere = null; this.c.env.forced = null; if (this.loop) { this.loop = null; if (this.stage === 'loop') this.set('below'); } }
  /** The door in the corridor's wall has shown itself. */
  sawDoor(p: Vector3) { this.target = p; this.c.guide.aim(p); this.c.ui.compass(p, 4); }
  leaveLoop() { const c = this.c; if (!this.loop || this.asleep) return; this.asleep = 1; c.journal.find('loop', V(-90, -300, -420)); this.fadeOut(1, 0.3); c.audio.play('door', { gain: 0.5, rate: 1.7 }); c.ui.clearHints(); c.after(0.8, () => { this.leaveSpace(); this.set('horn'); c.me.put(CELLAR.x, CELLAR.y, CELLAR.z + 34, 0, -0.05); c.env.update(c.me.pos, 0.1, true); this.asleep = 0; this.fadeOut(0, 1.4); c.after(1.2, () => c.ui.say('你看见它的时候，它已经在看你了。', 3)); }); }

  private end(kind: 'in' | 'home') {
    const c = this.c; if (this.asleep) return; this.asleep = 1; c.input.enabled = false; c.ui.hush(); c.save.d.flags['end_' + kind] = 1; this.fadeOut(1, kind === 'in' ? 2.6 : 4); if (kind === 'home') { this.calls = 3; c.audio.theme(0, 32, 1, 1.15); } else { c.audio.play('gong', { gain: 0.9, rate: 0.6 }); c.after(3, () => c.audio.theme(16, 32, 0.8, 1.3)); }
    const L = kind === 'in' ? ['你飞进去的时候，风停了。', '队伍跟在你后面，一个接一个，熄了灯笼。', '他们等的从来不是门开。他们等的，是有人把门带上。', '最后进来的是她。她摘下手套，铺在你落脚的地方。', '门合上以前，你听见山外有人吹哨。', '第十三年，猎户屋的窗，又亮了一夜。'] : ['第三声哨，她回了头。', '她看了你很久，像在认一件自己放下的东西。', '队伍从她身边走过去。没有人停，也没有人等她。', '门合上的时候，她戴上手套，抬起了手腕。', '你们走了一整夜。她走，你飞。', '天亮的时候，炕是热的。', '那张合影里的人，剩下七个。'];
    c.after(kind === 'in' ? 3 : 4.4, () => c.ui.ending(kind, L, () => { this.gate = this.march = 0; this.calls = 0; this.set('after'); c.save.d.perch = 0; c.save.write(); if (kind === 'home') { U.uDay.value = 1; } this.asleep = 0; c.input.enabled = true; c.me.hornWanted = false; this.fade = 1; this.resume(); c.me.put(HUT.x, c.me.posts[0].p.y, HUT.z, 0); c.me.perched = c.me.posts[0].p.clone(); c.after(3, () => c.ui.say(kind === 'home' ? '天亮了。山还在那儿，慢慢看。' : '天还没亮。山里还有你没见过的东西。', 5)); }));
  }
  private stone(i: number) { const c = this.c, a = c.up.lamps[i].p, b = c.down.lamps[i].p; this.stones.push(c.lamps.add(a, [1.35, 0.6, 0.17], 21, 1.5, 0.75, 0.2), c.lamps.add(b, [0.14, 0.95, 0.82], 21, 1.5, 0.75, 0.2)); }

  private avalanche(dt: number) {
    const c = this.c, s = along(c.me.pos), end = LEN[LEN.length - 1]; this.wave += dt * (s - this.wave > 95 ? 34 : s - this.wave > 45 ? 25.5 : 21) * Math.max(0.5, 1 - this.fails * 0.2); if (this.fails > 2) this.wave = Math.min(this.wave, s - 9); const d = s - this.wave, p = V(); c.audio.level('slide', clamp(1.25 - d / 130, 0.25, 1) * 0.95, 0.2); c.me.shake = Math.max(c.me.shake, clamp(0.62 - d / 160) * (c.save.set.gentle ? 0.4 : 1)); this.danger(clamp(1 - d / 55) * 0.8);
    const W: [number, number, number] = [1.5, 1.6, 1.78]; for (let i = 0; i < 7; i++) { const b = Math.random() * 30; point(clamp(this.wave - b, 0, end), p); const a = (Math.random() - 0.5) * 62; c.puffs.one(p.x + a, p.y - 2 + Math.random() * (14 + b), p.z + (Math.random() - 0.5) * 8, a * 0.16, 5 + Math.random() * 11, -22 - Math.random() * 14, 1.5 + Math.random(), 8 + Math.random() * 12, W, true, -9, 0.3, 1.5); } for (let i = 0; i < 3; i++) { point(clamp(this.wave + 10, 0, end), p); c.puffs.one(p.x + (Math.random() - 0.5) * 50, p.y + 4 + Math.random() * 26, p.z, (Math.random() - 0.5) * 8, 6 + Math.random() * 8, -36, 1.4, 0.35 + Math.random() * 1.3, W, true, -24, 0.1, 0.4); }
    if ((this.fell -= dt) < 0) { this.fell = 0.45 + Math.random() * 0.5; const e = Math.random() < 0.5 ? -1 : 1, q = point(clamp(s + 26 + Math.random() * 44, 0, end), V()), n = point(clamp(s + 90, 0, end), V()).sub(q).setY(0).normalize(); const x = q.x - n.z * e * 21, z0 = q.z + n.x * e * 21, y = q.y + 34; c.audio.play(Math.random() < 0.3 ? 'crack' : 'slide', { pos: V(x, y, z0), ref: 22, gain: 0.7, rate: 0.8 + Math.random() * 0.5 }); for (let i = 0; i < 26; i++) { const k = Math.random(); c.puffs.one(x + (Math.random() - 0.5) * 12, y - k * 10, z0 + (Math.random() - 0.5) * 12, n.z * e * (3 + Math.random() * 7), -4 - k * 8, -n.x * e * (3 + Math.random() * 7), 1.8 + Math.random() * 1.2, 2.5 + Math.random() * 5, [1, 1.06, 1.16], true, -13, 0.25, 1.2, k * 0.5); } }
    if (d < 3 && this.stage === 'slide' && !this.asleep) { this.asleep = 1; this.fails++; this.fadeOut(1, 0.25); c.audio.play('boom', { gain: 1 }); c.after(1, () => { point(LEN[2] + 60, p); const q = point(LEN[2] + 90, V()); c.me.put(p.x, p.y + 9, p.z, Math.atan2(p.x - q.x, p.z - q.z), 0.05); this.wave = LEN[2] - 50 - this.fails * 20; c.ui.say(this.fails > 1 ? '按住疾飞，跟着谷底。' : '雪没有埋住你。再来。', 2.4); c.after(0.9, () => { this.asleep = 0; this.fadeOut(0, 0.7); }); }); }
    if (c.me.pos.z < 769 && this.stage === 'slide') { this.set('leap'); c.me.frozen = true; this.lead = 0; const f = c.me.pos; this.look(V(), V(), 0, (P, L, t) => { const k = smooth(0.2, 4.2, t), e = smooth(0.6, 4.4, t); P.set(lerp(f.x * 0.9 + 1.5, Math.sin(t * 0.16) * 9, k), f.y + lerp(2.2, 13, k), f.z + lerp(8, 40, k)); L.set(f.x * (1 - e), lerp(f.y + 1, 338, e), lerp(f.z - 30, 0, e)); }); if (this.shot) this.shot.rate = 1.6; c.ui.clearHints(); c.audio.play('boom', { gain: 0.9 }); c.audio.level('slide', 0, 0.7); this.slow = 0.4; c.audio.silence(40); c.journal.find('slide', V(0, 150, 790), true); }
  }

  update(dt: number, real: number, cam: PerspectiveCamera) {
    const c = this.c, { me, env, ui, input, save } = c; this.t += real; this.cool -= dt; this.flash = Math.max(0, this.flash - dt * 1.6); this.kind -= dt; c.save.d.time += real; const z = env.zone, p = me.pos;
    this.fade += Math.sign(this.fadeTo - this.fade) * Math.min(Math.abs(this.fadeTo - this.fade), real * this.fadeRate); this.threat += (this.threatIn - this.threat) * damp(3, real); this.threatIn = 0; c.audio.tension = Math.max(this.threat, this.outT > 0 && z !== 'snow' ? 0.5 : 0);
    // The lamp
    if (this.outT > 0) { this.outT -= dt; if (this.outT <= 0) { this.outT = 0; me.flame = 1; if (me.lampOn) { c.audio.play('lampon'); } } }
    if (input.hit.lamp && !me.frozen && input.enabled) { if (this.outT > 0) { c.audio.play('tick'); } else { const horn = save.flag('horn'); if (!me.lampOn) { me.lampOn = true; me.hornWanted = false; c.audio.play('lampon', { gain: 0.8 }); } else if (horn && !me.hornWanted) { me.hornWanted = true; c.audio.play('zhong', { gain: 0.5, rate: 1.5 }); } else { me.lampOn = false; me.hornWanted = false; c.audio.play('lampoff', { gain: 0.8 }); } c.events.emit('lamp', { on: me.lampOn }); ui.unhint('f'); } }
    if (input.hit.ping && input.enabled && !me.frozen) c.whistle.blow(); if (input.hit.form && input.enabled) c.forms.key(input.hit.form);

    if (this.stage === 'intro') { if (input.hit.any && this.t > 1.2) this.wake(); }
    me.tied = this.stage === 'intro' || this.stage === 'perch'; if (this.stage === 'perch') { env.storm = 0.55; me.pitch = 0.05; me.yaw = 0; if (input.enabled && this.calls === 0 && this.t > 6.5 && (input.fwd > 0.3 || input.rise > 0.3 || input.hit.lamp)) { this.calls = -1; c.whistle.blow(); } }
    if (this.stage === 'gorge') {
      env.storm += (0.86 - env.storm) * damp(0.5, dt); me.cruise = 16; me.fast = 22; if (!me.perched) { ui.unhint('w'); if (this.t > 1) this.once('fly', () => { ui.hint('m', c.input.touch ? '' : '空格 C', c.input.touch ? '「升」「降」' : '升高　降低'); c.after(6, () => ui.unhint('m')); }); }
      const n = [0, 1, 2, 3, 4, 5, 6].filter((i) => save.flag('flag' + i)).length; if (n >= 1) this.once('g1', () => ui.say('旗是他们插的，一人一面。', 3)); if (n >= 2) this.once('g2', () => ui.say('第二面旗上写着：别数我们。', 3.4));
      this.still += dt; if (n !== this.last) { this.last = n; this.still = 0; } if (this.still > 13) { this.still = 0; ui.hint('e2', 'E', '鸣叫，照出前面的路'); c.after(6, () => ui.unhint('e2')); }
      if (n >= 3 || along(p) > LEN[3] - 30) { this.set('slide'); this.wave = along(p) - 66; c.audio.play('crack', { gain: 1 }); c.after(0.5, () => c.audio.play('boom', { gain: 1 })); me.shake = 0.8; this.lead = 2.9; this.look(V(), V(), 2.3, (P, L, t) => { const f = me.fwd; P.set(p.x + f.x * (9.5 - t * 0.7) + f.z * 2.6, p.y + 0.9 + t * 0.3, p.z + f.z * (9.5 - t * 0.7) - f.x * 2.6); const q = point(Math.max(0, along(p) - 26), V()); L.set(q.x, p.y + 6, q.z); }, true); c.after(0.7, () => ui.say('山动了。', 1.6)); c.after(2.5, () => { ui.hint('s', 'Shift', c.input.touch ? '按住「疾」' : '疾飞'); }); }
    }
    if (this.stage === 'slide') { me.cruise = 18; me.fast = 28.5; env.storm = 0.9; if (!this.asleep) this.avalanche(dt);
      // While the eye looks back the bird finds its own way
      if (this.lead > 0) { this.lead -= dt; me.frozen = this.lead > 0; const q = point(along(p) + 24, V()); q.y += 13; q.sub(p).normalize(); let e = Math.atan2(-q.x, -q.z) - me.yaw; e -= Math.round(e / 6.2832) * 6.2832; me.yaw += e * damp(3, dt); me.pitch += (Math.asin(q.y) - me.pitch) * damp(3, dt); me.vel.lerp(q.multiplyScalar(25), damp(5, dt)); } }
    if (this.stage === 'leap') {
      env.storm = Math.max(0, env.storm - real * 0.5); for (let i = 0; i < 4 && this.t < 5; i++) c.puffs.one((Math.random() - 0.5) * 70, 150 + Math.random() * 26, 774, (Math.random() - 0.5) * 10, 2, -14 - Math.random() * 18, 5, 9 + Math.random() * 12, [1, 1.05, 1.15], true, -9, 0.2, 1.5);
      this.slow = lerp(this.slow, this.t < 1.7 ? 0.4 : 1, damp(1.8, real)); me.cruise = 19; me.fast = 46;
      if (this.t < 9.6) { me.frozen = true; const h = smooth(0.4, 2.2, this.t) * smooth(355, 315, p.y); let e = -me.yaw; e -= Math.round(e / 6.2832) * 6.2832; me.yaw += e * damp(1.6, dt); me.pitch += (0.02 - me.pitch) * damp(1.4, dt); me.vel.lerp(V(-p.x * 0.4, h * 34 + (p.y < 335 ? 1 : 0), -lerp(24, 9, smooth(1, 5, this.t))), damp(1.8, dt)); if (this.t > 0.8 && this.t < 7) for (let i = 0; i < 2; i++) c.puffs.one(p.x + (Math.random() - 0.5) * 30, p.y - 26 - Math.random() * 12, p.z + (Math.random() - 0.5) * 30 - 8, 0, 30 + Math.random() * 14, -5, 1.8, 0.16, [0.6, 0.75, 1], false, 0, 0, 2); }
      if (this.t > 0.9) this.once('theme', () => { c.audio.muteMusic = false; c.audio.theme(0, 32, 1); c.audio.play('gust', { gain: 1 }); }); if (this.t > 4 && this.t < 9.4) ui.title(true); if (this.t > 9.4) ui.title(false); if (this.t > 9.6 && this.shot) { this.shot.to = 0; this.shot.rate = 0.7; me.frozen = false; } if (this.t > 11) { this.slow = 1; me.camKick = 0; save.d.flags.sawtitle = 1; save.d.perch = 1; this.set('free'); c.after(1.6, () => { ui.chapter('第一章', '雪夜', '循着哨声'); }); c.after(8, () => { ui.hint('e3', 'E', '问路，远处的哨会应你'); c.after(8, () => ui.unhint('e3')); }); }
    }
    if (this.stage === 'free' && z === 'crater') { this.set('palace'); ui.chapter('第二章', '天宫', '灯火通明，没有一个人'); c.audio.theme(16, 32, 0.9); }
    if (this.stage === 'palace' && z === 'well' && p.y < 206) this.set('well');
    if (z === 'well') { if (p.y < 130) c.journal.find('well', V(0, 120, 0)); me.roll = smooth(52, 4, p.y) * Math.PI * 2; } else me.roll = 0;
    if ((this.stage === 'well' || this.stage === 'palace') && z === 'cavern') { this.set('below'); ui.chapter('第三章', '倒悬', '上面的给天看，下面的给住'); c.audio.play('gong', { gain: 0.7, rate: 0.7 }); if (save.d.perch < 8) save.d.perch = 8; }
    // The corridor
    if (!this.loop && !this.asleep && Math.abs(p.x + 90) < 16 && p.z < -374 && p.y < -280 && p.y > -320 && !save.flag('horn')) this.enterLoop();
    if (this.loop && c.world.elsewhere) { const H = LOOP.L / 2; if (p.z < -H || p.z > H) { const s = Math.sign(p.z); p.z -= s * LOOP.L; cam.position.z -= s * LOOP.L; me.jump(-s * LOOP.L); const l = this.loop; l.turns++; l.light = [1, 0.8, 0.55, 0.3, 0.14][Math.min(4, l.turns)]; if (l.turns < 4) ui.say(['', '前面有一盏灯。', '这面墙，你刚才见过。', '灯越亮，路越长。把灯灭了，再看。'][l.turns], 3); if (l.turns === 3 && me.lampOn) ui.hint('f', 'F', '灭灯'); if (l.turns === 4 && me.lampOn) { me.lampOn = false; ui.unhint('f'); c.audio.play('lampoff', { gain: 1 }); ui.say('有谁替你吹灭了灯。', 2.6); } if (l.turns > 2) c.audio.play('whisper', { gain: 0.6 }); } }
    // The dark of the rift knows only one lamp
    if (z === 'rift' && !save.flag('horn') && p.y < -452) { me.vel.y += dt * 120; me.shove.y = Math.max(me.shove.y, 40); if (this.cool <= 0) { this.cool = 5; this.blowOut('底下的黑，把火压灭了。得换一盏灯。'); c.audio.play('gust', { gain: 1 }); } }
    if (this.stage === 'rift') { if (p.y < -470) this.once('rift', () => { ui.chapter('第四章', '裂谷', '它们只认火光'); save.d.perch = 11; }); if (z === 'gate') this.set('gate'); }
    if (z === 'gate' && this.stage === 'gate') { this.once('gate', () => { ui.chapter('第五章', '铜阙', '哨声停了'); c.audio.play('horn', { gain: 0.7 }); }); this.gateT += dt; if (this.gateT > 7 && !this.march && !(me.hornWanted && me.lampOn)) { me.lampOn = me.hornWanted = true; this.outT = 0; me.flame = 1; c.audio.play('zhong', { gain: 0.5, rate: 1.5 }); ui.say('犀角自己亮了。', 2.6); } if (me.horn > 0.6 && !this.march) { this.march = 1; c.audio.play('horn', { gain: 1 }); c.after(2.5, () => c.audio.play('horn', { gain: 1, rate: 1.12 })); c.after(5, () => { ui.say('他们从你身边走过去。没有一个人看你。', 4); }); c.after(9, () => { this.gate = 1; c.audio.play('door', { pos: V(GATE_X - 20, DEEP_Y + 60, 0), ref: 220, gain: 1.2 }); }); this.gateT = 100; } } if (this.stage === 'gate' && this.gate && !this.asleep && !this.shot) { if (z === 'gate' && this.gateT > 117 && this.master && p.distanceTo(this.master.position) < 330) { this.set('choice'); ui.clearHints(); me.frozen = true; const m = this.master!.position; this.look(V(), V(), 6.4, (P, L, t) => { const k = smooth(0, 7, t); P.set(m.x - lerp(22, 10.5, k), m.y + lerp(3.2, 4.6, k), m.z + lerp(9, 3.2, k)); L.set(m.x + 6, m.y + lerp(9, 5.4, k), m.z); }); c.after(6.6, () => { me.frozen = false; }); c.after(1.4, () => ui.say('她站在门前。十二年，一步也没有挪。', 4.6)); c.after(8, () => { if (this.stage === 'choice') ui.hint('e4', 'E', '吹哨'); }); } }
    if (this.stage === 'choice') { if (p.x > GATE_X - 20) this.end('in'); }
    // Stone lamps: what is lit above is lit below
    if (me.lampOn && me.flame > 0.5 && (z === 'crater' || z === 'cavern')) { const lit = (from: 'up' | 'down') => (i: number) => { c.up.light(i); c.down.light(i); c.audio.play('ignite', { pos: c[from].lamps[i].p, gain: 0.8, ref: 10 }); c.puffs.burst(c[from].lamps[i].p, 10, 2.4, 0.9, 0.13, from === 'up' ? [1.7, 0.7, 0.18] : [0.2, 1.4, 1.2]); this.stone(i); save.d.lamps.push(i); if (save.d.lamps.length >= 100) c.journal.find('hundred', c[from].lamps[i].p.clone()); this.once('stone', () => ui.say('灯认得灯。', 2.4)); }; c.up.touch(U.uLampPos.value, 9, dt, lit('up')); c.down.touch(U.uLampPos.value, 9, dt, lit('down')); } else { c.up.touch(FAR, 0, dt, () => {}); c.down.touch(FAR, 0, dt, () => {}); }
    if (this.stage === 'palace' && !save.flag('open') && !this.asleep && !this.shot && !me.frozen) { const n = BRAZIERS.filter((q) => save.flag('b_' + q.id)).length; if (n < 3) this.due = 0; else if ((this.due += real) > (n === 3 ? 3.6 : 1.2)) { this.due = 0; if (n === 3) this.lastLamp(); else this.openFloor(); }
      // The lamp that is asked for is the one that is near
      if (n < 3 && (this.pick -= real) < 0) { this.pick = 1.5; const b = this.unlit(); if (b && b.fire !== this.target) this.aim(); } }
    this.lead1(real);
    this.owl(dt, cam);
    env.dim = 1; c.pipe.final.uFade.value = this.fade; c.pipe.final.uFlashW.value = this.flash * (save.set.gentle ? 0.05 : 0.13); c.pipe.final.uCold.value += ((z === 'gate' || this.threat > 0.4 ? 0.22 : 0) - c.pipe.final.uCold.value) * damp(1, dt); c.pipe.final.uBlur.value = smooth(38, 74, me.vel.length()) * 0.55; U.uBreath.value = 0.5 + 0.5 * Math.sin(c.time * 2.64) ** 3;
  }
  /** Whoever comes no nearer for a while sees where to go, then hears it too. */
  private lead1(real: number) {
    const c = this.c, { ui, me, guide } = c; if (this.stage === 'gorge' || this.stage === 'slide') { const q = point(along(me.pos) + 46, this.ahead); q.y += 14; c.whistle.answer = q; if (this.stage === 'gorge' && this.still > 7) ui.compass(q, 1); if (this.fails > 0 && !this.shot) ui.compass(q, 1); return; }
    const w = this.target ? guide.way ?? this.target : null; c.whistle.answer = w; const calm = c.input.enabled && !me.frozen && !this.shot && !this.asleep;
    if (w && calm && this.stage !== 'perch') {
      const l = guide.left; if (l < this.best - 14) { this.best = l; this.lost = Math.max(0, this.lost - 3); } else if (this.best > 1e8) this.best = l; else this.lost = Math.min(60, this.lost + real);
      if (this.lost > 9) ui.compass(w, 1.1); if (this.lost > 36 && (this.callIn -= real) < 0) { this.callIn = 32; ui.remind(); c.whistle.reply(true); } if (this.lost < 30) this.callIn = 0; else if (this.lost > 59) this.lost = 40;
    }
    // In the dark for long, and not for a reason
    this.dark = !me.lampOn && calm && !this.loop && this.stage !== 'after' ? this.dark + real : 0; if (this.dark > 22) { this.dark = -40; ui.hint('f2', 'F', '点灯'); c.after(7, () => ui.unhint('f2')); } if (me.lampOn) ui.unhint('f2');
  }
  private ahead = V();
  /** The eye may be led elsewhere for a while. */
  frame(cam: PerspectiveCamera, dt: number) {
    const s = this.shot; if (!s) return; s.t += dt; s.move?.(s.p, s.l, s.t); s.k += Math.sign(s.to - s.k) * Math.min(Math.abs(s.to - s.k), dt * s.rate); const k = s.k * s.k * (3 - 2 * s.k); if (s.to === 0 && s.k <= 0) { this.shot = null; return; } const q = cam.quaternion.clone(); cam.position.lerp(s.p, k); cam.up.set(0, 1, 0); cam.lookAt(s.l); cam.quaternion.slerpQuaternions(q, cam.quaternion.clone(), k); cam.updateMatrixWorld();
  }
  get led() { return !!this.shot && this.shot.k > 0.5; }

  /** An owl passes when the lamp is out among the trees. */
  private owl(dt: number, cam: PerspectiveCamera) {
    const c = this.c, p = c.me.pos; if (!this.birdOver) { if (c.journal.has('owl') || c.env.zone !== 'snow' || c.me.lampOn || ['intro', 'perch', 'gorge', 'slide', 'leap'].includes(this.stage) || p.y - roughGround(p.x, p.z) > 45) { this.owlWait = 0; return; } this.owlWait += dt; if (this.owlWait < 4) return; const f = new Flock(flapper(SNOW, SNOW, { neck: 0, span: 1.25, tail: 0.3 }), ink({ instanced: true, double: true, vert: FLAP, wrap: 0.5 }), 1, 3, 3.4, 0.6); c.scene.add(f.mesh); this.birdOver = { f, t: 0 }; }
    const o = this.birdOver; o.t += dt; const a = c.me.yaw, s = -46 + o.t * 15, q = V(p.x - Math.sin(a) * s + Math.cos(a) * 3, p.y + 5 + Math.cos(o.t * 0.5), p.z - Math.cos(a) * s - Math.sin(a) * 3); o.f.set(0, q, V(-Math.sin(a), 0.03, -Math.cos(a))); o.f.done(); if (s > 8) c.journal.find('owl', q); if (s > 110) { c.scene.remove(o.f.mesh); this.birdOver = null; } void cam;
  }
}
const FAR = V(0, 9999, 0);
void HORN_AT; void KING; void Group; void overMat;
