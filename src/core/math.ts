export const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** How far to go towards a goal in dt, whatever the frame rate. */
export const damp = (from: number, to: number, k: number, dt: number) => to + (from - to) * Math.exp(-k * dt);
