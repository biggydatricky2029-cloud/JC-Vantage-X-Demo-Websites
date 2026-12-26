// Babs: how long it's been, and the twelve names. Pick one, and that wrap is set on the counter, ready to order.
import {$, $$, aspen, calm, data, make, ready} from './kit.js';
import {add, detail} from './order.js';
import {draw, fill, winding} from './roll.js';
import {soldOut} from '../desk/apply.js';

{ const o = new Date(data.opened + 'T00:00:00Z'), n = aspen().date, y = n.getUTCFullYear() - o.getUTCFullYear() - (n < new Date(Date.UTC(n.getUTCFullYear(), o.getUTCMonth(), o.getUTCDate())) ? 1 : 0); $('.years').textContent = y; }

const names = $$('[data-pick]'), card = $('.pk'), told = $('.aloud [role=status]'), coil = winding(3.1); let at = -1;
// The end of the wrap, rolled up from its real list of fillings
const swirl = (w, i) => { const c = make('canvas', {class: 'pk-coil', 'aria-hidden': 'true'}), px = c.width = c.height = 176, s = px / 2 / (coil.radius + .05), g = c.getContext('2d'); g.translate(px / 2, px / 2 + coil.look(coil.length).r * s); g.scale(s, s); draw(g, fill(w.list, coil, i + 1), {kind: w.kind}); return c; };
const choose = (i, user) => {
  if (i === at && user) return; at = i; const w = data.wraps[i], out = soldOut(w.name), said = Object.fromEntries(w.asks.map(([q, a]) => [q, a[0]])), end = swirl(w, i), name = make('h3', {}, w.name); name.style.fontFamily = `'${w.face}','Bowlby One'`; names.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  const asks = w.asks.map(([q, a]) => make('div', {role: 'group', 'aria-label': q}, make('b', {}, q), ...a.map((n, k) => make('button', {type: 'button', 'aria-pressed': String(!k), onclick(e) { said[q] = n; [...e.currentTarget.parentNode.querySelectorAll('button')].forEach(x => x.setAttribute('aria-pressed', String(x === e.currentTarget))); }}, n))));
  // The Mexican is the one you roll yourself
  const go = w.id === 'mexican' ? make('a', {class: 'btn y', href: '/sites/big-wrap/roll/'}, 'Roll your own') : make('button', {class: 'btn y', type: 'button', disabled: out, onclick(e) { const more = detail(said); add({id: w.id + more, name: w.name, detail: more, price: 12}, e.currentTarget); }}, out ? 'Sold out today' : 'Add to order');
  card.replaceChildren(make('div', {class: 'pk-shot'}, make('img', {src: w.pic[1], srcset: `${w.pic[0]} 520w, ${w.pic[1]} 1000w`, sizes: '(max-width:820px) 90vw, 400px', alt: '', decoding: 'async'}), end), make('div', {class: 'pk-in'}, name, make('p', {}, w.about), asks.length ? make('div', {class: 'asks'}, ...asks) : null, make('div', {class: 'look-b'}, make('p', {class: 'price'}, '$12'), go)));
  if (!user) return; told.textContent = `${w.name} it is.`; if (!calm) end.animate([{transform: `translateX(${-card.clientWidth}px) rotate(-560deg)`}, {transform: 'none'}], {duration: 680, easing: 'cubic-bezier(.25,.7,.3,1)'});
  // On a phone the wrap is under the names, so go and see it
  const r = card.getBoundingClientRect(); if (r.top > innerHeight * .6) card.scrollIntoView({block: 'center', behavior: calm ? 'auto' : 'smooth'});
};
names.forEach((b, i) => b.addEventListener('click', () => choose(i, true))); choose(Math.max(0, data.wraps.findIndex(w => w.id === 'babs'))); addEventListener('desk', () => choose(at)); ready();
