// Today's prices, what's sold out and each dish's own address, from the restaurant's Toast. See server/toast.mjs.
// Until the key is added, or if Toast is away, a page keeps the prices and links it was built with.
import {$, $$} from './kit.js';

export const dollars = c => `$${c % 100 ? (c / 100).toFixed(2) : c / 100}`, live = {on: false, dishes: {}};
// What Toast says about a dish, or about a taco with this filling. Nothing at all if it isn't connected or doesn't know the dish.
export const today = (key, fill) => { const d = live.dishes[key]; return fill && d?.fillings ? d.fillings[fill] ?? {off: true} : d; };

// Runs f once Toast has answered, even if that happened before the page's own script got here
export const whenLive = f => { if (live.on) f(); else addEventListener('live', f, {once: true}); };

// “$8” for most tacos, and the one that costs more beside it
const extra = d => { const more = Object.entries(d.fillings ?? {}).filter(([, x]) => x.price > d.price && !x.out && !x.off); return more.length === 1 ? `${more[0][0].toLowerCase()} ${dollars(more[0][1].price)}` : more.length ? `up to ${dollars(Math.max(...more.map(x => x[1].price)))}` : ''; };
const paint = () => { for (const el of $$('[data-dish]')) {
  const d = live.dishes[el.dataset.dish], p = $('[data-price]', el), or = $('.cost small', el), a = $('a.add[target]', el); if (!d) continue;
  el.toggleAttribute('data-sold', d.out); el.toggleAttribute('data-off', d.off); if (p && (d.out || d.price !== null)) p.textContent = d.out ? 'Sold out' : dollars(d.price); if (or) { or.textContent = extra(d); or.hidden = !or.textContent; } if (a) { a.hidden = false; if (d.link) a.href = d.link; }
} };
(async () => {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 9000);
  try { const r = await fetch('/api/taco-pina/menu', {signal: stop.signal}), j = r.ok ? await r.json() : {}; if (j.on) { Object.assign(live, {on: true, dishes: j.dishes}); paint(); addEventListener('desk', () => queueMicrotask(paint)); dispatchEvent(new Event('live')); } } catch { /* No answer: the page is fine as it is. */ } clearTimeout(t);
})();
