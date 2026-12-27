// The menu gate: touch a price and its picture comes up beside it. On a phone it slides up from the bottom.
import {$, $$, D, money, phone, ready} from '../kit/kit.js';
import {order, set} from './list.js';
import {soldOut, priceOf} from '../desk/apply.js';
const box = $('.pick'), img = $('.shot img'), add = $('#add'), told = $('.told', box); let now = null;
const cost = d => priceOf(d.name, money(d.price));
const show = (id, by) => {
  const d = D.dishes[id]; if (!d) return; now = id; img.src = d.pic; img.alt = d.name; $('h2', box).textContent = d.name; $('.cost', box).textContent = cost(d); $('p', box).textContent = d.what;
  const out = soldOut(d.name); add.disabled = out; add.textContent = out ? 'Sold out today' : 'Add to my order'; told.textContent = '';
  $$('[data-id]').forEach(b => { const on = b.dataset.id === id; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); $$('.fence tbody tr').forEach(r => r.classList.toggle('on', !!$('.on', r))); $$('.fence thead th').forEach(h => h.classList.toggle('lit', h.id === d.way && !!$(`.fence [data-id="${id}"]`)));
  if (by && phone()) { box.classList.add('up'); add.focus({preventScroll: true}); }
};
const down = () => { box.classList.remove('up'); $(`[data-id="${now}"]`)?.focus({preventScroll: true}); };
document.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) { show(b.dataset.id, true); return; } if (box.classList.contains('up') && !e.target.closest('.pick')) down(); });
$('#shut').addEventListener('click', down); addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('up')) down(); });
add.addEventListener('click', () => { const n = (order()[now] ?? 0) + 1; set(now, n); told.innerHTML = `${n > 1 ? `That’s ${n} on your order.` : 'It’s on your order.'} <a href="../order/">See it in Spanish</a>`; });
// Arrow keys walk the gate
$('.fence tbody').addEventListener('keydown', e => { const step = {ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0]}[e.key], td = e.target.closest('td'); if (!step || !td) return; e.preventDefault(); const rows = $$('.fence tbody tr'); let r = rows.indexOf(td.parentNode), c = [...td.parentNode.children].indexOf(td); for (;;) { r += step[0]; c += step[1]; const b = rows[r]?.children[c]; if (!b || !c) return; const q = $('button', b); if (q) { q.focus(); if (!phone()) show(q.dataset.id); return; } } });
const named = () => { const way = location.hash.slice(1); return Object.keys(D.dishes).find(k => D.dishes[k].way === way); };
addEventListener('hashchange', () => { const n = named(); if (n) show(n); }); addEventListener('desk', () => show(now ?? D.start));
show(named() ?? D.start); ready();
