// The mulberry leaf. One tree grows three kinds: plain hearts, mittens and three-lobed ones. The same outline makes the leaves on the 3D tree and the frames around the food.
const bez = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
// One side of the leaf, from the notch at the top, where the stem goes, round to the tip. x is 0 to .5, y is 0 to 1.
const side = (lobed, teeth, deep, n = 150) => { const P = []; for (let i = 0; i <= n; i++) { const k = i / n, p = k < .42 ? bez([0, .070], [.08, -.010], [.350, -.050], [.462, .200], k / .42) : bez([.462, .200], [.575, .465], [.330, .800], [0, 1], (k - .42) / .58); if (lobed) { const d = (k - .60) / .075, e = (k - .47) / .09; p[0] *= 1 - .50 * Math.exp(-d * d) + .07 * Math.exp(-e * e); } P.push([...p, k]); }
  return P.map(([x, y, k], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s = (k * teeth) % 1, h = teeth && k > .06 && k < .985 ? deep * (s - .35) * Math.min(1, (1 - k) * 9) : 0; return [x + (b[1] - a[1]) / l * h, y - (b[0] - a[0]) / l * h]; }); };
// kind: 0 heart, 1 mitten, 2 three lobes. Points go all the way round, x from -.5 to .5.
// fine is how many points each side gets
export const outline = (kind = 0, teeth = 15, deep = .026, fine = 150) => [...side(kind > 0, teeth, deep, fine), ...side(kind > 1, teeth, deep, fine).reverse().map(([x, y]) => [-x, y])];
export const path = (kind, w = 100, h = 100, teeth, deep, fine) => 'M' + outline(kind, teeth, deep, fine).map(([x, y]) => `${((x + .5) * w).toFixed(1)} ${(y * h).toFixed(1)}`).join('L') + 'Z';
// Veins as pairs of curves, on the same square
export const veins = (n = 6) => Array.from({length: n}, (_, i) => { const y = .13 + i * .125, r = .43 * Math.sin(Math.PI * (.30 + i * .115)) ** .8; return [-1, 1].map(s => [[0, y], [s * r * .5, y + .035], [s * r, y - .055 + i * .016]]); }).flat();
