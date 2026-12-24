/** Every sound of the game is worked out here, once, when it is first needed. */
export const SR = 24000;
const TAU = Math.PI * 2;
type F = number | ((t: number, k: number) => number);
const val = (f: F, t: number, k: number) => (typeof f === 'number' ? f : f(t, k));

export class Buf {
  d: Float32Array;
  constructor(public sec: number) { this.d = new Float32Array(Math.ceil(sec * SR)); }
  /** A tone: start, length, pitch, loudness, harmonics. */
  tone(t0: number, dur: number, f: F, a: F, h: readonly number[] = [1]) {
    const i0 = Math.floor(t0 * SR), n = Math.min(this.d.length - i0, Math.floor(dur * SR)); let ph = 0;
    for (let i = 0; i < n; i++) { const t = i / SR, k = t / dur; ph += val(f, t, k) / SR; const A = val(a, t, k); if (A === 0) continue; let s = 0; for (let m = 0; m < h.length; m++) if (h[m]) s += h[m] * Math.sin(ph * TAU * (m + 1)); this.d[i0 + i] += s * A; }
    return this;
  }
  /** Noise through a resonant band. */
  hiss(t0: number, dur: number, fc: F, q: number, a: F) {
    const i0 = Math.floor(t0 * SR), n = Math.min(this.d.length - i0, Math.floor(dur * SR)); let lo = 0, ba = 0;
    for (let i = 0; i < n; i++) { const t = i / SR, k = t / dur, w = 2 * Math.sin(Math.PI * Math.min(0.24, val(fc, t, k) / SR)); lo += w * ba; const hi = (Math.random() * 2 - 1) - lo - ba / q; ba += w * hi; this.d[i0 + i] += (ba / Math.sqrt(q)) * val(a, t, k); }
    return this;
  }
  /** Something struck: partials that die away one by one. */
  hit(t0: number, f: number, parts: readonly (readonly [number, number, number])[], a = 1) {
    for (const [r, g, life] of parts) this.tone(t0, Math.min(this.sec - t0, life * 5), f * r, (t) => a * g * Math.exp(-t / life) * Math.min(1, t * 900));
    return this;
  }
  /** A plucked string. */
  pluck(t0: number, f: number, a: number, damp = 0.996, bright = 0.5) {
    const N = Math.round(SR / f), r = new Float32Array(N); let lp = 0; for (let i = 0; i < N; i++) { lp += ((Math.random() * 2 - 1) - lp) * bright; r[i] = lp; }
    const i0 = Math.floor(t0 * SR); for (let i = 0, j = 0; i0 + i < this.d.length; i++) { const n = (j + 1) % N, v = r[j]; this.d[i0 + i] += v * a; r[j] = (v * 0.5 + r[n] * 0.5) * damp; j = n; }
    return this;
  }
  /** Rough voices: the pitch is broken up. */
  growl(t0: number, dur: number, f: F, a: F, rough: number, form: readonly number[]) {
    const i0 = Math.floor(t0 * SR), n = Math.min(this.d.length - i0, Math.floor(dur * SR)); let ph = 0, j = 0; const st = form.map(() => [0, 0]);
    for (let i = 0; i < n; i++) {
      const t = i / SR, k = t / dur; if (i % 90 === 0) j = (Math.random() * 2 - 1) * rough; ph += (val(f, t, k) * (1 + j)) / SR;
      const src = ((ph % 1) * 2 - 1) * 0.7 + (Math.random() * 2 - 1) * rough * 0.7; let s = 0;
      for (let m = 0; m < form.length; m++) { const w = 2 * Math.sin((Math.PI * form[m]) / SR), q = st[m]; q[0] += w * q[1]; const hi = src - q[0] - q[1] * 0.16; q[1] += w * hi; s += q[1] * (1 - m * 0.22); }
      this.d[i0 + i] += s * 0.35 * val(a, t, k);
    }
    return this;
  }
  lowpass(f: number) { const k = 1 - Math.exp((-TAU * f) / SR); let y = 0; for (let i = 0; i < this.d.length; i++) { y += (this.d[i] - y) * k; this.d[i] = y; } return this; }
  /** Even loudness, soft ends. */
  done(peak = 0.8, loop = 0) {
    const d = this.d, L = Math.floor(loop * SR);
    if (L) { const n = d.length - L, o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = i < L ? d[i] * Math.sqrt(i / L) + d[n + i] * Math.sqrt(1 - i / L) : d[i]; this.d = o; }
    let m = 1e-6; for (const v of this.d) m = Math.max(m, Math.abs(v)); for (let i = 0; i < this.d.length; i++) this.d[i] *= peak / m;
    if (!L) { const n = Math.min(400, this.d.length >> 1); for (let i = 0; i < n; i++) this.d[this.d.length - 1 - i] *= i / n; }
    return this;
  }
}

