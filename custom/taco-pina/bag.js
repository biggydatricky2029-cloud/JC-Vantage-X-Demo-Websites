// What can be ordered, and what has been. The order is kept in this browser and follows you from page to page.
// When Square is connected, prices, choices and what's sold out come from there. Until then they come from the website's own menu.
import offers from '../../server/taco-pina-menu.mjs';
import {$, $$, BASE, make, store} from './kit.js';

export const dollars = c => `$${c % 100 ? (c / 100).toFixed(2) : c / 100}`;
export const menu = {on: false, test: false, paused: false, trouble: '', dishes: new Map(offers.map(o => [o.key, o]))}, known = new Map(offers.map(o => [o.key, o]));
// A dish that can be ordered right now, or null
export const offer = key => { const o = menu.dishes.get(key); return o && o.price !== null && !o.out ? o : null; };

/* ---- The order: [{dish, picks: {what: [option]}, qty, note}] ---- */
let lines = (store.get('order') ?? []).filter(l => known.has(l?.dish) && l.qty > 0); export const order = () => lines;
const same = (a, b) => a.dish === b.dish && (a.note ?? '') === (b.note ?? '') && JSON.stringify(a.picks ?? {}) === JSON.stringify(b.picks ?? {}), save = () => { store.set('order', lines); count(); dispatchEvent(new Event('bag')); };
export const count = () => { const n = lines.reduce((a, l) => a + l.qty, 0); $$('.count').forEach(c => { c.hidden = !n; c.textContent = n; }); const b = $('.bag'); if (n) b.setAttribute('aria-label', `Order, ${n} ${n === 1 ? 'item' : 'items'}`); else b.removeAttribute('aria-label'); return n; };
export const add = (line, quiet) => { const had = lines.find(l => same(l, line)); if (had) had.qty = Math.min(50, had.qty + line.qty); else lines.push({picks: {}, note: '', ...line}); save(); if (!quiet) toast('Added to your order'); };
export const change = (i, qty) => { if (qty < 1) lines.splice(i, 1); else lines[i].qty = Math.min(50, qty); save(); };
export const clear = () => { lines = []; save(); };
addEventListener('storage', e => { if (e.key === 'taco-pina-order') { lines = store.get('order') ?? []; count(); dispatchEvent(new Event('bag')); } });
// What one of these costs, in cents, or null if it can't be had the way it was asked for
export const one = l => { const o = offer(l.dish); if (!o) return null; let sum = o.price; for (const a of o.asks) { const got = l.picks?.[a.name] ?? []; if (got.length < a.min) return null; for (const n of got) { const x = a.options.find(q => q.name === n); if (!x || x.out) return null; sum += x.price ?? 0; } } return sum; };
export const said = l => Object.values(l.picks ?? {}).flat();

/* ---- A short word at the bottom of the screen ---- */
let hush = 0; const box = make('div', {class: 'toast', role: 'status'}); document.body.append(box);
export const toast = text => { box.replaceChildren(make('span', {}, text), make('a', {href: `${BASE}order/`}, 'View order')); requestAnimationFrame(() => box.classList.add('on')); clearTimeout(hush); hush = setTimeout(() => { box.classList.remove('on'); setTimeout(() => { if (!box.classList.contains('on')) box.replaceChildren(); }, 400); }, 3600); };

/* ---- Square ---- */
const paint = () => { if (!menu.on) return; for (const el of $$('[data-dish]')) { const k = el.dataset.dish, p = $('[data-price]', el); if (!known.has(k)) continue; const o = menu.dishes.get(k), or = $('.cost small', el); el.toggleAttribute('data-off', !o); el.toggleAttribute('data-sold', !!o?.out); if (!o || !p) continue; p.textContent = o.out ? 'Sold out' : dollars(o.price); if (or && !/^shrimp/.test(or.textContent)) or.hidden = true; } };
export const asked = (async () => {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 8000); try { const r = await fetch('/api/taco-pina/menu', {signal: stop.signal}), j = r.ok ? await r.json() : {}; if (j.on) { Object.assign(menu, {on: true, test: j.test, paused: j.paused, dishes: new Map(Object.entries(j.dishes).filter(([k]) => known.has(k)).map(([k, d]) => [k, {...known.get(k), ...d}]))}); paint(); addEventListener('desk', () => queueMicrotask(paint)); } else menu.trouble = j.trouble ?? ''; } catch { /* No answer: the website's own menu still works. */ } clearTimeout(t); dispatchEvent(new Event('menu')); return menu;
})();
count();
