// Mian & Bao: six bamboo steamers. Lift the lids.
import {make, picture, status} from './kit.js';

export default (root, {menu}) => {
  const grid = make('div', {class: 'lids'}), out = status(), again = make('button', {class: 'btn', type: 'button', hidden: true}, 'Steam another round');
  let seen;
  const deal = () => {
    seen = 0; again.hidden = true; out.textContent = 'Something’s steaming.';
    grid.replaceChildren(...[...menu].sort(() => Math.random() - .5).map((m, i) => make('button', {type: 'button', 'aria-label': `Lift lid ${i + 1}`, onclick() {
      if (!this.classList.contains('up')) { this.classList.add('up'); this.setAttribute('aria-label', m.name); seen++; }
      out.textContent = `${m.zh}, ${m.name.toLowerCase()}. ${m.desc}.${seen === menu.length ? ' That’s the whole table!' : ''}`;
      again.hidden = seen < menu.length;
    }}, make('span', {class: 'tray'}, picture(m, {alt: ''})), make('span', {class: 'puff'}, make('i'), make('i'), make('i')), make('span', {class: 'lid'}))));
  };
  again.onclick = deal;
  root.append(grid, make('div', {class: 'row'}, out, again));
  deal();
};
