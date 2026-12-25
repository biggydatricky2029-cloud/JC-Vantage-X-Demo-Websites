// Taqueria El Buen Sazon: stack a taco, in English or Spanish.
import {make, chips, list, rnd, status, svg, tr, onLang, $} from './kit.js';

const TOPPINGS = [
  ['Pastor', 'Pastor', '#c2461f', 22, 15], ['Asada', 'Asada', '#6e3a20', 22, 15], ['Carnitas', 'Carnitas', '#a8643a', 21, 14],
  ['Onion', 'Cebolla', '#fff6fb', 9, 7], ['Cilantro', 'Cilantro', '#2f8f3c', 11, 6], ['Pineapple', 'Piña', '#ffcf2e', 13, 9],
  ['Red salsa', 'Salsa roja', '#d81f1f', 14, 6], ['Green salsa', 'Salsa verde', '#7fae2a', 14, 6], ['Radish', 'Rábano', '#e84a83', 11, 11], ['Avocado', 'Aguacate', '#a8cf52', 18, 8]];

export default root => {
  let on = [0, 3, 4, 5];
  const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'}), out = status();
  const draw = () => {
    const bits = on.map((k, z) => Array.from({length: 13}, (_, i) => {
      const [, , color, rx, ry] = TOPPINGS[k], a = Math.PI * (1.05 + .9 * (i + rnd(k * 7 + i)) / 13), r = 152 + rnd(i * 3 + k * 5) * 26 - z * 1.5;
      return `<g class="pop" style="--d:${i * 18}ms"><ellipse cx="${200 + r * Math.cos(a)}" cy="${262 + r * 1.12 * Math.sin(a)}" rx="${rx}" ry="${ry}" fill="${color}" transform="rotate(${rnd(i + k) * 180} ${200 + r * Math.cos(a)} ${262 + r * 1.12 * Math.sin(a)})"/></g>`;
    }).join('')).join('');
    stage.innerHTML = svg('0 0 400 300', `<ellipse cx="200" cy="276" rx="176" ry="15" fill="#0004"/><path d="M28 264a172 192 0 0 1 344 0z" fill="#d99527"/>${bits}<path d="M44 266a156 168 0 0 1 312 0q-156 20-312 0z" fill="#f8c856"/><path d="M60 262a142 150 0 0 1 120-140" fill="none" stroke="#fde08e" stroke-width="7" stroke-linecap="round"/><g fill="#d99527"><circle cx="128" cy="204" r="9"/><circle cx="214" cy="160" r="12"/><circle cx="272" cy="220" r="8"/><circle cx="178" cy="240" r="6"/><circle cx="246" cy="190" r="5"/></g>`, 'Your taco');
    const names = on.map(k => tr(TOPPINGS[k][0], TOPPINGS[k][1]).toLowerCase());
    out.textContent = on.length ? `${tr('One taco with', 'Un taco con')} ${list(names)}.` : tr('A plain tortilla. Add something!', 'Pura tortilla. ¡Ponle algo!');
  };
  const build = () => {
    side.replaceChildren(chips(TOPPINGS.map(t => tr(t[0], t[1])), {on, label: tr('Toppings', 'Ingredientes')}, x => { on = x; draw(); }), out);
    draw();
  };
  root.append(stage, side);
  build(); onLang(build);
};
