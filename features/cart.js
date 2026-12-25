// The demo order: what's in it, and the drawer that shows it.
import {$, make, money, tr, onLang, status} from '/features/kit.js';

const lines = new Map();
const watchers = [];
export const cart = {
  lines,
  get count() { return [...lines.values()].reduce((n, l) => n + l.qty, 0); },
  get total() { return [...lines.values()].reduce((n, l) => n + l.qty * l.price, 0); },
  add(key, line) { const had = lines.get(key); had ? had.qty++ : lines.set(key, {qty: 1, ...line}); changed(); },
  set(key, qty) { const l = lines.get(key); if (!l) return; qty > 0 ? l.qty = qty : lines.delete(key); changed(); },
  watch(fn) { watchers.push(fn); fn(); }
};
const changed = () => watchers.forEach(fn => fn());

export const stepper = (key, line) => make('span', {class: 'num'},
  make('button', {type: 'button', 'aria-label': `Remove one ${line.name}`, onclick: () => cart.set(key, line.qty - 1)}, '−'),
  make('b', {}, String(line.qty)),
  make('button', {type: 'button', 'aria-label': `Add one ${line.name}`, onclick: () => cart.set(key, line.qty + 1)}, '+'));

export const drawer = () => {
  const rows = make('ul'), total = make('b'), out = status();
  const title = make('h2'), empty = make('p', {class: 'none'}), pay = make('button', {class: 'btn', type: 'button', onclick() { out.textContent = tr('This is a demo, so no order was placed.', 'Es una demostración, así que no se hizo ningún pedido.'); }});
  const box = make('dialog', {class: 'cart', 'aria-label': 'Your order'},
    make('div', {class: 'cart-top'}, title, make('button', {type: 'button', class: 'x', 'aria-label': 'Close', onclick: () => box.close()}, '×')),
    empty, rows, make('div', {class: 'cart-end'}, total, pay, out));
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  document.body.append(box);
  const draw = () => {
    title.textContent = tr('Your order', 'Tu pedido');
    empty.textContent = tr('Nothing here yet. Add something from the menu.', 'Todavía no hay nada. Agrega algo del menú.');
    pay.textContent = tr('Check out', 'Pagar');
    empty.hidden = lines.size > 0;
    pay.hidden = total.hidden = lines.size === 0;
    out.textContent = '';
    total.textContent = `${tr('Total before tax', 'Total antes de impuestos')}: ${money(cart.total)}`;
    rows.replaceChildren(...[...lines].map(([key, l]) => make('li', {},
      l.src ? make('img', {src: l.src, alt: ''}) : make('i', {class: 'dot'}),
      make('span', {}, make('b', {}, l.name), l.option ? make('small', {}, l.option) : null),
      stepper(key, l), make('b', {class: 'sum'}, money(l.price * l.qty)))));
  };
  cart.watch(draw);
  onLang(draw);
  return box;
};
