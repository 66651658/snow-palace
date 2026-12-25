import plan from './plan.json';
/** Where everything is. x east, y up, z south; the palace looks south. The numbers come from art/plan.mjs. */
export type P3 = readonly [number, number, number];
export interface Place { name: string; c: number[]; r: number; h: number[] }
export interface Way { a: number; b: number; /** 0 torn by nature, 1 cut by men, 2 water, 3 ice, 4 fire */ kind: number; p: number[][] }
export const PLACES: Place[] = plan.rooms, WAYS: Way[] = plan.ways, ZONES = PLACES.length + WAYS.length;
export const [MOUTH, GLACIER, WOOD, CROWN, PALACE, GOLD, STARS, ARMY, CHAINS, FIRE, GATEHALL, HEART] = PLACES.map((_, i) => i);
/** The names on the map. */
export const NAMES = ['雪口', '冰川', '铃林', '树冠', '天宫', '金瀑', '星湖', '俑滩', '锁谷', '火脉', '青铜门', '树心'];
/** The tree: x y z, how thick, how wide the hollow; from the gate up to the crown. Its boughs, and the holes that lead into it. */
export const TREE: number[][] = plan.tree, BOUGHS: number[][][] = plan.boughs, KNOTS: { in: number[]; out: number[]; r: number }[] = plan.knots;
/** The middle of the tree at a height. */
export const trunk = (y: number) => { const T = TREE; for (let i = 1; i < T.length; i++) if (T[i][1] >= y) { const a = T[i - 1], b = T[i], u = Math.max(0, (y - a[1]) / (b[1] - a[1])); return a.map((v, e) => v + (b[e] - v) * u); } return T[T.length - 1]; };
/** The mouth, open to the sky. */
export const THROAT = { x: 640, z: 0, r: 100, y: 1030 };
export const GATE = { x: 1060, y: -1560, z: 8 };
/** The two waters: round the palace, and under it. */
export const WATER = -72, LAKE = -360, WATERS = [WATER, LAKE];
export const LAVA = { x: 90, y: -1284, z: 80, r: 250 };
/** Half the length and width of the moat, and where its middle lies. */
export const MOAT = { a: 282, b: 318, z: 46 };
/** What the walls of every zone are made of (hewn, ice, basalt, wet), the colour of its fires, how much of it burns by itself, and its air (colour, thickness). */
export interface Look { s: [number, number, number, number]; c: [number, number, number]; base: number; air: [number, number, number, number] }
const GOLDEN: [number, number, number] = [1, 0.47, 0.17], NIGHT: Look['air'] = [0.0040, 0.0078, 0.0140, 0.0008], ROOM: Look[] = [
  /* 雪口 */ { s: [0, 0.15, 0, 0], c: [0.55, 0.78, 1.0], base: 0.5, air: [0.0110, 0.0190, 0.0310, 0.0010] },
  /* 冰川 */ { s: [0, 1, 0, 0], c: [0.26, 0.60, 1.0], base: 0.55, air: [0.0050, 0.0140, 0.0250, 0.0010] },
  /* 铃林 */ { s: [0, 0, 0, 0.4], c: [0.45, 0.92, 0.50], base: 0.42, air: [0.0050, 0.0110, 0.0100, 0.0011] },
  /* 树冠 */ { s: [0, 0, 0, 0], c: [0.95, 0.80, 0.42], base: 0.5, air: [0.0055, 0.0098, 0.0150, 0.0008] },
  /* 天宫 */ { s: [0.2, 0, 0, 0], c: [1.0, 0.50, 0.20], base: 0.14, air: NIGHT },
  /* 金瀑 */ { s: [0.45, 0, 0, 0], c: [1.15, 0.62, 0.20], base: 0.40, air: [0.0130, 0.0078, 0.0032, 0.0009] },
  /* 星湖 */ { s: [0, 0, 0, 1], c: [0.10, 0.62, 1.0], base: 0.16, air: [0.0020, 0.0095, 0.0150, 0.0010] },
  /* 俑滩 */ { s: [0.5, 0, 0, 0], c: [0.46, 0.95, 0.66], base: 0.30, air: [0.0050, 0.0092, 0.0080, 0.0012] },
  /* 锁谷 */ { s: [0.25, 0, 0, 0], c: [1.0, 0.30, 0.10], base: 0.30, air: [0.0100, 0.0052, 0.0052, 0.0011] },
  /* 火脉 */ { s: [0, 0, 1, 0], c: [1.5, 0.36, 0.06], base: 0.80, air: [0.0230, 0.0064, 0.0022, 0.0014] },
  /* 青铜门 */ { s: [0.7, 0, 0, 0], c: [1.0, 0.42, 0.14], base: 0.35, air: [0.0085, 0.0062, 0.0058, 0.0013] },
  /* 树心 */ { s: [0, 0, 0, 0], c: [0.42, 0.72, 0.50], base: 0.26, air: [0.0036, 0.0082, 0.0070, 0.0014] }];
const KIND: Omit<Look, 'air'>[] = [{ s: [0, 0, 0, 0.3], c: GOLDEN, base: 0.25 }, { s: [1, 0, 0, 0], c: GOLDEN, base: 0.25 }, { s: [0, 0, 0, 1], c: [0.16, 0.66, 0.95], base: 0.35 }, { s: [0, 1, 0, 0], c: [0.25, 0.60, 1.0], base: 0.45 }, { s: [0, 0, 1, 0], c: [1.35, 0.36, 0.08], base: 0.4 }];
export const LOOK: Look[] = [...ROOM, ...WAYS.map((w) => ({ ...KIND[w.kind], air: [0, 1, 2, 3].map((i) => (ROOM[w.a].air[i] + ROOM[w.b].air[i]) / 2) as Look['air'] }))];
