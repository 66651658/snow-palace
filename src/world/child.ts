import { Color, Matrix4, Vector3 } from 'three';
import { U } from '../gfx/common';
import { block, floorY, holed, Ice, midX } from '../gfx/ice';
import type { Hit } from './hit';
import { ICE } from './plan';

const V = new Vector3();
/** The ice in the east, and the child in it. The ice reckons in its own space: its −z runs east. */
export class Child {
  ice!: Ice; toWorld = new Matrix4().set(0, 0, -1, ICE.x + 16, 0, 1, 0, ICE.y, 1, 0, 0, ICE.z, 0, 0, 0, 1); private back = this.toWorld.clone().invert(); private vp = { value: new Matrix4() }; private cam = { value: new Vector3() }; private lamp = { value: new Vector3() }; private lampC = { value: new Color() }; private lamp2 = { value: new Vector3() }; private lampC2 = { value: new Color() }; pulse = 0; near = 0;
  async load(b: ArrayBuffer) { const c = (r: number, g: number, b: number) => ({ value: new Color(r, g, b) }); this.ice = new Ice(await block(b), { uVP: this.vp, uCam: this.cam, uLamp: this.lamp, uLampC: this.lampC, uLampR: { value: 120 }, uUp: c(0.024, 0.040, 0.058), uLow: c(0.008, 0.010, 0.013), uSide: c(0, 0, 0), uSunC: c(0, 0, 0) }, { uLamp: this.lamp2, uLampC: this.lampC2 }); this.ice.group.traverse((o) => (o.frustumCulled = false)); }
  at(x: number, y: number, z: number) { return new Vector3(x, y, z).applyMatrix4(this.toWorld); }
  /** The middle of the cleft, from its mouth to the hall. */
  static way() { const o: [number, number, number][] = []; for (let z = 22; z > -150; z -= 11) o.push([ICE.x + 16 - z, floorY(z) + ICE.y + (z > 10 ? 6.5 : 5.2), ICE.z + midX(z)]); return o; }
  /** Whether a point of the rock lies where the cleft goes through it. */
  static mouth(x: number, y: number, z: number) { if (x > ICE.x + 157 && x < ICE.x + 216 && Math.abs(z - ICE.z) < 30 && y > -20 && y < 40) return true; if (x < ICE.x + 2 || x > ICE.x + 34) return false; const l = z - ICE.z - midX(ICE.x + 16 - x), f = floorY(ICE.x + 16 - x) + ICE.y; return Math.abs(l) < 11 && y > f - 3 && y < f + 15; }
  solid(hit: Hit) { const L = 420, A = 168, F = this.ice.index, ix: number[] = []; for (let j = 0; j + 2 < L; j += 2) for (let i = 0; i < A; i += 2) { const a = j * A + i, b = j * A + ((i + 2) % A), c = a + 2 * A, d = b + 2 * A; const o = a * 3, P = this.ice.pos; if (holed(P[o], P[o + 1], P[o + 2], 1.35) || holed(P[d * 3], P[d * 3 + 1], P[d * 3 + 2], 1.35)) { /* round the holes every triangle that is drawn, up to the very rim */ for (const y of [j, j + 1]) for (const x of [i, i + 1]) for (let k = 0, q = 6 * (y * A + x); k < 6; k += 3) if (F[q + k] !== F[q + k + 1]) ix.push(F[q + k], F[q + k + 1], F[q + k + 2]); continue; } ix.push(a, c, b, b, c, d); } hit.add(this.ice.pos, ix, this.toWorld); }
  /** Once the rock can be felt: the ice is joined to it. */
  join(hit: Hit) { const o = new Vector3(), d = new Vector3(), q = this.toWorld; this.ice.join((x, y, z, dy, dz) => hit.ray(o.set(x, y, z).applyMatrix4(q), d.set(0, dy, dz).transformDirection(q), 60)); hit.add(this.ice.neck.getAttribute('position').array as Float32Array, Array.from(this.ice.neck.index!.array), q); }
  /** still: the light that hangs before the wall, as long as nobody has taken it. */
  update(dt: number, cam: Vector3, glow: number, fl: number, still: Vector3 | null = null, seen = true) {
    const on = seen; this.ice.group.visible = on; if (!on) return; this.vp.value.multiplyMatrices(U.uVP.value, this.toWorld); this.cam.value.copy(cam).applyMatrix4(this.back); V.copy(U.uLamp.value).applyMatrix4(this.back); this.lamp.value.copy(V); const deep = 1 - Math.min(1, Math.max(0, (V.z + 165) / 45)); this.near = deep;
    this.lampC.value.setRGB(1, 0.6, 0.29).multiplyScalar((11 + 30 * deep) * fl); if (still) { this.lamp2.value.copy(still).applyMatrix4(this.back); this.lampC2.value.setRGB(1, 0.6, 0.29).multiplyScalar(46 * fl); } else { this.lamp2.value.copy(V); this.lampC2.value.copy(this.lampC.value); } if (still) this.ice.uni.uRoomP.value.copy(this.lamp2.value); { const k = (glow > 0.9 ? 1 : 0) * 900 * (0.9 + 0.1 * fl) * (1 + 0.8 * this.pulse), c = this.ice.uni.uRoomC.value, u = 1 - Math.exp(-1.6 * dt); c.x += (0.62 * k - c.x) * u; c.y += (0.88 * k - c.y) * u; c.z += (1.10 * k - c.z) * u; } this.pulse *= Math.exp(-3 * dt); this.ice.uni.uHeart.value = glow * (0.14 + 1.5 * this.pulse); this.ice.uni.uSky1.value = 0.012;
  }
}
