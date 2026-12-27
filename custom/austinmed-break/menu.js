// The star: touch a tile and it comes forward, with every way to have it
import {$, $$, D, make, phone, ready} from '../kit/kit.js';
import {soldOut, priceOf} from '../desk/apply.js';
const box = $('.chosen'), img = $('img', box), list = $('ul', box); let on = null;
const show = (id, by) => {
  const d = D.items[id]; if (!d) return; on = id; $$('.tile').forEach(t => { const me = t.dataset.id === id; t.classList.toggle('on', me); if (me) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); }); $$('[data-ring]').forEach(r => r.classList.toggle('on', r.dataset.ring === id));
  img.src = d.pic; img.alt = d.name; $('h2', box).textContent = d.name; $('.what', box).textContent = d.what;
  list.replaceChildren(...d.ways.map(w => { const out = soldOut(w.dish); return make('li', {class: out ? 'out' : ''}, make('b', {}, w.way), make('span', {class: 'cost'}, out ? 'Sold out' : priceOf(w.dish, w.cost)), w.about && w.about !== d.what ? make('p', {}, w.about) : ''); }));
  if (by) { box.classList.remove('in'); void box.offsetWidth; box.classList.add('in'); if (phone()) { const r = $('.star').getBoundingClientRect(), b = box.getBoundingClientRect(); if (b.top > innerHeight - 170) scrollBy({top: Math.min(b.top - innerHeight + 330, r.top + r.height * .45), behavior: 'smooth'}); } history.replaceState(null, '', '#' + id); }
};
$('.star').addEventListener('click', e => { const t = e.target.closest('.tile'); if (t) show(t.dataset.id, true); });
$('.star').addEventListener('keydown', e => { const T = $$('.tile:not(.pan)'), i = T.indexOf(document.activeElement), step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (i < 0 || !step) return; e.preventDefault(); const t = T[(i + step + 8) % 8]; t.focus(); show(t.dataset.id, true); });
addEventListener('hashchange', () => show(location.hash.slice(1), true)); addEventListener('desk', () => show(on ?? 'tajine')); addEventListener('desk-find', e => { const id = Object.keys(D.items).find(k => D.items[k].ways.some(w => w.dish.toLowerCase().replace(/[^a-z0-9]+/g, '-') === e.detail)); if (id) { show(id); box.scrollIntoView({block: 'center'}); } });
show(D.items[location.hash.slice(1)] ? location.hash.slice(1) : 'tajine'); ready();
