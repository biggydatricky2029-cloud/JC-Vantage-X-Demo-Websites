// Tamales Veracruz: untie the string, open four folds of banana leaf, and there's lunch.
import {make, chips, money, status, tr, onLang, svg} from './kit.js';

const TAMAL = `<path d="M14 40Q150-6 286 40q22 70 0 130-136 40-272 0-22-60 0-130z" fill="#e9b95c"/><path d="M22 46Q150 4 278 46q14 56 2 104-130 34-260 0-12-48 2-104z" fill="#f7d58c"/><path d="M70 74q80-34 164-8 20 34-6 62-84 24-160-2-18-28 2-52z" fill="#c8452c"/>`;
const FILL = {chicken: '<path d="M96 88q30-20 58 0t60-6q8 24-20 34-50 14-92 0-14-14-6-28z" fill="#f1dcc0"/><path d="M110 96l40-8M150 108l46-10M126 112l24 4" stroke="#d9b98a" stroke-width="6" stroke-linecap="round"/>', pork: '<path d="M92 86q32-18 60 2t62-4q8 26-20 34-54 14-94 0-14-16-8-32z" fill="#9a5230"/><path d="M108 96l38-6M150 108l48-8M124 112l26 4" stroke="#c47a4c" stroke-width="7" stroke-linecap="round"/>'};

export default (root, {menu, cart, options}) => {
  const i = menu.findIndex(m => m.name === 'Tamal de masa'), price = options(menu[i])[0][1]; let kind = 'chicken', many = 4, step = 0;
  const inside = make('div', {class: 'in'}), leaves = ['n', 's', 'w', 'e'].map(k => make('button', {class: `leaf ${k}`, type: 'button', disabled: true})), string = make('button', {class: 'string', type: 'button'}), box = make('div', {class: 'parcel'}, inside, leaves[0], leaves[1], leaves[2], leaves[3], string, make('div', {class: 'steam', 'aria-hidden': 'true'}, make('i'), make('i'), make('i'))), side = make('div', {class: 'side'}), out = status();
  // The last leaf folded is the first one opened
  const order = [3, 2, 1, 0];
  const say = () => { out.textContent = step === 0 ? tr('It’s still hot. Untie it.', 'Está caliente. Desátalo.') : step < 5 ? tr(`${5 - step} ${step === 4 ? 'fold' : 'folds'} to go.`, `${step === 4 ? 'Falta' : 'Faltan'} ${5 - step} ${step === 4 ? 'doblez' : 'dobleces'}.`) : tr(`Tamal de ${kind === 'chicken' ? 'pollo' : 'puerco'}. ¡Provecho!`, `Tamal de ${kind === 'chicken' ? 'pollo' : 'puerco'}. ¡Provecho!`); };
  const draw = () => {
    inside.innerHTML = svg('0 0 300 200', TAMAL + FILL[kind]); string.classList.toggle('gone', step > 0); box.classList.toggle('hot', step > 4); box.classList.toggle('spread', step > 1);
    leaves.forEach((l, k) => { const at = order.indexOf(k); l.classList.toggle('unfolded', step > at + 1); l.classList.toggle('next', step === at + 1); l.disabled = step !== at + 1; l.style.zIndex = step > at + 1 ? 0 : 4 - at; l.setAttribute('aria-label', tr('Open this fold', 'Abre este doblez')); }); string.setAttribute('aria-label', tr('Untie the string', 'Desata el hilo')); string.disabled = step > 0; inside.style.zIndex = 1; say();
  };
  string.onclick = () => { step = 1; draw(); }; leaves.forEach(l => { l.onclick = () => { step++; draw(); }; });
  const build = () => {
    const total = make('b', {}, String(many)), buy = make('button', {class: 'btn', type: 'button'}), label = () => { total.textContent = many; buy.textContent = tr(`Order ${many}, ${money(many * price)}`, `Pedir ${many}, ${money(many * price)}`); }, bump = d => () => { many = Math.max(1, Math.min(48, many + d)); label(); };
    buy.onclick = () => { for (let k = 0; k < many; k++) cart.add(`${i}-${kind}`, {name: menu[i].name, option: tr(kind === 'chicken' ? 'Chicken' : 'Pork', kind === 'chicken' ? 'Pollo' : 'Puerco'), price, src: menu[i].small}); buy.textContent = tr('Added', 'Agregado'); setTimeout(label, 1100); };
    side.replaceChildren(out, chips([tr('Chicken', 'Pollo'), tr('Pork', 'Puerco')], {one: true, on: [kind === 'chicken' ? 0 : 1], label: tr('Filling', 'Relleno')}, ([k]) => { kind = k ? 'pork' : 'chicken'; draw(); }), make('h3', {}, tr('How many?', '¿Cuántos?')), make('div', {class: 'step'}, make('button', {type: 'button', 'aria-label': tr('Fewer', 'Menos'), onclick: bump(-1)}, '−'), total, make('button', {type: 'button', 'aria-label': tr('More', 'Más'), onclick: bump(1)}, '+')), make('div', {class: 'btns'}, buy, make('button', {class: 'link', type: 'button', onclick() { step = 0; draw(); }}, tr('Wrap it back up', 'Envuélvelo otra vez')))); label(); draw();
  };
  root.append(make('div', {class: 'stage'}, box), side); build(); onLang(build);
};
