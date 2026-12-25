import { Color, Mesh, Vector3, type RawShaderMaterial } from 'three';
import { damp } from '../core/math';
import type { Fire } from '../world/fire';
import type { Hit } from '../world/hit';
import { built } from '../world/palace';
import { mat, type Things } from '../world/things';
import type { Water } from '../world/water';
import type { Flight } from './flight';

const D = new Vector3(), N = new Vector3(), P = new Vector3(), WARM = new Color(1, 0.62, 0.30);
/** The lamp the falcon carries. It can be hung on whatever is near and left there; a word, and it is back in the claw. */
export class Lamp {
  /** in the claw; on a wall; falling; on the water; in somebody's hands */
  mode: 'claw' | 'hung' | 'fall' | 'float' | 'taken' = 'claw'; p = new Vector3(); /** Seconds it has been where it is. */ t = 0; private v = new Vector3(); mesh: Mesh; onLand: (p: Vector3, wet: boolean) => void = () => {}; private hot = 0;
  constructor(th: Things) { const q = th.parts.get('lantern')!; this.mesh = new Mesh(q.geo, built(q.size, { grain: 3, dust: 0 })); this.mesh.matrixAutoUpdate = false; this.mesh.visible = false; this.mesh.frustumCulled = false; (this.mesh.material as RawShaderMaterial).uniforms.uW.value.set(0, 0, 0, 1); this.size = 0.62 / (q.geo.boundingSphere!.radius * q.size || 1); th.group.add(this.mesh); }
  private size = 1; get away() { return this.mode !== 'claw'; }
  /** Off or on again. Gives back whether it is off now. */
  press(f: Flight, hit: Hit) {
    if (this.away) { this.back(); return false; } this.p.copy(f.pos).y -= 0.5; this.t = 0; this.v.copy(f.vel).multiplyScalar(0.55); const r = 10, d = hit.near(f.pos, r, D);
    // On what is nearest: under a ledge it hangs, on a wall it leans, on the ground it stands
    if (d < r) { N.copy(f.pos).sub(hit.c).divideScalar(Math.max(d, 0.01)); this.p.copy(hit.c).addScaledVector(N, 0.75); if (N.y < -0.4) this.p.y -= 0.35; this.mode = 'hung'; this.onLand(this.p, false); } else this.mode = 'fall'; return true;
  }
  back() { this.mode = 'claw'; this.t = 0; }
  take() { this.mode = 'taken'; this.t = 0; }
  /** Somebody lets it go. */
  drop(v?: Vector3) { this.mode = 'fall'; this.t = 0; if (v) this.v.copy(v); else this.v.set(0, 0, 0); }
  update(dt: number, f: Flight, hit: Hit, water: Water) {
    this.t += dt; f.bird.bare.value = this.away ? 1 : 0; if (!this.away) { this.p.copy(f.bird.lamp); return; }
    if (this.mode === 'fall') { this.v.y -= 16 * dt; this.v.multiplyScalar(1 - 0.25 * dt); const l = this.v.length() * dt; D.copy(this.v).normalize(); const go = l > 0 ? hit.ray(this.p, D, l + 0.7) : 9; const w = water.under(this.p.x, this.p.y, this.p.z); if (go < l + 0.7) { this.p.addScaledVector(D, Math.max(0, go - 0.7)); this.mode = 'hung'; this.t = 0; this.onLand(this.p, false); } else { this.p.addScaledVector(D, l); if (w > -9000 && this.p.y < w + 0.45) { this.p.y = w + 0.45; this.mode = 'float'; this.t = 0; water.touch(this.p.x, this.p.z, 1); this.onLand(this.p, true); } } if (this.p.y < -1700) this.back(); }
    if (this.mode === 'float') { const w = water.under(this.p.x, this.p.y + 1, this.p.z); if (w > -9000) this.p.y = w + 0.45 + 0.08 * Math.sin(this.t * 1.7); }
  }
  /** uLamp is set by the realm; here the lamp itself is put into the picture. */
  draw(fire: Fire, t: number, eye: Vector3) {
    this.hot = damp(this.hot, this.away ? 1 : 0, 6, 0.016); this.mesh.visible = this.away; if (!this.away) return; const sw = this.mode === 'taken' || this.mode === 'fall' ? 0.3 * Math.sin(t * 7) : 0.05 * Math.sin(t * 1.3); this.mesh.matrix.copy(mat(this.p.x, this.p.y - 0.45, this.p.z, this.size, t * 0.1, 0, sw)); const far = this.p.distanceTo(eye), k = 1 + far / 260; P.copy(this.p); fire.put(P, 0.5, WARM, 9 * (0.9 + 0.1 * Math.sin(t * 9))); fire.put(P, 2.6 * k, WARM, 0.9); fire.put(P, 9 * k, WARM, 0.12);
  }
}
