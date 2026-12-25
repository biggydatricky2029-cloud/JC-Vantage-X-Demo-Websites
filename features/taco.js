// El Buen Sazon: pick a taco, sope or gordita, then the meat. Every combination is on the truck's menu.
import {make, chips, money, rnd, status, svg, tr, onLang} from './kit.js';

const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cube = (a, b) => i => `<rect x="-9" y="-7" width="18" height="14" rx="4" fill="${i % 3 ? a : b}"/>`, shred = (a, b) => i => line('M-13-3q9 7 14 1t12 3', i % 2 ? a : b, 5.5), crumb = i => `<circle r="${5 + i % 3 * 2}" fill="${i % 2 ? '#b32615' : '#d9421f'}"/>`;
const BITS = {
  onion: () => '<rect x="-4" y="-4" width="8" height="8" rx="2" fill="#fffdf7"/>', cilantro: () => '<path d="M0-9q8 0 5 7 6 5-2 9-3 4-7-1-7-2-3-8 1-6 7-7z" fill="#3a9444"/>', cheese: () => line('M-8 0h16', '#fff2c4', 4.5),
  lettuce: i => line('M-15 0q5-9 10 0t10 0 10 0', i % 2 ? '#7cc04a' : '#a6d86a', 6), cabbage: i => line('M-13 0q6-8 13 0t13 0', i % 2 ? '#f3f0df' : '#c9a3d6', 5), pineapple: () => '<path d="M-10 8L0-11 10 8z" fill="#ffd93b"/>',
  pepper: i => line('M-13 2q13-9 26 0', i % 2 ? '#d3302a' : '#3f9440', 7), radish: () => '<circle r="9" fill="#e0316d"/><circle r="6.500" fill="#fff"/>', salsa: () => '<ellipse rx="10" ry="6" fill="#e23a2a"/>'
};
// What the menu calls it, how it joins a Spanish name, one bite of it, and what goes on it in a taco
const MEATS = [
  ['Quesabirrias', '', shred('#7a2a12', '#9c3b1b'), ['onion', 'cilantro']],
  ['Al pastor', 'al pastor', cube('#cf4a1d', '#e8703a'), ['pineapple', 'onion', 'cilantro', 'cabbage']],
  ['Campechano', 'campechano', i => (i % 2 ? cube('#74401f', '#5a2d14') : crumb)(i), ['onion', 'cilantro', 'salsa']],
  ['Chicken fajita', 'de fajita de pollo', cube('#eab366', '#d38f3f'), ['pepper', 'onion', 'cabbage', 'cilantro', 'radish']],
  ['Steak', 'de bistec', cube('#74401f', '#5a2d14'), ['onion', 'cilantro']],
  ['Chorizo', 'de chorizo', crumb, ['lettuce', 'cilantro', 'radish', 'salsa']],
  ['Lengua', 'de lengua', cube('#a8674a', '#c08463'), ['onion', 'cilantro']],
  ['Tripe', 'de tripas', i => `<circle r="8" fill="none" stroke="${i % 2 ? '#d9a262' : '#c08544'}" stroke-width="6"/>`]
];
const put = (x, y, turn, art) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(turn)})">${art}</g>`;
// Pieces along the open edge of something folded, centered on 200, 262
const rim = (n, seed, piece, inner = 146, spread = 26, squash = 1.12) => Array.from({length: n}, (_, i) => { const a = Math.PI * (1.06 + .88 * (i + rnd(seed + i)) / n), r = inner + rnd(seed + i * 3) * spread; return put(200 + r * Math.cos(a), 262 + r * squash * Math.sin(a), rnd(seed + i) * 180, piece(i)); }).join('');
// Pieces spread over an oval
const heap = (n, seed, piece, cx, cy, rx, ry) => Array.from({length: n}, (_, i) => { const a = rnd(seed + i) * 6.283, r = Math.sqrt(rnd(seed + i + 50)); return put(cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry, rnd(seed + i + 9) * 180, piece(i)); }).join('');
const SHADOW = '<ellipse cx="200" cy="278" rx="176" ry="14" fill="#0004"/>';
const shell = (back, front, edge, spots) => [`${SHADOW}<path d="M28 264a172 192 0 0 1 344 0z" fill="${back}"/>`, `<path d="M44 266a156 168 0 0 1 312 0q-156 20-312 0z" fill="${front}"/>${line('M60 262a142 150 0 0 1 120-140', edge, 7)}<g fill="${spots}"><circle cx="128" cy="204" r="9"/><circle cx="214" cy="160" r="12"/><circle cx="272" cy="220" r="8"/><circle cx="178" cy="240" r="6"/><circle cx="246" cy="190" r="5"/></g>`];
const CORN = shell('#d99527', '#f8c856', '#fde08e', '#d99527'), RED = shell('#93350f', '#d9652a', '#f5a071', '#a33d12');
// Cheese running out of the fold
const MELT = line('M45 248A156 168 0 0 1 355 248', '#ffcf4d', 12) + [[158, 34], [139, 16], [122, 46], [103, 22], [86, 52], [68, 20], [50, 40], [31, 18], [18, 26]].map(([a, d]) => line(`M${(200 + 155 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(266 - 167 * Math.sin(a * Math.PI / 180)).toFixed(1)}v${d}`, '#ffcf4d', 14)).join('') + line('M78 188A152 164 0 0 1 150 112', '#ffe99a', 4);
const POCKET = ['<path d="M46 262q-8-118 154-122 162 4 154 122z" fill="#c98527"/>', `<path d="M40 254q4-94 160-96 156 2 160 96 2 24-26 24H66q-28 0-26-24z" fill="#eeb452"/>${line('M66 242q12-58 104-68', '#fbdc96', 9)}<g fill="#b86f1d"><ellipse cx="150" cy="222" rx="18" ry="9"/><ellipse cx="252" cy="204" rx="22" ry="10"/><ellipse cx="292" cy="246" rx="13" ry="6"/><ellipse cx="204" cy="252" rx="12" ry="5"/></g>`];

