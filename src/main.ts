import './ui/style.css';
import { PerspectiveCamera, WebGLRenderer } from 'three';
import { Audio } from './audio/audio';
import { abyssThings, belowThings, relicThings } from './beings/below';
import { iceThings, palaceThings } from './beings/palace';
import { snowThings } from './beings/snow';
import { times } from './build/forge';
import { Palace } from './build/palace';
import { Events } from './core/events';
import { Input } from './core/input';
import type { Ctx } from './game/ctx';
import { Env } from './game/env';
import { Forms } from './game/forms';
import { Guide } from './game/guide';
import { Journal } from './game/journal';
import { Player } from './game/player';
import { Realm } from './game/realm';
import { Save } from './game/save';
import { Story } from './game/story';
import { Whistle } from './game/whistle';
import { Flakes, Lamps, Puffs } from './render/fx';
import { Pipeline } from './render/pipeline';
import { makeNoise, U } from './render/shared';
import { makeSky } from './render/sky';
import { Ui } from './ui/ui';
import { Flora } from './world/flora';
import { World } from './world/world';

const canvas = document.getElementById('c') as HTMLCanvasElement;
const DEBUG = import.meta.env.DEV || new URLSearchParams(location.search).has('debug');

if (DEBUG) { const L: string[] = ((window as any).__log = []); const keep = (x: unknown[]) => { if (L.length < 40) L.push(x.map((v) => (v instanceof Error ? v.stack : String(v))).join(' ').slice(0, 900)); }; for (const k of ['error', 'warn'] as const) { const f = console[k]; console[k] = (...a: unknown[]) => { keep(a); f(...a); }; } addEventListener('error', (e) => keep([e.message, e.filename, e.lineno])); }

