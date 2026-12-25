// S-H Donuts: fill a box of twelve. Each spot remembers what's in it, and the price keeps up.
import {make, money, rnd, status, svg} from './kit.js';

const dough = '<circle r="44" cy="3" fill="#b5702c"/><circle r="44" fill="#e9a852"/>', hole = '<circle r="13" fill="#8a4f1c"/><circle r="11" fill="#f58abb"/>';
const bits = (n, lo, hi, colors) => Array.from({length: n}, (_, i) => { const a = i / n * 6.283 + rnd(i), r = lo + rnd(i + 7) * (hi - lo); return `<rect x="-5" y="-1.700" width="10" height="3.400" rx="1.700" fill="${colors[i % colors.length]}" transform="translate(${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}) rotate(${Math.round(rnd(i + 3) * 180)})"/>`; }).join('');
const icing = c => `<path d="M0-38C14-39 27-31 34-19 41-6 38 6 34 18 29 32 14 35 2 38-12 40-26 33-33 20-40 8-38-6-32-19-25-32-13-37 0-38z" fill="${c}"/>`;
const swirl = '<path d="M0 0q8-6 12 3 2 14-14 13-18-4-13-22 8-18 28-10 20 12 11 34" fill="none" stroke="#8a4a1c" stroke-width="5" stroke-linecap="round"/>';
const DONUTS = [
  ['Glazed', dough + `<circle r="39" fill="#f8cf8c"/><path d="M-26-20q14-16 34-12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>` + hole],
  ['Iced', dough + icing('#ff3f8e') + '<path d="M-24-18q12-14 30-12" stroke="#ffc1dc" stroke-width="5" fill="none" stroke-linecap="round"/>' + hole],
  ['Old-fashioned or sprinkle', dough + icing('#5a2616') + bits(24, 18, 34, ['#ff3f8e', '#ffd23f', '#35b6e6', '#5ccb5f', '#fff']) + hole],
  ['Filled', dough + '<circle r="38" fill="#f0bb6c"/>' + bits(40, 2, 36, ['#fff']) + '<circle cx="30" cy="20" r="8" fill="#c81d3c"/>'],
  ['Apple fritter', '<path d="M-42 2q-4-20 14-24 4-20 24-14 18-10 26 8 22 2 18 24 4 20-16 24-8 20-28 12-20 6-24-10-18-2-14-20z" fill="#9c5a22"/><path d="M-34 0q0-16 14-16 6-16 20-8 16-6 20 8 16 4 10 18 2 14-14 16-8 12-22 6-14 2-16-8-14-2-12-16z" fill="#c67c35"/><path d="M-22-6q10 6 18-2t18 2M-16 12q12 6 18-2t18 0" stroke="#f3cf93" stroke-width="5" fill="none" stroke-linecap="round"/>'],
  ['Cinnamon roll', dough + '<circle r="40" fill="#efb669"/>' + swirl + '<path d="M-30-8q14 10 24-2t30 4M-24 16q16 8 26-2t22 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'],
  ['Long john', '<g transform="rotate(-24)"><rect x="-46" y="-19" width="92" height="42" rx="20" fill="#b5702c"/><rect x="-46" y="-22" width="92" height="42" rx="20" fill="#e9a852"/><path d="M-40-4q0-15 15-15h50q15 0 15 15 0 10-8 8t-14 3-16-2-16 3-14-3-12-1z" fill="#5a2616"/></g>'],
  ['Bear claw', '<path d="M-42 14q-6-34 22-40 34-10 56 10 14 20 2 34l-11-9-5 16-13-13-7 17-12-15-10 15-9-17z" fill="#d18a3b"/><path d="M-28-8q24-20 54 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#ffe7c2" stroke="#a5682a" stroke-width="1.500"><ellipse cx="-14" cy="0" rx="8" ry="4.500" transform="rotate(20 -14 0)"/><ellipse cx="8" cy="-6" rx="8" ry="4.500" transform="rotate(-24 8 -6)"/><ellipse cx="22" cy="8" rx="8" ry="4.500" transform="rotate(12 22 8)"/></g>']
];
const pic = k => svg('-50 -50 100 100', DONUTS[k][1]);

export default (root, {menu, cart, options}) => {
  const box = Array(12).fill(null), crate = make('div', {class: 'crate'}), out = status(), buy = make('button', {class: 'btn', type: 'button'});
  const at = k => menu.findIndex(m => m.name === DONUTS[k][0]), price = k => options(menu[at(k)])[0][1];
  const spots = box.map((_, i) => make('button', {type: 'button', onclick() { if (box[i] === null) return; box[i] = null; draw(); }}));
  const label = () => { const n = box.filter(x => x !== null).length; buy.disabled = !n; buy.textContent = n ? `Add ${n}, ${money(box.reduce((a, k) => a + (k === null ? 0 : price(k)), 0))}` : 'Add to order'; };
  const draw = fresh => {
    spots.forEach((b, i) => { const k = box[i]; b.disabled = k === null; b.setAttribute('aria-label', k === null ? `Spot ${i + 1}, empty` : `${menu[at(k)].name}. Take it out`); b.innerHTML = k === null ? '' : `<span class="${fresh === true || fresh === i ? 'pop' : ''}" style="display:block;--d:${fresh === true ? i * 45 : 0}ms">${pic(k)}</span>`; });
    const left = box.filter(x => x === null).length;
    out.textContent = left === 12 ? 'Tap a donut to start.' : left ? `${left} to go. Tap one in the box to take it out.` : 'That’s a full dozen.'; label();
  };
  const put = k => { const i = box.indexOf(null); if (i < 0) { out.textContent = 'The box is full. Take one out first.'; return; } box[i] = k; draw(i); };
  buy.onclick = () => { box.forEach(k => { if (k !== null) cart.add(`${at(k)}-0`, {name: menu[at(k)].name, option: '', price: price(k), src: menu[at(k)].small}); }); buy.textContent = 'Added'; setTimeout(label, 1100); };
  const picks = make('div', {class: 'picks'}, ...DONUTS.map(([name], k) => { const b = make('button', {type: 'button', onclick: () => put(k)}); b.innerHTML = `${pic(k)}<span>${name === 'Old-fashioned or sprinkle' ? 'Sprinkle' : name}</span>`; return b; }));
  crate.append(...spots);
  root.append(make('div', {class: 'stage'}, crate), make('div', {class: 'side'}, picks, out, make('div', {class: 'btns'}, buy, make('button', {class: 'link', type: 'button', onclick() { box.forEach((_, i) => { box[i] = Math.floor(Math.random() * DONUTS.length); }); draw(true); }}, 'Surprise me'), make('button', {class: 'link', type: 'button', onclick() { box.fill(null); draw(); }}, 'Empty it'))));
  [1, 0, 2, 7, 5].forEach((k, i) => { box[i] = k; }); draw();
};
