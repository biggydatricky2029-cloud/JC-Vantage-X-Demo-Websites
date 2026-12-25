// Big Vinny's: load a barbecue tray. Plates are priced by the number of meats, sides are extra.
import {make, chips, list, money, rnd, status, svg} from './kit.js';

const line = (d, color, width, more = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const repeat = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
// Each meat is drawn around 0, 0
const MEATS = {
  Brisket: repeat(4, i => `<g transform="translate(${-6 + i * 5} ${-66 + i * 40}) rotate(${-7 + rnd(i) * 6})"><path d="M-62-14q60-16 124 0 8 22-2 36-60 14-120 0-10-18-2-36z" fill="#2a130d"/><path d="M-58-7q58-14 116 0 5 16-2 26-56 12-112 0-7-14-2-26z" fill="#c8545a"/><path d="M-55-1q56-12 110 0 4 11-2 17-54 10-106 0-5-9-2-17z" fill="#93553a"/>${line('M-50 5q30-8 52-2t46-2', '#eec9a0', 3.5)}${line('M-44 12q40-6 84 0', '#b87a55', 2.5)}</g>`),
  'Spare ribs': repeat(4, i => `<g transform="translate(${-57 + i * 38} ${rnd(i + 3) * 8 - 4}) rotate(${-4 + i * 2.6})"><path d="M-6 62h12v26q-6 8-12 0z" fill="#f6ead4"/><path d="M-17-80q17-12 34 0 5 76 0 146-17 12-34 0-5-76 0-146z" fill="#7a2310"/>${line('M-9-68q-3 62 0 122', '#c9512a', 6)}${line('M7-60q3 50 0 100', '#54150a', 4)}</g>`),
  Turkey: repeat(5, i => `<g transform="translate(${rnd(i) * 14 - 7} ${-66 + i * 32}) rotate(${-10 + rnd(i + 7) * 14})"><ellipse rx="62" ry="24" fill="#4e3322"/><ellipse cy="-2" rx="58" ry="20" fill="#f4dfc3"/>${line('M-40-2q38-10 80 0', '#e2c3a0', 3)}</g>`),
  Sausage: repeat(2, i => `<g transform="translate(${-30 + i * 58} 0) rotate(${i ? 6 : -5})">${line('M0-68q-26 66 4 136', '#6d2210', 44)}${line('M0-68q-26 66 4 136', '#b5441f', 36)}${line('M-10-56q-18 54 2 104', '#ee9264', 6)}${repeat(5, k => line(`M${-22 + k} ${-44 + k * 22}l24-7`, '#7d2a14', 3.5))}</g>`)
};
const SIDES = {
  'Cole slaw': ['#eef2d6', i => line('M-9 0q5-8 10 0t9 0', ['#a9cf72', '#f7b25c', '#ffffff'][i % 3], 4)],
  'Potato salad': ['#f7dd8a', i => `<rect x="-7" y="-6" width="14" height="12" rx="4" fill="${i % 4 ? '#fff0b8' : '#c8402f'}"/>`],
  'Texas BBQ beans': ['#8e3a17', i => `<ellipse rx="8" ry="5.500" fill="${i % 2 ? '#5b210c' : '#b5582b'}"/>`],
  'Street corn': ['#ffcf3f', i => `<rect x="-5" y="-4" width="10" height="8" rx="3" fill="${i % 5 ? '#ffe37a' : '#d4391f'}"/>`]
};
const cup = ([base, bit], seed) => `<circle cy="5" r="47" fill="#0003"/><circle r="46" fill="#fffaf0"/><circle r="38" fill="${base}"/>${repeat(20, i => { const a = rnd(seed + i) * 6.283, r = Math.sqrt(rnd(seed + i + 40)) * 30; return `<g transform="translate(${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}) rotate(${Math.round(rnd(i) * 180)})">${bit(i)}</g>`; })}`;
const PLATE = `<rect x="6" y="14" width="608" height="438" rx="34" fill="#0003"/><rect x="6" y="6" width="608" height="438" rx="34" fill="#b9b4ae"/><rect x="18" y="18" width="584" height="414" rx="26" fill="#dcd8d2"/><path d="M40 44l250-12 286 14 6 180-8 176-280 12-262-10-8-190z" fill="#f7d3b4"/>${line('M160 36l-6 376M420 38l10 372M42 230l536-8', '#ecbf9b', 3)}<ellipse cx="300" cy="300" rx="190" ry="74" fill="#eab98f" opacity=".6"/>`;
const TRIMMINGS = `<g transform="translate(92 388) rotate(-9)"><path d="M-44-22q-8-20 14-22h60q22 2 14 22v34h-88z" fill="#c98a4b"/><path d="M-39-20q-6-15 11-17h56q17 2 11 17v28h-78z" fill="#fff3dd"/></g>${[[196, 398], [230, 410], [262, 394]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#5d8a2c"/><circle cx="${x}" cy="${y}" r="13" fill="#a9cc5c"/><circle cx="${x}" cy="${y}" r="5" fill="#dcebaa"/>`).join('')}${[[486, 400], [524, 392], [552, 412]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="21" ry="15" fill="none" stroke="#fff" stroke-width="6"/><ellipse cx="${x}" cy="${y}" rx="13" ry="8" fill="none" stroke="#e6cfe8" stroke-width="3"/>`).join('')}`;

export default (root, {menu, cart, options}) => {
  let meats = [0, 3], sides = [0, 2];
  const names = Object.keys(MEATS), dishes = Object.keys(SIDES);
  const at = name => menu.findIndex(m => m.name === name), price = () => meats.length ? options(menu[at('Meat plate')])[meats.length - 1][1] : 0, extra = n => options(menu[at(n)])[0][1];
  const stage = make('div', {class: 'stage'}), out = status(), buy = make('button', {class: 'btn', type: 'button'});
  const label = () => { buy.textContent = `Add tray, ${money(price() + sides.reduce((a, k) => a + extra(dishes[k]), 0))}`; buy.disabled = !meats.length; };
  const words = a => list(a.map(x => x.toLowerCase()));
  const draw = () => {
    const spots = {1: [310], 2: [205, 415], 3: [138, 310, 482]}[meats.length] ?? [];
    stage.innerHTML = svg('0 0 620 456', `${PLATE}${TRIMMINGS}${meats.map((m, i) => `<g transform="translate(${spots[i]} 262)"><g class="pop" style="--d:${i * 70}ms"><g>${MEATS[names[m]]}</g></g></g>`).join('')}${sides.map((k, i) => `<g transform="translate(${106 + i * 136} 88)"><g class="pop" style="--d:${i * 60}ms"><g>${cup(SIDES[dishes[k]], k * 30)}</g></g></g>`).join('')}`, 'Your tray');
    out.textContent = meats.length ? `${['One', 'Two', 'Three'][meats.length - 1]}-meat plate with ${words(meats.map(k => names[k]))}${sides.length ? `, plus ${words(sides.map(k => dishes[k] === 'Texas BBQ beans' ? 'beans' : dishes[k]))}` : ''}.` : 'Pick a meat to start.';
    label();
  };
  buy.onclick = () => {
    const i = at('Meat plate');
    cart.add(`${i}-${meats.join('')}`, {name: 'Meat plate', option: words(meats.map(k => names[k])), price: price(), src: menu[i].small});
    sides.forEach(k => { const j = at(dishes[k]); cart.add(`${j}-0`, {name: menu[j].name, option: '', price: extra(dishes[k]), src: menu[j].small}); });
    buy.textContent = 'Added'; setTimeout(label, 1100);
  };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'Meats'), chips(names, {max: 3, on: meats, label: 'Meats'}, x => { meats = x; draw(); }), make('h3', {}, 'Sides, $4 each'), chips(dishes, {on: sides, label: 'Sides'}, x => { sides = x; draw(); }), out, buy));
  draw();
};