function run() {
  const r = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  const pipe = new Pipeline(r); U.uN3.value = makeNoise(); const sky = makeSky(); pipe.scene.add(sky);
  const world = new World(), events = new Events(), input = new Input(canvas), env = new Env(), me = new Player(world, events), save = new Save(), ui = new Ui();
  if (DEBUG && location.search.includes('fresh')) save.wipe();
  pipe.scene.add(world.group, me.bird.root, me.bird.lamp, me.bird.cord);
  const up = new Palace(false), down = new Palace(true); pipe.scene.add(up.group, down.group); world.colliders.push(...up.colliders, ...down.colliders);
  const later: { t: number; f: () => void }[] = [], lamps = new Lamps(), puffs = new Puffs(), flakes = new Flakes(), flora = new Flora(); pipe.scene.add(flora.group); pipe.over.add(lamps.mesh, puffs.mesh, flakes.mesh);
  const c = { time: 0, scene: pipe.scene, over: pipe.over, pipe, world, events, input, env, me, lamps, puffs, flakes, audio: new Audio(save.set), ui, save, up, down, after: (t: number, f: () => void) => { later.push({ t, f }); } } as unknown as Ctx;
  ui.bind(c); c.journal = new Journal(c); c.whistle = new Whistle(c); c.realm = new Realm(c); c.forms = new Forms(c); c.guide = new Guide(world);
  c.realm.add(...snowThings(), ...iceThings(), ...palaceThings(), ...belowThings(), ...abyssThings(), ...relicThings()); c.story = new Story(c);

  const cam = new PerspectiveCamera(60, 1, 0.25, 5200); let free = false, playing = false, frames = 0, spent = 0, slowFor = 0, easyFor = 0, cap = 1, rest = 0, seenT = 0; let tried: { fps: number; scale: number; wait: number } | null = null;
  const quality = () => { const t = save.set.tier; if (t !== 'auto') pipe.setTier(t); else pipe.setTier(auto); }; let auto: 'low' | 'mid' | 'high' = matchMedia('(pointer: coarse)').matches ? 'low' : 'mid'; ui.onQuality = quality; quality(); ui.apply();
  const at0 = save.returning ? me.posts[save.d.perch]?.p ?? me.posts[0].p : me.posts[0].p; me.put(at0.x, at0.y, at0.z, 0); env.update(me.pos, 0.1, true); world.start(me.pos);
  ui.start(save.returning, c.journal.count, c.journal.total, (fresh) => { c.audio.start(); playing = true; if (fresh) { save.wipe(); c.save.d.stage = 'intro'; } input.lock(); c.story.begin(fresh); });
  addEventListener('visibilitychange', () => { c.audio.suspend(document.hidden); if (document.hidden) save.write(); }); addEventListener('pagehide', () => save.write());
  document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && playing && ui.open === 'none' && !input.touch && !input.pad && document.hasFocus() && !DEBUG) ui.menu(); });

  for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { if (playing && c.audio.ac?.state === 'suspended') c.audio.start(); });
  let last = performance.now();
  const step = (dtReal: number) => {
    const paused = ui.open === 'menu' || ui.open === 'book', dt = paused ? 0 : dtReal * c.story.slow; U.uTime.value += dt; c.time = U.uTime.value;
    input.update();
    if (input.hit.menu) { if (ui.open === 'none' && playing) ui.menu(); else if (ui.open !== 'start') { ui.close(); input.lock(); } } if (input.hit.map && playing) { if (ui.open === 'book') { ui.close(); input.lock(); } else if (ui.open === 'none' && input.enabled) ui.book(); }
    if (!paused) for (let i = later.length - 1; i >= 0; i--) { const q = later[i]; q.t -= dtReal; if (q.t <= 0) { later.splice(i, 1); try { q.f(); } catch (e) { console.error(e); } } }
    if (!paused) {
      if (playing || free) c.story.update(dt, dtReal, cam); else { pipe.final.uFade.value = 1; }
      me.update(dt, input, c.time); if (!free) { me.camera(cam, dt, input); c.story.frame(cam, dtReal); } else { cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
      env.update(free || c.story.led ? cam.position : me.pos, dt); c.forms.update(dt); env.eyes = c.forms.eyes;
      world.update(cam.position, env.below); flora.update(cam.position, env.below); const loop = !!world.elsewhere; world.group.visible = !loop; sky.visible = env.below < 0.5; up.group.visible = !loop && (env.below < 0.5 || cam.position.y > 0); down.group.visible = !loop && cam.position.y < 60;
      c.realm.update(dt, cam.position, env.below); c.guide.update(dt, me.pos, playing); c.whistle.update(dt); lamps.update(cam.position, me.fwd, c.time);
      const s = env.storm; flakes.amount.value = env.flakes; flakes.vel.value.set(me.vel.x * -1 + 3 + s * 26, me.vel.y * -1 - 2.4 - s * 5, me.vel.z * -1 + 2 + s * 30); flakes.shift.value.x += (3 + s * 26) * dt; flakes.shift.value.y -= (2.4 + s * 5) * dt; flakes.shift.value.z += (2 + s * 30) * dt; flakes.mesh.visible = env.flakes > 0.03; puffs.flush();
      if ((seenT -= dtReal) < 0 && playing) { seenT = 0.5; if (!loop) ui.chart.look(); }
    }
    ui.update(dtReal, cam, c.audio.tension * 0.7); c.audio.update(dtReal, cam, env, me.vel.length(), playing && !paused);
    if (!playing) ui.loading(world.total ? Math.min(1, world.done / (world.total * 0.55)) : 0);
  };
  r.setAnimationLoop((t) => {
    const raw = (t - last) / 1000; last = t; pipe.resize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; step(Math.min(0.05, raw)); pipe.render(cam); input.clear();
    // Slower machines get a smaller picture
    frames++; spent += raw; if (spent > 1) { const fps = frames / spent; (window as any).fps = fps; frames = 0; spent = 0; if (save.set.tier === 'auto' && playing && world.done >= world.total && !document.hidden && document.hasFocus()) {
      // Fewer pixels that change nothing mean something else holds the clock: give them back
      if (tried && --tried.wait <= 0) { if (fps < tried.fps * 1.06) { pipe.scale = tried.scale; rest = 45; } tried = null; }
      slowFor = fps < 51 ? slowFor + 1 : 0; easyFor = fps > 57 ? easyFor + 1 : 0;
      if (--rest < 0 && !tried && slowFor >= 2) {
        slowFor = 0; cap = Math.min(cap, pipe.scale - 0.01);
        if (pipe.scale > 0.73) { tried = { fps, scale: pipe.scale, wait: 3 }; pipe.scale = Math.max(0.72, pipe.scale - (fps < 40 ? 0.14 : 0.07)); }
        else if (fps < 42 && auto !== 'low') { auto = auto === 'high' ? 'mid' : 'low'; pipe.scale = cap = 1; quality(); }
      } else if (easyFor >= 12 && pipe.scale < cap) { easyFor = 0; pipe.scale = Math.min(cap, pipe.scale + 0.05); }
    } else if (save.set.tier !== 'auto') pipe.scale = 1; }
  });
  setInterval(() => { if (playing) save.write(); }, 15000);
  if (DEBUG) (window as any).G = { times, c, cam, U, pipe, world, me, env, up, down, input, flora, step, sim(sec: number) { for (let t = 0; t < sec; t += 1 / 60) { step(1 / 60); input.clear(); } pipe.render(cam); return [c.story.stage, env.zone, me.pos.toArray().map(Math.round), Math.round(me.vel.length())]; },
    at(x: number, y: number, z: number, tx: number, ty: number, tz: number) { this.on(); free = true; me.hidden = true; cam.up.set(0, 1, 0); cam.position.set(x, y, z); cam.lookAt(tx, ty, tz); me.pos.set(x, y, z); env.update(cam.position, 0.1, true); },
    fly(x: number, y: number, z: number, yaw = 0, pitch = 0) { this.on(); free = false; me.hidden = false; me.put(x, y, z, yaw, pitch); env.update(me.pos, 0.1, true); },
    on(stage = 'after') { if (playing) return; playing = true; ui.open = 'none'; document.querySelector('.sheet')!.classList.remove('on'); save.off = true; c.story.stage = stage as any; c.story.fade = 0; c.story.fadeOut(0, 0.1); me.lampOn = true; input.enabled = true; } };
}
try { run(); } catch (e) { console.error(e); const d = document.createElement('p'); d.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;font-size:20px;padding:2em;text-align:center'; d.textContent = '这个浏览器打不开三维画面（需要 WebGL2）。请换用新版的 Chrome、Edge、Firefox 或 Safari。'; document.body.append(d); }
