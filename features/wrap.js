// Reem's: lay the fillings on the flatbread, then roll it.
import {make, chips, list, money, rnd, status, svg} from './kit.js';

const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const MAINS = [
  ['Falafel wrap', 'Falafel', i => i % 6 ? '' : '<circle r="27" fill="#6b3c12"/><circle r="24" fill="#9a5c1f"/><g fill="#5f8a2e"><circle cx="-8" cy="-6" r="3.500"/><circle cx="7" cy="4" r="4"/><circle cx="-3" cy="10" r="3"/></g><path d="M-14-10q8-9 18-6" stroke="#c98a45" stroke-width="4" fill="none" stroke-linecap="round"/>'],
  ['Chicken shawirmah wrap', 'Chicken shawirmah', i => `<path d="M-17-5q16-10 34 1-2 11-16 12-16 0-18-13z" fill="${i % 3 ? '#e0a04a' : '#b8702a'}"/>`],
  ['Wagyu beef and lamb wrap', 'Wagyu beef and lamb', i => `<path d="M-19-4q18-9 38 0-4 10-18 10-16 0-20-10z" fill="${i % 3 ? '#7a4322' : '#54290f'}"/>`]
];
const EXTRAS = [
  ['Hummus', n => `<path d="M92 ${n}q110-34 336 0 10 44-26 54-130 22-286 0-32-14-24-54z" fill="#ecd29a"/>${line(`M126 ${n + 18}q130-22 270 2M140 ${n + 38}q120 16 240-2`, '#fff0c9', 6)}`, 0],
  ['Cucumber', (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#3f8f3a"/><circle cx="${x}" cy="${y}" r="14" fill="#d8f0b8"/><circle cx="${x}" cy="${y}" r="6" fill="#b5dc8a"/>`, 5], ['Tomato', (x, y) => `<circle cx="${x}" cy="${y}" r="18" fill="#c9261c"/><circle cx="${x}" cy="${y}" r="13" fill="#f0594a"/><path d="M${x - 8} ${y}h16M${x} ${y - 8}v16" stroke="#ffd1a8" stroke-width="3"/>`, 5],
  ['Pickles', (x, y) => `<rect x="${x - 22}" y="${y - 7}" width="44" height="14" rx="7" fill="#6f8f1f"/><rect x="${x - 17}" y="${y - 4}" width="30" height="4" rx="2" fill="#b3cf57"/>`, 4], ['Pickled turnips', (x, y) => `<rect x="${x - 21}" y="${y - 7}" width="42" height="14" rx="3" fill="#cf2468"/><rect x="${x - 21}" y="${y - 7}" width="42" height="5" rx="2.500" fill="#ff7fb0"/>`, 6],
  ['Tahini', n => line(`M100 ${n}q22-32 44 0t44 0 44 0 44 0 44 0 44 0 44 0`, '#fff8e4', 10), 1]
];
const speck = Array.from({length: 26}, (_, i) => { const a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 40)) * .92; return `<ellipse cx="${(260 + 244 * r * Math.cos(a)).toFixed(1)}" cy="${(190 + 170 * r * Math.sin(a)).toFixed(1)}" rx="${4 + rnd(i + 80) * 13}" ry="${3 + rnd(i + 80) * 7}" fill="#c98d44" opacity=".6"/>`; }).join('');

