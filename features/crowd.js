// Taqueria Premium ATX: how many tacos does your group need?
import {make, chips, messageButton, status, svg, tr, onLang, slider} from './kit.js';

const TACO = svg('0 0 40 26', '<path d="M2 24a18 20 0 0 1 36 0z" fill="var(--onb)" opacity=".35"/><path d="M6 11q3-7 7-4 2-6 8-5 6-1 7 4 5-2 6 5z" fill="var(--c)"/><path d="M4 24a16 17 0 0 1 32 0z" fill="var(--a)"/>');

export default root => {
  let people = 8, each = 1;
  const HUNGER = [['Snacking', 'Con poca hambre', 2], ['Hungry', 'Con hambre', 3], ['Starving', 'Muertos de hambre', 4]];
  const count = make('b', {class: 'big'}), grid = make('div', {class: 'tacos', 'aria-hidden': 'true'}), side = make('div', {class: 'side'}), out = status();
  const total = () => people * HUNGER[each][2];
  const draw = () => {
    const n = total();
    count.textContent = n;
    grid.style.setProperty('--n', Math.ceil(Math.sqrt(n * 1.7)));
    if (grid.children.length !== n) grid.innerHTML = Array.from({length: n}, () => TACO).join('');
    out.textContent = tr(`${people} ${people === 1 ? 'person' : 'people'}, ${HUNGER[each][2]} tacos each.`, `${people} ${people === 1 ? 'persona' : 'personas'}, ${HUNGER[each][2]} tacos por persona.`);
  };
  const build = () => {
    side.replaceChildren(
      slider(tr('How many people?', '¿Cuántas personas?'), {min: 1, max: 40, value: people}, (v, o) => { people = v; o.textContent = v; draw(); }),
      make('h3', {}, tr('How hungry?', '¿Con cuánta hambre?')),
      chips(HUNGER.map(h => tr(h[0], h[1])), {one: true, on: [each], label: tr('Hunger', 'Hambre')}, ([i]) => { each = i; draw(); }), out,
      messageButton(tr('Ask for this order', 'Pedir esta orden'), () => tr(`Hi! I'd like to order about ${total()} tacos for ${people} people.`, `¡Hola! Quisiera pedir unos ${total()} tacos para ${people} personas.`)));
    draw();
  };
  root.append(make('div', {class: 'stage'}, make('p', {class: 'sum'}, count, ' tacos'), grid), side);
  build(); onLang(build);
};