const env = (at: number, re: number) => (t: number, k: number) => Math.min(1, t / at) * Math.min(1, (1 - k) / re);
const midi = (n: number) => 440 * 2 ** ((n - 69) / 12);
/** The bone whistle: breath, a pure tone, and the slide into each note. */
function blow(b: Buf, t0: number, notes: readonly (readonly [number, number])[], a = 1) {
  let t = t0;
  notes.forEach(([n, d], i) => {
    const f1 = midi(n), f0 = i ? midi(notes[i - 1][0]) : f1 * 0.86, last = i === notes.length - 1, vib = last ? 0.011 : 0.004;
    const e = (s: number, k: number) => Math.min(1, s / 0.05) * (last ? (1 - k) ** 0.8 : 1 - 0.55 * k ** 3);
    b.tone(t, d, (s) => (f0 + (f1 - f0) * Math.min(1, s / 0.07)) * (1 + vib * Math.sin(s * 33) * Math.min(1, s * 2)), (s, k) => a * 0.8 * e(s, k), [1, 0.1, 0.05]);
    b.hiss(t, d, f1 * 1.01, 9, (s, k) => a * 0.35 * e(s, k)); b.hiss(t, 0.09, 4200, 1.2, (_, k) => a * 0.12 * (1 - k));
    t += d * (last ? 1 : 0.96);
  });
  return b;
}
const BRONZE = [[1, 1, 2.6], [1.5, 0.5, 2.0], [2.02, 0.55, 1.3], [2.74, 0.35, 0.8], [3.7, 0.22, 0.5], [5.2, 0.14, 0.25]] as const;
const GREAT = [[0.5, 0.7, 5], [1, 1, 3.6], [1.19, 0.55, 3], [1.56, 0.4, 2.2], [2.0, 0.5, 1.6], [2.66, 0.3, 1], [3.4, 0.22, 0.6], [4.8, 0.14, 0.3]] as const;

