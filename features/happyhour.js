// Cipollina: a live countdown to happy hour (Mon-Thu, 3 to 6), with the 30% off pizza prices.
import {make, austin, clock, DAYS, money, status, svg} from './kit.js';

const START = 900, END = 1080, ON = [1, 2, 3, 4];
const PIZZAS = [['Cipollina', 'mushrooms, onion agrodolce, chevre', 18], ['Margherita', 'roma tomatoes, fresh mozzarella, basil', 16], ['Pesto', 'artichoke hearts, pickled peppers', 19], ['Prosciutto', 'fresh mozzarella, rosemary', 21], ['Sausage', 'caramelized onions, roasted red peppers', 20], ['Classico', 'sausage, pepperoni, peppers, mushrooms', 24], ['Cheese', 'mozzarella, tomato sauce', 14]];

export default root => {
  const dial = make('div', {class: 'stage'}), out = status(), big = make('p', {class: 'count'}), rows = make('ul', {class: 'prices'});
  dial.innerHTML = svg('0 0 400 400', `<circle cx="200" cy="200" r="190" fill="var(--a)"/><circle cx="200" cy="200" r="150" fill="var(--c)"/><circle cx="200" cy="200" r="112" fill="var(--bg)"/><circle class="ring" cx="200" cy="200" r="170" pathLength="100" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-dasharray="0 100" transform="rotate(-90 200 200)"/><g transform="translate(200 196)"><path class="wine" d="M-44-52q0 62 44 62t44-62z" fill="#8b1e6e"/><path d="M-46-70q-8 82 46 84t46-84z" fill="none" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/><path d="M0 14v52M-30 68h60" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/></g>`, 'Happy hour clock');
  const ring = dial.querySelector('.ring');
  const pad = n => String(n).padStart(2, '0');
  let shown;
  const tick = () => {
    const n = austin(), on = ON.includes(n.day) && n.mins >= START && n.mins < END;
    let left, part;
    if (on) { left = (END - n.mins) * 60 - n.s; part = 1 - left / ((END - START) * 60); }
    else {
      let d = 0;
      while (!ON.includes((n.day + d) % 7) || (d === 0 && n.mins >= START)) d++;
      left = d * 86400 + (START - n.mins) * 60 - n.s; part = 1 - Math.min(1, left / 86400);
      big.dataset.when = `${d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : DAYS[(n.day + d) % 7]} at ${clock(START)}`;
    }
    const days = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
    big.textContent = `${days ? days + 'd ' : ''}${h}:${pad(m)}:${pad(s)}`;
    ring.setAttribute('stroke-dasharray', `${Math.max(1, part * 100)} 100`);
    const line = on ? 'left of happy hour. Pull up a chair.' : `until the next one. ${big.dataset.when}.`;
    if (out.textContent !== line) out.textContent = line;
    if (shown !== on) { shown = on; root.classList.toggle('on', on); }
  };
  rows.append(...PIZZAS.map(([name, what, price]) => make('li', {}, make('span', {}, make('b', {}, name), make('small', {}, what)), make('s', {'aria-label': `Regular price ${money(price)}`}, money(price)), make('b', {class: 'now'}, money(Math.round(price * 70) / 100)))));
  root.append(dial, make('div', {class: 'side'}, big, out, make('h3', {}, '30% off pizzas and wine bottles, Monday to Thursday, 3 to 6 PM. Dine-in only.'), rows));
  tick(); setInterval(tick, 1000);
};
