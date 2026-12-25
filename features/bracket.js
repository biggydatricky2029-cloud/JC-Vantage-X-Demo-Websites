// Birrieria Lopez Cabrera: an eight-dish knockout, in English or Spanish. The winner goes in the cart.
import {make, money, tr, onLang, still} from './kit.js';

const CARD = ['Quesabirrias', 'Birria chilaquiles', 'Burrito King Kong', 'Birria flauta', 'Birria pizza', 'Turf and surf', 'Birria torta', 'Quesabirrias and ramen'];

export default (root, {menu, cart, options}) => {
  const round = make('div', {class: 'round', role: 'status'}), body = make('div'), dots = make('div', {class: 'dots', 'aria-hidden': 'true'}, ...Array.from({length: 7}, () => make('i')));
  let left = [], next = [], done = 0, busy = false, champ = null;
  const dish = n => { const i = menu.findIndex(m => m.name === n); return {i, m: menu[i], opt: options(menu[i])[0]}; };
  const title = () => tr(...(left.length + next.length * 2 > 4 ? [`Round one, bout ${done + 1} of 4`, `Primera ronda, pelea ${done + 1} de 4`] : left.length + next.length * 2 > 2 ? [`Semifinal ${done - 3} of 2`, `Semifinal ${done - 3} de 2`] : ['The final', 'La final']));
  const show = () => {
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i < done));
    if (champ) {
      const {i, m, opt} = dish(champ), buy = make('button', {class: 'btn', type: 'button', onclick() { cart.add(`${i}-0`, {name: m.name, option: opt[0], price: opt[1], src: m.small}); buy.textContent = tr('Added', 'Agregado'); setTimeout(show, 1100); }}, tr(`Order the champ, ${money(opt[1])}`, `Pedir al campeón, ${money(opt[1])}`));
      round.textContent = tr('Your champion', 'Tu campeón'); body.replaceChildren(make('div', {class: 'champ'}, make('img', {src: m.src, alt: ''}), make('b', {}, tr(m.name, m.es?.[0])), make('div', {class: 'btns'}, buy, make('button', {class: 'btn alt', type: 'button', onclick: start}, tr('Rematch', 'Revancha'))))); return;
    }
    round.textContent = title(); const pair = left.slice(0, 2);
    const cards = pair.map((n, k) => { const {m, opt} = dish(n); return make('button', {class: 'side1', type: 'button', onclick: () => pick(k)}, make('img', {src: m.src, alt: ''}), make('b', {}, tr(m.name, m.es?.[0])), make('span', {}, money(opt[1]))); });
    body.replaceChildren(make('div', {class: 'bout'}, cards[0], make('div', {class: 'vsx', 'aria-hidden': 'true'}, 'VS'), cards[1]));
  };
  const pick = k => {
    if (busy) return; busy = true; const cards = body.querySelectorAll('.side1'); cards[k].classList.add('win'); cards[1 - k].classList.add('lose');
    setTimeout(() => { next.push(left[k]); left = left.slice(2); done++; if (!left.length) { if (next.length === 1) champ = next[0]; else { left = next; next = []; } } busy = false; show(); }, still ? 0 : 520);
  };
  const start = () => { left = [...CARD].sort(() => Math.random() - .5); next = []; done = 0; champ = null; show(); };
  root.append(round, body, dots); start(); onLang(show);
};
