import { Mesh, PerspectiveCamera, Sphere, WebGLRenderer } from 'three';
import { Assets } from './core/assets';
import { Input } from './core/input';
import { damp } from './core/math';
import { U } from './gfx/common';
import { Pipeline, type Tier } from './gfx/pipeline';
import { Flight } from './game/flight';
import { Inside } from './game/inside';
import { Outside } from './game/outside';
import { Sound } from './game/sound';
import { Ui } from './ui/ui';

const canvas = document.getElementById('c') as HTMLCanvasElement, dev = import.meta.env.DEV && new URLSearchParams(location.search).has('dev');
const ui = new Ui(document.getElementById('ui')!);

async function main() {
  const r = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  const pipe = new Pipeline(r), cam = new PerspectiveCamera(60, 1, 0.3, 60000), A = new Assets(), inp = new Input(canvas), snd = new Sound(), out = new Outside(r, pipe), ins = new Inside(pipe);
  let shown = 0; A.on = (k) => { shown = Math.max(shown, k); ui.load(shown * 0.96); }; await Promise.all([out.load(A), ins.load(A)]);
  const f = new Flight(out.bird); f.onBeat = (a) => snd.flap(a);
  let act: 1 | 2 = 1, resting = false, dawn = 0, last = 0;

  const tell = (dt: number, i: Input) => { if (act === 1) { out.update(dt, f, i, cam, snd); if (out.done) { act = 2; ins.begin(f, out); } } else { ins.update(dt, f, i, cam, snd, out); if (ins.done) title(1); } };
  const draw = (dt: number) => {
    pipe.resize(innerWidth, innerHeight); const a = innerWidth / innerHeight, fov = cam.fov; cam.aspect = a;
    // On a narrow screen the eye opens wider, so that as much is seen from side to side
    if (a < 1.25) cam.fov = Math.min(96, (Math.atan(Math.tan((fov * Math.PI) / 360) * Math.min(1.9, (1.25 / a) ** 0.62)) * 360) / Math.PI);
    cam.updateProjectionMatrix(); cam.fov = fov; cam.updateMatrixWorld(); U.uCam.value.copy(cam.position); out.drift.update(dt); out.draw(cam, act === 1); pipe.render(cam);
  };
  /** Back to the evening the story starts from; dark: how black the picture still is. */
  const title = (dark: number) => { ins.leave(); act = 1; out.hide(false); out.begin(f); pipe.cut(); dawn = dark; pipe.fx.uFade.value = dark; inp.enabled = false; inp.used = { turn: 0, beat: 0, keys: false }; snd.home(); ui.title(true); };
  const go = () => { if (act !== 1 || out.beat !== 'title' || resting || dawn > 0.6) return; snd.start(); out.go('glide'); inp.enabled = true; ui.title(false); };
  const rest = (on: boolean) => { if (on === resting || (on && act === 1 && out.beat === 'title')) return; resting = on; inp.reset(); inp.enabled = !on; snd.hold(on); ui.rest(on, snd.muted); last = 0; };
  const step = (dt: number) => {
    inp.update(dt); if (inp.hit.mute) { snd.mute(); ui.sound(snd.muted); } if (inp.hit.menu) rest(!resting); else if (inp.hit.go && !resting) go(); inp.clear(); if (resting) return;
    U.uTime.value += dt; if (dawn > 0) { dawn = Math.max(0, damp(dawn, -0.08, 1.1, dt)); pipe.fx.uFade.value = dawn; } tell(dt, inp); snd.tick(); ui.update(dt, act === 1 ? out.t : 99, inp, act === 1 && out.beat === 'glide');
  };
  ui.onGo = go; ui.onHold = () => rest(true); ui.onResume = () => rest(false); ui.onAgain = () => { rest(false); title(1); }; ui.onMute = () => { snd.mute(); return snd.muted; };

  // How fine a picture this machine can keep up with: tried once before the start, watched all the way
  const gl = r.getContext(), px = new Uint8Array(4), cost = (n: number) => { const a: number[] = []; for (let i = 0; i < n; i++) { const t = performance.now(); draw(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); a.push(performance.now() - t); } return a.sort((x, y) => x - y)[n >> 1]; };
  const down = () => { if (pipe.tier > 0) pipe.setTier((pipe.tier - 1) as Tier); else pipe.scale = Math.max(0.55, pipe.scale * 0.84); };
  // If a coarser picture is no quicker, something else holds the pace (a battery saver, a slow screen): then the fine one comes back and stays
  let sum = 0, num = 0, slow = 0, tried: { ms: number; tier: Tier; scale: number } | null = null, done = false;
  const watch = (ms: number) => {
    if (done || ms > 250) return; if (++num <= 0) return; sum += ms; if (num < 50) return; const m = sum / num; sum = num = 0;
    if (tried) { if (m > tried.ms * 0.9) { pipe.scale = tried.scale; pipe.setTier(tried.tier); done = true; return; } tried = null; }
    slow = m > 23.5 ? slow + 1 : 0; if (slow < 2 || (pipe.tier === 0 && pipe.scale < 0.56)) return; slow = 0; tried = { ms: m, tier: pipe.tier, scale: pipe.scale }; down(); num = -6;
  };

  const loop = (t: number) => { const ms = last ? t - last : 16; last = t; const was = resting; step(Math.min(0.05, ms / 1000)); if (resting && was) return; draw(Math.min(0.05, ms / 1000)); watch(ms); };
  for (const q of [pipe.scene, pipe.over]) q.traverse((o) => { const g = (o as Mesh).geometry; if (g && !g.boundingSphere) g.boundingSphere = new Sphere(); });
  // Every scene is drawn once behind the picture, so that nothing has to be made ready in flight
  ins.begin(f, out); ins.update(0.016, f, inp, cam, snd, out); draw(0); ins.warm(f, out, cam); draw(0); title(0); U.uAva.value.set(-1500, 1, 0, 0); out.blocks.on = 1; out.stones.forEach((s) => (s.visible = true)); draw(0); out.begin(f); out.update(0.016, f, inp, cam, snd); draw(0); draw(0);
  if (dev) {
    (window as any).G = { U, pipe, cam, r, out, ins, f, snd, inp, step, draw, tell, title, go, rest, cost, get state() { return { act, beat: act === 1 ? out.beat : ins.beat, resting, done, tier: pipe.tier, scale: pipe.scale }; }, two() { act = 2; ins.begin(f, out); }, three() { act = 2; ins.begin(f, out); (ins as any).plunge(f, out); }, play(on: boolean) { last = 0; r.setAnimationLoop(on ? loop : null); }, run(sec: number, x = 0, y = 0, beat = false) { const n = Math.round(sec * 60); for (let i = 0; i < n; i++) { tell(1 / 60, { x, y, beat } as Input); U.uTime.value += 1 / 60; U.uCam.value.copy(cam.position); out.drift.update(1 / 60); if (n - i <= 10) draw(0); } return [act, out.beat, ins.beat, f.pos.z | 0, f.pos.y | 0]; } };
    ui.load(1); ui.ready(); return;
  }
  const ms = cost(7); if (ms > 21) { down(); if (cost(5) > 24) down(); } else if (ms < 6.5) pipe.setTier(2);
  document.addEventListener('visibilitychange', () => { if (document.hidden) rest(true); last = 0; }); canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); r.setAnimationLoop(null); }); canvas.addEventListener('webglcontextrestored', () => location.reload()); addEventListener('resize', () => { if (resting) draw(0); });
  ui.load(1); r.setAnimationLoop(loop); requestAnimationFrame(() => requestAnimationFrame(() => ui.ready()));
}
main().catch((e) => { console.error(e); ui.fail(); });