// English, Spanish, what it is, which meats it comes with, the drawing
const WAYS = [
  ['Taco', 'Taco', null, [0, 1, 2, 3, 4, 5, 6], ([, , bite, top], k) => { const [back, front] = k ? CORN : RED; return back + rim(26, 3, bite) + top.map((t, i) => rim(top.length > 3 ? 7 : 11, 31 + i * 26, BITS[t], 156, 28)).join('') + front + (k ? '' : MELT); }],
  ['Sope', 'Sope', ['Thick fried masa with the meat on top.', 'Masa gruesa y frita con la carne encima.'], [1, 3, 4, 5, 6, 7], ([, , bite]) => { const edge = (r, dy, color) => Array.from({length: 22}, (_, i) => { const a = i / 22 * 6.283; return `<circle cx="${(200 + 150 * Math.cos(a)).toFixed(1)}" cy="${(dy + 66 * Math.sin(a)).toFixed(1)}" r="${r + i % 2 * 3}" fill="${color}"/>`; }).join(''); return `<ellipse cx="200" cy="262" rx="178" ry="26" fill="#0004"/><ellipse cx="200" cy="212" rx="166" ry="74" fill="#b8731f"/>${edge(24, 206, '#b8731f')}<ellipse cx="200" cy="184" rx="160" ry="74" fill="#eeb452"/>${edge(25, 182, '#eeb452')}${edge(17, 176, '#fad889')}<ellipse cx="200" cy="180" rx="140" ry="60" fill="#8a4a16"/>${heap(54, 3, bite, 200, 172, 128, 50)}${heap(40, 71, bite, 200, 146, 88, 36)}${heap(16, 120, bite, 200, 124, 46, 20)}${heap(22, 33, BITS.cheese, 200, 146, 104, 46)}${heap(12, 60, BITS.cilantro, 200, 140, 96, 44)}`; }],
  ['Gordita', 'Gordita', ['A thick corn pocket with the meat inside.', 'Rellena de carne.'], [1, 3, 4, 5, 6, 7], ([, , bite]) => SHADOW + POCKET[0] + rim(20, 11, bite, 126, 20, .9) + rim(24, 3, bite, 140, 22, .92) + rim(13, 57, BITS.cheese, 150, 24, .92) + rim(9, 80, BITS.cilantro, 154, 22, .92) + POCKET[1]]
];

export default (root, {menu, cart, options}) => {
  let way = 0, meat = 0;
  const find = name => menu.findIndex(m => m.name === name);
  const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'}), meats = make('div'), out = status(), buy = make('button', {class: 'btn', type: 'button'});
  // A taco is its own dish on the menu. A sope or gordita is one dish with a choice of meat.
  const dish = () => { const i = find(way ? WAYS[way][0] : MEATS[meat][0]); return {i, m: menu[i], price: options(menu[i])[0][1]}; };
  const spanish = k => menu[find(MEATS[k][0])]?.es[0] ?? 'Tripas';
  const name = () => {
    const [en, es] = WAYS[way], [men, joined] = MEATS[meat];
    return meat ? tr(`${men} ${en.toLowerCase()}`, `${es} ${joined}`) : 'Quesabirria';
  };
  const label = () => { buy.textContent = `${tr('Add', 'Agregar')}, ${money(dish().price)}`; };
  const draw = () => {
    const {m} = dish(), about = WAYS[way][2];
    stage.innerHTML = svg('0 0 400 300', `<g class="pop"><g>${WAYS[way][4](MEATS[meat], meat)}</g></g>`, name());
    out.replaceChildren(make('b', {}, name()), about ? tr(...about) : `${tr(m.desc, m.es[1])}.`);
    label();
  };
  const pick = () => {
    const has = WAYS[way][3];
    if (!has.includes(meat)) meat = has[0];
    meats.replaceChildren(chips(has.map(k => tr(k ? MEATS[k][0] : 'Birria', k ? spanish(k) : 'Birria')), {one: true, on: [has.indexOf(meat)], label: tr('The meat', 'La carne')}, ([i]) => { meat = has[i]; draw(); }));
    draw();
  };
  buy.onclick = () => {
    const {i, m, price} = dish();
    cart.add(way ? `${i}-m${meat}` : `${i}-0`, {name: m.name, option: way ? MEATS[meat][0] : '', price, src: m.small});
    buy.textContent = tr('Added', 'Agregado'); setTimeout(label, 1100);
  };
  const build = () => {
    side.replaceChildren(chips(WAYS.map(([en, es]) => tr(en, es)), {one: true, on: [way], label: tr('Taco, sope or gordita', 'Taco, sope o gordita')}, ([i]) => { way = i; pick(); }), make('h3', {}, tr('The meat', 'La carne')), meats, out, buy);
    pick();
  };
  root.append(stage, side);
  build(); onLang(build);
};
