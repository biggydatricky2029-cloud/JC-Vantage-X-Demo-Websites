// Tacos, salads, kids' plates, chips and soup: everything with an Add button
import {$, $$, cap, data, money, num, ready} from './kit.js';
import {add} from './order.js';

let salad = 'Plain'; { let n = 2; const out = $('#taco-sum'), guac = $('#guac'), sum = () => data.tacos[guac.checked ? 'guac' : 'plain'][n - 1], tell = () => { out.textContent = money(sum()); }; $$('[data-n]').forEach(b => b.addEventListener('click', () => { n = +b.dataset.n; $$('[data-n]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); tell(); })); guac.addEventListener('change', tell); $('#taco-add').addEventListener('click', e => add({id: `taco${n}${guac.checked}`, kind: 'taco', name: `${cap(num(n))} taco${n > 1 ? 's' : ''}`, detail: guac.checked ? 'with guacamole' : '', price: sum()}, e.currentTarget)); }
$$('[data-plus]').forEach(b => b.addEventListener('click', () => { salad = b.dataset.plus; const p = salad === 'Plain' ? data.salads.plain : data.salads.plus; $$('[data-plus]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); $('#salad-sum').textContent = money(p); $$('.salads [data-add]').forEach(x => { x.dataset.price = p; }); }));
$$('[data-add]').forEach(b => b.addEventListener('click', () => { const s = b.dataset.add.startsWith('salad') ? salad : 'Plain'; add({id: b.dataset.add + s, name: b.dataset.name, detail: s === 'Plain' ? '' : `with ${s.toLowerCase()}`, price: +b.dataset.price}, b); }));

/* On smaller screens the four cards take turns, so nobody has to scroll past the salads to reach the soup */
{ const box = $('#cards'), show = k => { box.dataset.show = k; $$('.pick button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.show === k))); }; $$('.pick button').forEach(b => b.addEventListener('click', () => { show(b.dataset.show); history.replaceState(null, '', '#' + b.dataset.show); if (scrollY > 200) scrollTo(0, 0); })); const k = location.hash.slice(1); if (k && $(`.pick [data-show="${CSS.escape(k)}"]`)) show(k); }

/* The owner's prices, and what has run out. When the desk asks for something, its card comes up. */
const till = () => $$('.list li[data-dish]').forEach(li => { const b = $('[data-add]', li), p = $('[data-price]', li); b.disabled = li.hasAttribute('data-sold'); if (p && !b.disabled) b.dataset.price = p.textContent.replace('$', ''); }); till(); addEventListener('desk', till);
addEventListener('desk-show', e => { const k = ['tacos', 'salads', 'kids', 'sides'].find(x => e.target.closest('.' + x)); if (k) $(`.pick [data-show="${k}"]`).click(); });
ready();
