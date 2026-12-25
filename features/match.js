// Mama's Momos: a memory game with the menu.
import {make, picture, status} from './kit.js';

const PAIRS = ['Chicken jhol mo:mo', 'Veg mo:mo', 'Chicken khana set', 'Chicken chili', 'Veg chowmein', 'Samosa'];

export default (root, ctx) => {
  const menu = PAIRS.map(name => ctx.menu.find(m => m.name === name));
  const grid = make('div', {class: 'cards'}), out = status(), best = make('b');
  let open, turns, left, record = Infinity;
  const deal = () => {
    open = []; turns = 0; left = menu.length; out.textContent = 'Find the pairs. Tap two cards.';
    grid.replaceChildren(...[...menu, ...menu].map(m => [Math.random(), m]).sort((a, b) => a[0] - b[0]).map(([, m], i) => {
      const card = make('button', {type: 'button', 'aria-label': `Card ${i + 1}`, onclick() {
        if (open.length === 2 || card.classList.contains('up')) return;
        card.classList.add('up'); card.setAttribute('aria-label', m.name); open.push([card, m]);
        if (open.length < 2) return;
        turns++;
        if (open[0][1] === m) {
          open.forEach(([c]) => c.classList.add('won')); open = []; left--;
          if (left) { out.textContent = `${m.name}! ${left} to go.`; return; }
          record = Math.min(record, turns);
          out.textContent = `All matched in ${turns} turns.`; best.textContent = `Best: ${record}`;
        } else setTimeout(() => { open.forEach(([c], n) => { c.classList.remove('up'); c.setAttribute('aria-label', 'Hidden card'); }); open = []; }, 900);
      }}, make('span', {class: 'face'}), make('span', {class: 'dish'}, picture(m, {alt: ''})));
      return card;
    }));
  };
  root.append(grid, make('div', {class: 'row'}, out, best, make('button', {class: 'btn', type: 'button', onclick: deal}, 'Deal again')));
  deal();
};
