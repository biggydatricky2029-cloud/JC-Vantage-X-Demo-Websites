// Real Thai Food: four flavors to balance. The closest dish on the menu wins.
import {make, money, picture, rnd, slider, svg} from './kit.js';

// How spicy, sour, sweet and creamy each dish tends to be, from 0 to 10
const DISHES = {'Papaya salad': [8, 9, 5, 0], 'Tom yum': [8, 10, 2, 1], 'Tom kha': [3, 7, 3, 9], 'Pad Thai': [2, 5, 8, 0], 'Pad kee mao': [9, 1, 3, 0], 'Pad see ew': [1, 1, 6, 0], 'Pad woon sen': [1, 2, 3, 0], 'Thai kra-pow': [10, 2, 2, 0], 'Panang curry': [4, 2, 6, 9], 'Massaman curry': [2, 3, 7, 10], 'Red curry': [7, 2, 4, 8], 'Yellow curry': [4, 1, 5, 9], 'Green curry': [9, 2, 4, 8], 'Pineapple fried rice': [2, 4, 9, 1], 'Pad cashew': [4, 1, 7, 0], 'Thai iced tea': [0, 0, 10, 8]};
const TASTES = [['Spicy', ['Not at all', 'A little', 'Medium', 'Hot', 'Thai hot']], ['Sour', ['None', 'A squeeze', 'Bright', 'Tangy', 'Puckering']], ['Sweet', ['None', 'A pinch', 'Balanced', 'Sweet', 'Dessert']], ['Creamy', ['Light', 'A splash', 'Smooth', 'Rich', 'All the coconut']]];
const chili = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-4-12q18 2 14 34-2 18-14 30-2-22-8-34-6-26 8-30z" fill="#d21f2b"/><path d="M-3-12q-2-10 6-14" stroke="#2f8a3a" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
const lime = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle r="23" fill="#3f9a34"/><circle r="19" fill="#eaf7b4"/><g stroke="#a5d24a" stroke-width="3">${[0, 45, 90, 135].map(a => `<path d="M-16 0H16" transform="rotate(${a})"/>`).join('')}</g></g>`;
const sugar = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-17" y="-15" width="34" height="30" rx="6" fill="#a8641f"/><rect x="-17" y="-15" width="34" height="10" rx="5" fill="#dca052"/></g>`;
const coco = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-27 0a27 27 0 0 0 54 0z" fill="#5a3218"/><ellipse rx="27" ry="10" fill="#fff"/><ellipse rx="20" ry="6" fill="#eaf0f2"/></g>`;

export default (root, {menu, cart, options}) => {
  const want = [6, 4, 5, 3], stage = make('div', {class: 'stage'}), found = make('div', {class: 'found', role: 'status'});
  let last = '', wait;
  const draw = hit => {
    const [spicy, sour, sweet, creamy] = want, pile = [], put = (fn, n, k) => { for (let i = 0; i < n; i++) pile.push(fn(150 + rnd(k + i) * 170, 150 - rnd(k + i + 20) * 46 + i * 3, Math.round(rnd(k + i + 9) * 120 - 60))); };
    put(coco, Math.round(creamy / 4), 40); put(sugar, Math.round(sweet / 2.5), 30); put(lime, Math.round(sour / 3), 20); put(chili, Math.round(spicy / 1.8), 10);
    stage.innerHTML = svg('0 0 470 440', `<ellipse cx="235" cy="418" rx="176" ry="20" fill="#0002"/>${pile.join('')}<g class="pestle${hit ? ' hit' : ''}"><path d="M286 26q22-16 40 4 10 16-2 30l-86 128q-18 16-34 4-14-14-4-34z" fill="#8c8f9e"/><path d="M296 34q12-8 20 2" stroke="#d7d9e2" stroke-width="8" stroke-linecap="round" fill="none"/></g><path d="M66 176h338q8 116-62 172l22 50q6 20-18 20H124q-24 0-18-20l22-50Q58 292 66 176z" fill="#74778a"/><path d="M58 164h354q16 0 16 16t-16 16H58q-16 0-16-16t16-16z" fill="#a3a6b8"/><path d="M92 214q8 70 48 112" stroke="#a3a6b8" stroke-width="12" stroke-linecap="round" fill="none"/>${Array.from({length: 18}, (_, i) => `<circle cx="${120 + rnd(i) * 230}" cy="${222 + rnd(i + 30) * 110}" r="3" fill="#5c5f70"/>`).join('')}`, 'A stone mortar and pestle');
  };
  const pick = () => Object.entries(DISHES).map(([n, v]) => [v.reduce((a, x, i) => a + (x - want[i]) ** 2, 0), n]).sort((a, b) => a[0] - b[0])[0][1];
  const update = () => {
    const name = pick(); draw(name !== last);
    if (name === last) return;
    last = name; clearTimeout(wait);
    wait = setTimeout(() => {
      const i = menu.findIndex(m => m.name === name), m = menu[i], price = options(m)[0][1];
      const add = make('button', {class: 'btn', type: 'button', onclick() { cart.add(`${i}-0`, {name: m.name, option: '', price, src: m.small}); add.textContent = 'Added'; setTimeout(() => { add.textContent = `Add, ${money(price)}`; }, 1100); }}, `Add, ${money(price)}`);
      found.replaceChildren(picture(m, {src: m.small, alt: ''}), make('div', {}, make('h3', {}, m.name), m.desc ? make('p', {}, m.desc) : null, add));
    }, found.childElementCount ? 380 : 0);
  };
  const side = make('div', {class: 'side'}, ...TASTES.map(([name, words], k) => slider(name, {min: 0, max: 10, value: want[k]}, (v, out) => { want[k] = v; out.textContent = words[Math.min(4, Math.floor(v / 2.21))]; update(); })), found);
  root.append(stage, side); update();
};
