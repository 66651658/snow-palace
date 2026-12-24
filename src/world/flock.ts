import { DynamicDrawUsage, Group, InstancedMesh, Matrix4, Vector3 } from 'three';
import type { Part } from './kit';
import { built } from './palace';

const A = new Vector3(), X = new Vector3(), Y = new Vector3(), Z = new Vector3(), M = new Matrix4();
/** The birds with faces. They hang asleep from the chains; a lamp wakes them, they look who it is, and go. */
export class Flock {
  private near: InstancedMesh; private far: InstancedMesh; p: Vector3[] = []; v: Vector3[] = []; mode: 'away' | 'round' | 'leave' = 'away'; t = 0; private rest = 0; private c = new Vector3();
  constructor(g: Group, a: Part, b: Part, private n = 34) { const mk = (p: Part) => { const m = new InstancedMesh(p.geo, built(p.size, { inst: true, grain: 2, dust: 0, flap: true }), n); m.frustumCulled = false; m.instanceMatrix.setUsage(DynamicDrawUsage); m.visible = false; g.add(m); return m; }; this.near = mk(a); this.far = mk(b); for (let i = 0; i < n; i++) { this.p.push(new Vector3()); this.v.push(new Vector3()); } }
  /** Wakes those that hang nearest. */
  wake(from: Vector3[]) { if (this.mode !== 'away' || this.rest > 0 || !from.length) return false; this.mode = 'round'; this.t = 0; for (let i = 0; i < this.n; i++) { const s = from[i % from.length]; this.p[i].copy(s).add(A.set((i * 0.37) % 1 - 0.5, -(i % 3) * 0.8, (i * 0.71) % 1 - 0.5).multiplyScalar(5)); this.v[i].set(Math.sin(i * 9), -0.4, Math.cos(i * 7)).multiplyScalar(9); } return true; }
  update(dt: number, bird: Vector3, eye: Vector3) {
    this.rest -= dt; const on = this.mode !== 'away'; if (!on) { this.near.visible = this.far.visible = false; return; } this.t += dt; if (this.mode === 'round' && this.t > 11) { this.mode = 'leave'; this.t = 0; } if (this.mode === 'leave' && this.t > 9) { this.mode = 'away'; this.rest = 40; return; } this.c.lerp(bird, 1 - Math.exp(-2.5 * dt)); if (this.t < dt * 2 && this.mode === 'round') this.c.copy(bird); let a = 0, b = 0;
    for (let i = 0; i < this.n; i++) { const p = this.p[i], v = this.v[i], w = this.t * (0.9 + 0.05 * (i % 7)) * (i % 2 ? 1 : -1) + i * 1.9, r = 13 + (i % 9) * 2.6; if (this.mode === 'round') A.set(Math.cos(w) * r, Math.sin(w * 0.6 + i) * 9 + 1, Math.sin(w) * r).add(this.c); else A.set(Math.sin(i) * 30, 260, Math.cos(i) * 60).add(p); A.sub(p); const l = A.length(); v.addScaledVector(A.divideScalar(l || 1), dt * Math.min(52, 14 + l * 2)); const s = v.length(), top = 27 + (i % 5); if (s > top) v.multiplyScalar(top / s); p.addScaledVector(v, dt);
      Z.copy(v).normalize(); X.set(0, 1, 0).cross(Z).normalize(); Y.crossVectors(Z, X); const k = 2.6 + 0.12 * (i % 6); M.makeBasis(X.multiplyScalar(k), Y.multiplyScalar(k), Z.multiplyScalar(k)).setPosition(p); if (p.distanceToSquared(eye) < 900) this.near.setMatrixAt(a++, M); else this.far.setMatrixAt(b++, M); }
    this.near.count = a; this.far.count = b; this.near.visible = a > 0; this.far.visible = b > 0; this.near.instanceMatrix.needsUpdate = this.far.instanceMatrix.needsUpdate = true;
  }
}