export default (root, {menu, cart, options}) => {
  let main = 1, extra = [0, 1, 2, 3, 4, 5], rolled = false;
  const stage = make('div', {class: 'stage'}), out = status(), roll = make('button', {class: 'btn alt', type: 'button'}), buy = make('button', {class: 'btn', type: 'button'});
  const at = () => menu.findIndex(m => m.name === MAINS[main][0]), price = () => options(menu[at()])[0][1];
  const has = n => extra.includes(EXTRAS.findIndex(e => e[0] === n)), art = n => EXTRAS.find(e => e[0] === n);
  const row = (n, y, seed) => { if (!has(n)) return ''; const [, fn, count] = art(n); return Array.from({length: count}, (_, i) => fn(118 + (i + .5) * 284 / count + rnd(seed + i) * 12, y + rnd(seed + i + 5) * 12)).join(''); };
  const label = () => { buy.textContent = `Add, ${money(price())}`; };
  const draw = () => {
    stage.innerHTML = svg('0 0 520 400', `<g class="flat${rolled ? ' gone' : ''}"><ellipse cx="260" cy="200" rx="254" ry="182" fill="#0002"/><ellipse cx="260" cy="190" rx="254" ry="182" fill="#d9a35a"/><ellipse cx="260" cy="186" rx="246" ry="174" fill="#f6dca6"/>${speck}${has('Hummus') ? art('Hummus')[1](168) : ''}${row('Cucumber', 150, 3)}${row('Tomato', 236, 9)}${Array.from({length: 24}, (_, i) => { const x = 112 + i % 12 * 27 + rnd(i) * 10, y = 178 + Math.floor(i / 12) * 26 + rnd(i + 8) * 10; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(rnd(i + 2) * 50 - 25)})">${MAINS[main][2](i)}</g>`; }).join('')}${row('Pickles', 168, 14)}${row('Pickled turnips', 214, 21)}${has('Tahini') ? art('Tahini')[1](196) : ''}</g>
<g class="rolled${rolled ? ' here' : ''}"><path d="M196 34q64-34 128 0l18 236q-82 26-164 0z" fill="#f6dca6"/><path d="M196 34q64-34 128 0 6 26-6 38-58 22-116 0-12-14-6-38z" fill="#e9c27f"/><ellipse cx="260" cy="46" rx="52" ry="19" fill="#8a4a1c"/>${Array.from({length: 9}, (_, i) => `<circle cx="${222 + i * 9.500}" cy="${40 + rnd(i) * 14}" r="8" fill="${[has('Tomato') ? '#e0402f' : '#b8702a', has('Cucumber') ? '#8ccb5a' : '#9a5c1f', has('Pickled turnips') ? '#cf2468' : '#b8702a'][i % 3]}"/>`).join('')}${line('M212 92q30 60 22 150M300 84q-18 70-10 160', '#d9a35a', 5)}<path d="M168 178l184-20 16 214q-108 26-216 0z" fill="#dfe6ea"/><path d="M168 178l184-20 3 40-190 20z" fill="#f7fafb"/>${line('M190 236l20 130M240 226l8 146M300 222l-10 150M338 214l-4 150', '#b6c3ca', 4)}</g>`, rolled ? 'A rolled wrap' : 'An open flatbread with fillings');
    const extras = extra.map(k => EXTRAS[k][0].toLowerCase());
    out.textContent = `${MAINS[main][1]}${extras.length ? ' with ' + list(extras) : ', and nothing else'}.`; roll.textContent = rolled ? 'Open it' : 'Roll it'; label();
  };
  roll.onclick = () => { rolled = !rolled; stage.querySelector('.flat').classList.toggle('gone', rolled); stage.querySelector('.rolled').classList.toggle('here', rolled); roll.textContent = rolled ? 'Open it' : 'Roll it'; };
  buy.onclick = () => { const none = EXTRAS.filter((_, k) => !extra.includes(k)).map(e => e[0].toLowerCase()); cart.add(`${at()}-${extra.length}${none.join('')}`, {name: menu[at()].name, option: none.length ? `no ${list(none)}` : '', price: price(), src: menu[at()].small}); buy.textContent = 'Added'; setTimeout(label, 1100); };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'Start with'), chips(MAINS.map(m => m[1]), {one: true, on: [main], label: 'Main'}, ([i]) => { main = i; rolled = false; draw(); }), make('h3', {}, 'Then'), chips(EXTRAS.map(e => e[0]), {on: extra, label: 'Fillings'}, x => { extra = x; rolled = false; draw(); }), out, make('div', {class: 'btns'}, roll, buy)));
  draw();
};
