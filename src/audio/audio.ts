import type { PerspectiveCamera, Vector3 } from 'three';
import { clamp, damp } from '../core/math';
import type { Env, Zone } from '../game/env';
import type { Settings } from '../game/save';
import { SOUNDS, SR } from './synth';

interface Opt { pos?: Vector3; gain?: number; rate?: number; ref?: number; wet?: number; music?: boolean; delay?: number }
interface Loop { src: AudioBufferSourceNode; g: GainNode; want: number; f?: BiquadFilterNode }
/** beat, note, length in beats, instrument, loudness */
type Note = readonly [number, number, string, number];

/** The melody: the whistle's three notes, and what they grow into. */
const THEME: Note[] = [
  [0, 69, 'xiao', 0.9], [1, 72, 'xiao', 0.9], [2, 74, 'xiao', 1], [4, 77, 'xiao', 1], [5.5, 74, 'xiao', 0.7], [6, 72, 'xiao', 0.9], [8, 69, 'xiao', 0.8], [9, 72, 'xiao', 0.8], [10, 67, 'xiao', 0.9], [12, 69, 'xiao', 0.9],
  [16, 69, 'bow', 0.8], [17, 72, 'bow', 0.8], [18, 74, 'bow', 0.9], [20, 79, 'bow', 1], [21.5, 77, 'bow', 0.8], [22, 74, 'bow', 0.9], [24, 72, 'bow', 0.8], [25, 69, 'bow', 0.8], [26, 72, 'bow', 0.8], [27, 77, 'bow', 0.8], [28, 74, 'bow', 1],
  ...([[0, 38], [4, 34], [8, 36], [12, 33], [16, 38], [20, 34], [24, 36], [28, 38]] as const).flatMap(([b, n]): Note[] => [[b, n, 'pad', 0.9], [b, n + 7, 'pad', 0.7], [b, n + 12, 'choir', b >= 16 ? 0.6 : 0.3], [b, n + 24, 'qin', 0.8], [b + 1, n + 31, 'qin', 0.5], [b + 2, n + 36, 'qin', 0.5], [b + 3, n + 31, 'qin', 0.4]]),
  [0, 50, 'zhong', 0.5], [16, 50, 'zhong', 0.6], [28, 62, 'zhong', 0.5],
];
const D_YU = [62, 65, 67, 69, 72, 74, 77, 79, 81], DARK = [62, 63, 67, 68, 72, 74, 75, 79];
interface Mood { scale: number[]; lead: string[]; low: number[]; rate: number; pad: number; choir: number }
const MOODS: Record<Zone, Mood> = {
  snow: { scale: D_YU, lead: ['qin', 'qin', 'xiao'], low: [38, 34, 36], rate: 0.24, pad: 0.45, choir: 0 },
  crater: { scale: D_YU, lead: ['zhong', 'qin', 'bow'], low: [38, 41, 36], rate: 0.32, pad: 0.55, choir: 0.22 },
  ice: { scale: [74, 77, 79, 81, 84, 86], lead: ['zhong'], low: [38, 38, 45], rate: 0.2, pad: 0.4, choir: 0.35 },
  cave: { scale: DARK, lead: ['qin'], low: [38], rate: 0.12, pad: 0.35, choir: 0 },
  well: { scale: DARK, lead: ['zhong'], low: [38, 37], rate: 0.16, pad: 0.5, choir: 0.2 },
  cavern: { scale: DARK, lead: ['zhong', 'bow', 'qin'], low: [38, 39, 36], rate: 0.24, pad: 0.5, choir: 0.35 },
  rift: { scale: DARK, lead: ['bow'], low: [33, 34, 32], rate: 0.12, pad: 0.55, choir: 0.35 },
  gate: { scale: DARK, lead: ['zhong', 'bow'], low: [26, 27, 26], rate: 0.16, pad: 0.7, choir: 0.6 },
  loop: { scale: [86, 87], lead: ['zhong'], low: [38], rate: 0.05, pad: 0.25, choir: 0 },
};
const MODE: Record<Zone, readonly [wet: number, wind: number, howl: number, deep: number]> = {
  snow: [0.14, 0.4, 0.1, 0], crater: [0.24, 0.3, 0.05, 0.05], ice: [0.55, 0.03, 0.05, 0.25], cave: [0.4, 0.05, 0.05, 0.3], well: [0.6, 0.12, 0.12, 0.4], cavern: [0.62, 0.04, 0.02, 0.4], rift: [0.6, 0.14, 0.07, 0.6], gate: [0.7, 0.04, 0.02, 0.75], loop: [0.5, 0, 0, 0.4],
};

