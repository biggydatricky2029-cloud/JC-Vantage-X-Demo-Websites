// Taqueria Premium ATX: how many tacos does your group need, and what will it cost?
import {make, chips, money, status, svg, tr, onLang, slider} from './kit.js';

const TACO = svg('0 0 40 26', '<path d="M2 24a18 20 0 0 1 36 0z" fill="var(--onb)" opacity=".35"/><path d="M6 11q3-7 7-4 2-6 8-5 6-1 7 4 5-2 6 5z" fill="var(--c)"/><path d="M4 24a16 17 0 0 1 32 0z" fill="var(--a)"/>');

export default (root, {menu, cart, options}) => {
  let people = 8, each = 1, kind = 0;
  const HUNGER = [['Snacking', 'Con poca hambre', 2], ['Hungry', 'Con hambre', 3], ['Starving', 'Muertos de hambre', 4]];
  const ES = {'Al pastor': 'Al pastor', Steak: 'Bistec', 'Chicken fajita': 'Fajita de pollo', 'Beef fajita': 'Fajita de res', Birria: 'Birria'};
  const at = menu.findIndex(m => m.name === 'Street tacos'), tacos = menu[at], kinds = options(tacos);
  const count = make('b', {class: 'big'}), cost = make('b', {class: 'cost'}), grid = make('div', {class: 'tacos', 'aria-hidden': 'true'}), side = make('div', {class: 'side'}), out = status();
  const total = () => people * HUNGER[each][2];
  const draw = () => {
    const n = total();
    count.textContent = n;
    cost.textContent = money(n * kinds[kind][1]);
    grid.style.setProperty('--n', Math.ceil(Math.sqrt(n * 1.7)));
    if (grid.children.length !== n) grid.innerHTML = Array.from({length: n}, () => TACO).join('');
    out.textContent = tr(`${people} ${people === 1 ? 'person' : 'people'}, ${HUNGER[each][2]} tacos each, ${money(kinds[kind][1])} a taco.`, `${people} ${people === 1 ? 'persona' : 'personas'}, ${HUNGER[each][2]} tacos por persona, a ${money(kinds[kind][1])} cada taco.`);
  };
  const build = () => {
    side.replaceChildren(
      make('h3', {}, tr('What kind?', '¿De qué?')),
      chips(kinds.map(([k]) => tr(k, ES[k])), {one: true, on: [kind], label: tr('Kind of taco', 'Tipo de taco')}, ([i]) => { kind = i; draw(); }),
      slider(tr('How many people?', '¿Cuántas personas?'), {min: 1, max: 40, value: people}, (v, o) => { people = v; o.textContent = v; draw(); }),
      make('h3', {}, tr('How hungry?', '¿Con cuánta hambre?')),
      chips(HUNGER.map(h => tr(h[0], h[1])), {one: true, on: [each], label: tr('Hunger', 'Hambre')}, ([i]) => { each = i; draw(); }), out,
      make('button', {class: 'btn', type: 'button', onclick() {
        const key = `${at}-${kind}`, had = cart.lines.get(key)?.qty ?? 0;
        if (!had) cart.add(key, {name: tacos.name, option: kinds[kind][0], price: kinds[kind][1], src: tacos.small});
        cart.set(key, had + total());
        out.textContent = tr(`${total()} tacos added to your order.`, `Agregamos ${total()} tacos a tu pedido.`);
      }}, tr('Add to order', 'Agregar al pedido')));
    draw();
  };
  root.append(make('div', {class: 'stage'}, make('p', {class: 'sum'}, count, ' tacos', cost), grid), side);
  build(); onLang(build);
};
