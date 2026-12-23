import { BufferAttribute, BufferGeometry, Mesh, type Material } from 'three';
import type { Prims } from '../world/prims';
import type { Carved, Rough } from './carve';

const workers: Worker[] = [], load: number[] = []; let id = 0;
const wait = new Map<number, (g: Carved) => void>();
const kept = new Map<string, Promise<BufferGeometry>>();
/** Name, milliseconds from asking to having, triangles. */
export const times: [string, number, number][] = [];
export const forgeBusy = () => wait.size;

export function toGeo(g: Carved) {
  const o = new BufferGeometry();
  o.setAttribute('position', new BufferAttribute(g.pos, 3)); o.setAttribute('normal', new BufferAttribute(g.nor, 3)); o.setAttribute('aC', new BufferAttribute(g.c, 4)); o.setAttribute('aJ', new BufferAttribute(g.j, 4)); o.setIndex(new BufferAttribute(g.idx, 1));
  o.computeBoundingSphere(); o.computeBoundingBox(); return o;
}
/** Carves in the background. What has been carved under a name is kept. */
export function forge(name: string, make: () => Prims, cell: number, o: { blend?: number; rough?: Rough } = {}): Promise<BufferGeometry> {
  let p = kept.get(name);
  if (!p) {
    p = new Promise((ok) => {
      if (!workers.length) for (let i = 0; i < 2; i++) { const w = new Worker(new URL('./forge.worker.ts', import.meta.url), { type: 'module' }); load.push(0); workers.push(w); w.onmessage = (e) => { const f = wait.get(e.data.id)!; wait.delete(e.data.id); load[i]--; f(e.data.g); }; w.onerror = (e) => console.error('forge', e.message); }
      const t = performance.now(), k = load[0] <= load[1] ? 0 : 1; load[k]++;
      wait.set(++id, (g) => { times.push([name, Math.round(performance.now() - t), g.idx.length / 3]); ok(toGeo(g)); });
      workers[k].postMessage({ id, list: make().list, cell, blend: o.blend ?? cell * 0.8, rough: o.rough });
    });
    kept.set(name, p);
  }
  return p;
}
/** A mesh that is there at once and gets its shape when it is ready. */
export function cast(name: string, make: () => Prims, cell: number, mat: Material, o: { blend?: number; rough?: Rough } = {}): Mesh {
  const m = new Mesh(new BufferGeometry(), mat); m.visible = false;
  void forge(name, make, cell, o).then((g) => { m.geometry = g; m.visible = true; }); return m;
}
