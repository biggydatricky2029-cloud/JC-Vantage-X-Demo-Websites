// Yvelise's: a head of braids drawn on canvas. The same drawing made the pictures in the services list.
import {make, chips, slider, status, clock, money, rnd, messageButton} from './kit.js';

const mix = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))).toString(16).padStart(2, '0'); }).join('');
const blend = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
// How many braids, how thick, what kind, and how far down they hang (0 to 1)
export const STYLES = {
  'Box braids': [30, 17, 'plait', .84], 'Knotless braids': [30, 16, 'plait', .9, 'taper'], 'Small knotless braids': [54, 10, 'plait', .88, 'taper'], 'Jumbo braids': [11, 40, 'plait', .86],
  'Fulani braids': [17, 14, 'plait', .84, 'rows beads'], 'Kids braids': [18, 16, 'plait', .42, 'beads'], 'Crochet braids': [38, 19, 'curl', .66], Cornrows: [9, 17, 'plait', .5, 'rows only'],
  'Two-strand twists': [30, 16, 'twist', .8], 'Senegalese twists': [38, 13, 'twist', .92], 'Kinky twists': [26, 20, 'twist', .7, 'fuzz'], 'Loc retwist': [30, 15, 'loc', .58], Dreadlocks: [26, 20, 'loc', .9], Haircut: [0, 0, 'cut', .36], Color: [30, 17, 'plait', .84, 'dip']
};

