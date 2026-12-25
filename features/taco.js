// El Buen Sazon: eight meats, eight ways to have them, in English or Spanish.
import {make, chips, list, messageButton, rnd, status, svg, tr, onLang} from './kit.js';

const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
// English, Spanish, colors, and one bite of it
const strip = (a, b) => i => line('M-13 2q13-9 26 0', i % 3 ? a : b, 9), cube = (a, b) => i => `<rect x="-9" y="-7" width="18" height="14" rx="4" fill="${i % 3 ? a : b}"/>`, shred = (a, b) => i => line('M-13-3q9 7 14 1t12 3', i % 2 ? a : b, 5.5);
const MEATS = [
  ['Beef fajita', 'Fajita de res', strip('#6b3418', '#8f4d26')], ['Chicken', 'Pollo', cube('#eab366', '#d38f3f')], ['Al pastor', 'Al pastor', i => i % 7 === 3 ? '<path d="M-9 7L0-10 9 7z" fill="#ffd23f"/>' : cube('#cf4a1d', '#e8703a')(i)], ['Steak', 'Bistec', cube('#74401f', '#5a2d14')],
  ['Carnitas', 'Carnitas', shred('#b8733c', '#d49a5c')], ['Barbacoa', 'Barbacoa', shred('#7a3518', '#9a4a22')], ['Chorizo', 'Chorizo', i => `<circle r="${5 + i % 3 * 2}" fill="${i % 2 ? '#b32615' : '#d9421f'}"/>`], ['Tripas', 'Tripas', i => `<circle r="8" fill="none" stroke="${i % 2 ? '#d9a262' : '#c08544'}" stroke-width="6"/>`]];
const BITS = {
  onion: () => '<rect x="-4" y="-4" width="8" height="8" rx="2" fill="#fffdf7"/>', cilantro: () => '<path d="M0-9q8 0 5 7 6 5-2 9-3 4-7-1-7-2-3-8 1-6 7-7z" fill="#3a9444"/>', cheese: () => line('M-8 0h16', '#fff2c4', 4.5),
  lettuce: i => line('M-15 0q5-9 10 0t10 0 10 0', i % 2 ? '#7cc04a' : '#a6d86a', 6), beans: () => '<ellipse rx="8" ry="5.500" fill="#5d2411"/>', rice: () => '<ellipse rx="5" ry="2.200" fill="#ffc98a"/>', tomato: () => '<rect x="-5" y="-5" width="10" height="10" rx="3" fill="#e23a2a"/>'
};
const put = (x, y, turn, art) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(turn)})">${art}</g>`;
// Pieces along the open edge of something folded, centered on 200, 262
const rim = (n, seed, piece, inner = 146, spread = 26, squash = 1.12) => Array.from({length: n}, (_, i) => { const a = Math.PI * (1.06 + .88 * (i + rnd(seed + i)) / n), r = inner + rnd(seed + i * 3) * spread; return put(200 + r * Math.cos(a), 262 + r * squash * Math.sin(a), rnd(seed + i) * 180, piece(i)); }).join('');
// Pieces spread over an oval
const heap = (n, seed, piece, cx, cy, rx, ry) => Array.from({length: n}, (_, i) => { const a = rnd(seed + i) * 6.283, r = Math.sqrt(rnd(seed + i + 50)); return put(cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry, rnd(seed + i + 9) * 180, piece(i)); }).join('');
const SHADOW = '<ellipse cx="200" cy="278" rx="176" ry="14" fill="#0004"/>';
const shell = (back, front, edge, spots) => [`${SHADOW}<path d="M28 264a172 192 0 0 1 344 0z" fill="${back}"/>`, `<path d="M44 266a156 168 0 0 1 312 0q-156 20-312 0z" fill="${front}"/>${line('M60 262a142 150 0 0 1 120-140', edge, 7)}<g fill="${spots}"><circle cx="128" cy="204" r="9"/><circle cx="214" cy="160" r="12"/><circle cx="272" cy="220" r="8"/><circle cx="178" cy="240" r="6"/><circle cx="246" cy="190" r="5"/></g>`];
const CORN = shell('#d99527', '#f8c856', '#fde08e', '#d99527'), CRISP = shell('#a85c17', '#dd9331', '#f3bd6b', '#a85c17'), FLOUR = shell('#e6cfa4', '#fbeecd', '#ffffff', '#c98f4e');
const sope = (x, y, meat, seed) => `<ellipse cx="${x}" cy="${y + 10}" rx="84" ry="54" fill="#0003"/><ellipse cx="${x}" cy="${y}" rx="84" ry="54" fill="#d99a3a"/><ellipse cx="${x}" cy="${y - 5}" rx="82" ry="51" fill="#f3c366"/><ellipse cx="${x}" cy="${y - 4}" rx="66" ry="38" fill="#5d2411"/>${heap(20, seed, meat, x, y - 7, 56, 30)}${heap(9, seed + 5, BITS.cheese, x, y - 9, 50, 26)}${heap(5, seed + 8, BITS.cilantro, x, y - 9, 48, 24)}`;

