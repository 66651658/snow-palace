import { Mesh, PerspectiveCamera, Sphere, WebGLRenderer } from 'three';
import { Assets } from './core/assets';
import { Input } from './core/input';
import { U } from './gfx/common';
import { Pipeline, type Tier } from './gfx/pipeline';
import { Flight } from './game/flight';
import { FIRST, Hollow } from './game/hollow';
import { LATE, Outside } from './game/outside';
import { Sound } from './game/sound';
import { Ui } from './ui/ui';

const canvas = document.getElementById('c') as HTMLCanvasElement, dev = import.meta.env.DEV && new URLSearchParams(location.search).has('dev');
const ui = new Ui(document.getElementById('ui')!);

async function main() {
  const r = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  const pipe = new Pipeline(r), cam = new PerspectiveCamera(60, 1, 0.3, 60000), A = new Assets(FIRST), late = new Assets(LATE), inp = new Input(canvas), snd = new Sound(), hol = new Hollow(r, pipe);
  let shown = 0; A.on = (k) => { shown = Math.max(shown, k); ui.load(shown * 0.9); }; await hol.load(A); A.drop(); const f = new Flight(hol.bird), out = new Outside(r, pipe, hol.bird, hol.drift, hol.fire); f.onBeat = (a) => snd.flap(a);
  let act: 'ember' | 'under' | 'cross' | 'out' = 'ember', resting = false, last = 0;

  const tell = (dt: number, i: Input) => {
    if (act === 'out') { out.update(dt, f, i, cam, snd); if (out.done) home(true); return; }
    hol.update(dt, f, i, cam, snd); if (hol.done && act === 'under') { act = 'cross'; void cross(); }
  };
  /** Behind the white, the mountains are put up. */
  const cross = async () => { await new Promise((k) => setTimeout(k, 60)); try { await out.load(late, hol.tex); round(); } catch (e) { console.error(e); home(true); return; } hol.show(false); out.begin(f, hol.lights.count); act = 'out'; last = 0; };
  const draw = (dt: number) => {
    pipe.resize(innerWidth, innerHeight); const a = innerWidth / innerHeight, fov = cam.fov; cam.aspect = a;
    // On a narrow screen the eye opens wider, so that as much is seen from side to side
    if (a < 1.25) cam.fov = Math.min(96, (Math.atan(Math.tan((fov * Math.PI) / 360) * Math.min(1.9, (1.25 / a) ** 0.62)) * 360) / Math.PI);
    cam.updateProjectionMatrix(); cam.fov = fov; cam.updateMatrixWorld(); U.uCam.value.copy(cam.position); U.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); if (act === 'out') { hol.drift.update(dt); out.draw(cam); } else hol.draw(cam, dt); pipe.render(cam);
  };
  const round = () => { for (const q of [pipe.scene, pipe.over]) q.traverse((o) => { const g = (o as Mesh).geometry; if (g && !g.boundingSphere) g.boundingSphere = new Sphere(); }); };
  /** Back to the dark the story starts from; anew: nothing has been found yet. */
  const home = (anew: boolean) => { if (anew) hol.forget(); if (out.ready) out.show(false); act = 'ember'; hol.begin(f); pipe.cut(); inp.enabled = false; inp.used = { turn: 0, beat: 0, keys: false }; snd.quiet(); snd.music(false); ui.ember(true); };
  const go = () => { if (act !== 'ember' || resting || !ui.lit) return; act = 'under'; snd.start(); hol.start(snd); inp.enabled = true; ui.ember(false); void late.ahead(); };
  const rest = (on: boolean) => { if (on === resting || (on && (act === 'ember' || act === 'cross'))) return; resting = on; inp.reset(); inp.enabled = !on; snd.hold(on); ui.rest(on, snd.muted); last = 0; };
  const step = (dt: number) => {
    inp.update(dt); if (inp.hit.mute) { snd.mute(); ui.sound(snd.muted); } if (inp.hit.menu) rest(!resting); else if (inp.hit.go && !resting) go(); inp.clear(); if (resting || act === 'cross') return;
    U.uTime.value += dt; tell(dt, inp); snd.tick(dt); ui.name(act === 'out' ? out.name : hol.name, act === 'out'); ui.update(dt, hol.flown, inp, act === 'under' && hol.phase === 'free');
  };
  ui.onGo = go; ui.onHold = () => rest(true); ui.onResume = () => rest(false); ui.onAgain = () => { rest(false); home(true); }; ui.onMute = () => { snd.mute(); return snd.muted; };

  // How fine a picture this machine can keep up with: tried once before the start, watched all the way
  const gl = r.getContext(), px = new Uint8Array(4), cost = (n: number) => { const a: number[] = []; for (let i = 0; i < n; i++) { const t = performance.now(); draw(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); a.push(performance.now() - t); } return a.sort((x, y) => x - y)[n >> 1]; };
  const down = () => { if (pipe.tier > 0) pipe.setTier((pipe.tier - 1) as Tier); else pipe.scale = Math.max(0.5, pipe.scale * 0.84); };
  // If a coarser picture is no quicker, something else holds the pace (a battery saver, a slow screen): then the fine one comes back and stays
  const took: number[] = []; let num = 0, slow = 0, tried: { ms: number; tier: Tier; scale: number } | null = null, done = false;
  const watch = (ms: number) => {
    if (done || ms > 250) return; if (++num <= 0) return; took.push(ms); if (num < 50) return; const m = took.sort((a, b) => a - b)[30]; took.length = num = 0; // what most pictures took: a browser that stops now and then says nothing about the picture
    if (tried) { if (m > tried.ms * 0.9) { pipe.scale = tried.scale; pipe.setTier(tried.tier); done = true; return; } tried = null; }
    slow = m > 23.5 ? slow + 1 : 0; if (slow < 2 || (pipe.tier === 0 && pipe.scale < 0.51)) return; slow = 0; tried = { ms: m, tier: pipe.tier, scale: pipe.scale }; down(); num = -6;
  };

  const loop = (t: number) => { const ms = last ? t - last : 16; last = t; const was = resting; step(Math.min(0.05, ms / 1000)); if ((resting && was) || act === 'cross') return; if (act === 'ember' && !dev) return; draw(Math.min(0.05, ms / 1000)); watch(ms); };
  round(); hol.begin(f); hol.update(0.016, f, inp, cam, snd); draw(0);
  // Everything is drawn once behind the dark, so that nothing has to be made ready in flight
  pipe.fx.uFade.value = 1; for (const _ of hol.warm(f, cam)) { draw(0); await new Promise((k) => setTimeout(k, 0)); ui.load(Math.min(0.99, (shown += 0.012))); }
  hol.begin(f); hol.update(0.016, f, inp, cam, snd); draw(0);
  if (dev) {
    (window as any).G = { U, pipe, cam, r, hol, out, f, snd, inp, step, draw, tell, home, go, rest, cost, cross,
      /** eye, target, how many great lights are home, where the bird is */
      at(e: number[], t: number[], won = 0, b: number[] | null = null, fov = 60) { const h = hol as any; act = 'under'; h.phase = 'free'; h.launch = 9; h.won = won; for (let i = 0; i < 9; i++) h.win[i] = i < won ? 1 : 0; h.windows(h.win); pipe.fx.uFade.value = 0; cam.position.fromArray(e); cam.up.set(0, 1, 0); cam.lookAt(t[0], t[1], t[2]); cam.fov = fov; const d = cam.position.clone().fromArray(t).sub(cam.position).normalize(), p = b ? d.clone().fromArray(b) : cam.position.clone().addScaledVector(d, 6).setY(cam.position.y + d.y * 6 - 1); f.pos.copy(p); f.yaw = Math.atan2(-d.x, -d.z); f.pitch = 0; f.bird.fold = 0; f.bird.hang = 0; f.animate(0.016, 0, 0); hol.lampLight(520); for (let i = 0; i < 3; i++) { h.after(1, f, cam); draw(0.016); } return [r.info.render.triangles, r.info.render.calls]; }, get state() { return { act, phase: hol.phase, resting, done, tier: pipe.tier, scale: pipe.scale, lights: hol.lights.count }; }, play(on: boolean) { last = 0; r.setAnimationLoop(on ? loop : null); }, run(sec: number, x = 0, y = 0, beat = false) { const n = Math.round(sec * 60); for (let i = 0; i < n; i++) { U.uTime.value += 1 / 60; tell(1 / 60, { x, y, beat } as Input); if (n - i <= 3) draw(1 / 60); } return [act, hol.phase, f.pos.toArray().map((v) => v | 0)]; } };
    ui.load(1); ui.ready(); return;
  }
  const ms = cost(7); if (ms > 21) { down(); if (cost(5) > 24) down(); } else if (ms < 6.5) pipe.setTier(2);
  document.addEventListener('visibilitychange', () => { if (document.hidden) rest(true); last = 0; }); canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); r.setAnimationLoop(null); }); canvas.addEventListener('webglcontextrestored', () => location.reload()); addEventListener('resize', () => { if (resting) draw(0); });
  ui.load(1); r.setAnimationLoop(loop); requestAnimationFrame(() => requestAnimationFrame(() => ui.ready()));
}
main().catch((e) => { console.error(e); ui.fail(); });
