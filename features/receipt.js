// Sandy's: the order prints itself onto a paper receipt.
import {make, money, austin, clock, status} from './kit.js';
import {stepper} from './cart.js';

export default (root, {cart, menu, options}) => {
  const rows = make('ul'), total = make('p', {class: 'total'}), out = status(), when = make('p', {class: 'when'});
  const paper = make('div', {class: 'paper'},
    make('p', {class: 'shop'}, 'Sandy’s'), make('p', {}, '603 Barton Springs Rd'), when, rows, total,
    make('p', {class: 'thanks'}, 'Thanks! Come back for a cone.'));
  const stamp = () => { const n = austin(); when.textContent = `${n.month + 1}/${n.date}/${n.year}  ${clock(n.mins)}`; };
  // Quick picks, so the feature works without scrolling back to the menu.
  const quick = make('div', {class: 'quick'});
  menu.forEach((m, i) => {
    const [[label, price]] = options(m);
    quick.append(make('button', {type: 'button', onclick: () => cart.add(`${i}-0`, {name: m.name, option: label, price, src: m.small})}, m.name, make('b', {}, money(price))));
  });
  cart.watch(() => {
    stamp();
    out.textContent = '';
    rows.replaceChildren(...[...cart.lines].map(([key, l]) => make('li', {class: 'pop'}, make('span', {}, l.option ? `${l.name}, ${l.option.toLowerCase()}` : l.name), stepper(key, l), make('b', {}, money(l.price * l.qty)))));
    total.replaceChildren(make('span', {}, cart.count ? 'Total before tax' : 'Tap something to start'), make('b', {}, cart.count ? money(cart.total) : ''));
  });
  root.append(make('div', {class: 'side'}, make('h3', {}, 'What’ll it be?'), quick),
    make('div', {class: 'stage'}, paper, make('button', {class: 'btn', type: 'button', onclick() { out.textContent = cart.count ? 'This is a demo, so no order was placed.' : 'Add something first.'; }}, 'Order for pickup'), out));
  cart.add('0-0', {name: menu[0].name, option: '', price: menu[0].price, src: menu[0].small});
  cart.add('8-0', {name: menu[8].name, option: '', price: menu[8].price, src: menu[8].small});
};
