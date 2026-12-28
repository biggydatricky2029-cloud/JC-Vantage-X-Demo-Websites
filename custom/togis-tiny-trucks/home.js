// The front page: the lot, and the marker for writing on windshields
import {$, $$, ready} from '../kit/kit.js';
import {SAYS, lot} from './lot.js';
const canvas = $('#lot'), pen = $('#pen'), box = $('#says'), which = $('#which'), hint = $('#hint'), over = $('.over');
await Promise.race([Promise.all([document.fonts.load('40px "Yusei Magic"', 'FRESH軽トラ'), document.fonts.load('40px "Dela Gothic One"', 'TINY TRUCKS OGI’')]).catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
let L = null; try { L = lot(canvas, {chosen: i => write(i, false), told: () => hint.classList.add('done')}); } catch (e) { console.warn(e); }
if (!L) document.documentElement.classList.add('flat');
const write = (i, focus = true) => { L.pick(i); which.textContent = `Truck ${i + 1} of ${L.cars.length}`; box.value = L.says[i]; pen.hidden = false; over.classList.add('busy'); if (focus) { box.focus({preventScroll: true}); box.select(); } };
const shut = () => { pen.hidden = true; over.classList.remove('busy'); L?.pick(-1); $('#write').focus({preventScroll: true}); };
$('#write').addEventListener('click', () => { if (L) write(0); });
$('#shake').addEventListener('click', () => L?.shake());
$('#next').addEventListener('click', () => write((L.picked + 1) % L.cars.length));
$('#done').addEventListener('click', shut);
$('#wash').addEventListener('click', () => { L.reset(); box.value = SAYS[L.picked]; });
box.addEventListener('input', () => L.say(L.picked, box.value));
pen.addEventListener('submit', e => { e.preventDefault(); shut(); });
pen.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
$$('[data-word]').forEach(b => b.addEventListener('click', () => { box.value = b.dataset.word; L.say(L.picked, b.dataset.word); }));
window.lot = L; ready();
