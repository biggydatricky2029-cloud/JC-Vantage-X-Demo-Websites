// Where things stand under the tree. y is up, the tree is at 0, and one unit is about nine feet.
const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
export const SUN = norm([-.46, .80, -.30]);
export const TRAILER = {x: -1.36, z: .86, turn: .38, w: 1.96, h: .76, d: .82, up: .15};
// Just outside the trailer's window, where its light lands
export const HATCH = [-1.36 + .09 * Math.cos(.38) + .62 * Math.sin(.38), .52, .86 - .09 * Math.sin(.38) + .62 * Math.cos(.38)];
export const POLES = [[-2.50, 1.42, 1.18], [2.32, 1.34, 1.02]];
const rope = (a, b, n, sag) => Array.from({length: n}, (_, i) => { const t = (i + .5) / n; return a.map((v, k) => v + (b[k] - v) * t - (k === 1 ? sag * 4 * t * (1 - t) : 0)); });
export const ROPES = [[POLES[0], [-.30, 1.62, .34], 8, .24], [[.26, 1.60, .36], POLES[1], 7, .24]];
export const BULBS = ROPES.flatMap(r => rope(...r));
export const line = ([a, b, , sag], n = 26) => Array.from({length: n + 1}, (_, i) => { const t = i / n; return a.map((v, k) => v + (b[k] - v) * t - (k === 1 ? sag * 4 * t * (1 - t) : 0)); });
