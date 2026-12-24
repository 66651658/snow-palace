import { clamp } from '../core/math';
import { SOUNDS, SR } from '../audio/synth';

interface Loop { src: AudioBufferSourceNode; g: GainNode; want: number }
/** beat, note, length in beats, instrument, loudness. A flute over still water. */
const TUNE: readonly (readonly [number, number, string, number])[] = [[0, 69, 'xiao', 0.9], [1.5, 72, 'xiao', 0.8], [2, 74, 'xiao', 1], [5, 77, 'xiao', 0.9], [6.5, 74, 'xiao', 0.7], [7, 72, 'xiao', 0.9], [10, 69, 'xiao', 0.8], [11, 67, 'xiao', 0.8], [12, 62, 'xiao', 0.9], [0, 38, 'qin', 0.9], [1, 45, 'qin', 0.5], [2, 50, 'qin', 0.5], [5, 34, 'qin', 0.9], [6, 46, 'qin', 0.5], [10, 36, 'qin', 0.8], [11, 43, 'qin', 0.5], [12, 38, 'qin', 0.9], [13, 50, 'qin', 0.4]];
export class Sound {
  ac: AudioContext | null = null; muted = false; private bufs = new Map<string, AudioBuffer>(); private master!: GainNode; private dry!: GainNode; private wet!: GainNode; private low!: BiquadFilterNode; private loops = new Map<string, Loop>(); private verb!: ConvolverNode; private tuneAt = 0; private musicG!: GainNode; private playing = false;
  constructor() { try { this.muted = localStorage.getItem('ytg-mute') === '1'; } catch { /* no storage */ } }
  start() {
    if (this.ac) { void this.ac.resume(); return; } const C = (window as any).AudioContext ?? (window as any).webkitAudioContext; if (!C) return; let ac: AudioContext; try { ac = new C({ latencyHint: 'interactive' }); } catch { return; } this.ac = ac;
    this.master = ac.createGain(); const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 7; lim.attack.value = 0.003; lim.release.value = 0.22; this.low = ac.createBiquadFilter(); this.low.type = 'lowpass'; this.low.frequency.value = 18000; this.master.connect(this.low).connect(lim).connect(ac.destination); this.dry = ac.createGain(); this.dry.connect(this.master); this.musicG = ac.createGain(); this.musicG.connect(this.master); this.verb = ac.createConvolver(); this.wet = ac.createGain(); this.wet.gain.value = 0.2; this.verb.connect(this.wet).connect(this.master);
    const L = Math.floor(ac.sampleRate * 4.5), ir = ac.createBuffer(2, L, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L, k = 0.62 * (1 - t) + 0.05; lp += (Math.random() * 2 - 1 - lp) * k; d[i] = lp * Math.exp(-t * 6) * Math.min(1, i / 500); } } this.verb.buffer = ir;
    this.master.gain.value = 0; for (const [k, n, r] of [['wind', 'wind', 1], ['rush', 'wind', 1.9], ['howl', 'howlwind', 1], ['deep', 'deep', 1]] as const) this.loop(k, n, r); this.master.gain.setTargetAtTime(this.muted ? 0 : 0.9, ac.currentTime, 0.5);
    const names = ['xiao', 'qin', 'flap', 'crack', 'boom', 'slide', 'gust', 'bump', 'heart', 'lampoff', 'lampon', 'clink', 'drip', 'pad', 'choir', 'zhong', 'gong']; const next = () => { const n = names.shift(); if (!n) return; this.buf(n); if (n === 'slide') this.loop('slide', 'slide', 0.8); setTimeout(next, 90); }; setTimeout(next, 250);
  }
  mute(on = !this.muted) { this.muted = on; try { localStorage.setItem('ytg-mute', on ? '1' : '0'); } catch { /* no storage */ } if (this.ac) this.master.gain.setTargetAtTime(on ? 0 : 0.9, this.ac.currentTime, 0.08); }
  hold(on: boolean) { if (this.ac) void (on ? this.ac.suspend() : this.ac.resume()); }
  private buf(n: string) { let b = this.bufs.get(n); if (!b) { const d = SOUNDS[n]().d; b = this.ac!.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); this.bufs.set(n, b); } return b; }
  private loop(k: string, n: string, rate: number) { const ac = this.ac!, src = ac.createBufferSource(), g = ac.createGain(); src.buffer = this.buf(n); src.loop = true; src.playbackRate.value = rate; g.gain.value = 0; src.connect(g).connect(this.dry); src.start(); this.loops.set(k, { src, g, want: 0 }); }
  level(k: string, v: number, tc = 0.4, rate = 0) { const l = this.loops.get(k); if (!l || !this.ac) return; if (Math.abs(l.want - v) > 0.004) { l.want = v; l.g.gain.setTargetAtTime(v, this.ac.currentTime, tc); } if (rate) l.src.playbackRate.setTargetAtTime(rate, this.ac.currentTime, 0.25); }
  play(n: string, gain = 1, o: { rate?: number; wet?: number; at?: number; pan?: number; music?: boolean } = {}) {
    const ac = this.ac; if (!ac || ac.state !== 'running') return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = this.buf(n); s.playbackRate.value = o.rate ?? 1; g.gain.value = gain; let out: AudioNode = g; if (o.pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); g.connect(p); out = p; } s.connect(g); out.connect(o.music ? this.musicG : this.dry); const w = o.wet ?? 0.3; if (w > 0) { const wg = ac.createGain(); wg.gain.value = w; out.connect(wg).connect(this.verb); } s.start(ac.currentTime + (o.at ?? 0));
  }
  /** Evening again. */
  home() { this.quiet(); this.room(0.2); this.muffle(false, 0.6); this.music(true); }
  /** Under the ice: a close, wet room. */
  cave() { this.quiet(); this.room(0.75); this.muffle(false, 1.6); this.level('deep', 0.26, 2); this.level('howl', 0.035, 3); }
  fall(t: number) { this.level('rush', 0.42 * clamp(t * 1.4) * clamp((4.2 - t) * 0.9), 0.15, 1.5 + t * 0.35); this.level('deep', 0.3 * clamp(4.4 - t)); }
  bell() { this.play('zhong', 0.9, { rate: 0.42, wet: 1 }); this.play('gong', 0.35, { rate: 0.8, at: 0.02, wet: 1 }); }
  /** Everything dull and far away, as under snow. */
  muffle(on: boolean, sec = 0.5) { if (this.ac) this.low.frequency.setTargetAtTime(on ? 260 : 18000, this.ac.currentTime, sec); }
  room(w: number) { if (this.ac) this.wet.gain.setTargetAtTime(w, this.ac.currentTime, 0.4); }
  air(speed: number, alt: number) { const k = clamp((speed - 20) / 60); this.level('wind', 0.16 + 0.10 * alt); this.level('rush', 0.02 + 0.32 * k * k, 0.3, 1.5 + k); this.level('howl', 0.03 + 0.07 * k); }
  quiet() { for (const k of ['wind', 'rush', 'howl', 'slide', 'deep']) this.level(k, 0, 0.8); }
  music(on: boolean) { const ac = this.ac; if (!ac) return; if (!on) { this.playing = false; this.musicG.gain.setTargetAtTime(0, ac.currentTime, 1.2); return; } if (!this.playing) { this.playing = true; this.tuneAt = ac.currentTime + 0.4; } this.musicG.gain.setTargetAtTime(0.75, ac.currentTime, 0.3); }
  tick() { const ac = this.ac; if (!ac || !this.playing || ac.currentTime < this.tuneAt - 0.3) return; const b = 1.05, t0 = this.tuneAt - ac.currentTime; for (const [at, n, i, a] of TUNE) this.play(i, a * (i === 'xiao' ? 0.34 : 0.42), { rate: 2 ** ((n - (i === 'xiao' ? 62 : 50)) / 12), at: Math.max(0, t0 + at * b), wet: 0.9, music: true }); for (const n of [38, 45, 50]) this.play('pad', 0.10, { rate: 2 ** ((n - 50) / 12), at: Math.max(0, t0), wet: 0.6, music: true }); this.tuneAt += 17 * b; }
  flap(a: number) { this.play('flap', 0.16 + 0.22 * a, { rate: 0.85 + Math.random() * 0.2, wet: 0.08 }); }
  crack() { this.music(false); this.play('crack', 0.95, { wet: 0.8 }); this.play('crack', 0.6, { rate: 0.6, at: 0.35, wet: 0.9 }); this.play('boom', 1, { at: 0.55, wet: 0.5 }); this.play('boom', 0.8, { rate: 0.7, at: 1.3 }); }
  slide(k: number) { this.level('slide', 0.95 * k, 0.5, 0.75 + 0.2 * k); this.level('deep', 0.4 * k); }
  shed() { this.play('boom', 0.28 + Math.random() * 0.2, { rate: 0.9 + Math.random() * 0.5, pan: Math.random() * 2 - 1 }); }
  hit() { this.play('bump', 0.8); this.play('gust', 0.4); }
  swallow() { this.play('boom', 1, { rate: 0.8 }); this.play('gust', 0.9, { rate: 0.7, at: 0.3 }); }
  creak() { this.play(Math.random() < 0.5 ? 'crack' : 'drip', 0.06 + Math.random() * 0.1, { rate: 0.35 + Math.random() * 0.5, wet: 1, pan: Math.random() * 2 - 1 }); }
  heart(a: number) { this.play('heart', a, { wet: 0.5 }); }
  lampOut() { this.play('lampoff', 0.8, { wet: 0.7 }); }
  crackle(n: number) { this.play('crack', 0.35 + 0.2 * n, { rate: 0.8 + 0.1 * n, wet: 0.9 }); }
  collapse() { this.play('crack', 1, { wet: 0.9 }); this.play('boom', 1, { rate: 0.75, at: 0.1, wet: 0.8 }); this.play('crack', 0.8, { rate: 0.55, at: 0.25, wet: 0.9 }); }
}
