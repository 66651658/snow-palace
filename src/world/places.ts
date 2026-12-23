/** Where everything is. x is east, z is south, y is up. The crater, and the well under it, stand at the middle of the world. */
export const WORLD_R = 1300;
export const LAKE_Y = 150;
export const TARN_Y = 62;
export const MERCURY_Y = -412;
export const DEEP_Y = -962;

const unit = (x: number, y: number, z: number): [number, number, number] => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };
/** The moon does not move, so its shadows are worked out once, with the rock. */
export const MOON = unit(0.36, 0.5, -0.79);

export type XZ = readonly [number, number];
export const S = {
  hut: [40, 1132], hamlet: [250, 1010], birch: [-430, 960], tiger: [-790, 660], snowmen: [420, 850], windburial: [690, 930],
  plane: [880, 380], icefall: [806, 60], spring: [800, -470], army: [-210, -980], beacon: [430, -900], deer: [-960, 130],
  wolves: [-640, -760], glacier: [-770, 340], bear: [-1010, -330], ginseng: [1020, -150], tarn: [980, 660], grotto: [-150, 742],
  altar: [0, -610],
} as const satisfies Record<string, XZ>;

/** The way through the gorge, for the first flight: x, floor height, z. */
export const GORGE: readonly (readonly [number, number, number])[] = [
  [40, 92, 1132], [34, 96, 1086], [-14, 101, 1036], [52, 108, 978], [-26, 116, 922], [34, 124, 868], [-8, 133, 816], [0, 140, 770],
];

export interface Horn { x: number; z: number; r: number; h: number }
const horn = (deg: number, d: number, r: number, h: number): Horn => ({ x: Math.sin(deg * Math.PI / 180) * d, z: -Math.cos(deg * Math.PI / 180) * d, r, h });
/** The five snow peaks. */
export const HORNS: Horn[] = [horn(0, 610, 440, 700), horn(60, 600, 380, 575), horn(-66, 610, 400, 625), horn(124, 600, 330, 520), horn(-127, 610, 350, 560)];

/** Rock pillars that carry the palace: x, z, top, radius. Its mirror image hangs under the earth. */
export interface Stage { id: string; x: number; z: number; y: number; r: number }
export const STAGES: Stage[] = [
  { id: 'main', x: 0, z: 0, y: 226, r: 74 },
  { id: 'south', x: 0, z: 196, y: 216, r: 27 },
  { id: 'bell', x: 118, z: 142, y: 222, r: 27 },
  { id: 'drum', x: -118, z: 142, y: 222, r: 27 },
  { id: 'east', x: 206, z: 26, y: 240, r: 30 },
  { id: 'west', x: -206, z: 26, y: 240, r: 30 },
  { id: 'feast', x: 146, z: -118, y: 246, r: 36 },
  { id: 'mirror', x: -146, z: -118, y: 246, r: 36 },
  { id: 'north', x: 0, z: -206, y: 264, r: 38 },
];
/** Mirror height: what stands at y above hangs at FLIP - y below. */
export const FLIP = 34;
export const WELL_R = 19;
export const HALL_FLOOR = 232;

export const CAVERN = { x: 0, y: -262, z: 0, rx: 452, ry: 212, rz: 404 };
/** The rift under the cavern runs east and ends at the gate. */
export const riftZ = (x: number) => 44 * Math.sin(x / 150) * Math.min(1, Math.max(0, (600 - x) / 200));
export const GATE_X = 668;
export const ICE = { x: -640, y: 34, z: 236, rx: 128, ry: 66, rz: 120 };
/** Where the giant face lies in the ice. */
export const FACE: readonly [number, number, number] = [-700, 34, 160];
export const KING: readonly [number, number, number] = [0, -404, -196];