export const SOUNDS: Record<string, () => Buf> = {
  // --- the falcon
  cry: () => { const b = new Buf(1.1); for (const [t, d, f, a] of [[0, 0.16, 2900, 0.6], [0.19, 0.62, 3150, 1]] as const) { b.tone(t, d, (s, k) => (f - 900 * k * k + 160 * Math.sin(s * 480)) * 0.72, (s, k) => a * env(0.012, 0.4)(s, k), [1, 0.55, 0.38, 0.12]); b.hiss(t, d, 4300, 2.4, (s, k) => 0.4 * a * env(0.01, 0.4)(s, k)); } return b.done(0.7); },
  flap: () => new Buf(0.24).hiss(0, 0.24, (_, k) => 520 - 300 * k, 0.8, (_, k) => Math.sin(Math.PI * k ** 0.6) ** 2).done(0.5),
  boost: () => new Buf(1.1).hiss(0, 1.1, (_, k) => 420 + 1500 * Math.sin(Math.PI * k ** 0.5), 0.9, (_, k) => Math.sin(Math.PI * k ** 0.45) ** 1.6).done(0.55),
  bump: () => new Buf(0.5).tone(0, 0.4, (_, k) => 120 - 60 * k, (t) => Math.exp(-t * 13)).hiss(0, 0.4, 900, 0.7, (t) => 0.8 * Math.exp(-t * 18)).done(0.7),
  lampon: () => new Buf(0.9).hiss(0, 0.05, 3000, 0.9, (_, k) => 1 - k).hiss(0.03, 0.8, (_, k) => 700 + 900 * k, 0.8, (_, k) => 0.7 * Math.sin(Math.PI * k ** 0.35) ** 2).hit(0.02, 1180, [[1, 0.25, 0.2], [2.7, 0.12, 0.1]]).done(0.5),
  lampoff: () => new Buf(0.7).hiss(0, 0.6, (_, k) => 1500 - 1100 * k, 0.8, (_, k) => (1 - k) ** 2).done(0.4),
  // --- the whistle, and what answers it
  whistle: () => blow(new Buf(4.4), 0.05, [[81, 0.62], [84, 0.62], [86, 2.7]]).done(0.6),
  answer: () => blow(new Buf(5.2), 0.05, [[88, 0.5], [86, 0.55], [84, 0.5], [81, 3.2]]).done(0.6),
  // --- finding things
  coin: () => { const b = new Buf(1.0); for (let i = 0; i < 16; i++) { const t = 0.55 * Math.random() ** 1.6, f = 3400 + 4600 * Math.random(); b.hit(t, f, [[1, 0.5, 0.05], [1.48, 0.35, 0.035], [2.1, 0.2, 0.02]], 0.35 + 0.5 * Math.random()); } return b.done(0.5); },
  chime: () => new Buf(2.6).hit(0, midi(74), [[1, 0.7, 0.7], [2.76, 0.30, 0.35], [5.4, 0.16, 0.16], [8.93, 0.08, 0.08], [2.02, 0.12, 0.5]], 0.7).done(0.5),
  splash: () => { const b = new Buf(0.9); b.hiss(0, 0.8, (t, k) => 2600 - 1700 * k, 1.1, (t, k) => 0.9 * Math.min(1, t * 60) * (1 - k) ** 2.4); b.hiss(0.05, 0.7, (t, k) => 900 - 500 * k, 1.6, (t, k) => 0.5 * (1 - k) ** 2); return b.done(0.5); },
  grind: () => { const b = new Buf(3.4); b.hiss(0, 3.4, (t) => 220 + 80 * Math.sin(t * 9) + 60 * Math.sin(t * 23), 2.2, (t, k) => (0.5 + 0.5 * Math.abs(Math.sin(t * 13))) * Math.min(1, t * 3) * (1 - k) ** 0.8); b.hiss(0, 3.4, 90, 1.5, (t, k) => 0.9 * Math.min(1, t * 2) * (1 - k)); return b.done(0.7); },
  found: () => new Buf(4.2).hit(0, midi(74), BRONZE, 0.7).hit(0.16, midi(81), BRONZE, 0.55).hit(0.36, midi(86), BRONZE, 0.42).done(0.55),
  relic: () => { const b = new Buf(5).pluck(0, midi(50), 0.9, 0.9985, 0.35).pluck(0.34, midi(57), 0.7, 0.998, 0.4).pluck(0.68, midi(62), 0.7, 0.9975, 0.4).pluck(1.2, midi(60), 0.6, 0.997, 0.4); return b.done(0.6); },
  ignite: () => new Buf(1.6).hiss(0, 1.5, (_, k) => 380 + 700 * k ** 0.5, 0.7, (_, k) => k < 0.08 ? k / 0.08 : (1 - k) ** 1.6).hit(0.03, midi(69), BRONZE, 0.16).done(0.45),
  beacon: () => new Buf(6).hiss(0, 3.4, (_, k) => 160 + 900 * k ** 0.4, 0.6, (_, k) => k < 0.12 ? k / 0.12 : (1 - k) ** 1.4).tone(0, 2.6, (_, k) => 66 - 24 * k, (_, k) => 0.9 * (1 - k) ** 2).hit(0.25, midi(50), GREAT, 0.6).hit(0.25, midi(57), GREAT, 0.35).done(0.85),
  page: () => new Buf(0.5).hiss(0, 0.42, (_, k) => 1800 + 2600 * k, 0.8, (t, k) => Math.sin(Math.PI * k) * (0.5 + 0.5 * Math.sin(t * 190))).done(0.3),
  tick: () => new Buf(0.12).hit(0, 1700, [[1, 1, 0.012], [2.3, 0.5, 0.008]]).done(0.25),
  // --- the mountain
  crack: () => { const b = new Buf(2.6); for (let i = 0; i < 9; i++) { const t = (i / 9) ** 1.7 * 1.2; b.hiss(t, 0.1, 900 + Math.random() * 2600, 2, (s) => (0.4 + Math.random() * 0.02) * Math.exp(-s * 60)); } b.tone(0, 1.8, (t) => 2600 * Math.exp(-t * 7) + 70, (t) => Math.exp(-t * 3.2), [1, 0.3]); return b.done(0.8); },
  boom: () => new Buf(4).tone(0, 3.6, (_, k) => 58 - 26 * k, (t) => Math.min(1, t * 30) * Math.exp(-t * 1.3), [1, 0.4, 0.2]).hiss(0, 3.6, (_, k) => 500 - 420 * k ** 0.4, 0.6, (t) => Math.exp(-t * 1.6)).done(0.95),
  slide: () => { const b = new Buf(7); b.hiss(0, 7, (t) => 120 + 40 * Math.sin(t * 2.1), 0.6, 1.1).hiss(0, 7, (t) => 420 + 160 * Math.sin(t * 3.7), 0.6, 0.55).hiss(0, 7, 2600, 0.6, 0.12); for (let i = 0; i < 34; i++) b.tone(Math.random() * 6.3, 0.6, 38 + Math.random() * 34, (t) => 1.1 * Math.min(1, t * 50) * Math.exp(-t * 8)); return b.done(0.9, 1); },
  gust: () => new Buf(3.4).hiss(0, 3.4, (_, k) => 260 + 760 * Math.sin(Math.PI * k), 2.2, (_, k) => Math.sin(Math.PI * k) ** 2).done(0.6),
  // --- bronze, drums and doors
  bell: () => new Buf(9).hit(0, 98, GREAT).hiss(0, 0.05, 1400, 1, (_, k) => 0.5 * (1 - k)).done(0.95),
  drum: () => new Buf(2.4).tone(0, 2, (t) => 64 + 60 * Math.exp(-t * 30), (t) => Math.exp(-t * 4.2), [1, 0.35, 0.12]).hiss(0, 0.16, 700, 0.8, (t) => 0.5 * Math.exp(-t * 40)).done(0.95),
  gong: () => { const b = new Buf(8); for (let i = 0; i < 22; i++) { const f = 70 * (1 + i * 0.61 + Math.random() * 0.3); b.tone(0, 7.6, f * (1 + 0.002 * i), (t) => (1 / (1 + i * 0.22)) * (1 - Math.exp(-t * (18 - i * 0.7))) * Math.exp(-t * (0.42 + i * 0.09))); } return b.done(0.9); },
  door: () => { const b = new Buf(8); b.hiss(0, 7.6, (t) => 90 + 30 * Math.sin(t * 5), 1.4, (_, k) => Math.sin(Math.PI * k) ** 0.6).growl(0, 7.6, (t) => 41 + 5 * Math.sin(t * 1.7), (_, k) => 0.9 * Math.sin(Math.PI * k) ** 0.5, 0.35, [180, 420, 910]); b.hit(0, 49, GREAT, 0.8).hit(7, 41, GREAT, 0.8); return b.done(0.95); },
  chain: () => { const b = new Buf(2.4); for (let i = 0; i < 13; i++) b.hit(0.05 + i * 0.13 + Math.random() * 0.05, 520 + Math.random() * 900, [[1, 0.6, 0.12], [2.41, 0.5, 0.08], [3.9, 0.3, 0.05]], 0.5 + Math.random() * 0.5); return b.done(0.5); },
  clink: () => new Buf(1.2).hit(0, 1320, [[1, 0.6, 0.3], [2.76, 0.4, 0.16], [5.4, 0.2, 0.07]]).done(0.35),
  // --- the living
  caw: () => { const b = new Buf(1.1); for (const t of [0, 0.42]) b.growl(t, 0.33, (_, k) => 560 - 120 * k, env(0.02, 0.4), 0.3, [1250, 2100]); return b.done(0.5); },
  honk: () => new Buf(0.5).growl(0, 0.38, (_, k) => 330 + 90 * Math.sin(Math.PI * k), env(0.03, 0.3), 0.08, [820, 1700]).done(0.4),
  hoot: () => { const b = new Buf(2.2); for (const [t, d] of [[0, 0.26], [0.4, 0.9]] as const) b.tone(t, d, (s) => 330 - 18 * s, env(0.06, 0.5), [1, 0.18, 0.05]); return b.done(0.5); },
  howl: () => new Buf(4.6).tone(0, 4.4, (t, k) => 260 + 330 * Math.min(1, t * 1.4) - 200 * k ** 5 + 9 * Math.sin(t * 31), (t, k) => env(0.5, 0.45)(t, k), [1, 0.5, 0.24, 0.12]).lowpass(1700).done(0.5),
  tiger: () => new Buf(4.6).growl(0, 4.3, (t, k) => 47 + 26 * Math.sin(Math.PI * k) + 4 * Math.sin(t * 40), (t, k) => env(0.35, 0.5)(t, k), 0.5, [210, 520, 1150]).tone(0, 4.2, 34, (_, k) => 0.5 * Math.sin(Math.PI * k)).done(0.95),
  dragon: () => new Buf(7).growl(0, 6.8, (t, k) => 30 + 16 * Math.sin(Math.PI * k) + 2 * Math.sin(t * 9), (_, k) => Math.sin(Math.PI * k) ** 0.8, 0.3, [130, 310, 760]).tone(0, 6.6, (t, k) => 96 + 46 * Math.sin(Math.PI * k) + 3 * Math.sin(t * 17), (_, k) => 0.35 * Math.sin(Math.PI * k) ** 2, [1, 0.5, 0.3]).done(0.95),
  bell2: () => new Buf(3).hit(0, midi(86), BRONZE).done(0.4),
  deer: () => new Buf(1.8).tone(0, 1.6, (t, k) => 720 + 260 * Math.sin(Math.PI * k) + 14 * Math.sin(t * 50), env(0.1, 0.5), [1, 0.4, 0.2]).lowpass(2400).done(0.35),
  chitter: () => { const b = new Buf(1.9); for (let i = 0; i < 46; i++) b.hiss(i * 0.036 + Math.random() * 0.02, 0.03, 1500 + Math.random() * 3000, 3, (_, k) => (1 - k) * (0.4 + 0.6 * Math.sin(i / 14.6))); return b.done(0.5); },
  scuttle: () => { const b = new Buf(3); for (let i = 0; i < 90; i++) b.hiss(i * 0.029 + Math.random() * 0.02, 0.025, 700 + Math.random() * 1300, 2, (_, k) => (1 - k) * Math.sin((Math.PI * i) / 90)); b.growl(0, 2.8, 38, (_, k) => 0.5 * Math.sin(Math.PI * k), 0.4, [160, 420]); return b.done(0.75); },
  weep: () => { const b = new Buf(3.2); for (let i = 0; i < 5; i++) b.tone(i * 0.42, 0.4, (t, k) => 620 - 40 * i + 120 * (1 - k) + 12 * Math.sin(t * 44), (t, k) => (1 - i * 0.12) * env(0.05, 0.6)(t, k), [1, 0.6, 0.35, 0.16]); b.hiss(0, 2.6, 1400, 2, (_, k) => 0.12 * (1 - k)); return b.lowpass(2600).done(0.45); },
  screech: () => new Buf(1.3).growl(0, 1.2, (t, k) => 900 + 700 * Math.sin(Math.PI * k) + 90 * Math.sin(t * 160), env(0.02, 0.5), 0.35, [1700, 2900, 4100]).done(0.7),
  whisper: () => { const b = new Buf(3.4); for (let i = 0; i < 11; i++) { const t = i * 0.27 + Math.random() * 0.08; b.hiss(t, 0.22, 900 + Math.random() * 2600, 3.4, (_, k) => Math.sin(Math.PI * k) * (0.3 + Math.random() * 0.02)); } return b.done(0.35); },
  giggle: () => { const b = new Buf(1.5); for (let i = 0; i < 6; i++) b.tone(i * 0.17, 0.12, (_, k) => 760 + 130 * (i % 2) - 160 * k, env(0.02, 0.5), [1, 0.35, 0.2]); return b.done(0.3); },
  heart: () => { const b = new Buf(1.5); for (const [t, a] of [[0, 1], [0.27, 0.7]] as const) b.tone(t, 0.42, (s) => 44 + 26 * Math.exp(-s * 22), (s) => a * Math.min(1, s * 60) * Math.exp(-s * 10), [1, 0.3]); return b.done(0.95); },
  laugh: () => { const b = new Buf(4); for (let i = 0; i < 9; i++) b.growl(i * 0.36, 0.3, 82 - i * 2, env(0.04, 0.5), 0.12, [320, 700]); return b.done(0.6); },
  horn: () => new Buf(6.4).tone(0, 6.2, (t) => 73 * (1 + 0.006 * Math.sin(t * 5)) * (0.94 + 0.06 * Math.min(1, t * 2)), (_, k) => Math.sin(Math.PI * k) ** 0.55, [1, 0.8, 0.62, 0.42, 0.3, 0.2, 0.12]).tone(0, 6.2, 73.8, (_, k) => 0.6 * Math.sin(Math.PI * k) ** 0.6, [1, 0.7, 0.5, 0.3]).lowpass(900).done(0.8),
  march: () => { const b = new Buf(1.25); for (let i = 0; i < 22; i++) { const t = 0.02 + Math.random() * 0.09; b.tone(t, 0.3, 58 + Math.random() * 30, (s) => 0.4 * Math.exp(-s * 20)); b.hiss(t, 0.14, 500 + Math.random() * 1200, 1.2, (s) => 0.25 * Math.exp(-s * 30)); } for (let i = 0; i < 7; i++) b.hit(0.6 + Math.random() * 0.3, 1600 + Math.random() * 1800, [[1, 0.05, 0.05], [2.6, 0.03, 0.03]]); return b.done(0.6); },
  drip: () => new Buf(0.5).tone(0, 0.3, (t) => 900 + 1500 * t * 4, (t) => Math.exp(-t * 26)).done(0.3),
  // --- instruments: one note each, played faster or slower
  xiao: () => { const b = new Buf(4.2), f = midi(62); b.tone(0, 4, (t) => f * (1 + 0.008 * Math.sin(t * 30) * Math.min(1, Math.max(0, t - 0.5))) * (0.975 + 0.025 * Math.min(1, t * 9)), (t, k) => Math.min(1, t / 0.14) * (1 - k) ** 0.7, [1, 0.36, 0.2, 0.05, 0.03]); b.hiss(0, 4, f * 2, 3, (t, k) => 0.12 * Math.min(1, t / 0.05) * (1 - k)); return b.done(0.6); },
  qin: () => new Buf(6).pluck(0, midi(50), 1, 0.9988, 0.28).hiss(0, 0.03, 900, 1, (_, k) => 0.3 * (1 - k)).lowpass(3400).done(0.7),
  zhong: () => new Buf(6).hit(0, midi(62), BRONZE).done(0.6),
  bow: () => { const b = new Buf(4.4), f = midi(62); b.growl(0, 4.2, (t) => f * (1 + 0.009 * Math.sin(t * 35) * Math.min(1, t * 1.4)) * (0.97 + 0.03 * Math.min(1, t * 7)), (t, k) => Math.min(1, t / 0.2) * Math.min(1, (1 - k) * 3), 0.012, [420, 900, 1900]); return b.done(0.5); },
  pad: () => { const b = new Buf(9), f = midi(50); for (const d of [-0.006, 0, 0.0065]) b.tone(0, 9, (t) => f * (1 + d + 0.0012 * Math.sin(t * 2 + d * 900)), 0.3, [1, 0.5, 0.3, 0.16, 0.12, 0.06, 0.05]); b.hiss(0, 9, f * 4, 4, 0.1); return b.lowpass(900).done(0.5, 1.5); },
  choir: () => { const b = new Buf(9), f = midi(50); for (const d of [-0.007, 0.0, 0.006, 0.011]) b.growl(0, 9, (t) => f * (1 + d + 0.006 * Math.sin(t * (4.6 + d * 90))), 0.3, 0.008, [430, 820, 2500]); return b.lowpass(1800).done(0.5, 1.5); },
  // --- endless ones
  wind: () => new Buf(9).hiss(0, 9, (t) => 330 + 130 * Math.sin(t * 0.9) + 60 * Math.sin(t * 2.3), 1.1, (t) => 0.8 + 0.2 * Math.sin(t * 1.7)).hiss(0, 9, 130, 0.7, 0.9).done(0.7, 1.5),
  howlwind: () => new Buf(9).hiss(0, 9, (t) => 900 + 300 * Math.sin(t * 1.3) + 130 * Math.sin(t * 3.1), 12, (t) => 0.6 + 0.4 * Math.sin(t * 0.8)).hiss(0, 9, (t) => 1500 + 260 * Math.sin(t * 0.9 + 2), 14, (t) => 0.3 + 0.3 * Math.sin(t * 1.3 + 1)).done(0.6, 1.5),
  deep: () => { const b = new Buf(10); b.hiss(0, 10, (t) => 70 + 16 * Math.sin(t * 0.6), 2, 1).tone(0, 10, (t) => 36.7 + 0.3 * Math.sin(t * 0.8), 0.5, [1, 0.5, 0.25]); return b.done(0.7, 1.5); },
  fire: () => { const b = new Buf(5).hiss(0, 5, 260, 0.6, 0.5); for (let i = 0; i < 60; i++) b.hiss(Math.random() * 4.8, 0.02, 1200 + Math.random() * 3000, 1.6, (_, k) => (1 - k) * (0.3 + Math.random() * 0.01)); return b.done(0.5, 0.6); },
};