export class Audio {
  ac: AudioContext | null = null;
  private bufs = new Map<string, AudioBuffer>();
  private master!: GainNode; private music!: GainNode; private sound!: GainNode; private verb!: ConvolverNode; private wetG!: GainNode;
  private loops = new Map<string, Loop>();
  private zone: Zone = 'snow';
  private beat = 0; private nextNote = 0; private chord = 0; private root = 38; private quietTill = 0; private hush = 1;
  /** 0 calm, 1 danger. */
  tension = 0; private lastHeart = 0;
  muteMusic = false;
  constructor(private set: Settings) {}

  start() {
    if (this.ac) { if (this.ac.state === 'suspended') void this.ac.resume(); return; }
    const C = (window as any).AudioContext ?? (window as any).webkitAudioContext; if (!C) return;
    let ac: AudioContext; try { ac = new C({ latencyHint: 'interactive' }); } catch { return; }
    this.ac = ac;
    this.master = ac.createGain(); const lim = ac.createDynamicsCompressor(); lim.threshold.value = -12; lim.ratio.value = 6; lim.attack.value = 0.004; lim.release.value = 0.2;
    this.master.connect(lim).connect(ac.destination);
    this.music = ac.createGain(); this.sound = ac.createGain(); this.music.connect(this.master); this.sound.connect(this.master);
    this.verb = ac.createConvolver(); this.wetG = ac.createGain(); this.verb.connect(this.wetG).connect(this.master);
    const L = Math.floor(ac.sampleRate * 4.2), ir = ac.createBuffer(2, L, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L, k = 0.62 * (1 - t) + 0.06; lp += ((Math.random() * 2 - 1) - lp) * k; d[i] = lp * Math.exp(-t * 6.2) * Math.min(1, i / 500); } }
    this.verb.buffer = ir; this.volumes(); this.master.gain.value = 0; 
    this.loop('wind', 0.2); this.loop('howlwind', 0); this.loop('deep', 0); this.loop('slide', 0); this.loop('fire', 0);
    this.loop('rush', 0, 'wind', 1.9);
    if (ac.state === 'suspended') void ac.resume();
    this.fade(1, 1.5);
    // The rest is made ready bit by bit
    const names = Object.keys(SOUNDS); const next = () => { const n = names.shift(); if (!n) return; this.buffer(n); setTimeout(next, 60); }; setTimeout(next, 1500);
  }
  volumes() { if (!this.ac) return; const t = this.ac.currentTime; this.music.gain.setTargetAtTime(this.set.music * 0.62, t, 0.1); this.sound.gain.setTargetAtTime(this.set.sound, t, 0.1); this.master.gain.setTargetAtTime(this.set.master, t, 0.1); }
  fade(to: number, sec: number) { if (!this.ac) return; const g = this.master.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to * this.set.master, t + sec); }
  suspend(on: boolean) { if (!this.ac) return; if (on) void this.ac.suspend(); else void this.ac.resume(); }

  private buffer(n: string) {
    let b = this.bufs.get(n);
    if (!b) { const s = SOUNDS[n]; if (!s) throw new Error('no sound ' + n); const d = s().d; b = this.ac!.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); this.bufs.set(n, b); }
    return b;
  }
  private loop(key: string, gain: number, name = key, rate = 1) {
    const ac = this.ac!, src = ac.createBufferSource(), g = ac.createGain(); src.buffer = this.buffer(name); src.loop = true; src.playbackRate.value = rate; g.gain.value = gain; src.connect(g).connect(this.sound); src.start(); this.loops.set(key, { src, g, want: gain });
  }
  level(key: string, v: number, k = 0.4, rate = 0) { const l = this.loops.get(key); if (!l || !this.ac) return; if (Math.abs(l.want - v) > 0.004) { l.want = v; l.g.gain.setTargetAtTime(v, this.ac.currentTime, k); } if (rate) l.src.playbackRate.setTargetAtTime(rate, this.ac.currentTime, 0.3); }

  play(name: string, o: Opt = {}) {
    const ac = this.ac; if (!ac || ac.state !== 'running') return;
    if (o.pos) { const l = ac.listener as any, q = o.pos, x = this.at; const d = Math.hypot(q.x - x[0], q.y - x[1], q.z - x[2]); if (d > (o.ref ?? 12) * 60) return; void l; }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = this.buffer(name); s.playbackRate.value = (o.rate ?? 1) * (o.music ? 1 : 0.98 + Math.random() * 0.04); g.gain.value = o.gain ?? 1;
    let last: AudioNode = g; s.connect(g);
    if (o.pos) { const p = ac.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = o.ref ?? 12; p.rolloffFactor = 1; p.positionX.value = o.pos.x; p.positionY.value = o.pos.y; p.positionZ.value = o.pos.z; g.connect(p); last = p; }
    last.connect(o.music ? this.music : this.sound);
    const w = ac.createGain(); w.gain.value = (o.wet ?? 1) * (o.music ? this.set.music : this.set.sound); last.connect(w).connect(this.verb);
    s.start(ac.currentTime + (o.delay ?? 0)); s.onended = () => { last.disconnect(); w.disconnect(); g.disconnect(); };
  }
  note(inst: string, n: number, gain: number, delay = 0) {
    const ac = this.ac; if (!ac || ac.state !== 'running') return;
    const base = inst === 'qin' || inst === 'pad' || inst === 'choir' ? 50 : 62;
    if (inst === 'pad' || inst === 'choir') {
      const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + delay; s.buffer = this.buffer(inst); s.loop = true; s.playbackRate.value = 2 ** ((n - base) / 12);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain * 0.4, t + 1.6); g.gain.setTargetAtTime(0, t + 4.2, 1.5); s.connect(g); g.connect(this.music); g.connect(this.verb); s.start(t, Math.random() * 5); s.stop(t + 11); s.onended = () => g.disconnect(); return;
    }
    this.play(inst, { gain: gain * 0.5, rate: 2 ** ((n - base) / 12), music: true, wet: 0.8, delay });
  }
  /** Plays the melody. Everything else keeps quiet meanwhile. */
  theme(from = 0, to = 32, gain = 1, spb = 1.02) {
    if (!this.ac) return; for (const [b, n, i, g] of THEME) if (b >= from && b < to) this.note(i, n, g * gain, (b - from) * spb + 0.05);
    this.quietTill = this.ac.currentTime + (to - from) * spb;
  }
  silence(sec: number) { if (this.ac) this.quietTill = this.ac.currentTime + sec; }

  private at: [number, number, number] = [0, 0, 0];
  update(dt: number, cam: PerspectiveCamera, env: Env, speed: number, on: boolean) {
    const ac = this.ac; if (!ac) return; const t = ac.currentTime, e = cam.matrixWorld.elements, l = ac.listener as any; this.at = [e[12], e[13], e[14]];
    if (l.positionX) { l.positionX.value = e[12]; l.positionY.value = e[13]; l.positionZ.value = e[14]; l.forwardX.value = -e[8]; l.forwardY.value = -e[9]; l.forwardZ.value = -e[10]; l.upX.value = e[4]; l.upY.value = e[5]; l.upZ.value = e[6]; } else { l.setPosition(e[12], e[13], e[14]); l.setOrientation(-e[8], -e[9], -e[10], e[4], e[5], e[6]); }
    this.zone = env.zone; const M = MODE[env.zone];
    this.wetG.gain.setTargetAtTime(M[0], t, 0.8);
    this.level('wind', M[1] * (0.8 + env.storm * 1.5) * clamp(0.6 + cam.position.y / 900, 0.5, 1.4), 0.8); this.level('howlwind', M[2] + env.storm * 0.4, 0.8); this.level('deep', M[3], 1);
    const v = clamp((speed - 12) / 50); this.level('rush', v * v * 0.55, 0.15, 1.4 + v * 1.3);
    this.hush += ((t < this.quietTill ? 0 : 1) - this.hush) * damp(1, dt);
    if (this.tension > 0.05 && t - this.lastHeart > 1.5 - this.tension * 0.75) { this.lastHeart = t; this.play('heart', { gain: 0.35 + this.tension * 0.5, wet: 0.1 }); }
    if (!on || this.muteMusic) return;
    // A slow music that makes itself up
    if (t < this.nextNote) return;
    this.nextNote = t + 1.07 / 2; this.beat++;
    if (t < this.quietTill) return;
    const m = MOODS[this.zone];
    if (this.beat % 16 === 0) { this.root = m.low[this.chord++ % m.low.length]; this.note('pad', this.root, m.pad); this.note('pad', this.root + 7, m.pad * 0.7); if (m.choir) this.note('choir', this.root + 12, m.choir); if (this.tension > 0.4) this.note('choir', this.root + 13, this.tension * 0.5); }
    // Phrases: some bars sing, some are silent
    const bar = Math.floor(this.beat / 8), sings = Math.sin(bar * 1.7) + Math.sin(bar * 0.63) > -0.1;
    if (sings && Math.random() < m.rate * (this.beat % 4 === 0 ? 1.7 : 0.75)) {
      const s = m.scale, inst = m.lead[Math.floor(bar / 2) % m.lead.length]; this.step = clamp(this.step + Math.floor(Math.random() * 5) - 2, 0, s.length - 1); this.note(inst, s[Math.round(this.step)] - (inst === 'qin' ? 12 : 0), 0.4 + Math.random() * 0.25);
    }
  }
  private step = 3;
}
