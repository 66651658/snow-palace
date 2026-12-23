import type { Vector3 } from 'three';

export interface EventMap {
  ping: { pos: Vector3; power: number };
  lamp: { on: boolean };
  boost: { on: boolean };
  bump: { speed: number; pos: Vector3 };
  found: { id: string; pos: Vector3 };
  form: { id: string };
  dark: { on: boolean };
  dawn: Record<string, never>;
  surface: { dir: number; speed: number };
  thunder: { pos: Vector3; power: number };
}
type Fn<T> = (e: T) => void;

export class Events {
  private m = new Map<string, Set<Fn<any>>>();
  on<K extends keyof EventMap>(k: K, f: Fn<EventMap[K]>) {
    let s = this.m.get(k);
    if (!s) this.m.set(k, (s = new Set()));
    s.add(f);
    return () => { s!.delete(f); };
  }
  emit<K extends keyof EventMap>(k: K, e: EventMap[K]) {
    this.m.get(k)?.forEach((f) => { try { f(e); } catch (err) { console.error(k, err); } });
  }
}
