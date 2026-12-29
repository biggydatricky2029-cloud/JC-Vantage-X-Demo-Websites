// The three pictures on the home page, drawn in code. Each is 2400 wide and 500 high, lined up along its bottom edge, with everything
// worth seeing near the middle: a narrow half shows the middle, a wide banner shows all of it. They carry on to -430 on the left,
// because a banner pushes them over to leave room for the words.
const C = {coral: '#ff5d73', rose: '#ec4762', sun: '#ffc933', cream: '#ffe9e0', violet: '#5b2be0', lilac: '#7a50f0', dusk: '#3a1799', ink: '#17122b', snow: '#f5f1ff'};
const seeded = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647, n = x => +x.toFixed(1);
const box = (x, y, w, h, fill, r) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"/>`, shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more}/>`, dot = (x, y, r, fill) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"/>`;
const wrap = (name, art) => `<svg class="art ${name}" viewBox="0 0 2400 500" preserveAspectRatio="xMidYMax slice" focusable="false">${art}</svg>`;

/* ---- Austin at sundown: downtown behind the Congress Avenue Bridge ---- */
export const austin = () => {
  const r = seeded(77), out = [], GROUND = 350;
  out.push(dot(1210, 196, 172, C.sun));
  // The rest of downtown, far off
  let far = ''; for (let x = -430; x < 2400;) { const w = 34 + r() * 54, mid = 1 - Math.min(1, Math.abs(x - 1200) / 1100), h = 34 + r() * 62 + mid * 74; far += `M${n(x)},${GROUND}v${n(-h)}h${n(w)}v${n(h)}z`; x += w + (r() < .3 ? 8 + r() * 26 : 0); } out.push(shape(far, C.rose));
  // Lit windows, a few of them dark
  const lights = (x, y, w, h, cols, rows, fill = C.sun, keep = .62) => { let d = ''; const gx = w / cols, gy = h / rows; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (r() < keep) d += `M${n(x + gx * (i + .24))},${n(y + gy * (j + .2))}h${n(gx * .52)}v${n(gy * .5)}h${n(-gx * .52)}z`; return shape(d, fill); };
  // The University's tower, its top lit orange
  out.push(box(828, 306, 116, 44, C.violet), box(846, 292, 80, 16, C.violet), box(866, 184, 40, 112, C.violet), lights(870, 190, 32, 100, 3, 9), box(860, 158, 52, 28, '#ff8a3d'), shape('M864,158 L886,122 L908,158 z', '#ff8a3d'), box(884, 106, 4, 20, '#ff8a3d'), dot(886, 172, 9, C.cream), shape('M886,166v6h5', 'none', ` stroke="${C.ink}" stroke-width="2"`));
  // Two plain towers
  out.push(box(980, 236, 56, 114, C.dusk), lights(985, 242, 46, 100, 4, 8, C.coral, .5), shape('M1218,350 V128 C1218,96 1270,82 1276,82 V350 z', C.violet), shape('M1247,350 V96 C1262,86 1272,82 1276,82 V350 z', C.lilac), lights(1222, 140, 50, 200, 4, 17, C.sun, .4));
  // The tower with the folded glass crown
  out.push(shape('M1304,350 V196 L1316,170 V146 L1334,112 L1352,146 L1370,112 L1388,146 V170 L1400,196 V350 z', C.violet), shape('M1352,350 V146 L1370,112 L1388,146 V170 L1400,196 V350 z', C.lilac), shape('M1334,112 L1352,146 L1370,112 L1352,176 z', C.cream), lights(1310, 204, 84, 140, 7, 11, C.sun, .5));
  // The one that looks like a game of stacked blocks
  out.push(box(1446, 288, 88, 62, C.dusk), box(1458, 226, 88, 62, C.violet), box(1440, 160, 88, 66, C.dusk), box(1454, 98, 72, 62, C.violet), box(1454, 90, 72, 8, C.sun), lights(1450, 292, 80, 54, 6, 4, C.coral, .5), lights(1462, 230, 80, 54, 6, 4), lights(1444, 165, 80, 56, 6, 4, C.coral, .5), lights(1458, 103, 64, 52, 5, 4));
  // The Capitol, in pink granite, in front of the sun
  let cols = ''; for (let i = 0; i < 7; i++) cols += `M${1074 + i * 9},208v40h3v-40z`; for (let i = 0; i < 9; i++) cols += `M${972 + i * 10},306v34h4v-34zM${1134 + i * 10},306v34h4v-34z`;
  out.push(box(958, 296, 276, 54, C.cream), box(952, 290, 288, 8, C.cream), box(1052, 274, 88, 76, C.cream), shape('M1046,276 L1096,250 L1146,276 z', C.cream), box(1064, 246, 64, 8, C.cream), box(1068, 206, 56, 44, C.cream), box(1062, 200, 68, 8, C.cream), shape('M1066,200 C1066,142 1126,142 1126,200 z', C.cream), box(1089, 138, 14, 18, C.cream), shape('M1087,139 C1087,128 1105,128 1105,139 z', C.cream), box(1095, 116, 2.4, 14, C.cream), dot(1096, 116, 3, C.cream), shape(cols, '#f5b3ab'), shape('M1084,200 C1086,166 1092,154 1096,153 C1100,154 1106,166 1108,200', 'none', ' stroke="#f5b3ab" stroke-width="2.500"'), box(1090, 318, 12, 32, '#c23a55', 6), shape('M1058,276 L1096,257 L1134,276 z', '#f5b3ab'));
  // Trees along the lake
  let trees = ''; for (let x = -430; x < 2430; x += 13 + r() * 14) { const near = x > 940 && x < 1250, q = near ? 5 + r() * 5 : 11 + r() * 15; trees += dot(x, GROUND + 2 - q * .35, q, C.dusk); } out.push(trees);
  // The lake, then the bridge over it
  out.push(box(-430, 414, 2830, 86, C.dusk)); let shine = ''; for (let i = 0; i < 176; i++) { const x = r() * 2830 - 430, y = 424 + r() * 72, near = Math.abs(x - 1210) < 170; shine += box(x, y, (near ? 34 : 16) + r() * 40, 3, near ? C.sun : r() < .5 ? C.coral : C.violet, 1.5); } out.push(shine);
  let bridge = `M-430,${GROUND}h2830v30h-2830z`; for (let x = -512; x < 2400; x += 236) bridge += `M${x - 13},${GROUND}h26v128h-26zM${x},${GROUND + 28}h236v98c0,-96 -210,-96 -236,0z`; out.push(shape(bridge, C.ink), box(-430, GROUND + 9, 2830, 3, C.coral), box(-430, 478, 2830, 22, C.dusk)); let near = ''; for (let i = 0; i < 54; i++) near += box(r() * 2830 - 430, 483 + r() * 12, 20 + r() * 46, 3, r() < .4 ? C.coral : C.violet, 1.5); out.push(near);
  return wrap('atx', out.join(''));
};

/* ---- Aspen in the first snow: the Maroon Bells, and aspens still in yellow ---- */
export const aspen = () => {
  const r = seeded(41), out = [];
  out.push(dot(1222, 196, 170, C.coral));
  // A ridge: points along the top, with snow on every summit
  const ridge = (pts, light, dark, cap) => { let lit = '', shade = '', snow = ''; pts.forEach(([x, y, l, w]) => { lit += `M${x},${y}L${x - l},440H${x}z`; shade += `M${x},${y}L${x + w},440H${x}z`; const h = (440 - y) * cap, a = l * cap, b = w * cap; snow += `M${x},${y}L${n(x - a)},${n(y + h)}L${n(x - a * .55)},${n(y + h * .74)}L${n(x - a * .22)},${n(y + h * 1.12)}L${n(x + b * .12)},${n(y + h * .8)}L${n(x + b * .5)},${n(y + h * 1.18)}L${n(x + b * .72)},${n(y + h * .86)}L${n(x + b)},${n(y + h)}z`; }); return shape(lit, light) + shape(shade, dark) + shape(snow, '#fff'); };
  out.push(ridge([[-330, 214, 220, 210], [-130, 240, 190, 200], [90, 232, 210, 190], [330, 196, 230, 240], [560, 240, 190, 170], [770, 206, 200, 210], [1660, 214, 200, 190], [1880, 184, 230, 230], [2110, 236, 190, 180], [2330, 206, 210, 190]], '#8a66f3', '#6a3fe6', .3));
  // The two Bells, with their tilted bands of snow
  const bell = (id, x, y, l, w, steps) => {
    const H = 440, face = `M${x},${y}L${x - l},${H}H${x + w}z`; let bands = ''; for (let i = 0; i < steps; i++) { const t = .15 + i / steps * .86, yy = y + (H - y) * t, wide = 6.5 - i * .32; let top = '', low = ''; for (let k = 0; k <= 22; k++) { const xx = x - l + (l + w) * k / 22, j = yy + (k - 11) * 2.1 + (r() - .5) * 9; top += `${k ? 'L' : 'M'}${n(xx)},${n(j)}`; low = `L${n(xx)},${n(j + wide * (.5 + r()))}` + low; } bands += top + low + 'z'; }
    return `<clipPath id="${id}"><path d="${face}"/></clipPath>` + shape(`M${x},${y}L${x - l},${H}H${n(x - l * .1)}L${n(x + w * .1)},${n(y + (H - y) * .42)}z`, '#a98cff') + shape(`M${x},${y}L${n(x + w * .1)},${n(y + (H - y) * .42)}L${n(x - l * .1)},${H}H${x + w}z`, '#3c1a96') + `<g clip-path="url(#${id})">${shape(bands, '#fff')}${shape(`M${x},${y - 4}L${x - l * .2},${n(y + (H - y) * .2)}L${n(x - l * .1)},${n(y + (H - y) * .15)}L${n(x - l * .02)},${n(y + (H - y) * .25)}L${n(x + w * .07)},${n(y + (H - y) * .16)}L${n(x + w * .15)},${n(y + (H - y) * .23)}L${n(x + w * .24)},${n(y + (H - y) * .2)}z`, '#fff')}</g>`;
  };
  out.push(bell('bell-b', 1366, 100, 236, 262, 10), bell('bell-a', 1096, 54, 262, 250, 11));
  // Woods below them
  const firs = (from, to, y, size, fill, gap) => { let d = ''; for (let x = from; x < to; x += gap * (.6 + r() * .8)) { const h = size * (.65 + r() * .7), w = h * .42, base = y(x) + 8; for (let k = 0; k < 3; k++) { const a = base - h + h * .27 * k, b = a + h * .46, q = w * (.45 + k * .27); d += `M${n(x)},${n(a)}l${n(q)},${n(b - a)}h${n(-2 * q)}z`; } d += `M${n(x - 2)},${n(base - 10)}h4v14h-4z`; } return shape(d, fill); };
  const hill = (a, b, c) => x => a + Math.sin(x / b) * c + Math.sin(x / (b * .37)) * c * .3, back = hill(384, 330, 16), front = hill(424, 420, 20), land = (f, fill) => { let d = 'M-440,500'; for (let x = -440; x <= 2400; x += 40) d += `L${x},${n(f(x))}`; return shape(d + 'L2400,500z', fill); };
  out.push(firs(-430, 2400, back, 74, '#2a1273', 17), land(back, '#d8ccfb'), firs(-430, 2400, x => back(x) + 14, 46, '#3c1a96', 58));
  // Aspens: white bark, dark eyes, yellow leaves. Four trees, planted again and again. Every leaf is a dot of thread.
  const tree = k => { const h = 220, w = 8, lean = [7, -6, 4, -9][k], leaf = {}; for (let i = 0; i < 150; i++) { const a = r() * 6.283, q = Math.sqrt(r()), x = lean + Math.cos(a) * q * h * (.17 + .05 * r()), y = -h * .7 + Math.sin(a) * q * h * .31, key = `${i < 60 ? '#f5a623' : r() < .72 ? '#ffc933' : '#ffe08a'} ${[9, 12, 15][r() * 3 | 0]}`; leaf[key] = (leaf[key] ?? '') + `M${n(x)},${n(y)}h.1`; } let eyes = ''; for (let i = 0; i < 8; i++) eyes += `M${n(-w * .5 + lean * i * .08)},${n(-h * (.05 + i * .075))}h${n(w * (.5 + r() * .5))}v2.600h${n(-w * .6)}z`; return `<g id="aspen-${k}">${shape(`M${-w / 2},0L${lean - 2},${-h * .94}h4L${w / 2},0z`, '#fff')}${shape(eyes, C.ink)}${Object.entries(leaf).sort(([a], [b]) => (b[1] === 'f' && b[2] === '5') - (a[1] === 'f' && a[2] === '5')).map(([key, d]) => { const [color, size] = key.split(' '); return `<path d="${d}" stroke="${color}" stroke-width="${size}" stroke-linecap="round"/>`; }).join('')}</g>`; };
  const grove = `<defs>${[0, 1, 2, 3].map(tree).join('')}</defs>` + [[796, 1], [838, .82], [874, 1.06], [1524, .86], [1560, 1.1], [1604, .84], [1646, 1], [292, 1], [344, .86], [392, 1.08], [-214, .96], [-162, 1.08], [2006, .96], [2058, .84], [2110, 1.1]].map(([x, s], i) => `<use href="#aspen-${(i * 3 + 1) % 4}" transform="translate(${x} ${n(front(x) + 6)}) scale(${s})"/>`).join('');
  out.push(grove, land(front, C.snow), firs(1290, 1480, x => front(x) + 16, 52, '#2a1273', 46));
  // Somebody's been down already
  out.push(shape('M1010,424 C1080,446 950,458 1040,474 C1110,486 1000,494 1040,504', 'none', ' stroke="#c6b7f2" stroke-width="3"'), shape('M1020,423 C1090,445 960,457 1050,473 C1120,485 1010,493 1050,503', 'none', ' stroke="#c6b7f2" stroke-width="3"'));
  return wrap('ase', out.join(''));
};

/* ---- Real estate: a street on a hillside at the end of the day, with somebody home in every house ---- */
export const estate = () => {
  const r = seeded(58), out = [], G = 418, L = {grass: '#0f9a6e', deep: '#0b7655', dark: '#075440', leaf: '#0a6449', pale: '#c9f5de'};
  out.push(dot(1206, 190, 170, '#ffe58a'));
  const hill = (a, b, c) => x => a + Math.sin(x / b) * c + Math.sin(x / (b * .41)) * c * .35, land = (f, fill) => { let d = 'M-440,500'; for (let x = -440; x <= 2400; x += 40) d += `L${x},${n(f(x))}`; return shape(d + 'L2400,500z', fill); }, back = hill(300, 360, 26), mid = hill(352, 300, 18);
  // Oaks: a crown of overlapping rounds on a short trunk
  const oak = (x, y, s, fill) => { let d = ''; for (let i = 0; i < 9; i++) d += dot(x + Math.cos(i * 2.4) * s * .5 * Math.sqrt(i / 9), y - s * .92 - Math.sin(i * 2.4) * s * .3 * Math.sqrt(i / 9), s * (.3 + r() * .14), fill); return box(x - s * .06, y - s * .6, s * .12, s * .62, C.ink) + d; };
  // Far houses, just roofs and lit windows between the trees
  out.push(land(back, L.grass)); let far = '', lit = ''; for (let x = -420; x < 2400; x += 46 + r() * 60) { const w = 26 + r() * 20, h = 13 + r() * 9, y = back(x) + 5; far += `M${n(x)},${n(y)}v${n(-h)}l${n(w / 2)},${n(-w * .36)}l${n(w / 2)},${n(w * .36)}v${n(h)}z`; if (r() < .8) lit += `M${n(x + w * .3)},${n(y - h * .3)}v${n(-h * .5)}h${n(w * .2)}v${n(h * .5)}z`; } out.push(shape(far, L.dark), shape(lit, C.sun)); for (let x = -430; x < 2400; x += 60 + r() * 90) out.push(oak(x, back(x) + 7, 24 + r() * 14, L.leaf).replace(C.ink, L.dark));
  out.push(land(mid, L.deep));
  // The water tower every Texas town has
  out.push(shape('M838,352 L848,214 M906,352 L896,214 M872,352 V214 M842,300 H902 M845,262 H899', 'none', ` stroke="${C.ink}" stroke-width="4"`), shape('M828,176 C828,150 916,150 916,176 V206 C916,232 828,232 828,206 z', C.cream), shape('M828,176 C832,150 850,140 872,134 C894,140 912,150 916,176 z', C.coral), box(828, 186, 88, 7, C.coral));
  // One house: how wide, how tall, what kind of roof, and its colors
  const pane = (x, y, w, h) => box(x, y, w, h, C.sun) + shape(`M${n(x + w / 2)},${n(y)}v${n(h)}M${n(x)},${n(y + h / 2)}h${n(w)}`, 'none', ` stroke="${C.ink}" stroke-width="2"`), house = (x, w, h, body, roof, door, kind) => { const y = G - h, s = [box(x, y, w, h, body)];
    if (kind === 'gable') s.push(box(x + w * .74, y - w * .4, w * .1, w * .3, roof), shape(`M${n(x - 11)},${y}L${n(x + w / 2)},${n(y - w * .46)}L${n(x + w + 11)},${y}z`, roof), dot(x + w / 2, y - w * .16, w * .07, C.sun));
    if (kind === 'long') s.push(shape(`M${n(x - 10)},${y}L${n(x + 20)},${y - 42}H${n(x + w - 20)}L${n(x + w + 10)},${y}z`, roof), shape(`M${n(x + w * .52)},${y + 3}L${n(x + w * .72)},${y - 58}L${n(x + w * .92)},${y + 3}z`, body), shape(`M${n(x + w * .5)},${y + 5}L${n(x + w * .72)},${y - 60}L${n(x + w * .94)},${y + 5}`, 'none', ` stroke="${roof}" stroke-width="9" stroke-linejoin="round"`), dot(x + w * .72, y - 16, 9, C.sun));
    if (kind === 'flat') s.push(box(x - 8, y - 8, w + 16, 12, roof), box(x + w * .5, y - 46, w * .5 + 8, 40, body), box(x + w * .5 - 6, y - 54, w * .5 + 22, 11, roof), pane(x + w * .6, y - 36, w * .28, 20));
    s.push(box(x + w * .1, G - 46, w * .15, 46, door, 2), dot(x + w * .22, G - 22, 1.8, C.sun), pane(x + w * .36, G - 48, w * .2, 26), pane(x + w * .68, G - 48, w * .2, 26)); if (h > 74) s.push(pane(x + w * .1, y + 12, w * .16, 20), pane(x + w * .42, y + 12, w * .16, 20), pane(x + w * .74, y + 12, w * .16, 20)); return s.join(''); };
  const K = ['gable', 'long', 'flat'], P = [[C.cream, C.ink, C.coral], [C.coral, C.ink, C.sun], ['#fff', C.violet, C.violet], [C.sun, C.ink, C.coral], [C.lilac, C.ink, C.sun], [C.cream, C.violet, C.ink], ['#fff', C.coral, C.ink]], fixed = [[958, 118, 92, 0, 'gable'], [1106, 176, 66, 2, 'long'], [1316, 112, 104, 1, 'gable'], [1462, 150, 70, 5, 'flat']];
  let row = ''; const put = (x, w, h, k, kind) => { row += house(x, w, h, ...P[k], kind); }; for (const [x, w, h, k, kind] of fixed) put(x, w, h, k, kind); let x = 1650, i = 3; while (x < 2400) { const w = 108 + r() * 66; put(x, w, 62 + r() * 42, i % 7, K[i % 3]); x += w + 34 + r() * 40; i++; } x = 918; i = 4; while (x > -430) { const w = 108 + r() * 66; x -= w + 34 + r() * 40; put(x, w, 62 + r() * 42, i % 7, K[(i + 1) % 3]); i++; }
  let shrubs = ''; for (let q = -430; q < 2400; q += 70 + r() * 80) shrubs += dot(q, G + 1, 9 + r() * 8, L.leaf) + dot(q + 13, G + 2, 7 + r() * 6, L.dark); for (const q of [924, 1300, 1444, 1638, 860, 1900, 2140, 610, 340, 80, -160]) out.push(oak(q, G + 2, 86 + r() * 26, L.leaf)); out.push(row, shrubs);
  // Lawns, walks up to the doors, a picket fence, a mailbox, and a sign that's already been changed
  out.push(box(-440, G, 2860, 90, L.grass)); let fence = ''; for (let q = 1112; q < 1300; q += 11) fence += `M${q},${G + 22}v-19l3.500,-5l3.500,5v19z`; out.push(shape(fence, '#fff'), box(1108, G + 6, 190, 3, '#fff'), box(1108, G + 14, 190, 3, '#fff'), box(1434, G - 8, 5, 34, C.ink), box(1424, G - 22, 27, 16, C.coral, 7), box(1448, G - 28, 3, 13, C.sun), box(1090, G - 34, 5, 62, C.ink), box(1040, G - 34, 55, 5, C.ink), box(1044, G - 24, 44, 28, C.sun, 3), shape(`M1053,${G - 11}l8,8l17,-17`, 'none', ` stroke="${C.ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`));
  out.push(box(-440, G + 32, 2860, 7, L.pale), box(-440, G + 39, 2860, 60, C.ink)); let dash = ''; for (let q = -430; q < 2400; q += 86) dash += `M${q},${G + 60}h46v5h-46z`; out.push(shape(dash, C.sun));
  return wrap('est', out.join(''));
};
