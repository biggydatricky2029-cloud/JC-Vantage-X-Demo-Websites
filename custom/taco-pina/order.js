// Your order: change it, say when you'll come by, and pay on Square's own page. Nothing about a card ever touches this website.
import {asked, change, clear, dollars, known, menu, offer, one, order, said} from './bag.js';
import {slots} from './when.mjs';
import {$, $$, D, clock, make, still, store, ready} from './kit.js';

const till = $('#till'), form = $('#pay'), list = $('.lines', till), oops = $('.oops', form), btn = $('.btn', form), pick = form.elements.time, off = $('#off'), done = $('#done'); let when = null, busy = false;
const row = (l, i) => { const c = one(l), o = known.get(l.dish), extra = said(l); return make('li', {class: c === null ? 'gone' : ''}, make('img', {src: D.thumbs[l.dish] ?? 'data:,', alt: '', width: 76, height: 76}), make('div', {}, make('b', {}, o.name), extra.length ? make('p', {}, extra.join(', ')) : null, l.note ? make('p', {}, `“${l.note}”`) : null, c === null ? make('p', {class: 'bad'}, menu.on ? 'Not available right now' : 'Call us to order this one') : null), make('span', {class: 'p'}, c === null ? '' : dollars(c * l.qty)), i === null ? make('span', {class: 'c'}, `× ${l.qty}`) : make('div', {class: 'c'}, make('div', {class: 'qty'}, make('button', {type: 'button', 'aria-label': `One less ${o.name}`, onclick: () => change(i, l.qty - 1)}, '−'), make('output', {}, String(l.qty)), make('button', {type: 'button', 'aria-label': `One more ${o.name}`, onclick: () => change(i, l.qty + 1)}, '+')), make('button', {class: 'link', type: 'button', 'aria-label': `Remove ${o.name}`, onclick: () => change(i, 0)}, 'Remove'))); };
const good = () => order().filter(l => one(l) !== null), kinds = () => [...new Set(good().map(l => known.get(l.dish).when))];
const DAY = s => s.ahead === 0 ? 'Today' : s.ahead === 1 ? 'Tomorrow' : new Date(`${s.date}T12:00:00Z`).toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC'});
const times = () => {
  const k = kinds(), was = pick.value, later = form.elements.when.value === 'later', s = when = slots(k); if (!s) return; $('[data-soon]', form).hidden = !s.soon; if (!s.soon || later) form.elements.when.value = 'later'; else form.elements.when.value = 'soon'; $('.set', form).hidden = form.elements.when.value === 'soon'; $('.day', form).textContent = DAY(s);
  pick.replaceChildren(...s.times.map(m => make('option', {value: String(m)}, clock(m)))); if ([...pick.options].some(o => o.value === was)) pick.value = was;
  $('.why', form).textContent = k.length > 1 ? 'Breakfast and the all-day menu overlap on weekdays from 11 AM to noon, so that’s when all of this can be ready.' : k[0] === 'breakfast' ? 'Breakfast is served Monday to Friday, 9 AM to noon.' : form.elements.when.value === 'soon' ? 'Usually about 25 minutes.' : '';
};
const show = () => { const l = order(), sum = good().reduce((a, x) => a + one(x) * x.qty, 0), some = l.length > 0; $('.empty', till).hidden = some; $('.sum', till).hidden = $('.tax', till).hidden = !some; list.replaceChildren(...l.map(row)); $('.sum b', till).textContent = dollars(sum); form.hidden = !some; btn.disabled = !good().length; oops.textContent = ''; if (some) times(); };
form.addEventListener('change', e => { if (e.target.name === 'when') times(); });
// Clears while you type, not when you leave the box: that would move the button just as it's being pressed
form.addEventListener('input', () => { oops.textContent = ''; }); addEventListener('bag', show); setInterval(() => { if (!busy && order().length && document.activeElement !== pick) times(); }, 60000);
{ const n = form.elements.name; n.value = store.get('name', sessionStorage) ?? ''; n.addEventListener('input', () => store.set('name', n.value, sessionStorage)); }

