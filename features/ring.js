// Ar-Mar: a ring drawn to order. Tilt the pointer over it and the facets catch the light.
import {make, chips, slider, status, svg, messageButton, clamp} from './kit.js';

const METAL = [['Yellow gold', '#f0c04a', '#a87412', '#fff0b8'], ['White gold', '#dfe3ea', '#8a92a1', '#ffffff'], ['Rose gold', '#eaa088', '#a4543f', '#ffe0d4'], ['Silver', '#c9ced6', '#767e8b', '#f6f8fb']];
const STONE = [['Diamond', '#dfeef7'], ['Peridot', '#b4d43a'], ['Ruby', '#d01846'], ['Sapphire', '#2450c8'], ['Emerald', '#0f9a5f'], ['Amethyst', '#8a4fd0'], ['Citrine', '#f5a623'], ['Aquamarine', '#7fd6de']];
// Outline and table of each cut, as points around the center
const ring = (n, rx, ry, turn = 0) => Array.from({length: n}, (_, i) => { const a = i / n * Math.PI * 2 + turn; return [Math.cos(a) * rx, Math.sin(a) * ry]; });
const pear = (k = 1) => Array.from({length: 18}, (_, i) => { const a = i / 18 * Math.PI * 2 - Math.PI / 2, s = Math.sin(a); return [Math.cos(a) * 74 * (s < 0 ? 1 + s * .72 : 1) * k, (s < 0 ? s * 106 : s * 74) * k + 8]; });
const CUT = {
  Round: [ring(16, 82, 82), ring(8, 46, 46, Math.PI / 8)], Oval: [ring(16, 72, 94), ring(8, 40, 54, Math.PI / 8)],
  Emerald: [[[-52, -92], [52, -92], [74, -68], [74, 68], [52, 92], [-52, 92], [-74, 68], [-74, -68]], [[-30, -58], [30, -58], [42, -44], [42, 44], [30, 58], [-30, 58], [-42, 44], [-42, -44]]], Pear: [pear(), pear(.54)]
};
const mix = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(clamp(k > 0 ? v + (255 - v) * k : v * (1 + k), 0, 255)).toString(16).padStart(2, '0'); }).join('');
// US ring sizes, by the inside width of the band
const width = s => (11.63 + s * .8128).toFixed(1);

