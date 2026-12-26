// The rolling engine. A tortilla is a strip with its fillings on top, and rolling it up winds that strip into a swirl,
// so the same pieces can lie flat, roll, and end up as the slice you see at the cut end of a wrap.
// Distances are in units of one turn of the swirl. s runs along the strip (0 is the center of the roll), h is the height above the tortilla.
const TAU = Math.PI * 2, INK = '#160d0a';
export const dice = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const TORTILLA = {flour: ['#f7e4bd', '#d99a4c'], chile: ['#e2683f', '#a83a1e'], spinach: ['#9bb653', '#5f7f2c'], wheat: ['#cf9f66', '#94602c'], tomato: ['#ee8458', '#b8472a'], none: ['#ffffff', '#ffffff']};
const TT = .13, R0 = .2;

/* ---- Pieces, cut out like paper: each draws itself around 0,0, about .3 across ---- */
const poly = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
const ink = (c, fill, w = .034) => { c.fillStyle = fill; c.fill(); if (w) { c.lineWidth = w; c.strokeStyle = INK; c.stroke(); } };
const line = (c, color, w, pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.lineWidth = w; c.strokeStyle = color; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
const lump = (c, r, rx, ry, n = 7, rough = .24) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU + r() * .3, k = 1 - rough * r(); p.push([Math.cos(a) * rx * k, Math.sin(a) * ry * k]); } poly(c, p); };
const oval = (c, rx, ry, x = 0, y = 0, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); };
const strip = (c, r, w, h, bend = .06) => { const n = 5, top = [], low = []; for (let i = 0; i <= n; i++) { const x = (i / n - .5) * w, y = Math.sin(i * 1.7 + r() * 2) * bend; top.push([x, y - h / 2]); low.unshift([x, y + h / 2]); } poly(c, [...top, ...low]); };
const chunk = (fill, mark) => (c, r) => { lump(c, r, .27, .2, 6, .22); ink(c, fill); if (mark) for (const x of [-.09, .05]) line(c, mark, .034, [[x, -.1], [x + .05, .1]]); };
const cube = (fill, top) => (c, r) => { const w = .2 + r() * .04; poly(c, [[-w, -w * .7], [w * .9, -w * .8], [w, w * .7], [-w * .9, w * .8]]); ink(c, fill); poly(c, [[-w, -w * .7], [w * .9, -w * .8], [w * .92, -w * .45], [-w * .97, -w * .35]]); ink(c, top, .02); };
const bean = (fill, glint) => (c, r) => { c.beginPath(); c.moveTo(-.19, .02); c.bezierCurveTo(-.2, -.15, .2, -.15, .19, .03); c.bezierCurveTo(.18, .14, .06, .1, 0, .06); c.bezierCurveTo(-.06, .1, -.18, .14, -.19, .02); ink(c, fill); line(c, glint, .03, [[-.09, -.055], [.03, -.07]]); };
const leaf = (fill, rib, w = .52) => (c, r) => { const n = 9, top = [], low = []; for (let i = 0; i <= n; i++) { const x = (i / n - .5) * w, k = Math.sin(i / n * Math.PI) * .1 + .03; top.push([x, -k - (i % 2) * .055 - r() * .02]); low.unshift([x, k * .7 + ((i + 1) % 2) * .045]); } poly(c, [...top, ...low]); ink(c, fill); line(c, rib, .024, [[-w * .38, .01], [0, -.02], [w * .38, .005]]); };
const sticks = (...colors) => (c, r) => { for (let i = 0; i < 4; i++) { c.save(); c.translate((r() - .5) * .34, (r() - .5) * .2); c.rotate((r() - .5) * 2.4); c.beginPath(); c.rect(-.15, -.028, .3, .056); ink(c, colors[i % colors.length], .02); c.restore(); } };
const grains = (fill, n = 9, rx = .062, ry = .028) => (c, r) => { for (let i = 0; i < n; i++) { oval(c, rx, ry, (r() - .5) * .5, (r() - .5) * .3, r() * 3); ink(c, fill, .013); } };
const dicey = (...colors) => (c, r) => { for (let i = 0; i < 6; i++) { c.save(); c.translate((r() - .5) * .42, (r() - .5) * .26); c.rotate(r() * 3); c.beginPath(); c.rect(-.055, -.05, .11, .1); ink(c, colors[i % colors.length], .02); c.restore(); } };
export const PIECE = {
  chicken: chunk('#f6cf94', '#a35a1f'), steak: chunk('#8a4326', '#3d180c'), tofu: cube('#fffaf0', '#e9b765'), potato: cube('#ffd36b', '#e59a2d'), turkey: (c, r) => { strip(c, r, .56, .15, .07); ink(c, '#f7d9c6'); line(c, '#d69c80', .024, [[-.18, .01], [.16, -.02]]); },
  carnitas: (c, r) => { for (let i = 0; i < 3; i++) { c.save(); c.translate((r() - .5) * .12, (i - 1) * .085); c.rotate((r() - .5) * .5); strip(c, r, .44, .085, .035); ink(c, i % 2 ? '#c97a45' : '#a9572c', .022); c.restore(); } },
  bacon: (c, r) => { strip(c, r, .62, .16, .06); ink(c, '#c43a2a'); line(c, '#ffd9bd', .045, [[-.26, .01], [-.1, -.035], [.08, .03], [.26, -.01]]); },
  blackbean: bean('#2a1714', '#fff'), pinto: bean('#c98e6a', '#fff3e4'), lettuce: leaf('#86c232', '#4b8a1c'), spinach: leaf('#3c8a3a', '#1f5a27', .44),
  redpepper: (c, r) => { strip(c, r, .5, .12, .08); ink(c, '#ea3528'); line(c, '#ff9d8c', .022, [[-.15, -.01], [.12, -.02]]); }, greenpepper: (c, r) => { strip(c, r, .46, .11, .08); ink(c, '#4ea63a'); line(c, '#b9e29a', .02, [[-.14, -.01], [.1, -.02]]); }, onion: (c, r) => { c.beginPath(); c.arc(0, .16, .25, Math.PI * 1.12, Math.PI * 1.88); c.lineWidth = .1; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke(); c.lineWidth = .06; c.strokeStyle = '#d9a6d8'; c.stroke(); },
  pepita: c => { c.beginPath(); c.moveTo(-.15, 0); c.quadraticCurveTo(0, -.12, .15, 0); c.quadraticCurveTo(0, .12, -.15, 0); ink(c, '#9db04a', .026); }, feta: (c, r) => { lump(c, r, .15, .13, 6, .35); ink(c, '#ffffff', .028); }, cheese: sticks('#ffb21f', '#ffd050'),
  cucumber: c => { oval(c, .2, .19); ink(c, '#4d9d3b'); oval(c, .155, .145); ink(c, '#dff0b4', 0); for (let i = 0; i < 5; i++) { oval(c, .03, .016, Math.cos(i * 1.257) * .075, Math.sin(i * 1.257) * .07, i * 1.257); ink(c, '#a9c873', 0); } }, tomato: c => { c.beginPath(); c.arc(0, -.07, .22, .12, Math.PI - .12); c.closePath(); ink(c, '#ee3b2c'); for (const x of [-.08, .02, .1]) { oval(c, .02, .03, x, .02); ink(c, '#ffd27a', 0); } }, olive: c => { oval(c, .14, .13); ink(c, '#2f2233'); oval(c, .055, .05); ink(c, '#f3e2c0', .02); },
  sprouts: (c, r) => { for (let i = 0; i < 4; i++) { const x = (r() - .5) * .3, y = (r() - .5) * .2, a = r() * 3; for (const [col, w] of [[INK, .042], ['#eef6d4', .022]]) line(c, col, w, [[x, y], [x + Math.cos(a) * .1, y + Math.sin(a) * .1], [x + Math.cos(a + .8) * .24, y + Math.sin(a + .8) * .2]]); oval(c, .034, .024, x, y, a); ink(c, '#5aa334', .014); } },
  slaw: sticks('#ffffff', '#ff8f1f', '#7cc142', '#ffffff'), corn: (c, r) => { for (let i = 0; i < 5; i++) { c.save(); c.translate((r() - .5) * .4, (r() - .5) * .24); c.rotate(r() * 6); lump(c, r, .078, .07, 6, .16); ink(c, '#ffcb1f', .022); c.restore(); } }, rice: grains('#fffdf4'), brownrice: grains('#d3a567'), spanishrice: grains('#f79a45'), quinoa: grains('#efdcae', 14, .03, .028), pico: dicey('#ee3b2c', '#ffffff', '#54a83c'),
  mushroom: c => { c.beginPath(); c.moveTo(-.25, .06); c.bezierCurveTo(-.24, -.19, .24, -.19, .25, .06); c.quadraticCurveTo(0, .0, -.25, .06); ink(c, '#8f6142'); for (const x of [-.13, 0, .13]) line(c, '#4b2c1a', .018, [[x * .8, -.06], [x, .025]]); }, snowpea: c => { c.beginPath(); c.moveTo(-.29, .02); c.quadraticCurveTo(0, -.2, .29, .02); c.quadraticCurveTo(0, .1, -.29, .02); ink(c, '#63b544'); for (const x of [-.12, 0, .12]) { oval(c, .034, .034, x, -.03); ink(c, '#8fd36b', .012); } }, carrot: sticks('#ff8f1f', '#ffab4d'), babycorn: c => { oval(c, .24, .075); ink(c, '#ffdf6b'); for (const x of [-.12, -.03, .06, .15]) line(c, '#d99f22', .016, [[x, -.05], [x, .05]]); },
  peanut: c => { c.beginPath(); c.moveTo(-.03, -.055); c.bezierCurveTo(-.24, -.14, -.24, .14, -.03, .055); c.bezierCurveTo(.0, .045, .0, .045, .03, .055); c.bezierCurveTo(.23, .14, .23, -.14, .03, -.055); c.closePath(); ink(c, '#dfa55c', .028); }, noodles: (c, r) => { for (let i = 0; i < 3; i++) { const y = (i - 1) * .08, p = Array.from({length: 7}, (_, k) => [(k / 6 - .5) * .46, y + (k % 2 ? .05 : -.05) + r() * .02]); line(c, INK, .058, p); line(c, '#ffc864', .032, p); } }, egg: (c, r) => { lump(c, r, .24, .15, 7, .2); ink(c, '#ffd84d'); }, chorizo: chunk('#cf4322', '#8a2411')
};
// Things that spread rather than sit
export const SPREAD = {caesar: '#fbeec9', yogurt: '#ffffff', hummus: '#e6c284', mash: '#fff1c4', bbq: '#8f2f17', peanutsauce: '#c9853f', beanspread: '#4a2a22', guac: '#a9cc3d', tomatillo: '#8fae34', ranch: '#fdfaf0', pesto: '#5d9b32', garlic: '#e9c77b', teriyaki: '#a4551f', mustard: '#f0a03c', tomatosauce: '#e5552b', sour: '#ffffff', mild: '#e8402c', medium: '#ffc02a', hot: '#6fae2e'};

