// The dish card: a bigger photo, the choices, how many, and a note to the kitchen
import {add, dollars, known, menu, offer, one} from './bag.js';
import {$, $$, D, make} from './kit.js';

const box = $('#pick'), form = $('form', box), asks = $('.asks', box), out = $('output', form), btn = $('.pick-b .btn', form), oops = $('.oops', form); let key = '', qty = 1;
const picks = () => Object.fromEntries($$('fieldset', asks).map(f => [f.dataset.ask, $$('input:checked', f).map(x => x.value)]).filter(([, v]) => v.length));
const show = () => { const c = one({dish: key, picks: picks()}), base = offer(key); out.textContent = qty; $('b', btn).textContent = c !== null ? dollars(c * qty) : base ? dollars(base.price * qty) : ''; };
const group = a => { const single = a.max === 1; return make('fieldset', {'data-ask': a.name}, make('legend', {}, a.name, !a.min && !single ? make('small', {}, ' Optional') : null), make('div', {class: 'chips'}, a.options.map(o => make('label', {}, make('input', {type: single ? 'radio' : 'checkbox', name: `ask-${a.name}`, value: o.name, disabled: !!o.out}), make('span', {}, o.name, o.price ? make('small', {}, ` ${o.price > 0 ? '+' : '−'}${dollars(Math.abs(o.price))}`) : null))))); };
export const open = k => {
  const s = D.shots[k], o = offer(k); if (!s) return; key = k; qty = 1; form.reset(); oops.textContent = ''; const img = $('.pick-p img', box); img.src = s.big; img.alt = s.name; $('h2', box).textContent = s.name; $('.pick-a', box).textContent = s.about; asks.replaceChildren(...(o ? o.asks.map(group) : []));
  // Alcohol, sold-out dishes and ones without a price are only for looking at
  $('.f', form).hidden = $('.pick-b', form).hidden = !o; $('.f input', form).placeholder = known.get(k)?.note ?? ''; if (!o && known.has(k)) oops.textContent = menu.dishes.get(k)?.out ? 'Sold out today.' : 'Call us to order this one.'; show(); box.showModal(); form.scrollTop = 0;
};
$('.qty', form).addEventListener('click', e => { const d = +e.target.closest('[data-q]')?.dataset.q; if (!d) return; qty = Math.min(50, Math.max(1, qty + d)); show(); });
form.addEventListener('input', () => { oops.textContent = ''; show(); });
form.addEventListener('submit', e => { e.preventDefault(); const o = offer(key); if (!o) return; const p = picks(), miss = o.asks.find(a => (p[a.name] ?? []).length < a.min), over = o.asks.find(a => (p[a.name] ?? []).length > a.max); if (miss || over) { oops.replaceChildren(make('span', {}, miss ? 'Please choose:' : 'Too many:'), ' ', make('span', {}, (miss ?? over).name)); $(`fieldset[data-ask="${CSS.escape((miss ?? over).name)}"] input:not(:disabled)`, asks)?.focus(); return; } add({dish: key, picks: p, qty, note: form.elements.note.value.trim()}); box.close(); });
box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-close]')) box.close(); });
document.addEventListener('click', e => { const a = e.target.closest('[data-add]'), l = e.target.closest('[data-open]'); if (l) { open(l.dataset.open); return; } if (!a) return; const o = offer(a.dataset.add); if (!o) return; if (o.asks.some(x => x.min)) open(o.key); else add({dish: o.key, qty: 1}); });
