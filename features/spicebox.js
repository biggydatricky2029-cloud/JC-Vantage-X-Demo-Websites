// Mousam: open the masala dabba, the round spice tin found in South Asian kitchens.
import {make, rnd, status, svg} from './kit.js';

const SPICES = [
  ['Garam masala', 'Warm and rounded', 'A blend, often stirred in near the end so it stays fragrant.', '#7a4a2b', '#5d3520'],
  ['Turmeric', 'Earthy and golden', 'Gives many curries their color.', '#f2a91c', '#d98a0c'],
  ['Red chili', 'Bright heat', 'A little goes a long way.', '#cf2a1c', '#a81b10'],
  ['Cumin', 'Nutty and warm', 'Whole seeds go into hot oil first and start to crackle.', '#a5743a', '#7d5325'],
  ['Coriander', 'Citrusy and light', 'Ground seed that thickens and brightens a sauce.', '#c9a55c', '#a98440'],
  ['Mustard seed', 'Sharp and lively', 'Pops in hot oil and turns sweet and nutty.', '#3a2a2c', '#1f1517'],
  ['Green cardamom', 'Sweet and floral', 'The scent of a good biryani, and of chai.', '#8fae5c', '#6b8a3e']];

export default root => {
  let at = 0;
  const tin = make('div', {class: 'stage tin'}), name = make('h3', {class: 'name'}), taste = make('b', {class: 'taste'}), out = status();
  const draw = () => {
    [...tin.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === at)));
    name.textContent = SPICES[at][0]; taste.textContent = SPICES[at][1]; out.textContent = SPICES[at][2];
  };
  SPICES.forEach(([label, , , color, deep], i) => {
    const b = make('button', {type: 'button', class: 'tub', style: `--k:${i}`, 'aria-label': label, onclick() { at = i; draw(); }});
    const whole = [3, 5, 6].includes(i);
    b.innerHTML = svg('0 0 100 100', `<circle cx="50" cy="50" r="48" fill="#e9eef2"/><circle cx="50" cy="50" r="42" fill="${color}"/>${Array.from({length: whole ? 60 : 90}, (_, n) => { const a = rnd(n + i * 7) * 6.28, r = Math.sqrt(rnd(n + i * 3 + 50)) * 39, x = 50 + r * Math.cos(a), y = 50 + r * Math.sin(a); return whole ? `<ellipse cx="${x}" cy="${y}" rx="${i === 5 ? 3 : i === 6 ? 6 : 5}" ry="${i === 5 ? 3 : i === 6 ? 3.4 : 1.8}" fill="${n % 3 ? deep : color}" stroke="${color}" stroke-width=".7" transform="rotate(${rnd(n) * 180} ${x} ${y})"/>` : `<circle cx="${x}" cy="${y}" r="${.8 + rnd(n) * 1.8}" fill="${deep}" opacity="${.3 + rnd(n) * .5}"/>`; }).join('')}<path d="M18 34a36 36 0 0 1 30-18" fill="none" stroke="#fff8" stroke-width="4" stroke-linecap="round"/>`);
    tin.append(b);
  });
  root.append(tin, make('div', {class: 'side'}, name, taste, out, make('button', {class: 'btn', type: 'button', onclick() { at = (at + 1) % SPICES.length; draw(); }}, 'Next spice')));
  draw();
};
