// The Southern Soul Bowl: choose a main and two sides, and each one becomes part of a star quilt block.
import {make, chips, list, money, rnd, status, svg} from './kit.js';

// Name on the menu, which price is the full plate, its two colors
const MAINS = [['Oxtails in gravy', 0, '#6b1f1a', '#d9743a'], ['Beef tips', 0, '#5a3417', '#e3b36a'], ['Pot roast', 0, '#8c3b14', '#f2a23a'], ['Southern fried catfish', 0, '#155e75', '#f5cf6b'], ['Smothered pork chops', 1, '#7a2048', '#f0a5a0'], ['Jerk chicken', 1, '#23201c', '#ffc928']];
// Each side is a fabric: base color, print color, print
const SIDES = [['Collard greens', '#24613a', '#8fd08a', 'leaf'], ['Candied yams', '#e2711d', '#ffd9a0', 'sun'], ['Macaroni and cheese', '#ffc62e', '#c96a00', 'curl'], ['Fried cabbage', '#b9d989', '#4b7d2f', 'wave'], ['Red beans and rice', '#a51e28', '#ffe9d6', 'dot'], ['Cornbread', '#f1c56b', '#a86a1c', 'plaid']];
const PRINT = {
  leaf: c => `<path d="M10 30Q12 12 30 10 28 28 10 30zM34 46q2-14 14-16-2 14-14 16z" fill="${c}"/>`, sun: c => `<g stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M25 8v10M25 32v10M8 25h10M32 25h10M13 13l7 7M30 30l7 7M37 13l-7 7M20 30l-7 7"/></g>`,
  curl: c => `<path d="M8 30q0-16 14-16t12 12M30 46q-2-12 8-14t12 6" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`, wave: c => `<path d="M0 12q12-12 25 0t25 0M0 37q12-12 25 0t25 0" fill="none" stroke="${c}" stroke-width="4"/>`,
  dot: c => `<circle cx="13" cy="13" r="6" fill="${c}"/><circle cx="38" cy="38" r="6" fill="${c}"/>`, plaid: c => `<path d="M0 12h50M0 37h50M12 0v50M37 0v50" stroke="${c}" stroke-width="6" opacity=".45"/>`
};
const stitch = (x, y, s) => `<rect x="${x + 7}" y="${y + 7}" width="${s - 14}" height="${s - 14}" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="8 6" opacity=".8"/>`;

export default (root, {menu, cart, options}) => {
  let main = 0, sides = [0, 1];
  const stage = make('div', {class: 'stage'}), out = status(), buy = make('button', {class: 'btn', type: 'button'});
  const at = n => menu.findIndex(m => m.name === n), price = () => options(menu[at(MAINS[main][0])])[MAINS[main][1]][1];
  const words = () => list(sides.map(k => SIDES[k][0].toLowerCase()));
  const label = () => { buy.disabled = sides.length < 2; buy.textContent = sides.length < 2 ? 'Pick two sides' : `Add plate, ${money(price())}`; };
  const draw = () => {
    const [, , dark, light] = MAINS[main], one = SIDES[sides[0]], two = SIDES[sides[1]] ?? ['', '#fff8ea', '#fff8ea', 'dot'], S = 100;
    const cloth = (id, [, base, print, kind]) => `<pattern id="${id}" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M0 0h50v50H0z" fill="${base}"/>${PRINT[kind](print)}</pattern>`;
    let d = 0;
    const patch = inner => `<g class="pop" style="--d:${d++ * 34}ms"><g>${inner}</g></g>`;
    const tile = (x, y, fill) => patch(`<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${fill}"/>${stitch(x, y, S)}`);
    // A square split corner to corner: a star point over the second side
    const half = (x, y, pts) => patch(`<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="url(#two)"/><path d="M${pts.map(([a, b]) => `${x + a * S} ${y + b * S}`).join('L')}z" fill="${dark}"/>`);
    const points = [[1, 0, [[0, 0], [1, 1], [0, 1]]], [2, 0, [[1, 0], [1, 1], [0, 1]]], [0, 1, [[0, 0], [1, 0], [1, 1]]], [0, 2, [[1, 0], [1, 1], [0, 1]]], [3, 1, [[0, 0], [1, 0], [0, 1]]], [3, 2, [[0, 0], [1, 1], [0, 1]]], [1, 3, [[0, 0], [1, 0], [0, 1]]], [2, 3, [[0, 0], [1, 0], [1, 1]]]];
    stage.innerHTML = svg('0 0 460 460', `<defs>${cloth('one', one ?? two)}${cloth('two', two)}</defs><rect width="460" height="460" rx="10" fill="#fff8ea"/><rect x="8" y="8" width="444" height="444" rx="6" fill="none" stroke="${dark}" stroke-width="3" stroke-dasharray="10 7"/><g transform="translate(30 30)">${[[0, 0], [3, 0], [0, 3], [3, 3]].map(([x, y]) => tile(x * S, y * S, 'url(#one)')).join('')}${points.map(([x, y, p]) => half(x * S, y * S, p)).join('')}${patch(`<rect x="100" y="100" width="200" height="200" fill="${dark}"/><path d="M200 100L300 200 200 300 100 200z" fill="${light}"/><path d="M200 138L262 200 200 262 138 200z" fill="${dark}"/><path d="M200 168L232 200 200 232 168 200z" fill="${light}"/>${stitch(100, 100, 200)}`)}</g>`, `A quilt block for ${MAINS[main][0].toLowerCase()} with ${words()}`);
    out.textContent = sides.length ? `${MAINS[main][0]}, with ${words()}.` : `${MAINS[main][0]}. Now pick two sides.`; label();
  };
  buy.onclick = () => { const i = at(MAINS[main][0]); cart.add(`${i}-${sides.join('')}`, {name: menu[i].name, option: `with ${words()}`, price: price(), src: menu[i].small}); buy.textContent = 'Added'; setTimeout(label, 1100); };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'The main'), chips(MAINS.map(m => m[0]), {one: true, on: [0], label: 'The main'}, ([i]) => { main = i; draw(); }), make('h3', {}, 'Two sides'), chips(SIDES.map(s => s[0]), {max: 2, on: sides, label: 'Two sides'}, x => { sides = x; draw(); }), out, buy));
  draw();
};