// English, Spanish, what comes with it, the drawing
const WAYS = [
  ['Taco', 'Taco', ['onion', 'cilantro'], ['cebolla', 'cilantro'], m => CORN[0] + rim(26, 3, m) + rim(13, 31, BITS.onion, 158, 26) + rim(11, 57, BITS.cilantro, 158, 26) + CORN[1]],
  ['Taco dorado', 'Taco dorado', ['lettuce', 'cheese', 'sour cream'], ['lechuga', 'queso', 'crema'], m => CRISP[0] + rim(22, 3, m, 138, 22) + rim(20, 31, BITS.lettuce, 156, 24) + rim(14, 57, BITS.cheese, 164, 24) + CRISP[1] + line('M92 172l26 22 16-44 28 34 18-48 26 40 24-38 20 48 28-34 14 44 26-22', '#fffdf4', 9)],
  ['Quesadilla', 'Quesadilla', ['melted cheese'], ['queso fundido'], m => FLOUR[0] + rim(24, 3, m, 148, 20) + FLOUR[1] + line('M48 250A156 168 0 0 1 352 250', '#ffcf4d', 13) + [[160, 30], [143, 16], [126, 44], [108, 20], [90, 52], [73, 22], [56, 38], [40, 18], [24, 34]].map(([a, d]) => { const x = 200 + 156 * Math.cos(a * Math.PI / 180), y = 262 - 168 * Math.sin(a * Math.PI / 180); return line(`M${x.toFixed(1)} ${y.toFixed(1)}v${d}`, '#ffcf4d', 15); }).join('') + line('M74 190A150 162 0 0 1 150 112', '#ffe99a', 5)],
  ['Burrito', 'Burrito', ['rice', 'beans', 'cheese', 'vegetables'], ['arroz', 'frijoles', 'queso', 'verduras'], m => `${SHADOW}<g transform="rotate(-10 200 190)"><path d="M52 132q-34 58 0 116h230q30-58 0-116z" fill="#fbeecd"/><path d="M52 132q-34 58 0 116h96q-28-58 0-116z" fill="#dfe6ea"/>${line('M60 148q-18 42 0 84M88 134q-22 56 0 112M118 134q-22 56 0 112', '#b9c4cb', 5)}<g fill="#cf9c5c"><ellipse cx="190" cy="164" rx="22" ry="8"/><ellipse cx="236" cy="206" rx="18" ry="7"/><ellipse cx="180" cy="226" rx="16" ry="6"/></g><ellipse cx="286" cy="190" rx="42" ry="60" fill="#ecd8a8"/><ellipse cx="288" cy="190" rx="35" ry="52" fill="#5d2411"/>${heap(11, 21, BITS.beans, 288, 190, 28, 44)}${heap(12, 40, m, 288, 190, 27, 43)}${heap(26, 5, BITS.rice, 288, 190, 29, 45)}${heap(7, 71, BITS.cheese, 288, 190, 26, 42)}${heap(5, 90, BITS.tomato, 288, 190, 26, 42)}</g>`],
  ['Gordita', 'Gordita', ['beans', 'cheese', 'lettuce', 'salsa'], ['frijoles', 'queso', 'lechuga', 'salsa'], m => `${SHADOW}<path d="M46 262q-8-118 154-122 162 4 154 122z" fill="#c98527"/>${rim(16, 11, BITS.beans, 128, 16, .9)}${rim(24, 3, m, 134, 22, .92)}${rim(17, 31, BITS.lettuce, 148, 20, .92)}${rim(12, 57, BITS.cheese, 154, 22, .92)}${rim(9, 80, BITS.tomato, 156, 20, .92)}<path d="M40 254q4-94 160-96 156 2 160 96 2 24-26 24H66q-28 0-26-24z" fill="#eeb452"/>${line('M66 242q12-58 104-68', '#fbdc96', 9)}<g fill="#b86f1d"><ellipse cx="150" cy="222" rx="18" ry="9"/><ellipse cx="252" cy="204" rx="22" ry="10"/><ellipse cx="292" cy="246" rx="13" ry="6"/><ellipse cx="204" cy="252" rx="12" ry="5"/></g>`],
  ['Huarache', 'Huarache', ['beans', 'lettuce', 'cheese', 'salsa'], ['frijoles', 'lechuga', 'queso', 'salsa'], m => `<g transform="rotate(-12 200 180)"><ellipse cx="200" cy="198" rx="184" ry="78" fill="#0003"/><path d="M18 180q0-74 96-76 86 12 172 0 96 2 96 76t-96 76q-86-12-172 0-96-2-96-76z" fill="#d18e33"/><path d="M28 176q2-62 90-64 82 12 164 0 88 2 90 64-2 62-90 64-82-12-164 0-88-2-90-64z" fill="#f0bd5e"/><path d="M48 176q4-46 76-48 76 10 152 0 72 2 76 48-4 46-76 48-76-10-152 0-72-2-76-48z" fill="#5d2411"/>${heap(40, 3, m, 200, 176, 142, 38)}${heap(22, 31, BITS.lettuce, 200, 174, 140, 36)}${heap(22, 57, BITS.cheese, 200, 174, 140, 36)}${line('M70 170q30-30 56 4t56-2 56 4 56-6 38 8', '#d3271f', 8)}</g>`],
  ['Sopes', 'Sopes', [], [], m => sope(112, 120, m, 3) + sope(290, 128, m, 23) + sope(200, 216, m, 44)],
  ['Torta', 'Torta', ['beans', 'cheese', 'avocado', 'vegetables'], ['frijoles', 'queso', 'aguacate', 'verduras'], m => `${SHADOW}<path d="M42 238h316q8 40-40 40H82q-48 0-40-40z" fill="#c9843a"/><path d="M36 224q164 20 328 0l-6 22H42z" fill="#5d2411"/>${Array.from({length: 26}, (_, i) => put(48 + i * 12.2, 212 + rnd(i) * 12, rnd(i + 7) * 180, m(i))).join('')}<path d="M34 196q20 24 40 4t42 4 42-4 42 4 42-4 42 4 42-4 40 0l-2-12H36z" fill="#ffcf4d"/><path d="M38 188q26-16 54 0t54 0 54 0 54 0 54 0 54 0l-4-14H42z" fill="#8cc95a"/><g fill="#e23a2a"><rect x="70" y="164" width="62" height="13" rx="6"/><rect x="170" y="162" width="66" height="13" rx="6"/><rect x="272" y="164" width="60" height="13" rx="6"/></g><path d="M34 170q-6-92 166-96 172 4 166 96-166 14-332 0z" fill="#dc9a4a"/>${line('M66 152q14-46 96-54', '#f4c88a', 10)}${line('M136 84q-16 40-6 82M200 76v92M264 84q16 40 6 82', '#b9732b', 6)}`]
];