const curve = (p, t) => { const u = 1 - t, b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1].map(i => b.reduce((s, k, j) => s + k * p[j][i], 0)); };
// Walks along a curve and lays one overlapping strand after another
const rope = (g, p, w, kind, color, {tip, taper, fuzz, seed = 0} = {}) => {
  let len = 0, prev = p[0]; for (let i = 1; i <= 24; i++) { const q = curve(p, i / 24); len += Math.hypot(q[0] - prev[0], q[1] - prev[1]); prev = q; }
  const gap = kind === 'loc' ? w * .5 : w * .56, n = Math.max(2, Math.round(len / gap));
  if (kind === 'curl') {
    for (let s = 0; s < 3; s++) { g.strokeStyle = mix(color, [-.25, .06, .24][s]); g.lineWidth = w * [.42, .3, .14][s]; g.lineCap = 'round'; g.beginPath(); const m = n * 4; for (let i = 0; i <= m; i++) { const [x, y] = curve(p, i / m); g.lineTo(x + Math.sin(i * .9 + seed) * w * .62 - s * 1.5, y + Math.cos(i * .9 + seed) * w * .3 - s * 2); } g.stroke(); }
    return;
  }
  for (let i = 0; i < n; i++) {
    const t = i / n, [x, y] = curve(p, t), [x2, y2] = curve(p, Math.min(1, t + .02)), a = Math.atan2(y2 - y, x2 - x) - Math.PI / 2, side = i % 2 ? 1 : -1;
    const k = (taper ? .55 + Math.min(1, t * 5) * .45 : 1) * (t > .93 ? 1 - (t - .93) * 5 : 1), q = w * k, c = tip && t > .45 ? blend(color, tip, Math.min(1, (t - .45) * 2.6)) : color;
    g.save(); g.translate(x, y); g.rotate(a);
    if (kind === 'loc') { g.fillStyle = mix(c, (rnd(seed + i) - .55) * .34); g.beginPath(); g.ellipse((rnd(seed + i * 3) - .5) * 2, 0, q * (.47 + rnd(seed + i * 7) * .08), q * .5, 0, 0, 7); g.fill(); g.strokeStyle = mix(c, .22); g.lineWidth = 1.4; g.beginPath(); g.arc(-q * .1, -q * .2, q * .3, 2.6 + rnd(i) * .5, 4.4); g.stroke(); }
    else {
      const lean = kind === 'twist' ? .85 : side * .66, off = kind === 'twist' ? 0 : side * q * .2; g.translate(off, 0); g.rotate(lean); const f = g.createLinearGradient(-q * .4, 0, q * .4, 0); f.addColorStop(0, mix(c, -.5)); f.addColorStop(.45, mix(c, .2)); f.addColorStop(1, mix(c, -.35)); g.fillStyle = f; g.beginPath(); g.ellipse(0, 0, q * .34, q * .62, 0, 0, 7); g.fill();
      g.strokeStyle = mix(c, .34); g.lineWidth = Math.max(.8, q * .05); g.beginPath(); g.moveTo(-q * .06, -q * .4); g.quadraticCurveTo(q * .06, 0, -q * .04, q * .38); g.stroke();
      if (fuzz) { g.strokeStyle = mix(c, .1); g.lineWidth = 1.2; for (let h = 0; h < 3; h++) { g.beginPath(); g.moveTo(q * .3 * (h % 2 ? 1 : -1), 0); g.lineTo(q * (.5 + rnd(i + h) * .3) * (h % 2 ? 1 : -1), (rnd(i * h) - .5) * q); g.stroke(); } }
    }
    g.restore();
  }
};
const GOLD = '#e9b53a';
export const drawHair = (g, W, H, {style, color = '#1d1512', tip, beads, skin = '#8a5434', top = '#ff5fa8', bg}) => {
  const [n, w, kind, drop, more = ''] = STYLES[style], s = W / 900; g.save(); g.clearRect(0, 0, W, H); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); } g.scale(s, s); const FLOOR = H / s;
  if (more.includes('dip')) tip ??= '#ff5fa8'; beads ||= more.includes('beads');
  // Shoulders, neck, ears and earrings
  g.fillStyle = top; g.beginPath(); g.moveTo(70, FLOOR + 10); g.quadraticCurveTo(90, 720, 330, 640); g.quadraticCurveTo(450, 700, 570, 640); g.quadraticCurveTo(810, 720, 830, FLOOR + 10); g.fill(); g.strokeStyle = '#ffffff55'; g.lineWidth = 9; g.beginPath(); g.moveTo(322, 652); g.quadraticCurveTo(450, 716, 578, 652); g.stroke();
  g.fillStyle = mix(skin, -.12); g.beginPath(); g.moveTo(372, 440); g.lineTo(366, 640); g.quadraticCurveTo(450, 700, 534, 640); g.lineTo(528, 440); g.fill(); g.fillStyle = skin; [[274, 0], [626, 0]].forEach(([x]) => { g.beginPath(); g.ellipse(x, 336, 26, 46, 0, 0, 7); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 9; g.beginPath(); g.arc(x, 424, 34, 0, 7); g.stroke(); });
  const head = () => { g.beginPath(); g.ellipse(450, 300, 178, 216, 0, 0, 7); };
  const only = more.includes('only'), rows = more.includes('rows'); g.fillStyle = rows ? skin : mix(color, -.25); head(); g.fill();
  const bead = (x, y, k) => { const cs = ['#ffe14a', '#2fd0c3', '#ff5fa8', '#ffffff', '#ff7a2f']; for (let i = 0; i < 3; i++) { g.fillStyle = cs[(k + i) % 5]; g.beginPath(); g.ellipse(x, y + i * w * .78, w * .56, w * .44, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff88'; g.beginPath(); g.arc(x - w * .16, y + i * w * .78 - w * .1, w * .13, 0, 7); g.fill(); } };
  if (kind === 'cut') {
    const end = 640; g.fillStyle = color; g.beginPath(); g.moveTo(450, 78); g.bezierCurveTo(700, 78, 690, 330, 706, end); g.lineTo(194, end); g.bezierCurveTo(210, 330, 200, 78, 450, 78); g.fill();
    for (let i = 0; i < 150; i++) { const x = (i / 149 - .5) * 2; g.strokeStyle = mix(color, rnd(i) * .34); g.lineWidth = 2 + rnd(i + 3) * 2; g.beginPath(); g.moveTo(450 + x * 24, 84); g.bezierCurveTo(450 + x * 250, 110, 450 + x * 236, 340, 450 + x * 252, end); g.stroke(); }
    g.save(); g.translate(610, end + 6); g.rotate(-1.35); [[-1, .2], [1, -.2]].forEach(([m, a]) => { g.save(); g.rotate(a); g.fillStyle = '#e9edf5'; g.beginPath(); g.moveTo(-9 * m, 10); g.lineTo(2 * m, -190); g.lineTo(13 * m, 10); g.fill(); g.strokeStyle = '#ffe14a'; g.lineWidth = 17; g.beginPath(); g.ellipse(6 * m, 66, 32, 44, 0, 0, 7); g.stroke(); g.restore(); }); g.fillStyle = '#1e0b3a'; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); g.restore();
    g.restore(); return;
  }
  const reach = 430 + drop * (FLOOR - 470), tails = [];
  if (rows) {
    // Rows run straight back over the scalp, then hang
    const m = only ? n : 9;
    for (let i = 0; i < m; i++) { const u = (i / (m - 1) - .5) * 2, nape = 450 + u * 104; rope(g, [[450 + u * 96, 92 + u * u * 44], [450 + u * 214, 200], [450 + u * 208, 380], [nape, 478]], 21, 'plait', color, {seed: i}); tails.push([[nape, 470], [nape + u * 26, 560], [nape + u * 60, reach - 120], [nape + u * 74, reach + rnd(i) * 40]]); }
    if (!only) for (let i = 0; i < 8; i++) { const u = (i / 7 - .5) * 2; tails.push([[450 + u * 160, 330 + Math.abs(u) * 20], [450 + u * 236, 450], [450 + u * 250, reach - 130], [450 + u * 246, reach - 20 + rnd(i + 20) * 60]]); }
  } else {
    const deep = n > 40 ? 5 : n > 15 ? 4 : 2, per = Math.ceil(n / deep);
    for (let r = deep - 1; r >= 0; r--) for (let i = 0; i < per; i++) { const y0 = 100 + r * (300 / deep), half = Math.sqrt(Math.max(0, 1 - ((y0 - 300) / 216) ** 2)) * 160, u = per > 1 ? ((i + (r % 2 ? .5 : 0)) / (per - .5) - .5) * 2 : 0, x0 = 450 + u * half; tails.push([[x0, y0], [450 + u * (half + 74), y0 + 120], [450 + u * 236, reach - 170], [450 + u * 250 + (rnd(r * 9 + i) - .5) * 22, reach - r * 16 + rnd(r * 5 + i) * 46]]); }
  }
  if (!rows) {
    // Neat square parts across the crown
    const cap = () => { g.beginPath(); g.ellipse(450, 300, 178, 216, 0, Math.PI, 0); g.quadraticCurveTo(620, 196, 450, 186); g.quadraticCurveTo(280, 196, 272, 300); }; g.save(); cap(); g.clip(); g.fillStyle = mix(color, .04); g.fillRect(200, 60, 500, 260); g.strokeStyle = skin; g.lineWidth = kind === 'curl' ? 0.01 : 4; const cell = Math.max(30, w * 2.3); for (let r = 0; r < 7; r++) { g.beginPath(); g.arc(450, 360, 116 + r * cell * .8, Math.PI, 0); g.stroke(); for (let k = 0; k < 16; k++) { const a = Math.PI + (k + (r % 2) / 2) / 15 * Math.PI, q0 = 116 + r * cell * .8, q1 = q0 + cell * .8; g.beginPath(); g.moveTo(450 + Math.cos(a) * q0, 360 + Math.sin(a) * q0); g.lineTo(450 + Math.cos(a) * q1, 360 + Math.sin(a) * q1); g.stroke(); } } g.restore();
  }
  tails.forEach((p, i) => { rope(g, p, w, kind, color, {tip, taper: more.includes('taper'), fuzz: more.includes('fuzz'), seed: i * 13}); if (beads) bead(p[3][0], p[3][1] - w, i); if (more.includes('rows') && !only && i % 2) { const [x, y] = curve(p, .5); g.fillStyle = GOLD; g.beginPath(); g.roundRect(x - w * .62, y, w * 1.24, w * 1.1, 4); g.fill(); } });
  g.restore();
};

const SHADE = [['Black', '#1d1512'], ['Brown', '#4a2a1a'], ['Honey', '#b87a34'], ['Copper', '#a8451f'], ['Burgundy', '#74192f'], ['Purple', '#6a2fa8'], ['Pink tips', '#1d1512', '#ff5fa8'], ['Gold tips', '#2a1a12', '#ffc83d']];
const MINUTES = {'Box braids': 180, 'Knotless braids': 210, 'Small knotless braids': 180, 'Jumbo braids': 105, 'Fulani braids': 160, 'Kids braids': 105, Cornrows: 30, 'Two-strand twists': 90, 'Loc retwist': 100, Dreadlocks: 410};
const NAMES = Object.keys(MINUTES);

export default (root, {menu, options}) => {
  let style = 0, shade = 0, beads = false, at = 600; const cv = make('canvas', {width: 900, height: 1000, role: 'img'}), out = status(), when = make('p', {class: 'big'});
  const price = name => options(menu.find(m => m.name === name))[0]?.[1];
  const look = () => { const [c, , t] = SHADE[shade], n = c.toLowerCase(); return `${NAMES[style]} ${t ? 'with' : 'in'} ${n}${beads ? t ? ' and beads' : ' with beads' : ''}`; };
  const tell = () => { const name = NAMES[style]; when.textContent = `Done around ${clock(Math.round((at + MINUTES[name]) / 15) * 15)}`; out.textContent = `${look()}. From ${money(price(name))}.`; cv.setAttribute('aria-label', out.textContent); };
  const draw = () => { drawHair(cv.getContext('2d'), 900, 1000, {style: NAMES[style], color: SHADE[shade][1], tip: SHADE[shade][2], beads, bg: '#ffe14a', top: '#6d28d9'}); tell(); };
  const pots = make('div', {class: 'shades', role: 'group', 'aria-label': 'Hair color'}, ...SHADE.map(([name, c, t], k) => make('button', {type: 'button', style: `background:linear-gradient(${c} 45%,${t ?? c} 75%)`, 'aria-label': name, title: name, 'aria-pressed': String(!k), onclick() { shade = k; [...pots.children].forEach(b => b.setAttribute('aria-pressed', String(b === this))); draw(); }})));
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, chips(NAMES, {one: true, on: [0], label: 'Style'}, ([k]) => { style = k; draw(); }), pots, chips(['Add beads'], {label: 'Extras'}, x => { beads = !!x.length; draw(); }), slider('You sit down at', {min: 480, max: 1020, step: 30, value: 600}, (v, o) => { at = v; o.textContent = clock(v); if (root.isConnected && when.textContent) tell(); }), when, out,
    make('div', {class: 'btns'}, make('a', {class: 'btn', href: document.querySelector('.hero .btn').href}, 'Book on Booksy'), Object.assign(messageButton('Send it as a message', () => `I’d like ${look().toLowerCase()}, starting around ${clock(at)}.`), {className: 'btn alt'}))));
  draw();
};
