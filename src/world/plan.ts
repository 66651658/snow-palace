import plan from './plan.json';
/** Where everything is. x east, y up, z south; the palace looks south. The numbers come from art/plan.mjs. */
export type P3 = readonly [number, number, number];
export interface Room { name: string; c: number[]; r: number; h: number[] }
export interface Way { a: number; b: number; /** 0 torn by nature, 1 cut by men, 2 water, 3 ice, 4 fire */ kind: number; p: number[][] }
export const ROOMS: Room[] = plan.rooms, WAYS: Way[] = plan.ways, ZONES = ROOMS.length + WAYS.length;
export const [HALL, ARMY, GOLD, BELLS, CHILD, TREE, RIFT, FIRE, DRAGONS, STARS, FACES, BED] = ROOMS.map((_, i) => i);
/** Where the ways begin: before the gate of the palace. */
export const HOME: P3 = [0, 60, 160];
export const GATE = { x: 0, y: -706, z: -986 };
export const WATER = -72;
/** Half the length and width of the moat, where its middle lies, and the sill behind the palace where it ends. */
export const MOAT = { a: 282, b: 318, z: 46, end: -250 };
export const inMoat = (x: number, z: number) => (x / MOAT.a) ** 2 + ((z - MOAT.z) / MOAT.b) ** 2 < 1.55 && z > MOAT.end;
/** The ice with the child in it is laid out along its own axis; this is where it begins and which way it runs. */
export const ICE = { x: 573, y: -5, z: -48 };
/** What the walls of every zone are made of (hewn, ice, basalt, wet), and the colour of its fires. */
type Look = { s: [number, number, number, number]; c: [number, number, number]; base?: number };
const GOLDEN: [number, number, number] = [1, 0.47, 0.17], ROOM: Look[] = [
  { s: [0, 0, 0, 0], c: [1.0, 0.50, 0.20] }, { s: [1, 0, 0, 0], c: [1.0, 0.44, 0.15] }, { s: [0.35, 0, 0, 0], c: [1.15, 0.60, 0.20] }, { s: [0, 0.35, 0, 0.6], c: [0.085, 0.24, 0.50], base: 0.10 }, { s: [0, 1, 0, 0], c: [0.30, 0.62, 1.0], base: 0.2 }, { s: [0, 0, 0, 0.4], c: [0.95, 0.56, 0.22] },
  { s: [0, 0, 0, 0], c: [1.0, 0.42, 0.13] }, { s: [0, 0, 1, 0], c: [1.5, 0.36, 0.06], base: 0.42 }, { s: [0.5, 0, 0, 0], c: [0.42, 0.95, 0.52] }, { s: [0, 0, 0, 1], c: [0.12, 0.95, 0.52], base: 0.10 }, { s: [0.8, 0, 0, 0], c: [1.0, 0.52, 0.20] }, { s: [0, 0, 0, 0], c: [1.0, 0.42, 0.14] }];
const KIND: Look[] = [{ s: [0, 0, 0, 0.3], c: GOLDEN }, { s: [1, 0, 0, 0], c: GOLDEN }, { s: [0, 0, 0, 1], c: [1.0, 0.36, 0.14] }, { s: [0, 1, 0, 0], c: [0.25, 0.60, 1.0] }, { s: [0, 0, 1, 0], c: [1.35, 0.36, 0.08], base: 0.16 }];
export const LOOK: Look[] = [...ROOM, ...WAYS.map((w) => KIND[w.kind])];
export const wayLength = (w: Way) => w.p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - w.p[i][0], q[1] - w.p[i][1], q[2] - w.p[i][2]), 0);
