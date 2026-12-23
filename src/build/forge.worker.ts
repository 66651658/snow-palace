import { Prims } from '../world/prims';
import { carve } from './carve';

self.onmessage = (e: MessageEvent) => {
  const { id, list, cell, blend, rough } = e.data, p = new Prims(); p.list = list;
  const g = carve(p, cell, blend, rough);
  (self as unknown as Worker).postMessage({ id, g }, [g.pos.buffer, g.nor.buffer, g.c.buffer, g.j.buffer, g.idx.buffer] as Transferable[]);
};
