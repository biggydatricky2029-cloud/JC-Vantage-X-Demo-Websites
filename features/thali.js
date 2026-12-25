// Tintaraa: fill a steel thali with bowls from the menu.
import {make, chips, list, picture, status} from './kit.js';

export default (root, {menu}) => {
  let on = [6, 8, 0, 5], veg = false;
  const plate = make('div', {class: 'thali'}), out = status(), side = make('div', {class: 'side'});
  const draw = () => {
    plate.replaceChildren(make('span', {class: 'rice'}), ...Array.from({length: 5}, (_, i) => {
      const m = menu[on[i]], bowl = make('span', {class: 'bowl' + (m ? '' : ' free'), style: `--k:${i}`});
      if (m) bowl.append(picture(m));
      return bowl;
    }));
    const names = on.map(i => menu[i].name);
    out.textContent = on.length ? `${list(names)}.${on.length < 5 ? ` Room for ${5 - on.length} more.` : ' That’s a full thali.'}` : 'An empty thali. Pick up to five.';
  };
  const build = () => {
    const pool = menu.map((m, i) => i).filter(i => !veg || menu[i].tags.includes('v'));
    on = on.filter(i => pool.includes(i));
    side.replaceChildren(chips(['Everything', 'Vegetarian only'], {one: true, on: [veg ? 1 : 0], label: 'Show'}, ([i]) => { veg = !!i; build(); }), make('h3', {}, 'Pick up to five'), chips(pool.map(i => menu[i].name), {max: 5, on: on.map(i => pool.indexOf(i)), label: 'Dishes'}, x => { on = x.map(i => pool[i]); draw(); }), out);
    draw();
  };
  root.append(make('div', {class: 'stage'}, plate), side);
  build();
};
