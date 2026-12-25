// Home Slice: build a pie and get the real price, from the menu's per-topping rates.
import {make, chips, list, money, rnd, status, svg} from './kit.js';

const SIZES = [['Medium 16″', 19.75, 2.5, 3.5], ['Large 18″', 23.25, 3, 4]];
// name, special topping?, drawing
const TOPPINGS = [
  ['Pepperoni', 0, '<circle r="13" fill="#a82318"/><circle r="10" fill="#cf3e2b"/><circle cx="-3" cy="-3" r="2" fill="#e87a5f"/>'],
  ['Sausage', 0, '<path d="M-10-4q5-9 13-4t5 11-13 4-5-11" fill="#7a4326"/><circle cx="1" cy="0" r="2" fill="#a86a42"/>'],
  ['Mushrooms', 0, '<path d="M-11 1a11 10 0 0 1 22 0h-7v9h-8v-9z" fill="#ecdcc0" stroke="#a88758" stroke-width="1.5"/>'],
  ['Black olives', 0, '<circle r="6.5" fill="none" stroke="#2b2133" stroke-width="5"/>'],
  ['Green peppers', 0, '<path d="M-11-5q11 17 22 0" fill="none" stroke="#3f9a3a" stroke-width="5" stroke-linecap="round"/>'],
  ['Onions', 0, '<path d="M-10 5a10 10 0 0 1 20 0" fill="none" stroke="#c78fd0" stroke-width="4" stroke-linecap="round"/>'],
  ['Fresh basil', 0, '<path d="M0-13q12 10 0 25q-12-15 0-25" fill="#2c8a3d"/><path d="M0-9v18" stroke="#1f6a2d" stroke-width="1.5"/>'],
  ['Broccoli', 0, '<path d="M-3 2h6v9h-6z" fill="#8bbf5a"/><circle cx="-6" cy="-1" r="6" fill="#3d8b3a"/><circle cx="6" cy="-1" r="6" fill="#3d8b3a"/><circle cy="-6" r="7" fill="#4a9d45"/>'],
  ['Ricotta', 1, '<path d="M-12 0q-2-11 9-11t14 7-2 13-14 3-7-12" fill="#fffdf4"/>'],
  ['Fried eggplant', 1, '<ellipse rx="15" ry="11" fill="#5b2a5e"/><ellipse rx="12" ry="8.5" fill="#d9b45f"/>'],
  ['Spinach', 1, '<path d="M-14 2q4-12 14-8 10-6 14 6-6 10-14 6-8 6-14-4" fill="#2f7a35"/>'],
  ['Meatballs', 1, '<circle r="11" fill="#6b3820"/><circle cx="-3" cy="-4" r="3" fill="#8d5232"/>']];

export default (root, {cart, menu}) => {
  let size = 1, on = [0, 6];
  const stage = make('div', {class: 'stage'}), out = status(), price = make('b', {class: 'big'});
  const cost = () => { const [, base, regular, special] = SIZES[size]; return base + on.reduce((t, k) => t + (TOPPINGS[k][1] ? special : regular), 0); };
  const draw = () => {
    const s = size ? 1 : .86;
    const bits = on.map(k => Array.from({length: 12}, (_, i) => { const a = i * 2.4 + k * .9, r = 20 + 122 * Math.sqrt((i + .5) / 12); return `<g class="pop" style="--d:${i * 22}ms" transform="translate(${200 + r * Math.cos(a)} ${200 + r * Math.sin(a)}) rotate(${rnd(i + k * 9) * 360})"><g>${TOPPINGS[k][2]}</g></g>`; }).join('')).join('');
    stage.innerHTML = svg('0 0 400 400', `<circle cx="200" cy="208" r="${190 * s}" fill="#0004"/><g class="disc" transform="translate(200 200) scale(${s}) translate(-200 -200)"><circle cx="200" cy="200" r="190" fill="#c9832f"/><circle cx="200" cy="200" r="184" fill="#eeb25d"/>${Array.from({length: 26}, (_, i) => `<circle cx="${200 + 174 * Math.cos(i * .2417)}" cy="${200 + 174 * Math.sin(i * .2417)}" r="${3 + rnd(i) * 5}" fill="#c47a2a" opacity=".6"/>`).join('')}<circle cx="200" cy="200" r="163" fill="#c8321d"/><path d="M200 46q50-6 92 28t60 84-14 104-76 74-96 16-86-56-36-100 32-98 124-52" fill="#ffd469"/>${Array.from({length: 18}, (_, i) => `<circle cx="${200 + rnd(i + 80) * 250 - 125}" cy="${200 + rnd(i + 90) * 250 - 125}" r="${6 + rnd(i) * 10}" fill="#f6b94a" opacity=".7"/>`).join('')}${bits}<path d="M200 14v372M14 200h372M68 68l264 264M332 68L68 332" stroke="#a9601a" stroke-width="2" opacity=".45"/></g>`, 'Your pizza');
    price.textContent = money(cost());
    out.textContent = on.length ? `${SIZES[size][0]} pie with ${list(on.map(k => TOPPINGS[k][0].toLowerCase()))}.` : `${SIZES[size][0]} cheese pie. A classic.`;
  };
  const kinds = [0, 1].map(t => TOPPINGS.map((x, i) => i).filter(i => TOPPINGS[i][1] === t));
  let picked = [on, []];
  const group = t => chips(kinds[t].map(i => TOPPINGS[i][0]), {on: picked[t].map(i => kinds[t].indexOf(i)), label: t ? 'Special toppings' : 'Toppings'}, x => { picked[t] = x.map(i => kinds[t][i]); on = picked.flat(); draw(); });
  root.append(stage, make('div', {class: 'side'},
    chips(SIZES.map(s => s[0]), {one: true, on: [size], label: 'Size'}, ([i]) => { size = i; draw(); }),
    make('h3', {}, 'Toppings'), group(0), make('h3', {}, 'Special toppings'), group(1), out,
    make('div', {class: 'row'}, price, make('button', {class: 'btn', type: 'button', onclick() { cart.add(`pie-${size}-${[...on].sort()}`, {name: 'Your own pie', option: out.textContent, price: cost(), src: menu[0].small}); this.textContent = 'Added'; setTimeout(() => { this.textContent = 'Add this pie'; }, 1100); }}, 'Add this pie'))));
  draw();
};
