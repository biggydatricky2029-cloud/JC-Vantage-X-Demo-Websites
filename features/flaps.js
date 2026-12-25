// Lucky Halal: a split-flap departures board. Every flight is a dish at its menu price.
import {make, chips, money, status, still} from './kit.js';

const TO = {
  Kathmandu: ['Steamed momos', 'Chilli momo', 'Lamb sekuwa', 'Chow mein', 'Daal tadka', 'Goat curry'],
  Delhi: ['Butter chicken', 'Biryani', 'Tikka masala', 'Saag paneer', 'Tandoori chicken', 'Veggie samosas', 'Mango lassi'],
  Athens: ['Over rice', 'Wraps', 'Lamb seekh kebab', 'Fries', 'Chicken tikka kebab'],
  Chennai: ['Chicken 65', 'Bhindi masala', 'Naan'], Shanghai: ['Chili chicken', 'Chicken Manchurian', 'Fried rice']
};
const GLYPHS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,$';
const PICKS = {Everywhere: Object.keys(TO), Kathmandu: ['Kathmandu'], Delhi: ['Delhi'], Athens: ['Athens'], 'Surprise me': null};
const LONG = {place: 11, dish: 22, price: 6};

export default (root, {menu, cart, options}) => {
  const board = make('div', {class: 'board'}), out = status(), shuffle = l => [...l].sort(() => Math.random() - .5);
  const cells = n => make('span', {class: 'fls', 'aria-hidden': 'true'}, ...Array.from({length: n}, () => make('span', {class: 'fl'}, ' ')));
  // Rolls each letter forward through the alphabet until it lands
  const turn = (box, text, wait) => [...box.children].forEach((c, i) => {
    const goal = (text[i] ?? ' ').toUpperCase(); clearInterval(c.t); if (still) { c.textContent = goal; return; }
    if (c.textContent === goal) return; let at = Math.max(0, GLYPHS.indexOf(goal) - 4 - Math.floor(Math.random() * 7));
    c.t = setTimeout(() => { c.classList.add('go'); c.t = setInterval(() => { at++; const g = GLYPHS[Math.min(at, GLYPHS.indexOf(goal))] ?? goal; c.textContent = g; if (g === goal || at > GLYPHS.length) { c.textContent = goal; clearInterval(c.t); c.classList.remove('go'); } }, 48); }, wait + i * 16);
  });
  const rows = Array.from({length: 6}, () => { const parts = [cells(4), cells(LONG.place), cells(LONG.dish), cells(LONG.price)], b = make('button', {class: 'fly', type: 'button', 'aria-label': 'Flight loading'}, ...parts); return {b, parts}; });
  const load = places => {
    const all = shuffle(places).flatMap(p => shuffle(TO[p]).map(d => [p, d])), used = new Set(), list = [];
    // One from each place first, then fill the board
    for (const p of places) { const x = all.find(a => a[0] === p); if (x && list.length < 6) { list.push(x); used.add(x[1]); } } all.forEach(x => { if (list.length < 6 && !used.has(x[1])) { list.push(x); used.add(x[1]); } });
    rows.forEach(({b, parts}, r) => {
      const f = list[r]; b.hidden = !f; if (!f) return; const i = menu.findIndex(m => m.name === f[1]), [size, price] = options(menu[i])[0], full = f[1] + (size ? ` ${size.split(' or ')[0].split(',')[0]}` : ''), name = full.length > LONG.dish ? f[1] : full;
      [`LH${10 + i}`, f[0], name, money(price)].forEach((t, k) => turn(parts[k], k === 3 ? t.padStart(LONG.price) : t, r * 90 + k * 60)); b.setAttribute('aria-label', `${f[1]}${size ? `, ${size}` : ''}, ${money(price)}. Add to order`);
      b.onclick = () => { cart.add(`${i}-0`, {name: f[1], option: size, price, src: menu[i].small}); out.textContent = `${f[1]} to ${f[0]}, boarding now. It’s in your order.`; };
    });
  };
  const names = Object.keys(PICKS); board.append(make('div', {class: 'heads', 'aria-hidden': 'true'}, ...['Flight', 'To', 'Carrying', 'Fare'].map(t => make('span', {}, t))), ...rows.map(r => r.b));
  root.append(chips(names, {one: true, on: [0], label: 'Destination'}, ([k]) => { load(PICKS[names[k]] ?? shuffle(Object.keys(TO)).slice(0, 2)); out.textContent = k ? '' : 'All flights leave from 1130 Airport.'; }), board, out);
  out.textContent = 'All flights leave from 1130 Airport.';
  const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); load(PICKS.Everywhere); } }, {threshold: .25}); eye.observe(root);
};
