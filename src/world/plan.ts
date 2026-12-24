/** Where everything is. x east, y up, z south; the palace looks south. */
export type P3 = readonly [number, number, number];
export interface Site { name: string; at: P3; way: P3[]; group: number }
/** Where the ways begin: before the gate of the palace. */
export const HOME: P3 = [0, 60, 160];
/** Nine places that keep a great light, and the way there from the palace. */
export const SITES: Site[] = [
  { name: 'yard', at: [-25, 105, -48], way: [[0, 90, 70]], group: 0 },
  { name: 'heaven', at: [0, -49, 640], way: [[0, 10, 300], [0, -20, 470], [0, -30, 600]], group: 1 },
  { name: 'moat', at: [196, -72, 262], way: [[110, 0, 250], [170, -40, 260]], group: 2 },
  { name: 'stars', at: [-846, -20, 150], way: [[-250, 30, 120], [-430, 0, 72], [-540, 6, 96], [-640, 18, 90], [-730, 12, 122]], group: 3 },
  { name: 'child', at: [770, 0, -46], way: [[260, 30, 40], [430, -8, -38], [505, -2, -47], [552, -2, -48]], group: 4 },
  { name: 'gold', at: [590, -84, 670], way: [[200, 0, 260], [300, -16, 340], [372, -30, 440], [452, -48, 520], [530, -56, 600]], group: 5 },
  { name: 'king', at: [-548, 0, 676], way: [[-200, 0, 260], [-300, -12, 340], [-372, -10, 440], [-420, -4, 520], [-480, 0, 590]], group: 6 },
  { name: 'chains', at: [-14, -300, -545], way: [[-260, 40, 60], [-230, 20, -190], [-60, 10, -330], [-26, -120, -420], [-40, -240, -500]], group: 7 },
  { name: 'bed', at: [16, -668, -700], way: [[-260, 40, 60], [-230, 20, -190], [-60, 10, -330], [-26, -120, -420], [-40, -240, -500], [-54, -430, -590], [-30, -600, -670]], group: 8 },
];
export const GATE = { x: 0, y: -706, z: -986 };
export const WATER = -72;
/** Half the length and width of the water, where its middle lies, and the sill behind the palace where it ends. */
export const MOAT = { a: 282, b: 318, z: 46, end: -250 };
export const inMoat = (x: number, z: number) => (x / MOAT.a) ** 2 + ((z - MOAT.z) / MOAT.b) ** 2 < 1.55 && z > MOAT.end;
/** The ice with the child in it is laid out along its own axis; this is where it begins and which way it runs. */
export const ICE = { x: 573, y: -5, z: -48 };
