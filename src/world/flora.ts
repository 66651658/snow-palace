import { BufferGeometry, Group, InstancedBufferAttribute, InstancedMesh, Mesh, Object3D, Vector3 } from 'three';
import { Shape, type C3 } from '../build/shape';
import { rng, smooth } from '../core/math';
import { fbm2 } from '../core/noise';
import { ink } from '../render/ink';
import { GORGE, S, TARN_Y } from './places';
import { roughGround } from './terrain';

const NEEDLE: C3 = [0.022, 0.05, 0.042], BARK: C3 = [0.055, 0.04, 0.032], CELL = 150;

function pine(near: boolean, seed: number) {
  const s = new Shape(), r = rng(seed);
  s.cyl(0, -1.2, 0, 0.34, 0.05, 15.4, near ? 6 : 3, BARK);
  if (!near) for (let i = 0; i < 4; i++) { const t = i / 4, y = 1.7 + t * 12.2, R = (1 - t) ** 0.85 * 3.5 + 0.35, tw = r() * 6;
    s.sheet((a, k) => { const q = a * 6.2832 + tw; return [Math.cos(q) * R * k, y + 4.4 * (1 - k) - 0.23 * k * k * R, Math.sin(q) * R * k]; }, 5, 1, NEEDLE, { both: true, j: (a, k) => [0, 0.45 + 0.55 * k, a, i] }); }
  // Close by every bough is a leaf of its own, cut into needles by the shader
  else for (let i = 0, n = 74; i < n; i++) { const t = (i / n) ** 0.92, y = 1.9 + t * 12.4, R = ((1 - t) ** 0.8 * 3.7 + 0.35) * (0.78 + 0.4 * r()), q = i * 2.39996 + r() * 0.5, c = Math.cos(q), d = Math.sin(q), W = R * 0.36 + 0.16, sag = 0.3 + 0.32 * (1 - t);
    s.sheet((a, k) => { const u = (a - 0.5) * 2, w = u * W * (0.35 + 0.65 * Math.sin(Math.min(1, k * 1.25) * 1.9)), l = R * k, h = y + R * 0.12 * k - sag * R * k * k - u * u * W * 0.34; return [c * l - d * w, h, d * l + c * w]; }, 2, 4, NEEDLE, { flip: true, j: (a, k) => [1, k, a, i * 0.137] }); }
  return s.geo();
}
/** Needles, and nothing right before the eye. */
const PINE_FRAG = `{ float q = distance(p, uCam); if (q < 7. && hash1(gl_FragCoord.xy) > smoothstep(2., 7., q)) discard;
  if (vJ.x > .5) { float u = abs(vJ.z - .5) * 2., k = vJ.y, id = vJ.w; float f = k * 21. + u * 4.6 + id * 9., w = fwidth(f), nd = abs(fract(f) - .5) * 2., keep = mix(smoothstep(.95, .0, u) * .95 + .12, .8 - u * .35, clamp(w * 1.3, 0., 1.)); float tw = texture(uN3, vec3(k * 1.3 + id, u * .6, id * .7)).g;
    if (u > .1 && (nd > keep + .25 || u > (.62 + .75 * tw) * (1.12 - k * k * .55))) discard; alb *= .55 + .7 * nd * (1. - u * .4) + .3 * k; ao = .3 + .7 * k; n = normalize(n + (tw - .5) * .7); } else ao = .35 + .65 * vJ.y; alb *= .6 + .9 * vI.z; }`;
