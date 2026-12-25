// Sabor a Honduras: put bills on the counter and get back a meal that fits, from the real menu prices.
import {make, money, status, tr, onLang} from './kit.js';

const BILLS = [[1, '#5f7a68'], [5, '#5a4a9a'], [10, '#b0572a'], [20, '#1c7a4a']];
const EXTRA = ['Pastelitos', 'Plantains', 'Plantains with ground beef', 'Pupusas'];
const cents = n => Math.round(n * 100);

export default (root, {menu, cart, options}) => {
  let cash = 20, plans = [], at = 0;
  const pool = menu.flatMap((m, i) => options(m).map(([size, price], k) => ({i, k, m, size, price, c: cents(price), kind: m.name === 'Sodas' ? 'drink' : EXTRA.includes(m.name) ? 'extra' : 'main'})));
  const top = make('div', {class: 'top'}), shelf = make('div', {class: 'shelf'}), out = status(), foot = make('div', {class: 'row'});
  // Fills the budget many different ways at random, then keeps the ones that use most of it.
  const plan = () => {
    const all = new Map(), room = cents(cash), mains = Math.max(1, Math.round(cash / 20));
    for (let n = 0; n < 700; n++) {
      let left = room; const picks = [], of = kind => picks.filter(p => p.kind === kind).length;
      const mixed = pool.map(p => [Math.random() + (p.kind === 'main' ? 0 : .35), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      for (const p of mixed) if (p.c <= left && picks.length < 8 && of(p.kind) < (p.kind === 'main' ? mains : p.kind === 'drink' ? mains : mains + 1) && !picks.some(q => q.i === p.i)) { picks.push(p); left -= p.c; }
      if (picks.length) all.set(picks.map(p => `${p.i}-${p.k}`).sort().join(), {picks, left});
    }
    const ranked = [...all.values()].sort((a, b) => a.left - b.left), near = ranked.filter(p => p.left <= ranked[0].left + 250).slice(0, 24);
    plans = near.sort(() => Math.random() - .5); at = 0;
  };
  const name = p => tr(p.m.name, p.m.es?.[0]) + (p.size ? `, ${p.size.toLowerCase()}` : '');
  const show = () => {
    const p = plans[at];
    if (!p) { shelf.replaceChildren(make('p', {class: 'none'}, cash ? tr('Almost. Pupusas start at $4.', 'Casi. Las pupusas empiezan en $4.') : tr('Put some money down.', 'Pon algo de dinero.'))); out.textContent = ''; foot.replaceChildren(out); return; }
    const kinds = {main: 0, extra: 1, drink: 2}, picks = [...p.picks].sort((a, b) => kinds[a.kind] - kinds[b.kind]);
    shelf.replaceChildren(...picks.map((x, n) => make('figure', {style: `--n:${n}`}, make('img', {src: x.m.small, alt: ''}), make('figcaption', {}, name(x)))));
    const total = (cents(cash) - p.left) / 100; out.textContent = p.left ? tr(`${money(total)}, and ${money(p.left / 100)} back.`, `${money(total)} y ${money(p.left / 100)} de cambio.`) : tr(`${money(total)}, right on the nose.`, `${money(total)}, justo.`);
    const add = make('button', {class: 'btn', type: 'button', onclick() { picks.forEach(x => cart.add(`${x.i}-${x.k}`, {name: x.m.name, option: x.size, price: x.price, src: x.m.small})); add.textContent = tr('Added', 'Agregado'); setTimeout(() => { add.textContent = tr('Order all of it', 'Pedir todo'); }, 1100); }}, tr('Order all of it', 'Pedir todo'));
    foot.replaceChildren(out, make('div', {class: 'btns'}, add, plans.length > 1 ? make('button', {class: 'btn alt', type: 'button', onclick() { at = (at + 1) % plans.length; show(); }}, tr('Something else', 'Otra cosa')) : null));
  };
  const pay = n => { cash = n === 0 ? 0 : Math.min(100, cash + n); plan(); build(); };
  const build = () => {
    top.replaceChildren(make('div', {class: 'cash', role: 'status'}, `$${cash}`), make('div', {class: 'bills'}, ...BILLS.map(([n, c]) => make('button', {class: 'bill', type: 'button', style: `--m:${c}`, 'aria-label': tr(`Add $${n}`, `Agregar $${n}`), onclick: () => pay(n)}, `$${n}`)), make('button', {class: 'link', type: 'button', onclick: () => pay(0)}, tr('Take it back', 'Recoger'))));
    show();
  };
  root.append(top, shelf, foot); plan(); build(); onLang(build);
};
