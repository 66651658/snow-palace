import { Mesh, PerspectiveCamera, Sphere, WebGLRenderer } from 'three';
import { Assets } from './core/assets';
import { Input } from './core/input';
import { U } from './gfx/common';
import { Pipeline, type Tier } from './gfx/pipeline';
import { Flight } from './game/flight';
import { FIRST, Realm } from './game/realm';
import { Sound } from './game/sound';
import { Atlas } from './ui/map';
import { Ui } from './ui/ui';

const canvas = document.getElementById('c') as HTMLCanvasElement, dev = import.meta.env.DEV && new URLSearchParams(location.search).has('dev');
const ui = new Ui(document.getElementById('ui')!);

async function main() {
  const r = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  const pipe = new Pipeline(r), cam = new PerspectiveCamera(60, 1, 0.3, 60000), A = new Assets(FIRST), inp = new Input(canvas), snd = new Sound(), hol = new Realm(r, pipe);
  let shown = 0; A.on = (k) => { shown = Math.max(shown, k); ui.load(shown * 0.9); }; await hol.load(A); A.drop(); const map = new Atlas(r, hol, document.getElementById('ui')!); hol.onWay = (p, v, wide) => { if (map.chart.visit(p, v, (a, d, m) => hol.hit.ray(a, d, m), wide)) hol.keep(); }; const f = new Flight(hol.bird); f.onBeat = (a) => snd.flap(a);
  let act: 'ember' | 'under' = 'ember', resting = false, last = 0, lost = 0;

  const draw = (dt: number) => {
    pipe.resize(innerWidth, innerHeight); const a = innerWidth / innerHeight, fov = cam.fov; cam.aspect = a;
    // On a narrow screen the eye opens wider, so that as much is seen from side to side
    if (a < 1.25) cam.fov = Math.min(96, (Math.atan(Math.tan((fov * Math.PI) / 360) * Math.min(1.9, (1.25 / a) ** 0.62)) * 360) / Math.PI);
    cam.updateProjectionMatrix(); cam.fov = fov; cam.updateMatrixWorld(); U.uCam.value.copy(cam.position); U.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); if (map.k > 0.01) { map.draw(canvas.width, canvas.height); return; } hol.draw(cam, dt); pipe.render(cam);
  };
  const round = () => { for (const q of [pipe.scene, pipe.over]) q.traverse((o) => { const g = (o as Mesh).geometry; if (g && !g.boundingSphere) g.boundingSphere = new Sphere(); }); };
  const home = () => { act = 'ember'; hol.begin(f); pipe.cut(); inp.enabled = false; inp.used = { look: 0, move: 0, fast: 0, cry: 0, lamp: 0, grab: 0, map: 0 }; snd.quiet(); snd.music(false); ui.ember(true); };
  const go = () => { if (act !== 'ember' || resting || !ui.lit) return; act = 'under'; snd.start(); hol.start(snd); inp.enabled = true; inp.lock(); ui.ember(false); };
  const rest = (on: boolean) => { if (on === resting || (on && act === 'ember')) return; resting = on; inp.reset(); inp.enabled = !on; if (on) inp.unlock(); else inp.lock(); snd.hold(on); ui.rest(on, snd.muted); last = 0; };
  const chart = (on: boolean) => { if (on === map.on || act !== 'under') return; if (on) { inp.used.map++; ui.name(false); ui.fresh(false); map.open(f.pos, f.eyeYaw); inp.reset(); inp.unlock(); snd.play('page', 0.25); } else { map.close(); inp.reset(); inp.lock(); } };
  const step = (dt: number) => {
    inp.update(dt); if (inp.hit.mute) { snd.mute(); ui.sound(snd.muted); } if (inp.hit.map && !resting) chart(!map.on); if (inp.hit.menu && map.on) chart(false); else if (inp.hit.menu && performance.now() - lost > 400) rest(!resting); else if (inp.hit.go && !resting) go();
    if (resting) { inp.clear(); return; } U.uTime.value += dt; if (map.on) { const l = inp.take(); map.update(dt, l, inp.fwd, inp.side, inp.rise); inp.clear(); snd.tick(dt); return; } map.update(dt, [0, 0], 0, 0, 0); hol.update(dt, f, inp, cam, snd); inp.clear(); snd.tick(dt); ui.name(hol.name); ui.update(dt, hol.flown, inp, act === 'under' && hol.phase === 'free', hol.finds.n);
  };
  ui.onGo = go; ui.onHold = () => rest(true); ui.onResume = () => rest(false); ui.onAgain = () => { rest(false); hol.forget(); location.reload(); }; ui.onMap = () => chart(!map.on); hol.onFind = () => ui.fresh(true); ui.onSense = (k) => { inp.sense = k; }; ui.onLamp = () => { inp.hit.lamp = true; }; ui.onGrab = () => { inp.hit.grab = true; }; (document.querySelector('#atlas .close') as HTMLElement).addEventListener('click', () => chart(false)); ui.onMute = () => { snd.mute(); return snd.muted; };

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

  const loop = (t: number) => { const ms = last ? t - last : 16; last = t; const was = resting; step(Math.min(0.05, ms / 1000)); if (resting && was) return; if (act === 'ember' && !dev) return; draw(Math.min(0.05, ms / 1000)); watch(ms); };
  // Whoever lets go of the mouse wants a pause
  document.addEventListener('pointerlockchange', () => { if (inp.locked || !inp.enabled || resting || map.on) return; lost = performance.now(); rest(true); });
  round(); hol.begin(f); hol.update(0.016, f, inp, cam, snd); draw(0);
  // Everything is drawn once behind the dark, so that nothing has to be made ready in flight
  pipe.fx.uFade.value = 1; for (const _ of hol.warm(f, cam)) { draw(0); await new Promise((k) => setTimeout(k, 0)); ui.load(Math.min(0.99, (shown += 0.012))); }
  hol.begin(f); hol.update(0.016, f, inp, cam, snd); draw(0);
  if (!dev && hol.restore()) { hol.update(0.016, f, inp, cam, snd); draw(0); }
  if (dev) {
    (window as any).G = { map, chart, U, pipe, ui, cam, r, hol, f, snd, inp, step, draw, home, go, rest, cost,
      /** The eye at one place looking at another; everything burns. */
      at(e: number[], t: number[], o: { fov?: number; light?: number; lit?: boolean; bird?: number[] } = {}) { act = 'under'; hol.phase = 'free'; hol.zones.settle(hol.zones.lit.map(() => o.lit !== false), hol.zones.long.map(() => o.lit !== false)); pipe.fx.uFade.value = 0; cam.position.fromArray(e); cam.up.set(0, 1, 0); cam.lookAt(t[0], t[1], t[2]); cam.fov = o.fov ?? 62; const d = cam.position.clone().fromArray(t).sub(cam.position).normalize(), p = o.bird ? d.clone().fromArray(o.bird) : cam.position.clone().addScaledVector(d, 7).setY(cam.position.y + d.y * 7 - 1.2); f.pos.copy(p); f.yaw = f.eyeYaw = Math.atan2(-d.x, -d.z); f.pitch = 0; f.animate(0.016, 0, 0); hol.lampLight(o.light ?? 520); hol.zones.find(cam.position); for (let i = 0; i < 4; i++) { hol.after(1, f, cam); draw(0.1); } return [r.info.render.triangles, r.info.render.calls, hol.zones.room, hol.zones.way]; },
      get state() { return { act, phase: hol.phase, resting, done, tier: pipe.tier, scale: pipe.scale, lit: hol.zones.lit.filter(Boolean).length }; }, play(on: boolean) { last = 0; r.setAnimationLoop(on ? loop : null); } };
    ui.load(1); ui.ready(); return;
  }
  const ms = cost(7); if (ms > 21) { down(); if (cost(5) > 24) down(); } else if (ms < 6.5) pipe.setTier(2);
  document.addEventListener('visibilitychange', () => { if (document.hidden) rest(true); last = 0; }); canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); r.setAnimationLoop(null); }); canvas.addEventListener('webglcontextrestored', () => location.reload()); addEventListener('resize', () => { if (resting) draw(0); });
  ui.load(1); r.setAnimationLoop(loop); requestAnimationFrame(() => requestAnimationFrame(() => ui.ready()));
}
main().catch((e) => { console.error(e); if (dev) (window as any).__err = String(e?.stack ?? e); ui.fail(); });