/** Trees on the land, in squares that come and go; and the ice of the two lakes. */
export class Flora {
  group = new Group(); private cells = new Map<string, { near: InstancedMesh; far: InstancedMesh; n: number }>(); private geo: BufferGeometry[]; private low: BufferGeometry; private mat; private empty = new Set<string>(); private at = new Vector3(1e9, 0, 0);
  fish = { value: new Vector3(0, 0, 0) };
  constructor() {
    this.geo = [pine(true, 1), pine(true, 5)]; this.low = pine(false, 2);
    this.mat = ink({ instanced: true, double: true, snow: true, wrap: 0.35, gloss: 0.03, vert: `{ float w = pos.y / 15.; pos.x += sin(uTime * 1.1 + iA.x * 60.) * w * w * .35; pos.z += cos(uTime * .9 + iA.y * 60.) * w * w * .25; }`, frag: PINE_FRAG });
    const tarn = new Shape(); tarn.lathe(S.tarn[0], TARN_Y, S.tarn[1], [[190, 0], [0, 0.02]], 64, [0.1, 0.2, 0.25]);
    this.group.add(new Mesh(tarn.geo(), ink({ gloss: 0.9, uniforms: { uFish: this.fish }, decl: 'uniform vec3 uFish;', frag: ICE_FRAG + `{ vec2 c = vec2(${S.tarn[0].toFixed(1)}, ${S.tarn[1].toFixed(1)}); float a = uTime * .11; vec2 q = p.xz - c - vec2(cos(a), sin(a)) * 26.; q = mat2(-sin(a), cos(a), cos(a), sin(a)) * q; q.y += sin(q.x * .16 - uTime * 1.2) * 1.6 * smoothstep(8., -20., q.x); float w = 4.6 * sqrt(max(0., 1. - pow(abs(q.x - 2.) / 17., 2.))) * smoothstep(-17., 4., q.x) + .7 * smoothstep(-24., -16., q.x) * step(q.x, -8.) * 3.; float s = smoothstep(1.6, -1.2, abs(q.y) - w); alb *= 1. - .85 * s; glow *= 1. - .9 * s; glow += s * smoothstep(.9, .3, length(q - vec2(12.5, 2.4))) * vec3(.8, .5, .1); }` })));
    const lake = new Shape(); lake.lathe(0, 131, 0, [[332, 0], [0, 0.02]], 72, [0.07, 0.13, 0.17]); this.group.add(new Mesh(lake.geo(), ink({ gloss: 0.8, frag: ICE_FRAG })));
  }
  private make(i: number, j: number) {
    const key = i + ',' + j, r = rng((i * 7349 + j * 9151) ^ 0x5bd1), pts: number[][] = [];
    for (let k = 0; k < 74; k++) { const x = (i + r()) * CELL, z = (j + r()) * CELL, R = Math.hypot(x, z), u = r(), sz = 0.62 + r() ** 2 * 1.15; if (R > 1310 || R < 700) continue; const f = fbm2(x / 170 + 5, z / 170, 3) + smooth(900, 1050, R) * 0.16; if (f < -0.02 + u * 0.34) continue;
      const y = roughGround(x, z); if (y > 236 || y < 40) continue; const sl = Math.hypot(roughGround(x + 6, z) - roughGround(x - 6, z), roughGround(x, z + 6) - roughGround(x, z - 6)) / 12; if (sl > 0.72) continue;
      let ok = true; for (const n in S) { const q = S[n as keyof typeof S], d = Math.hypot(x - q[0], z - q[1]); if (d < (n === 'tarn' ? 188 : n === 'army' ? 132 : n === 'deer' ? 150 : n === 'wolves' ? 130 : n === 'tiger' ? 98 : n === 'hut' ? 15 : n === 'hamlet' ? 44 : n === 'windburial' ? 34 : n === 'bear' ? 24 : 48)) { ok = false; break; } } if (!ok) continue; if (offPath(x, z) < 15 || GORGE.some((g) => Math.hypot(x - g[0], z - g[2]) < 24)) ok = false; if (!ok) continue; pts.push([x, y - 0.3, z, sz * (1 - 0.4 * smooth(150, 236, y)), r() * 6.28]); }
    if (!pts.length) { this.empty.add(key); return; }
    const o = new Object3D(), a = new Float32Array(pts.length * 4).map(() => r()), mk = (g: BufferGeometry) => { const c = new BufferGeometry(); for (const n in g.attributes) c.setAttribute(n, g.attributes[n]); c.setIndex(g.index); c.setAttribute('iA', new InstancedBufferAttribute(a, 4)); const m = new InstancedMesh(c, this.mat, pts.length); pts.forEach((p, k) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(0, p[4], 0); o.scale.setScalar(p[3]); o.updateMatrix(); m.setMatrixAt(k, o.matrix); }); m.computeBoundingSphere(); m.matrixAutoUpdate = false; this.group.add(m); return m; };
    this.cells.set(key, { near: mk(this.geo[(i + j) & 1]), far: mk(this.low), n: pts.length });
  }
  update(eye: Vector3, below: number) {
    this.group.visible = below < 0.5; if (!this.group.visible || eye.distanceToSquared(this.at) < 64) return;
    let made = 0; const ci = Math.floor(eye.x / CELL), cj = Math.floor(eye.z / CELL), N = 7;
    for (let q = 0; q <= N && made < 4; q++) for (let i = -q; i <= q; i++) for (let j = -q; j <= q; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== q || made >= 4) continue; const k = (ci + i) + ',' + (cj + j); if (!this.cells.has(k) && !this.empty.has(k)) { this.make(ci + i, cj + j); made++; } }
    if (!made) this.at.copy(eye);
    for (const [k, c] of this.cells) { const [i, j] = k.split(',').map(Number), d = Math.hypot(Math.max(i * CELL - eye.x, 0, eye.x - (i + 1) * CELL), Math.max(j * CELL - eye.z, 0, eye.z - (j + 1) * CELL)); c.near.visible = d < 95; c.far.visible = d >= 95 && d < 1050; }
  }
}
const offPath = (x: number, z: number) => { let b = 1e9; for (let i = 0; i + 1 < GORGE.length; i++) { const A = GORGE[i], B = GORGE[i + 1], dx = B[0] - A[0], dz = B[2] - A[2], t = Math.max(0, Math.min(1, ((x - A[0]) * dx + (z - A[2]) * dz) / (dx * dx + dz * dz))); b = Math.min(b, Math.hypot(x - A[0] - dx * t, z - A[2] - dz * t)); } return b; };
const ICE_FRAG = `{ vec3 a = texture(uN3, vec3(p.xz * .012, .1)).rgb, b = texture(uN3, vec3(p.xz * .06, .4)).rgb; float cr = smoothstep(.02, .0, abs(a.r - .5)) + smoothstep(.03, .0, abs(b.g - .5)) * .5; float sn = smoothstep(.5, .68, a.g * .7 + b.r * .4); n = normalize(vec3((b.r - .5) * .1, 1., (b.g - .5) * .1)); vec3 r = reflect(-v, n); alb = mix(alb + cr * vec3(.16, .2, .22), vec3(.66, .74, .86), sn); glow = skyCol(r) * (.25 + .7 * pow(1. - max(dot(n, v), 0.), 3.)) * (1. - sn); gloss = mix(.9, .05, sn); }`;