export default root => {
  const pick = {metal: 0, stone: 1, cut: 'Oval', halo: true, size: 7}; let light = -.7;
  const stage = make('div', {class: 'stage'}), out = status();
  const draw = () => {
    const [, m, dk, lt] = METAL[pick.metal], c = STONE[pick.stone][1], [rim, table] = CUT[pick.cut], P = (a, b, q) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q], pts = l => l.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L');
    const glow = (x, y) => { const a = Math.atan2(y, x); return Math.cos(a - light) * .5 + Math.sin(a * 5 + light * 3) * .16; };
    let gem = ''; const n = rim.length;
    for (let i = 0; i < n; i++) { const a = rim[i], b = rim[(i + 1) % n], k = i / n * table.length, t = table[Math.floor(k) % table.length], u = table[Math.ceil(k + 1e-6) % table.length], mid = P(P(a, b, .5), P(t, u, .5), .42), s = glow((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gem += `<path d="M${pts([a, b, mid])}z" fill="${mix(c, s)}"/><path d="M${pts([a, mid, t])}z" fill="${mix(c, s * .7 + .12)}"/><path d="M${pts([b, mid, u])}z" fill="${mix(c, s * .8 - .14)}"/><path d="M${pts([mid, t, u])}z" fill="${mix(c, s * .6 + .22)}"/>`; }
    const shine = table.map((p, i) => `<path d="M0 0L${pts([p, table[(i + 1) % table.length]])}z" fill="${mix(c, .34 + glow(p[0], p[1]) * .5)}"/>`).join('');
    const halo = pick.halo ? rim.concat(rim.map((p, i) => P(p, rim[(i + 1) % n], .5))).filter((_, i) => n < 10 || i % 2 === 0 || i < n).map(([x, y]) => { const q = 1 + 17 / Math.hypot(x, y); return `<circle cx="${(x * q).toFixed(1)}" cy="${(y * q).toFixed(1)}" r="9.500" fill="${mix('#dfeef7', glow(x, y) * .4)}" stroke="${m}" stroke-width="3"/>`; }).join('') : '';
    const q = 118 + pick.size * 5, cy = 262 + q; stage.innerHTML = svg('0 0 460 620', `<defs><linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".35" stop-color="${m}"/><stop offset=".7" stop-color="${dk}"/><stop offset="1" stop-color="${m}"/></linearGradient></defs><ellipse cx="230" cy="${Math.min(606, cy + q + 26)}" rx="${q * .8}" ry="10" fill="#2a021226"/><circle cx="230" cy="${cy}" r="${q}" fill="none" stroke="url(#mt)" stroke-width="30"/><circle cx="230" cy="${cy}" r="${q - 13}" fill="none" stroke="${dk}" stroke-width="3" opacity=".6"/><circle cx="230" cy="${cy}" r="${q + 9}" fill="none" stroke="${lt}" stroke-width="4" stroke-dasharray="${q * 1.3} 9999" transform="rotate(200 230 ${cy})" stroke-linecap="round"/><path d="M168 ${cy - q + 20}Q190 214 196 180h68q6 34 28 ${cy - q - 160}-62 34-124 0z" fill="url(#mt)"/><g transform="translate(230 150)">${pick.halo ? `<path d="M${pts(rim.map(([x, y]) => { const k = 1 + 19 / Math.hypot(x, y); return [x * k, y * k]; }))}z" fill="${dk}" stroke="${m}" stroke-width="16" stroke-linejoin="round"/>` : `<path d="M${pts(rim)}z" fill="${dk}" stroke="${m}" stroke-width="9" stroke-linejoin="round"/>`}${halo}${gem}${shine}${[[-.6, -.72], [.6, -.72], [-.6, .72], [.6, .72]].map(([x, y]) => { const e = rim.reduce((b, p) => (p[0] * x + p[1] * y > b[0] * x + b[1] * y ? p : b)); return `<circle cx="${e[0].toFixed(0)}" cy="${e[1].toFixed(0)}" r="9" fill="${m}" stroke="${dk}" stroke-width="2"/>`; }).join('')}<path d="M${-30 + light * 14}-34l10 22 22 10-22 10-10 22-10-22-22-10 22-10z" fill="#fff" opacity=".85" transform="scale(.6)"/></g>`, 'Your ring');
    out.textContent = `${METAL[pick.metal][0]}, ${/^[AEIOU]/.test(pick.cut) ? 'an' : 'a'} ${pick.cut.toLowerCase()}${pick.cut === 'Emerald' ? '-cut' : ''} ${STONE[pick.stone][0].toLowerCase()}${pick.halo ? ' with a halo' : ''}, size ${String(pick.size).replace('.5', '½')}.`;
  };
  const pots = make('div', {class: 'gems', role: 'group', 'aria-label': 'Stone'}, ...STONE.map(([name, c], k) => make('span', {}, make('button', {type: 'button', style: `--m:${c}`, 'aria-label': name, title: name, 'aria-pressed': String(k === pick.stone), onclick() { pick.stone = k; pots.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === this))); draw(); }}))));
  let wait = 0; root.addEventListener('pointermove', e => { if (e.pointerType === 'touch' || wait) return; const b = stage.getBoundingClientRect(), a = Math.atan2(e.clientY - b.top - b.height * .25, e.clientX - b.left - b.width / 2); wait = requestAnimationFrame(() => { wait = 0; if (Math.abs(a - light) > .04) { light = a; draw(); } }); });
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'Metal'), chips(METAL.map(m => m[0]), {one: true, on: [0], label: 'Metal'}, ([k]) => { pick.metal = k; draw(); }), make('h3', {}, 'Stone'), pots, make('h3', {}, 'Cut'), chips(Object.keys(CUT), {one: true, on: [1], label: 'Cut'}, ([k]) => { pick.cut = Object.keys(CUT)[k]; draw(); }), chips(['Halo of small diamonds'], {on: [0], label: 'Extras'}, x => { pick.halo = !!x.length; draw(); }),
    slider('Ring size', {min: 3, max: 13, step: .5, value: 7}, (v, o) => { pick.size = v; o.textContent = `${String(v).replace('.5', '½')}, about ${width(v)} mm across`; if (out.textContent) draw(); }), out, messageButton('Ask about this ring', () => `I’d like a price on a custom ring. ${out.textContent}`)));
  draw();
};
