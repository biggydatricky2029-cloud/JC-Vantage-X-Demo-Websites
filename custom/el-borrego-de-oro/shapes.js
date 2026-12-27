// What gets sewn: the golden ram and the flowers he stands in. He's drawn on a board 1000 wide and 880 tall.
import {seeded, round, GOLD, PALE, BRONZE, COPPER, INK, IVORY, ROSE, RED, ORANGE, SUN, LEAF, LIME, TEAL, BLUE, LILAC} from './thread.js';
const poly = P => round(P, 8);
export const garland = (T, y, from, to, big = 1) => {
  const L = round([[from, y + 18], [from + (to - from) * .25, y - 6], [from + (to - from) * .5, y + 14], [from + (to - from) * .75, y - 8], [to, y + 16]], 26, false), at = u => L[Math.round(u * (L.length - 1))]; const deep = T.list.at(-1)?.layer ?? 0; T.layer(deep + 1); T.lay(L, LEAF, 2.2); T.lay(L.map(([a, b]) => [a, b + 3.6]), LEAF, 2);
  const S = 1.35; for (const [u, a, l0, f0] of [[.02, 2.7, 50, 15], [.06, -.9, 52, 15], [.135, .7, 52, 15], [.21, -1, 58, 17], [.275, .9, 56, 16], [.33, -2.1, 54, 16], [.40, -.7, 54, 15], [.43, 1.1, 50, 15], [.565, -.9, 58, 17], [.60, .8, 54, 15], [.665, -2.2, 54, 16], [.735, .75, 56, 16], [.80, -.9, 56, 16], [.87, 1, 52, 15], [.93, -.8, 50, 15], [.985, .5, 50, 15]]) { const [x, q] = at(u), l = l0 * S * big; T.leaf(x, q, x + Math.cos(a) * l, q + Math.sin(a) * l, f0 * S * big, LEAF, LIME); }
  T.layer(deep + 2);
  for (const [u, dy, r, n, c, c2, m, t] of [[.10, 4, 56, 8, ROSE, RED, SUN, .2], [.245, 2, 39, 6, ORANGE, SUN, ROSE, 0], [.355, 12, 35, 6, TEAL, BLUE, SUN, .3], [.49, 2, 66, 9, RED, ORANGE, SUN, .1], [.63, 8, 37, 6, LILAC, ROSE, SUN, .5], [.77, 2, 55, 8, ORANGE, RED, SUN, .3], [.895, 6, 39, 6, ROSE, LILAC, SUN, .2]]) { const [x, q] = at(u); T.flower(x, q + dy, r * big, n, c, c2, m, t); }
};
// fat: how much thicker the thread gets when he's drawn small, because thin thread shimmers
export const ram = (T, {head = false, fat = 1} = {}) => {
  const R = seeded(23), inside = (x, y) => ((x - 590) / 262) ** 2 + ((y - 392) / 166) ** 2 < 1 || ((x - 372) / 116) ** 2 + ((y - 352) / 150) ** 2 < 1;
  const leg = (P, far) => { T.fill(poly(P), 3, far ? BRONZE : PALE, {gap: 2.1 * fat, w: 1.5 * fat}); };
  // The far legs, then the near ones, then their hooves
  if (!head) {
  T.layer(0); leg([[446, 500], [506, 500], [498, 590], [489, 690], [494, 722], [452, 722], [456, 690], [450, 596]], true); leg([[640, 510], [706, 505], [694, 600], [688, 690], [694, 722], [650, 722], [654, 690], [648, 600]], true);
  T.layer(1); leg([[362, 470], [440, 470], [430, 570], [413, 620], [412, 690], [419, 722], [372, 722], [378, 690], [374, 618], [364, 556]]); leg([[706, 450], [816, 420], [820, 520], [794, 586], [770, 618], [776, 690], [785, 722], [738, 722], [742, 690], [728, 620], [718, 560]]);
  for (const [x, f] of [[395, 0], [473, 1], [672, 1], [761, 0]]) T.fill(poly([[x - 25, 716], [x + 24, 716], [x + 28, 742], [x + 25, 758], [x - 27, 758], [x - 29, 740]]), 84, f ? BRONZE : COPPER, {gap: 2.1, w: 1.5});
  // The coat: a dark gold ground, and as many curls as will fit
  T.layer(2); const body = []; for (let a = 0; a < 6.283; a += .05) body.push([590 + Math.cos(a) * 262, 392 + Math.sin(a) * 166]); T.fill(body, 24, BRONZE, {gap: 2.6, w: 1.9}); const chest = []; for (let a = 0; a < 6.283; a += .08) chest.push([372 + Math.cos(a) * 112, 352 + Math.sin(a) * 146]); T.fill(chest, 60, BRONZE, {gap: 2.6, w: 1.9});
  const C = [[868, 318, 30], [892, 356, 21]]; for (const [r, tries] of [[52, 260], [43, 500], [34, 1000], [26, 2600], [19, 6000], [13, 12000], [9, 16000]]) for (let i = 0; i < tries; i++) { const x = 236 + R() * 640, y = 190 + R() * 390, q = r * (.94 + R() * .12); if (inside(x, y) && C.every(([a, b, s]) => Math.hypot(a - x, b - y) > (s + q) * .93)) C.push([x, y, q]); }
  T.layer(3); C.sort((a, b) => a[0] - b[0]).forEach(([x, y, r]) => T.curl(x, y, r, R() < .22 ? PALE : GOLD, {gap: 4.5 * fat, w: 2.45 * fat, way: R() < .5 ? 1 : -1, from: R() * 6.28}));
  }
  // His ear, his face, the curls on his forehead
  T.layer(4); T.leaf(322, 322, 402, 414, 25, PALE, PALE); T.leaf(334, 336, 388, 398, 9, ROSE, ROSE);
  T.layer(5); T.fill(poly([[268, 172], [226, 194], [190, 246], [154, 306], [128, 346], [117, 374], [126, 398], [150, 411], [180, 406], [208, 390], [244, 376], [282, 350], [312, 306], [320, 250], [304, 196]]), 42, PALE, {gap: 2 * fat, w: 1.5 * fat, bow: 2});
  T.layer(6); T.fill(poly([[200, 262], [214, 249], [234, 250], [243, 262], [230, 273], [212, 273]]), 42, IVORY, {gap: 1.8, w: 1.4}); T.lay(round([[196, 263], [213, 246], [236, 247], [248, 262]], 8, false), INK, 2.6);
  T.layer(7); T.curl(222, 261, 9.500, INK, {gap: 2.2, w: 2}); T.lay(round([[132, 366], [141, 361], [147, 367]], 6, false), INK, 2.6); T.lay(round([[124, 391], [146, 393], [168, 387], [186, 372]], 8, false), INK, 2);
  T.layer(8); T.stitch(217, 257, 221, 255, IVORY, 1.8); for (const [x, y, r, w] of [[246, 184, 25, 1], [280, 164, 27, -1], [314, 160, 23, 1], [224, 212, 17, -1]]) T.curl(x, y, r, GOLD, {way: w, gap: 4.5 * fat, w: 2.45 * fat});
  // The horn. Each turn sits just inside the last one.
  const N = 2.15, half = u => 28 * (1 - u) ** .92 + 2.4, X = 350, Y = 252, rad = u => u <= 1 / N ? 99 - (half(0) + half(1 / N) + 2) * u * N : rad(u - 1 / N) - half(u - 1 / N) - half(u) - 1.500, path = []; for (let u = 0; u <= 1.0001; u += .004) { const a = -2.35 + u * N * 6.2832; path.push([X + Math.cos(a) * rad(u) * 1.03, Y + Math.sin(a) * rad(u)]); }
  T.layer(9); T.tube(path, half, u => (u * 46 % 1) < .2 ? BRONZE : COPPER, {gap: 1.9 * fat, w: 1.55 * fat, bow: .3});
};
// A small one, for counting. Board: 260 by 210.
export const lamb = T => {
  T.layer(0); for (const [x, c] of [[104, BRONZE], [178, BRONZE]]) T.fill(poly([[x, 130], [x + 17, 130], [x + 14, 190], [x + 2, 190]]), 4, c, {gap: 2, w: 1.4}); T.layer(1); for (const x of [82, 196]) T.fill(poly([[x, 126], [x + 19, 126], [x + 15, 196], [x + 3, 196]]), 4, PALE, {gap: 2, w: 1.4});
  T.layer(2); const B = []; for (let a = 0; a < 6.283; a += .1) B.push([146 + Math.cos(a) * 82, 98 + Math.sin(a) * 47]); T.fill(B, 24, BRONZE, {gap: 2.3, w: 1.7});
  T.layer(3); [[84, 84, 22], [92, 122, 21], [122, 62, 21], [127, 101, 23], [134, 137, 18], [162, 56, 20], [169, 94, 22], [170, 132, 19], [199, 72, 21], [208, 112, 22], [232, 88, 13], [101, 58, 11], [146, 78, 8], [150, 118, 8], [189, 146, 9], [110, 146, 9], [187, 110, 6], [186, 53, 7]].forEach(([x, y, r], i) => T.curl(x, y, r, i % 5 === 2 ? PALE : GOLD, {gap: 4, w: 2.1, way: i % 2 ? 1 : -1, from: i * 1.7}));
  T.layer(4); T.leaf(70, 70, 92, 92, 9, PALE, PALE); T.layer(5); T.fill(poly([[62, 44], [44, 56], [28, 76], [20, 92], [26, 101], [42, 101], [62, 90], [76, 70], [76, 52]]), 42, PALE, {gap: 1.9, w: 1.4}); T.layer(6); T.curl(47, 69, 3.6, INK, {gap: 1.5, w: 1.3}); T.curl(68, 43, 12, GOLD, {gap: 3.4, w: 1.8}); T.curl(52, 46, 8, GOLD, {gap: 3.4, w: 1.8, way: -1});
};
// The fence they jump. Board: 200 by 190.
export const fence = T => { T.layer(0); for (const y of [74, 126]) T.fill([[6, y], [194, y - 4], [194, y + 13], [6, y + 17]], 80, BRONZE, {gap: 2, w: 1.5}); T.layer(1); for (const x of [26, 86, 146]) T.fill([[x, 40], [x + 14, 20], [x + 28, 40], [x + 28, 182], [x, 182]], 8, x === 86 ? GOLD : PALE, {gap: 2, w: 1.5}); };
