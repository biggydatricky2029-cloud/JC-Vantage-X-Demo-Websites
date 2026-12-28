// The menu: look at a dish, tap it onto the ticket, and show the ticket at the counter
import {$, $$, make, money, ready} from '../kit/kit.js';
import {change, empty, known, label, lines, out, price, total} from './ticket.js';
const rows = $$('.line'), looks = $$('.look img'), box = $('#ticket'), list = $('ol', box), tab = $('.tab'), loud = $('#loud');
const look = (k, as = k) => { rows.forEach(r => r.toggleAttribute('data-on', r.dataset.k === k)); looks.forEach(i => i.toggleAttribute('data-on', i.dataset.k === as)); };
const paint = () => {
  const L = lines(), n = L.reduce((a, [, c]) => a + c, 0), sum = total(L), ask = L.some(([k]) => !price(k)); list.replaceChildren(...L.map(([k, c]) => make('li', {}, make('b', {}, String(c)), make('span', {}, label(k)), make('span', {}, price(k) ? money(price(k) * c) : 'Ask'), make('button', {type: 'button', 'data-less': k, 'aria-label': `Take one off: ${label(k)}`}, '−'))));
  $('.none', box).hidden = n > 0; $$('dl,.note,.btns', box).forEach(x => { x.hidden = !n; }); $('#sum').textContent = money(sum) + (ask ? ' and up' : ''); $('#pts').textContent = Math.floor(sum); tab.hidden = !n; $('span', tab).textContent = `Your ticket (${n})`; $('b', tab).textContent = sum ? money(sum) : '';
  $$('[data-cost]').forEach(i => { i.textContent = money(price(i.dataset.cost)); });
};
const add = k => { change(k, 1); look(k.split('.')[0] === 'dipped' ? 'classic' : k.split('.')[0], k.split('.')[0]); paint(); };
$('.lines').addEventListener('click', e => { const b = e.target.closest('[data-add]'), r = e.target.closest('.line'); if (b) { add(b.dataset.add); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); } else if (r) look(r.dataset.k); });
rows.forEach(r => { r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') look(r.dataset.k); }); r.addEventListener('focusin', e => { const a = e.target.dataset?.add; look(r.dataset.k, a === 'dipped' ? a : r.dataset.k); }); }); $$('[data-add=dipped]').forEach(b => b.addEventListener('pointerenter', () => look('classic', 'dipped')));
box.addEventListener('click', e => { const b = e.target.closest('[data-less]'); if (b) { const i = $$('[data-less]', box).indexOf(b); change(b.dataset.less, -1); paint(); ($$('[data-less]', box)[Math.min(i, lines().length - 1)] ?? $('[data-add]')).focus({preventScroll: true}); } });
$('#clear').addEventListener('click', () => { empty(); paint(); $('[data-add]').focus({preventScroll: true}); }); $('#show').addEventListener('click', () => { $('ol', loud).replaceChildren(...lines().map(([k, c]) => make('li', {}, `${c} ${label(k)}`))); loud.showModal(); });
tab.addEventListener('click', e => { e.preventDefault(); box.scrollIntoView({behavior: 'smooth', block: 'start'}); }); new IntersectionObserver(([e]) => tab.classList.toggle('away', e.isIntersecting), {rootMargin: '0px 0px -40px'}).observe(box);
// Another page can send something over: menu/?add=dipped
{ const q = new URLSearchParams(location.search).get('add'); if (q && known(q) && !out(q)) add(q); if (q) history.replaceState(null, '', location.pathname); const aim = () => { const h = location.hash.slice(1); if (rows.some(r => r.id === h)) look(h); }; aim(); addEventListener('hashchange', aim); }
addEventListener('desk', paint); addEventListener('storage', paint); paint(); ready();