export default root => {
  let meat = 2, way = 0;
  const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'}), out = status();
  const name = () => { const [en, es] = WAYS[way], [men, mes] = MEATS[meat]; return tr(`${men} ${en.toLowerCase()}`, `${es} ${mes.startsWith('Al') ? '' : 'de '}${mes.toLowerCase()}`); };
  const draw = () => {
    const [, , en, es, art] = WAYS[way], extras = tr(en, es);
    stage.innerHTML = svg('0 0 400 300', `<g class="pop"><g>${art(MEATS[meat][2])}</g></g>`, name());
    out.replaceChildren(make('b', {}, name()), extras.length ? tr(` With ${list(extras)}.`, ` Con ${list(extras)}.`) : '');
  };
  const pick = (label, words, now, set) => [make('h3', {}, label), chips(words.map(([en, es]) => tr(en, es)), {one: true, on: [now], label}, ([i]) => { set(i); draw(); })];
  const build = () => {
    side.replaceChildren(...pick(tr('The meat', 'La carne'), MEATS, meat, i => { meat = i; }), ...pick(tr('The way you want it', 'Cómo lo quieres'), WAYS, way, i => { way = i; }), out,
      messageButton(tr('Ask for it', 'Pídelo'), () => tr(`Hi! Can I get this today: ${name().toLowerCase()}?`, `¡Hola! ¿Tienen hoy ${name().toLowerCase()}?`)));
    draw();
  };
  root.append(stage, side);
  build(); onLang(build);
};