/* ---- Paying ---- */
const SAY = {gone: 'is sold out. Please take it off the order.', time: 'That time just passed. Please pick another.', busy: 'That’s a lot of tries. Please wait a minute.', order: ''}, tell = (h, p) => { $('h2', off).textContent = h; $('p', off).textContent = p; off.showModal(); };
const noSquare = () => menu.trouble ? tell('Online payment isn’t working right now', 'Your order is safe in this browser. Please call us, or order on Toast.') : tell('Online payment isn’t switched on yet', 'This is a preview. Once the restaurant’s Square account is connected, this button opens Square’s secure checkout, and a paid order goes straight to the kitchen. No order was placed. To order today, call us or use Toast.');
form.addEventListener('submit', async e => {
  e.preventDefault(); if (busy) return; const name = form.elements.name.value.trim(); if (!name) { oops.textContent = 'What name should we put on the order?'; form.elements.name.focus(); return; }
  await asked; if (!menu.on) { noSquare(); return; } if (menu.paused) { tell('We’ve paused online orders', 'The kitchen is catching up. Please call us, or try again in a little while.'); return; }
  busy = true; btn.disabled = true; $('span', btn).textContent = 'One moment…'; oops.textContent = '';
  const lines = good(), soon = form.elements.when.value === 'soon', cart = {lines: lines.map(({dish, picks, qty, note}) => ({dish, picks, qty, note})), name, pickup: soon ? 'soon' : {date: when.date, min: +pick.value}}, text = JSON.stringify(cart), had = store.get('try', sessionStorage), id = had?.text === text && Date.now() - had.at < 6e5 ? had.id : crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 14)}`; store.set('try', {text, id, at: Date.now()}, sessionStorage);
  let j = {trouble: 'away'}; try { const r = await fetch('/api/taco-pina/checkout', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...cart, id})}); j = await r.json(); } catch { /* No answer. Handled below. */ }
  if (j.url) { store.set('paying', {order: j.order, name, lines, soon, at: soon ? null : +pick.value, day: DAY(when), test: j.test}, sessionStorage); location.href = j.url; return; }
  busy = false; btn.disabled = false; $('span', btn).textContent = 'Continue to payment'; if (j.trouble === 'gone') { oops.replaceChildren(make('span', {}, j.what), ' ', make('span', {}, SAY.gone)); return; } if (j.trouble === 'time') times(); if (j.trouble === 'order') { oops.textContent = j.what; return; } if (SAY[j.trouble]) { oops.textContent = SAY[j.trouble]; return; } menu.trouble = j.trouble ?? 'square'; noSquare();
});
off.addEventListener('click', e => { if (e.target === off || e.target.closest('[data-close]')) off.close(); });

/* ---- Back from Square ---- */
const thanks = async () => {
  const p = store.get('paying', sessionStorage), h = $('h1', done), t = $('.lead', done); till.hidden = true; done.hidden = false; h.textContent = 'One moment…'; t.textContent = 'Checking with Square.'; done.focus({preventScroll: true}); let r = {};
  if (p?.order) for (let i = 0; i < 5; i++) { try { const q = await fetch(`/api/taco-pina/order?id=${encodeURIComponent(p.order)}`); r = await q.json(); } catch { r = {}; } if (r.paid) break; await new Promise(ok => setTimeout(ok, 1500)); }
  if (r.paid) { const at = r.ready ? new Date(r.ready).toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit', timeZone: 'America/Denver'}) : p.at !== null ? clock(p.at) : ''; const come = p.soon ? `Come by around ${at}.` : p.day === 'Today' ? `Come by at ${at}.` : p.day === 'Tomorrow' ? `Come by tomorrow at ${at}.` : `Come by on ${p.day} at ${at}.`; h.replaceChildren(make('span', {}, 'Thank you,'), ' ', p.name); t.replaceChildren(make('span', {}, 'Your order is in.'), ' ', make('b', {}, come), ' ', make('span', {}, 'Square will send your receipt.'), ...(p.test ? [' ', make('span', {}, 'This was a test, so no money moved.')] : [])); $('.lines', done).replaceChildren(...p.lines.map(l => row(l, null))); clear(); store.set('paying', null, sessionStorage); return; }
  h.textContent = 'We haven’t seen your payment yet'; t.textContent = 'If you finished paying, Square will send your receipt and the kitchen has your order. If not, it’s still here.'; $('.btns', done).replaceChildren(make('a', {class: 'btn', href: location.pathname}, 'Back to your order'));
};
if (new URLSearchParams(location.search).has('thanks')) asked.then(thanks); else show();
addEventListener('menu', () => { if (till.hidden) return; if (menu.test) $('.how', form).textContent = 'Test mode: Square is connected with a test account, so no real money moves.'; show(); });
// Coming back with the browser's Back button finds the page as it was left, mid-payment
addEventListener('pageshow', e => { if (!e.persisted) return; busy = false; btn.disabled = false; $('span', btn).textContent = 'Continue to payment'; }); ready();
