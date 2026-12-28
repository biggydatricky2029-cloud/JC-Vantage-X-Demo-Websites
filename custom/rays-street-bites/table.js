// What a guest has picked so far. It stays in this browser, and nothing is ordered until they show it at the window, call, or open Uber Eats.
import {$, $$, D, calm, make, store} from '../kit/kit.js';
import {desk, id, soldOut} from '../desk/apply.js';
const KEY = 'rays-table', bar = $('#table'), slip = $('#slip'), cents = n => `$${n.toFixed(2)}`;
// A line is [dish, how many, what's on it]. dish.1 means the second size of that dish.
const split = k => { const [d, i] = k.split('.'); return [D.known[d], i]; };
const name = k => { const [d, i] = split(k); return i ? `${d[0]}, ${d[1][i][0].toLowerCase()}` : d[0]; };
export const price = k => { const [d, i] = split(k); return i ? d[1][i][1] : parseFloat(desk.dish[id(d[0])]?.p) || d[1]; };
export const lines = () => (store.get(KEY) ?? []).filter(l => Array.isArray(l) && split(l[0])[0] && l[1] > 0 && !soldOut(split(l[0])[0][0]));
const same = (l, k, note) => l[0] === k && (l[2] ?? '') === note;
export const add = (k, by = 1, note = '') => { const L = lines(), i = L.findIndex(l => same(l, k, note)); if (i < 0) { if (by > 0) L.push([k, by, note]); } else { L[i][1] = Math.min(20, L[i][1] + by); if (L[i][1] < 1) L.splice(i, 1); } store.set(KEY, L); show(); };
const mini = k => { const [, , src, at] = split(k)[0], b = make('span', {class: 'mini'}, make('img', {src, alt: '', width: '60', height: '60'})); b.firstChild.style.objectPosition = at; return b; };
export const show = () => {
  const L = lines(), n = L.reduce((s, l) => s + l[1], 0), sum = L.reduce((s, l) => s + l[1] * price(l[0]), 0); bar.hidden = !n; document.body.toggleAttribute('data-table', !!n); if (!n) { if (slip.open) slip.close(); return; }
  $('.minis', bar).replaceChildren(...L.slice(-5).map(l => mini(l[0]))); $('.n', bar).textContent = n === 1 ? '1 thing' : `${n} things`; $('b', bar).textContent = cents(sum); $('.sum b', slip).textContent = cents(sum);
  $('ul', slip).replaceChildren(...L.map(([k, c, note]) => { const step = (by, t, say) => { const b = make('button', {type: 'button', 'aria-label': `${say} ${name(k)}`}, t); b.onclick = () => { const at = $$('button', slip).indexOf(b); add(k, by, note); const all = $$('ul button', slip); (all[Math.min(at - 1, all.length - 1)] ?? $('.shut', slip)).focus(); }; return b; }; return make('li', {}, mini(k), make('div', {}, make('strong', {}, name(k)), note && make('small', {}, note)), make('span', {class: 'qty'}, step(-1, '−', 'One less'), make('span', {}, String(c)), step(1, '+', 'One more')), make('b', {}, cents(c * price(k)))); }));
};
// The plate slides over to the bar
export const send = (plate, k, note) => { add(k, 1, note); if (calm || !plate) return; const a = plate.getBoundingClientRect(), b = ($('.mini:last-child', bar) ?? bar).getBoundingClientRect(), c = plate.cloneNode(true); c.classList.add('flying'); Object.assign(c.style, {left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px'}); document.body.append(c); c.animate([{transform: 'none', opacity: 1}, {transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${46 / a.width}) rotate(200deg)`, opacity: .9}], {duration: 620, easing: 'cubic-bezier(.5,-.1,.6,1)'}).onfinish = () => c.remove(); };
$('#open-table').addEventListener('click', () => slip.showModal()); $('#clear').addEventListener('click', () => { store.set(KEY, []); show(); }); addEventListener('desk', show); show();
