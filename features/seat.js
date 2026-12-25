// Cardenas: a car seat to design. Pick the leather, the insert, the pattern and the thread.
import {make, chips, status, svg, messageButton} from './kit.js';

const HIDE = [['Cognac', '#b45a1f'], ['Oxblood', '#7a1620'], ['Cherry', '#c8202c'], ['Cream', '#f1e2c4'], ['Black', '#26272c'], ['Navy', '#1f3566'], ['Teal', '#13767a'], ['Saddle tan', '#d79a55']];
const THREAD = [['Gold', '#ffc65a'], ['White', '#ffffff'], ['Red', '#e03131'], ['Black', '#15161a'], ['Turquoise', '#35d0c6']];
const PATTERN = ['Pleats', 'Diamonds', 'Horseshoe', 'Plain'];
const mix = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))).toString(16).padStart(2, '0'); }).join('');

export default root => {
  const pick = {hide: 0, inside: 3, thread: 0, style: 0}; const stage = make('div', {class: 'stage'}), out = status();
  const quilt = (id, x, y, w, h, c, t) => {
    const s = PATTERN[pick.style], dash = `stroke="${t}" stroke-width="2.500" stroke-dasharray="7 5" fill="none"`; let o = '';
    if (s === 'Pleats') for (let k = 1; k < 8; k++) { const px = x + w * k / 8; o += `<path d="M${px} ${y}V${y + h}" stroke="${mix(c, -.4)}" stroke-width="6"/><path d="M${px + 6} ${y}V${y + h}" stroke="${mix(c, .28)}" stroke-width="5" opacity=".7"/><path d="M${px - 6} ${y}V${y + h}" ${dash}/>`; }
    if (s === 'Diamonds') { const d = 46; for (let a = x - h; a < x + w + h; a += d) o += `<path d="M${a} ${y}l${h} ${h}M${a} ${y + h}l${h}-${h}" stroke="${mix(c, -.34)}" stroke-width="5"/><path d="M${a} ${y}l${h} ${h}M${a} ${y + h}l${h}-${h}" ${dash}/>`; }
    if (s === 'Horseshoe') for (let k = 0; k < 3; k++) o += `<path d="M${x + 22 + k * 24} ${y + h}V${y + h * .42 + k * 12}Q${x + 22 + k * 24} ${y + 18 + k * 18} ${x + w / 2} ${y + 18 + k * 18}T${x + w - 22 - k * 24} ${y + h * .42 + k * 12}V${y + h}" stroke="${mix(c, -.34)}" stroke-width="6" fill="none"/><path d="M${x + 30 + k * 24} ${y + h}V${y + h * .42 + k * 12}Q${x + 30 + k * 24} ${y + 26 + k * 18} ${x + w / 2} ${y + 26 + k * 18}T${x + w - 30 - k * 24} ${y + h * .42 + k * 12}V${y + h}" ${dash}/>`;
    return `<g clip-path="url(#${id})">${o}</g>`;
  };
  const draw = () => {
    const c = HIDE[pick.hide][1], n = HIDE[pick.inside][1], t = THREAD[pick.thread][1], dk = mix(c, -.35), lt = mix(c, .25), back = 'M158 70Q300 44 442 70Q470 210 452 372Q300 400 148 372Q130 210 158 70z', cushion = 'M140 404Q300 376 460 404Q482 470 474 530Q300 566 126 530Q118 470 140 404z';
    stage.innerHTML = svg('0 0 600 620', `<defs><linearGradient id="hide" x1="0" x2="1"><stop offset="0" stop-color="${dk}"/><stop offset=".18" stop-color="${lt}"/><stop offset=".5" stop-color="${c}"/><stop offset=".82" stop-color="${lt}"/><stop offset="1" stop-color="${dk}"/></linearGradient><linearGradient id="inn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(n, .16)}"/><stop offset="1" stop-color="${mix(n, -.12)}"/></linearGradient><clipPath id="cb"><path d="${back}"/></clipPath><clipPath id="cc"><path d="${cushion}"/></clipPath></defs>
<ellipse cx="300" cy="592" rx="240" ry="18" fill="#0003"/><path d="M196 566h30v32h-30zM374 566h30v32h-30z" fill="#6d737c"/><path d="M118 82Q126 30 190 26Q300 8 410 26Q474 30 482 82Q520 240 494 402H106Q80 240 118 82z" fill="url(#hide)"/><path d="M92 392Q300 356 508 392Q540 470 520 552Q510 586 470 584Q300 604 130 584Q90 586 80 552Q60 470 92 392z" fill="url(#hide)"/>
<path d="${back}" fill="url(#inn)"/>${quilt('cb', 130, 40, 340, 350, n, t)}<path d="${cushion}" fill="url(#inn)"/>${quilt('cc', 118, 376, 364, 180, n, t)}
<g fill="none"><path d="${back}M140 404Q300 376 460 404Q482 470 474 530Q300 566 126 530Q118 470 140 404z" stroke="${mix(t, -.15)}" stroke-width="7"/><path d="M136 90Q142 48 194 44Q300 26 406 44Q458 48 464 90Q498 240 476 388M106 408Q300 374 494 408Q520 474 502 544Q300 584 98 544Q80 474 106 408" stroke="${t}" stroke-width="3" stroke-dasharray="9 6"/></g><path d="M176 40Q300 22 424 40" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".28" fill="none"/>`, 'Your car seat');
    out.textContent = `${HIDE[pick.hide][0]} with ${HIDE[pick.inside][0].toLowerCase()} ${PATTERN[pick.style] === 'Plain' ? 'inserts' : PATTERN[pick.style].toLowerCase()} and ${THREAD[pick.thread][0].toLowerCase()} thread.`;
  };
  const swatches = (label, from, key) => { const row = make('div', {class: 'hides', role: 'group', 'aria-label': label}, ...from.map(([name, c], k) => make('button', {type: 'button', style: `--m:${c}`, 'aria-label': name, title: name, 'aria-pressed': String(k === pick[key]), onclick() { pick[key] = k; [...row.children].forEach(b => b.setAttribute('aria-pressed', String(b === this))); draw(); }}))); return [make('h3', {}, label), row]; };
  root.append(stage, make('div', {class: 'side'}, ...swatches('Outside', HIDE, 'hide'), ...swatches('Inside', HIDE, 'inside'), ...swatches('Thread', THREAD, 'thread'), make('h3', {}, 'Pattern'), chips(PATTERN, {one: true, on: [0], label: 'Pattern'}, ([k]) => { pick.style = k; draw(); }), out, messageButton('Ask for a quote on this', () => `I’d like a quote on seats like this: ${out.textContent} My car is a `)));
  draw();
};