/* ---- Winding ---- */
// The swirl, turn by turn. Every layer is one unit thick until the last turn, where the filling runs out and the tortilla closes the roll.
const STEP = 90, smooth = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const winding = turns => {
  const n = Math.round(turns * STEP), d = TAU / STEP, R = [], T = [], S = [0];
  for (let i = 0; i <= n; i++) { T[i] = 1 - (1 - TT) * smooth((i - (n - STEP)) / STEP); R[i] = i < STEP ? R0 + i / STEP : R[i - STEP] + T[i]; if (i) S[i] = S[i - 1] + (R[i] + R[i - 1]) / 2 * d; }
  const length = S[n], find = s => { let a = 0, b = n; while (b - a > 1) { const m = a + b >> 1; if (S[m] > s) b = m; else a = m; } const k = Math.min(1, Math.max(0, (s - S[a]) / (S[b] - S[a]))); return [a, b, k]; };
  // Radius, angle and thickness of the roll at a point along the strip
  const look = s => { const [a, b, k] = find(s), mix = q => q[a] + (q[b] - q[a]) * k; return {r: mix(R), a: (a + k) * d, t: mix(T)}; };
  return {length, look, radius: Math.max(...R.slice(-STEP)) + TT};
};

/* ---- What goes where along the strip ---- */
// One ingredient scattered along the strip at its own height
export const scatter = (k, w, {n, lane, row = 0, seed = 1}) => { const r = dice(seed * 7919 + 13), end = w.length - 1.3, out = []; for (let i = 0; i < n; i++) { const s = .1 + (i + .5 + (r() - .5) * .8) / n * end, t = w.look(s).t; if (t > .42) out.push({k, s, t, h: lane + (r() - .5) * .22, a: (r() - .5) * 1.5, z: (1 + r() * .3) * Math.min(1, t * 1.1), seed: r() * 1e6 | 0, row}); } return out; };
export const stack = pieces => pieces.sort((a, b) => a.row + (a.seed % 100) / 60 - b.row - (b.seed % 100) / 60);
// list: [[piece or spread, how much]…], from the tortilla up
export const fill = (list, w, seed = 1) => {
  const solid = list.filter(([k]) => PIECE[k]);
  return {w, spreads: list.filter(([k]) => SPREAD[k]).map(([k]) => k), pieces: stack(solid.flatMap(([k, much = 1], row) => scatter(k, w, {n: Math.max(2, Math.round(w.length * 7 / (solid.length + 1.5) * much)), lane: solid.length < 2 ? .42 : .19 + row / (solid.length - 1) * .46, row, seed: seed * 31 + row})))};
};
// Where a point of the strip is once `open` of it (0 to 1) lies flat. The flat part runs left to right along y = 0, and the roll sits at its right end.
export const spot = (w, open, s, h) => { const S = w.length * (1 - open), p = w.look(s), y = h > 0 ? h * (p.t - TT) / (1 - TT) : h; if (s > S) return [w.length - s, -y, 0]; const q = w.look(S), a = q.a - p.a, k = p.r - y; return [w.length - S + k * Math.sin(a), -q.r + k * Math.cos(a), -a]; };

