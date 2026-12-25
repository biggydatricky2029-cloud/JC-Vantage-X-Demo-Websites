// Figure 8: choose a taste, meet the coffee. Notes are the ones printed on the bags.
import {make, chips, list, money, picture, status} from './kit.js';

export default (root, {menu, options}) => {
  const bags = menu.filter(m => m.price).map(m => ({...m, notes: m.desc.split(', ')}));
  const FAMILIES = [['Berry', /berry/i], ['Citrus', /tangerine|citrus|lemon|marmalade/i], ['Stone fruit', /peach|nectarine|plum/i], ['Chocolate', /chocolate|cacao/i], ['Caramel', /caramel/i], ['Floral', /blossom/i], ['Pastry and nuts', /pastry|macadamia/i], ['Dried fruit', /dried fruit/i]];
  const bag = make('div', {class: 'bag'}), name = make('h3'), out = status(), meters = make('ul', {class: 'notes'}), others = make('p', {class: 'also'});
  const show = b => {
    bag.replaceChildren(picture(b, {class: 'pop'}));
    name.textContent = b.name;
    meters.replaceChildren(...b.notes.map(n => make('li', {}, n)));
  };
  const pick = ([f]) => {
    const hits = bags.filter(b => b.notes.some(n => FAMILIES[f][1].test(n)));
    show(hits[0]);
    out.textContent = `${options(hits[0])[0][0].toLowerCase().startsWith('bag') ? 'From ' : ''}${money(options(hits[0])[0][1])} a bag.`;
    others.replaceChildren(...(hits.length > 1 ? ['Also try ', ...hits.slice(1).flatMap((h, i) => [i ? ', ' : '', make('button', {type: 'button', class: 'link', onclick() { show(h); out.textContent = `From ${money(options(h)[0][1])} a bag.`; }}, h.name)])] : []));
  };
  root.append(make('div', {class: 'stage'}, bag), make('div', {class: 'side'}, chips(FAMILIES.map(f => f[0]), {one: true, on: [0], label: 'Flavors'}, pick), name, meters, out, others));
  pick([0]);
};
