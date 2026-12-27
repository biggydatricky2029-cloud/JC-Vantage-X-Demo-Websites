// Home: the panel starts under dark lacquer and gets rubbed until the dragon shows. Then it can be done again by hand.
import {$, phone, ready} from '../kit/kit.js';
import {lacquer} from './lacquer.js';
import {panel} from './art.js';
const canvas = $('#panel'), h1 = $('.hero h1'), btn = $('#bury'), told = $('.told'), FONT = 'Phudu';
await Promise.race([document.fonts.load(`800 100px ${FONT}`, 'TAN MY'), new Promise(r => setTimeout(r, 2500))]);
const S = lacquer(canvas, (g, w, h, small) => { if (small) { panel(g, w, h, true); return; } const o = canvas.getBoundingClientRect(), r = h1.getBoundingClientRect(), px = parseFloat(getComputedStyle(h1).fontSize), c = document.createElement('canvas').getContext('2d'); c.font = `800 ${px}px ${FONT}`; const m = c.measureText('TAN MY'); panel(g, w, h, false, {title: true, at: [['Tan My', r.left - o.left, r.top - o.top + (r.height - m.actualBoundingBoxAscent) / 2 + m.actualBoundingBoxAscent, px, FONT]]}); }, {ms: 3400, unit: (w, h) => phone() ? h / 820 : h / 900, hand: () => { btn.hidden = false; btn.textContent = 'Paint it over'; told.textContent = ''; }});
if (S) { document.documentElement.dataset.gilt = ''; btn.addEventListener('click', () => { if (canvas.dataset.state === 'buried') { S.polish(); told.textContent = ''; btn.textContent = 'Paint it over'; } else { S.bury(); btn.textContent = 'Do it for me'; told.textContent = phone() ? 'Now rub it with your finger.' : 'Now rub it until he shines.'; } }); } else { canvas.remove(); btn.remove(); }
ready();
