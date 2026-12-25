import type { Vector3 } from 'three';
import { clamp, smooth } from '../core/math';
import { SOUNDS, SR } from '../audio/synth';

interface Loop { src: AudioBufferSourceNode; g: GainNode; want: number; rate: number }
/** beat, note, length in beats, instrument, loudness. A flute over still water. */
const TUNE: readonly (readonly [number, number, string, number])[] = [[0, 69, 'xiao', 0.9], [1.5, 72, 'xiao', 0.8], [2, 74, 'xiao', 1], [5, 77, 'xiao', 0.9], [6.5, 74, 'xiao', 0.7], [7, 72, 'xiao', 0.9], [10, 69, 'xiao', 0.8], [11, 67, 'xiao', 0.8], [12, 62, 'xiao', 0.9], [0, 38, 'qin', 0.9], [1, 45, 'qin', 0.5], [2, 50, 'qin', 0.5], [5, 34, 'qin', 0.9], [6, 46, 'qin', 0.5], [10, 36, 'qin', 0.8], [11, 43, 'qin', 0.5], [12, 38, 'qin', 0.9], [13, 50, 'qin', 0.4]];
const FIVE = [62, 65, 67, 69, 72, 74, 77, 79], LOOPS = ['wind', 'howlwind', 'deep', 'slide'], REST = ['flap', 'zhong', 'scuttle', 'xiao', 'qin', 'pad', 'lampon', 'boom', 'gust', 'bell', 'gong', 'drip', 'bump', 'ignite', 'heart', 'screech', 'choir', 'horn', 'door', 'crack', 'found', 'cry', 'coin', 'chime', 'splash', 'grind', 'chitter', 'caw', 'weep', 'giggle', 'dragon', 'clink', 'lampoff', 'bow'];
export class Sound {
  ac: AudioContext | null = null; muted = false; private raw = new Map<string, Float32Array>(); private bufs = new Map<string, AudioBuffer>(); private master!: GainNode; private dry!: GainNode; private wet!: GainNode; private low!: BiquadFilterNode; private loops = new Map<string, Loop>(); private verb!: ConvolverNode; private tuneEnd = 0; private musicG!: GainNode; private playing = false; private full = false; private legs = 0; private drop = 4; private lone = 20;
  constructor() { try { this.muted = localStorage.getItem('ytg-mute') === '1'; } catch { /* no storage */ } try { const w = new Worker(new URL('../audio/worker.ts', import.meta.url), { type: 'module' }); w.onmessage = (e) => { this.raw.set(e.data.n, e.data.d); if (this.raw.size >= LOOPS.length + REST.length) w.terminate(); }; w.onerror = () => {}; w.postMessage([...LOOPS, ...REST]); } catch { /* worked out when needed */ } }
  start() {
    if (this.ac) { void this.ac.resume(); return; } const C = (window as any).AudioContext ?? (window as any).webkitAudioContext; if (!C) return; let ac: AudioContext; try { ac = new C({ latencyHint: 'interactive' }); } catch { return; } this.ac = ac;
    this.master = ac.createGain(); const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 7; lim.attack.value = 0.003; lim.release.value = 0.22; this.low = ac.createBiquadFilter(); this.low.type = 'lowpass'; this.low.frequency.value = 18000; this.master.connect(this.low).connect(lim).connect(ac.destination); this.dry = ac.createGain(); this.dry.connect(this.master); this.musicG = ac.createGain(); this.musicG.gain.value = 0.75; this.musicG.connect(this.master); this.verb = ac.createConvolver(); this.wet = ac.createGain(); this.wet.gain.value = 0.2; this.verb.connect(this.wet).connect(this.master);
    const L = Math.floor(ac.sampleRate * 4.5), ir = ac.createBuffer(2, L, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L, k = 0.62 * (1 - t) + 0.05; lp += (Math.random() * 2 - 1 - lp) * k; d[i] = lp * Math.exp(-t * 6) * Math.min(1, i / 500); } } this.verb.buffer = ir;
    this.master.gain.value = 0; for (const [k, n, r] of [['wind', 'wind', 1], ['rush', 'wind', 1.9], ['howl', 'howlwind', 1], ['deep', 'deep', 1], ['slide', 'slide', 0.8]] as const) this.loop(k, n, r); this.master.gain.setTargetAtTime(this.muted ? 0 : 0.9, ac.currentTime, 0.5);
  }
  mute(on = !this.muted) { this.muted = on; try { localStorage.setItem('ytg-mute', on ? '1' : '0'); } catch { /* no storage */ } if (this.ac) this.master.gain.setTargetAtTime(on ? 0 : 0.9, this.ac.currentTime, 0.08); }
  hold(on: boolean) { if (this.ac) void (on ? this.ac.suspend() : this.ac.resume()); }
  private buf(n: string) { let b = this.bufs.get(n); if (!b) { const d = this.raw.get(n) ?? SOUNDS[n]().d; b = this.ac!.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); this.bufs.set(n, b); this.raw.set(n, d); } return b; }
  private loop(k: string, n: string, rate: number) { const ac = this.ac!, src = ac.createBufferSource(), g = ac.createGain(); src.buffer = this.buf(n); src.loop = true; src.playbackRate.value = rate; g.gain.value = 0; src.connect(g).connect(this.dry); src.start(); this.loops.set(k, { src, g, want: 0, rate }); }
  level(k: string, v: number, tc = 0.4, rate = 0) { const l = this.loops.get(k); if (!l || !this.ac || this.ac.state !== 'running') return; if (Math.abs(l.want - v) > 0.004 || (v === 0 && l.want > 0)) { l.want = v; l.g.gain.setTargetAtTime(v, this.ac.currentTime, tc); } if (rate && Math.abs(rate / l.rate - 1) > 0.02) { l.rate = rate; l.src.playbackRate.setTargetAtTime(rate, this.ac.currentTime, 0.25); } }
  play(n: string, gain = 1, o: { rate?: number; wet?: number; at?: number; pan?: number; music?: boolean } = {}) {
    const ac = this.ac; if (!ac || ac.state !== 'running') return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = this.buf(n); s.playbackRate.value = o.rate ?? 1; g.gain.value = gain; let out: AudioNode = g; if (o.pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); g.connect(p); out = p; } s.connect(g); out.connect(o.music ? this.musicG : this.dry); const w = o.wet ?? 0.3; if (w > 0) { const wg = ac.createGain(); wg.gain.value = w; out.connect(wg).connect(this.verb); } s.start(ac.currentTime + (o.at ?? 0));
  }
  private wetness = 0; room(w: number) { if (this.ac && Math.abs(w - this.wetness) > 0.02) { this.wetness = w; this.wet.gain.setTargetAtTime(w, this.ac.currentTime, 0.4); } }
  quiet() { for (const k of ['wind', 'rush', 'howl', 'slide', 'deep']) this.level(k, 0, 0.8); }
  private note(i: string, n: number, a: number, at = 0) { this.play(i, a, { rate: 2 ** ((n - (i === 'xiao' ? 62 : 50)) / 12), at, wet: 0.9, music: true }); }
  /** Once through the tune; not while it is still sounding. */
  phrase(a = 1, wide = false) { const ac = this.ac; if (!ac || ac.currentTime < this.tuneEnd) return; const b = 1.05; for (const [at, n, i, k] of TUNE) this.note(i, n, a * k * (i === 'xiao' ? 0.34 : 0.42), 0.3 + at * b); for (const n of [38, 45, 50]) this.play('pad', 0.10 * a, { rate: 2 ** ((n - 50) / 12), at: 0.3, wet: 0.6, music: true }); if (wide) { for (const n of [50, 57, 62]) for (const t of [0, 7.6]) this.play('choir', 0.13 * a, { rate: 2 ** ((n - 50) / 12), at: 0.3 + t * b, wet: 0.8, music: true }); for (const [t, n] of [[0, 62], [2, 69], [5, 58], [7, 70], [10, 60], [12, 62]] as const) this.play('zhong', 0.12 * a, { rate: 2 ** ((n - 62) / 12), at: 0.3 + t * b, wet: 0.9, music: true }); } this.tuneEnd = ac.currentTime + 17 * b; this.lone = 22; }
  music(on: boolean, wide = false) { this.playing = on && wide; this.full = wide; const ac = this.ac; if (!ac) return; this.musicG.gain.setTargetAtTime(on ? 0.75 : 0, ac.currentTime, on ? 0.3 : 1.2); if (on) this.phrase(1, wide); }
  /** A lone note now and then, so that the dark is never quite silent. */
  tick(dt: number) { if (!this.ac) return; if (this.playing) { this.phrase(1, this.full); return; } this.lone -= dt; if (this.lone < 0) { this.lone = 13 + Math.random() * 14; const n = FIVE[Math.floor(Math.random() * 5)]; if (Math.random() < 0.55) this.note('qin', n - 24, 0.24); else { this.note('xiao', n + 7, 0.11); this.note('xiao', n + 5, 0.09, 1.4); } } }
  flap(a: number) { this.play('flap', 0.16 + 0.22 * a, { rate: 0.85 + Math.random() * 0.2, wet: 0.12 }); }

  // --- under the mountain
  hollow() { if (!this.ac) return; this.quiet(); this.room(0.55); this.musicG.gain.value = 0.75; this.level('deep', 0.18, 1.6); this.level('howl', 0.03, 2); this.play('lampon', 0.35, { wet: 0.6 }); }
  under(speed: number, p: Vector3, ice: number) { const k = clamp((speed - 12) / 30), rift = smooth(-90, -260, p.y); this.level('wind', 0.05 + 0.11 * k + 0.05 * rift); this.level('rush', 0.01 + 0.17 * k * k, 0.3, 1.4 + k * 0.7); this.level('howl', 0.022 + 0.075 * rift, 1.2, 1 - 0.25 * rift); this.room(0.45 + 0.35 * rift + 0.2 * ice); this.drop -= 0.016; if (this.drop < 0) { this.drop = 2.5 + Math.random() * 6; this.play('drip', 0.05 + Math.random() * 0.07, { rate: 0.7 + Math.random() * 0.7, wet: 1, pan: Math.random() * 2 - 1 }); } }
  /** How near the great thing is, and on which side. */
  giant(k: number, pan: number) { this.level('slide', 0.62 * k * k, 0.5, 0.52); this.level('deep', 0.18 + 0.42 * k, 0.6); this.legs -= 0.016; if (k > 0.12 && this.legs < 0) { this.legs = 0.75 + Math.random() * 0.3; this.play('scuttle', 0.5 * k, { rate: 0.55 + Math.random() * 0.12, pan: pan * 0.7, wet: 0.7 }); } }
  /** From the side a thing lies on, and softer from afar. */
  private from = { e: { x: 0, y: 0, z: 0 }, rx: 1, rz: 0 }; ear(p: Vector3, yaw: number) { const f = this.from; f.e.x = p.x; f.e.y = p.y; f.e.z = p.z; f.rx = Math.cos(yaw); f.rz = -Math.sin(yaw); }
  at(n: string, p: { x: number; y: number; z: number }, gain: number, o: { rate?: number; wet?: number; at?: number; reach?: number } = {}) { const f = this.from, x = p.x - f.e.x, y = p.y - f.e.y, z = p.z - f.e.z, d = Math.hypot(x, y, z), g = gain / (1 + (d / (o.reach ?? 22)) ** 1.5); if (g < 0.008) return; this.play(n, g, { rate: o.rate, wet: (o.wet ?? 0.4) * (1 + d / 90), at: (o.at ?? 0) + d / 900, pan: (0.85 * (x * f.rx + z * f.rz)) / Math.max(8, d) }); }
  private lastFire = 0; /** A bowl on the wall catches. */ catch(p: { x: number; y: number; z: number }) { const t = performance.now(); if (t - this.lastFire < 55) return; this.lastFire = t; this.at('ignite', p, 0.34, { rate: 0.75 + Math.random() * 0.5, wet: 0.5 }); }
  lamp(p: Vector3, i: number) { const a = FIVE[(i * 2 + (i >> 3)) % 8]; this.at('zhong', p, 0.30, { rate: 2 ** ((a - 62) / 12) * (i % 16 > 11 ? 2 : 1), wet: 0.8 }); this.at('lampon', p, 0.14, { rate: 1.4 }); }
  /** Something was found: a short figure, a little higher every time. */
  find(n: number) { const r = FIVE[n % 5]; [r, r + 7, r + 12].forEach((m, i) => this.play('zhong', 0.26, { rate: 2 ** ((m - 62) / 12), at: i * 0.13, wet: 1 })); this.play('found', 0.16, { wet: 0.9, at: 0.1 }); }
  row() { [62, 69, 74, 81].forEach((m, i) => this.play('zhong', 0.20, { rate: 2 ** ((m - 62) / 12), at: 0.1 + i * 0.09, wet: 1 })); }
  cry() { const r = 0.94 + Math.random() * 0.12; this.play('cry', 0.42, { rate: r, wet: 0.5 }); this.play('cry', 0.13, { rate: r, at: 0.42, wet: 1 }); this.play('cry', 0.06, { rate: r * 0.99, at: 0.95, wet: 1 }); }
  /** A bird of light leaves a lamp. */
  wing(p: Vector3) { const t = performance.now(); if (t - this.lastWing < 160) return; this.lastWing = t; this.at('gust', p, 0.12, { rate: 1.7 + Math.random() * 0.5, wet: 0.8, reach: 60 }); this.at('chime', p, 0.14, { rate: [1, 1.189, 1.335, 1.498, 1.782][Math.floor(Math.random() * 5)] * 0.5, wet: 1, reach: 60 }); }
  private lastWing = 0;
  bell(p: Vector3, k: number) { this.at('bell', p, 0.10 + 0.30 * k, { rate: 0.75 + Math.random() * 0.35, wet: 1, reach: 50 }); }
  chime(p: Vector3, k: number) { const a = FIVE[Math.floor(k * 7.99)] + 12; this.at('chime', p, 0.22, { rate: 2 ** ((a - 74) / 12), wet: 1, reach: 40 }); }
  coins(k: number) { this.play('coin', 0.10 + 0.16 * k, { rate: 0.8 + Math.random() * 0.5, wet: 0.35, pan: Math.random() - 0.5 }); }
  splash(k: number) { this.play('splash', 0.06 + 0.16 * k, { rate: 0.8 + Math.random() * 0.5, wet: 0.4 }); }
  grind(k = 1) { this.play('grind', 0.5 * k, { rate: 0.8, wet: 0.8 }); }
  door() { this.play('door', 0.6, { rate: 1.1, wet: 0.8 }); this.play('choir', 0.14, { rate: 0.8, at: 0.6, wet: 1 }); }
  /** A great lamp catches: the fire, the ground, the bells, and then what the place itself has to say. */
  great(n: number) { const r = [0, 2, 3, 5, 7, 8, 10, 12][Math.min(7, n)]; this.play('ignite', 0.9, { rate: 0.55, wet: 0.7 }); this.play('boom', 0.55, { rate: 0.75, wet: 0.5 }); this.play('gust', 0.45, { rate: 1.1, at: 0.05 }); [50, 57, 62, 69, 74].forEach((m, i) => this.play('zhong', 0.30 - i * 0.03, { rate: 2 ** ((m + r - 62) / 12), at: 0.12 + i * 0.13, wet: 0.95 })); this.play('gong', 0.22, { rate: 0.8, at: 0.1, wet: 1 }); this.phrase(0.6 + 0.04 * n, n >= 5); }
  awake() { this.play('gong', 0.7, { rate: 0.6, wet: 1 }); this.play('boom', 0.6, { rate: 0.7 }); for (const n of [50, 57, 62, 66]) this.play('choir', 0.18, { rate: 2 ** ((n - 50) / 12), at: 0.8, wet: 1 }); }
  horn() { this.play('horn', 0.75, { rate: 0.8, wet: 1 }); this.play('horn', 0.45, { rate: 1.2, at: 1.4, wet: 1 }); }
  gate() { this.play('door', 0.9, { rate: 0.85, at: 0.7, wet: 0.8 }); this.play('boom', 1, { rate: 0.6, at: 0.8, wet: 0.7 }); this.play('gong', 0.6, { rate: 0.5, at: 7, wet: 1 }); }
  birds() { for (let i = 0; i < 6; i++) this.play('screech', 0.10 + Math.random() * 0.08, { rate: 0.75 + Math.random() * 0.5, at: i * 0.22 + Math.random() * 0.2, pan: Math.random() * 2 - 1, wet: 0.9 }); for (let i = 0; i < 9; i++) this.play('flap', 0.35, { rate: 0.6 + Math.random() * 0.5, at: i * 0.12, pan: Math.random() * 2 - 1 }); }
  heart(a: number) { this.play('heart', a, { wet: 0.5 }); }
  bump(k = 1) { this.play('bump', 0.12 + 0.4 * k, { rate: 0.85 + Math.random() * 0.3 }); }
  white() { this.play('gust', 0.7, { rate: 0.8 }); for (const n of [50, 57, 62, 66]) this.play('choir', 0.20, { rate: 2 ** ((n - 50) / 12), wet: 1 }); }
  /** Out in the evening again. */
  dawn() { this.quiet(); this.room(0.25); this.tuneEnd = 0; this.music(true, true); }
  open(speed: number) { const k = clamp((speed - 20) / 60); this.level('wind', 0.16); this.level('rush', 0.02 + 0.30 * k * k, 0.3, 1.5 + k); this.level('howl', 0.03 + 0.05 * k); this.level('deep', 0); this.level('slide', 0); }
}
