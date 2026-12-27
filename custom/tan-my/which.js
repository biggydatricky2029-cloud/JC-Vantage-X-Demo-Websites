// Which phở? Finds the smallest bowl on the menu that has everything you picked.
import {$, $$, D, ready} from '../kit/kit.js';
import {priceOf, soldOut} from '../desk/apply.js';
import {lacquer} from './lacquer.js';
import {fromAbove} from './art.js';
const ALONE = ['vien', 'ga', 'rau'], btns = $$('.cuts button'), picks = new Set(['tai']), box = $('.answer'), canvas = $('#bowl'), S = lacquer(canvas, (g, w, h) => fromAbove(g, w, h, D.order ??= ['tai', 'chin', 'nam', 'gan', 'sach', 'vien', 'ga', 'rau'].filter(k => picks.has(k))), {ms: 1700, unit: (w, h) => Math.min(w, h) / 720});
const list = a => a.length < 2 ? a[0] : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`, tell = () => { btns.forEach(b => b.setAttribute('aria-pressed', picks.has(b.dataset.cut))); box.hidden = !picks.size; if (!picks.size) return; const b = D.bowls.filter(q => [...picks].every(k => q.c.includes(k))).sort((p, q) => p.c.length - q.c.length)[0], more = b.c.filter(k => !picks.has(k)); $('h2', box).textContent = b.n; $('.how', box).textContent = b.how.includes(',') ? `Say it “${b.how.split(',')[0]}.” It rhymes with “now.”` : `Say it “${b.how}.”`; $('.why', box).textContent = `${more.length ? `It comes with ${list(more.map(k => D.cuts[k]))}, too. ` : 'That’s exactly it. '}${soldOut(b.n) ? 'Sold out today.' : priceOf(b.n, b.price)}`; box.dataset.bowl = b.n; };
btns.forEach(b => b.addEventListener('click', () => { const k = b.dataset.cut; if (picks.has(k)) picks.delete(k); else { if (ALONE.includes(k)) picks.clear(); else ALONE.forEach(x => picks.delete(x)); picks.add(k); } D.order = null; tell(); if (S) { S.redo(); S.dull(canvas.clientWidth / 2, canvas.clientHeight / 2, canvas.clientWidth * .40); } }));
addEventListener('desk', tell); tell(); if (!S) canvas.parentNode.remove(); ready();
