// Home: the ram and the name are sewn over the page, in the places the page keeps for them
import {$, $$, ready} from '../kit/kit.js';
import {sew, LETTER} from './thread.js';
import {ram, garland} from './shapes.js';
export const FONT = '"Grenze Gotisch"';
const canvas = $('#oro'), name = $('h1'), art = $('.art');
await Promise.race([document.fonts.load(`800 100px ${FONT}`, 'El Borrego de Oro'), new Promise(r => setTimeout(r, 2500))]);
const S = sew(canvas, T => {
  const o = canvas.getBoundingClientRect(), a = art.getBoundingClientRect(), k = Math.min(a.width / 1000, a.height / 872);
  ram(T, {fat: Math.max(1, .74 / k)}); T.layer(10); garland(T, 790, 60, 960); T.place(k, a.left - o.left + (a.width - 1000 * k) / 2, a.top - o.top + (a.height - 872 * k) / 2 - 60 * k);
  T.piece(); const css = getComputedStyle(name), px = parseFloat(css.fontSize), g = document.createElement('canvas').getContext('2d'); g.font = `800 ${px}px ${FONT}`; const m = g.measureText('E'), up = m.fontBoundingBoxAscent, down = m.fontBoundingBoxDescent;
  for (const s of $$('span', name)) { const r = s.getBoundingClientRect(), fine = px < 100; T.letters(s.textContent, g.font, r.left - o.left, r.top - o.top + (r.height - up - down) / 2 + up, -58, LETTER, {gap: fine ? 1.7 : 2, w: fine ? 1.2 : 1.45}); }
});
if (S) document.documentElement.dataset.sewn = ''; else { $('.art img').hidden = false; canvas.remove(); }
ready();