// No tortilla: the same fillings heaped in a bowl
export const BOWL = 2.7; const inBowl = (w, s, h) => { const q = s / w.length * 2 - 1, top = .25 + 1.75 * (1 - q * q); return [w.length * .5 + q * BOWL * .9, -BOWL + .72 - top * h * 1.25, q * .5]; };
export const draw = (c, {spreads, pieces, w}, {open = 0, kind = 'flour', drop = null, bare = 0} = {}) => {
  const {length} = w, S = length * (1 - open), under = pieces.some(p => p.k === 'lettuce' || p.k === 'spinach') ? '#4f8420' : '#5b2c18', at = bare ? (s, h) => { const a = spot(w, open, s, h), b = inBowl(w, s, Math.max(0, h)); return a.map((v, i) => v + (b[i] - v) * bare); } : (s, h) => spot(w, open, s, h), steps = Math.ceil(length * 9), [skin, toast] = TORTILLA[kind], ss = Array.from({length: steps + 1}, (_, i) => i / steps * length);
  const band = (lo, hi, from = 0) => { c.beginPath(); ss.forEach((s, i) => { const [x, y] = at(s, typeof lo === 'function' ? lo(s) : lo); i ? c.lineTo(x, y) : c.moveTo(x, y); }); for (let i = steps; i >= from; i--) { const [x, y] = at(ss[i], typeof hi === 'function' ? hi(ss[i]) : hi); c.lineTo(x, y); } c.closePath(); };
  // What shows between the pieces once it's rolled
  const full = drop?.full ? drop.full() : 1; if (S > .3 && pieces.length && !bare && full > .02) { c.save(); c.globalAlpha *= full; band(0, s => s > S ? 0 : Math.min(.96, w.look(s).r - .01)); c.fillStyle = under; c.fill(); c.restore(); }
  // Spreads go on first, one over another, with a loose upper edge
  spreads.forEach((k, i) => { const lift = drop ? drop.spread(k) : 1; if (lift < .02) return; const top = (.3 - i * .1) * lift, wave = s => Math.max(.02, top + .045 * Math.sin(s * 3.1 + i * 2) + .03 * Math.sin(s * 7.3 + i)) * Math.min(1, (length - s) / 1.2); band(-.02, wave); c.fillStyle = SPREAD[k]; c.fill(); c.lineWidth = .026; c.strokeStyle = INK; c.stroke(); });
  for (const p of pieces) { const t = drop ? drop.of(p) : 1; if (t <= 0) continue; const [x, y, a] = at(p.s, p.h); c.save(); c.translate(x, y - (1 - t) * 6); c.rotate(a + p.a + (1 - t) * 3); c.scale(p.z, p.z); PIECE[p.k](c, dice(p.seed)); c.restore(); }
  if (bare > .02) { const x = w.length * .5, y = -BOWL - .25; c.save(); c.globalAlpha = Math.min(1, bare * 1.6); c.beginPath(); c.moveTo(x - BOWL * 1.0, y + .75); c.bezierCurveTo(x - BOWL * .92, y + BOWL * 1.16, x + BOWL * .92, y + BOWL * 1.16, x + BOWL, y + .75); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.lineWidth = .075; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); c.beginPath(); c.moveTo(x - BOWL * .955, y + 1.18); c.quadraticCurveTo(x, y + 1.5, x + BOWL * .955, y + 1.18); c.lineWidth = .2; c.strokeStyle = '#e51b27'; c.stroke(); c.restore(); }
  if (bare < 1) { c.save(); c.globalAlpha = 1 - bare; band(-TT, 0); c.fillStyle = skin; c.fill(); c.lineJoin = 'round'; c.lineWidth = .05; c.strokeStyle = INK; c.stroke();
    for (let i = 0, r = dice(5); i < length * 1.6; i++) { const [x, y, a] = at(r() * length, -TT / 2); c.save(); c.translate(x, y); c.rotate(a); oval(c, .05 + r() * .06, .026); c.fillStyle = toast; c.fill(); c.restore(); } c.restore(); }
};

export const icon = (canvas, k, px = 40) => { const d = Math.min(2, devicePixelRatio || 1); canvas.width = canvas.height = px * d; canvas.style.width = canvas.style.height = px + 'px'; const c = canvas.getContext('2d'); c.translate(px * d / 2, px * d / 2); c.scale(px * d * 1.45, px * d * 1.45); if (PIECE[k]) { c.rotate(-.3); PIECE[k](c, dice(k.length * 97 + 3)); } else { c.beginPath(); c.moveTo(-.27, .02); c.bezierCurveTo(-.26, -.2, -.05, -.12, .03, -.17); c.bezierCurveTo(.2, -.24, .32, -.05, .25, .07); c.bezierCurveTo(.2, .2, .02, .11, -.07, .16); c.bezierCurveTo(-.2, .2, -.29, .13, -.27, .02); ink(c, SPREAD[k]); } };
