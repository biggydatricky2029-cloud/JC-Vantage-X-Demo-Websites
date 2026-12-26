// Lin Asian Bar: the paper dim sum slip. Tap a dish to mark it, tap again for more.
import {make, chips, status} from './kit.js';

// From Lin's dinner menu, with its own dietary marks.
const DISHES = [
  ['Ling’s soup dumplings', '5 pieces', ''], ['Seafood soup dumpling', '1 large', ''], ['Shrimp har gow', '5 pieces', ''], ['Chicken sui mai', '5 pieces', ''], ['Crispy sui mai', '5 pieces', ''], ['Akaushi beef potstickers', '5 pieces', ''], ['Chao shou', '6 pieces', ''], ['Steamed spinach dumplings', '5 pieces', 'v'], ['Steamed veggie dumplings', '5 pieces', 'v'],
  ['Scallion pancake, curry dip', '', ''], ['Szechuan spicy cucumbers', '', 'v gf'], ['Lobster cheese puff', '3 pieces', ''], ['Chicken taro eggroll', '3 pieces', ''], ['Roasted duck pancake', '4 pieces', ''], ['Grilled char siu', '5 pieces', ''], ['Dan dan noodles', '', 'v n'], ['Snow pea shoots, garlic', '', 'v gf'], ['Mustard greens, garlic', '', 'v gf']];
const DIET = [['Vegan', d => d.includes('v')], ['Gluten free', d => d.includes('gf')], ['No nuts', d => !d.includes('n')]];

export default root => {
  const qty = DISHES.map((_, i) => [0, 3].includes(i) ? 1 : 0), slip = make('div', {class: 'slip'}), out = status();
  let diet = [];
  const cells = DISHES.map(([name, size, marks], i) => make('button', {type: 'button', onclick() { qty[i] = (qty[i] + 1) % 5; draw(); }}, make('span', {class: 'tick', 'aria-hidden': 'true'}), make('span', {class: 'dish'}, name, size ? ' ' : null, size ? make('small', {}, size) : null), ' ', make('span', {class: 'marks'}, marks.split(' ').filter(Boolean).map(m => ({v: 'V', gf: 'GF', n: 'N'})[m]).join(' ')), make('span', {class: 'said-only'})));
  const draw = () => {
    cells.forEach((c, i) => {
      const tags = DISHES[i][2].split(' '), ok = diet.every(d => DIET[d][1](tags));
      c.classList.toggle('dim', !ok);
      c.classList.toggle('on', qty[i] > 0);
      c.firstChild.textContent = qty[i] || '';
      c.lastChild.textContent = `, ${qty[i]} ordered`;
    });
    const n = qty.reduce((a, b) => a + b, 0), kinds = qty.filter(Boolean).length;
    out.textContent = n ? `${n} ${n === 1 ? 'order' : 'orders'} of ${kinds} ${kinds === 1 ? 'dish' : 'dishes'}. ${n < 4 ? 'Room for a few more.' : n < 9 ? 'A good spread for the table.' : 'Hope you brought friends.'}` : 'Tap a dish to mark your slip.';
  };
  slip.append(make('p', {class: 'slip-top'}, make('b', {}, 'Dim sum'), make('span', {}, 'Table 8')), make('div', {class: 'cells'}, ...cells), make('p', {class: 'key'}, 'V vegan-friendly, GF gluten free, N contains nuts'));
  root.append(slip, make('div', {class: 'side'}, make('h3', {}, 'Highlight dishes that are'), chips(DIET.map(d => d[0]), {label: 'Dietary filters'}, x => { diet = x; draw(); }), out,
    make('div', {class: 'btns'}, make('button', {class: 'btn', type: 'button', onclick() { out.textContent = qty.some(Boolean) ? 'Slip handed in! This is a demo, so the kitchen won’t see it.' : 'Mark a dish first.'; }}, 'Hand in the slip'), make('button', {class: 'btn alt', type: 'button', onclick() { qty.fill(0); draw(); }}, 'Start over'))));
  draw();
};
