// Andino's: lift the lid, change the filling. In English or Spanish.
import {make, chips, money, rnd, status, svg, tr, onLang} from './kit.js';

const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
const BITS = {
  beef: i => line('M-20-4q12 10 20 1t20 4', i % 2 ? '#6b2c14' : '#8f4522', 8), chicken: i => line('M-20-4q12 10 20 1t20 4', i % 2 ? '#f0c98c' : '#dca55c', 8),
  beans: i => `<ellipse rx="10" ry="7" fill="${i % 3 ? '#22130f' : '#43261c'}"/>`, plantain: () => '<rect x="-19" y="-9" width="38" height="18" rx="9" fill="#d9771b"/><rect x="-14" y="-6" width="22" height="5" rx="2.500" fill="#ffb65a"/>',
  cheese: i => line('M-14 0q8-9 15 0t13 0', i % 2 ? '#fff8dc' : '#ffe9a3', 6.5), egg: i => `<path d="M-14 0q0-12 12-10 14-6 16 6 2 12-12 11-16 4-16-7z" fill="${i % 4 ? '#ffd84d' : '#ff9d3d'}"/>`
};
// Dish on the menu, English, Spanish, what goes in
const FILLS = [
  ['La Reina', 'La Reina, beef and cheese', 'La Reina de carne con queso', ['beef', 'cheese']], ['La Reina', 'La Reina, chicken and cheese', 'La Reina de pollo con queso', ['chicken', 'cheese']], ['Pabellón arepa', 'Pabellón', 'Pabellón', ['beef', 'beans', 'plantain', 'cheese']],
  ['Shredded beef or chicken', 'Shredded beef', 'Carne mechada', ['beef']], ['Shredded beef or chicken', 'Shredded chicken', 'Pollo mechado', ['chicken']], ['Scrambled eggs', 'Scrambled eggs', 'Huevos revueltos', ['egg']], ['Cheese', 'Cheese', 'Queso', ['cheese']]
];
const stuffing = kinds => Array.from({length: 46}, (_, i) => {
  const t = i / 45, x = 78 + t * 256, y = 212 + Math.sin(t * Math.PI) * 22 - rnd(i) * 30;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(rnd(i + 5) * 60 - 30)})">${BITS[kinds[i % kinds.length]](i)}</g>`;
}).join('');
const toast = (cx, cy, list) => list.map(([x, y, rx, ry]) => `<ellipse cx="${cx + x}" cy="${cy + y}" rx="${rx}" ry="${ry}" fill="#b8671f" opacity=".75"/>`).join('');

export default (root, {menu, cart, options}) => {
  let k = 2;
  const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'}), out = status(), buy = make('button', {class: 'btn', type: 'button'});
  stage.innerHTML = svg('0 0 420 350', `<g class="steam" stroke="#fff" stroke-opacity=".7" stroke-width="7" fill="none" stroke-linecap="round"><path d="M150 60q-12-18 0-34t0-34"/><path d="M206 48q-12-18 0-34t0-34"/><path d="M262 60q-12-18 0-34t0-34"/></g><ellipse cx="210" cy="300" rx="206" ry="40" fill="#2a120c"/><ellipse cx="210" cy="292" rx="200" ry="36" fill="#4a261b"/><path d="M58 226q0 74 152 74t152-74z" fill="#d99e46"/><ellipse cx="210" cy="226" rx="152" ry="48" fill="#fff0c9"/><path d="M58 226q0 60 152 60t152-60q0 74-152 74T58 226z" fill="#e8b45e"/>${toast(210, 284, [[-70, -8, 26, 8], [10, 2, 34, 8], [84, -10, 22, 7]])}<g class="fill"></g><g class="lid"><path d="M58 206q0-104 152-104t152 104q-20 34-152 34T58 206z" fill="#e8b45e"/><path d="M66 198q4-88 144-88t144 88q-30 24-144 24T66 198z" fill="#f7d489"/>${toast(210, 160, [[-64, 6, 38, 17], [22, -16, 46, 18], [88, 16, 24, 12], [-8, 28, 26, 9]])}<path d="M92 176q20-46 84-52" stroke="#fff3cf" stroke-width="8" fill="none" stroke-linecap="round"/></g>`, 'Arepa');
  const fill = stage.querySelector('.fill'), lid = stage.querySelector('.lid');
  const index = () => menu.findIndex(m => m.name === FILLS[k][0]), price = () => options(menu[index()])[0][1], name = () => tr(FILLS[k][1], FILLS[k][2]);
  const label = () => { buy.textContent = `${tr('Add', 'Agregar')}, ${money(price())}`; };
  let timer;
  const draw = () => {
    out.textContent = name(); label();
    lid.classList.add('open'); clearTimeout(timer);
    timer = setTimeout(() => { fill.innerHTML = stuffing(FILLS[k][3]); lid.classList.remove('open'); }, fill.innerHTML ? 260 : 0);
  };
  buy.onclick = () => {
    const i = index(), two = FILLS.filter(f => f[0] === FILLS[k][0]).length > 1;
    cart.add(`${i}-a${k}`, {name: two ? 'Arepa' : menu[i].name, option: two ? FILLS[k][1] : '', price: price(), src: menu[i].small});
    buy.textContent = tr('Added', 'Agregado'); setTimeout(label, 1100);
  };
  const build = () => { side.replaceChildren(chips(FILLS.map(f => tr(f[1], f[2])), {one: true, on: [k], label: tr('Filling', 'Relleno')}, ([i]) => { k = i; draw(); }), out, buy); draw(); };
  root.append(stage, side); build(); onLang(build);
};
