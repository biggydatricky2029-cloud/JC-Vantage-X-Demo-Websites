// Odd Duck: what Central Texas farms usually have, month by month.
import {make, austin, spinDrag, status, svg} from './kit.js';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const CROPS = [['Grapefruit', 'Carrots', 'Cabbage', 'Spinach'], ['Broccoli', 'Cauliflower', 'Greens', 'Oranges'], ['Strawberries', 'Carrots', 'Spinach', 'Greens'], ['Strawberries', 'Sweet onions', 'New potatoes', 'Greens'], ['Peaches', 'Blackberries', 'Tomatoes', 'Squash'], ['Peaches', 'Sweet corn', 'Tomatoes', 'Blueberries'], ['Watermelon', 'Okra', 'Peaches', 'Figs'], ['Okra', 'Peppers', 'Melons', 'Figs'], ['Okra', 'Peppers', 'Sweet potatoes', 'Watermelon'], ['Pecans', 'Persimmons', 'Pumpkins', 'Peppers'], ['Pecans', 'Persimmons', 'Sweet potatoes', 'Broccoli'], ['Oranges', 'Pecans', 'Cauliflower', 'Spinach']];
const TINT = {Grapefruit: '#ff7f6b', Carrots: '#ff8a1f', Cabbage: '#a9cf6a', Spinach: '#2f7d3b', Broccoli: '#3d8b3a', Cauliflower: '#f3ead2', Greens: '#3c8f45', Oranges: '#ff9c1a', Strawberries: '#e8334a', 'Sweet onions': '#f0d9a8', 'New potatoes': '#cfa36a', Peaches: '#ffb07a', Blackberries: '#4a2a63', Tomatoes: '#e23b2e', Squash: '#f4c430', 'Sweet corn': '#ffd23f', Blueberries: '#4d5bb8', Watermelon: '#f0506a', Okra: '#6fa044', Figs: '#6b3a66', Peppers: '#d9362b', Melons: '#f7b267', 'Sweet potatoes': '#c8642f', Pecans: '#8d5a32', Persimmons: '#f07c1c', Pumpkins: '#f28a1f'};
const dark = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); return r * .3 + g * .59 + b * .11 < 135; };

export default root => {
  let month = austin().month, turn = -month * 30;
  const wheel = make('div', {class: 'stage wheel', tabindex: '0', role: 'slider', 'aria-label': 'Month', 'aria-valuemin': 1, 'aria-valuemax': 12}), stickers = make('div', {class: 'stickers'}), title = make('h3', {class: 'month'}), out = status();
  const pt = (deg, r) => `${200 + r * Math.sin(deg * Math.PI / 180)} ${200 - r * Math.cos(deg * Math.PI / 180)}`;
  const FILL = ['#bfe3ee', '#bfe3ee', '#cfe8a9', '#b9dd8a', '#a5d16f', '#ffe27a', '#ffd35c', '#ffc247', '#f9a04a', '#f28a3c', '#d9803f', '#a9d3e6'];
  wheel.innerHTML = svg('0 0 400 400', `<g class="turn">${MONTHS.map((m, i) => `<path d="M200 200L${pt(i * 30 - 15, 192)}A192 192 0 0 1 ${pt(i * 30 + 15, 192)}z" fill="${FILL[i]}" stroke="var(--b)" stroke-width="4"/><text x="200" y="42" transform="rotate(${i * 30} 200 200)" text-anchor="middle" font-size="19" font-weight="700" fill="#1d3321">${m.slice(0, 3)}</text>${CROPS[i].slice(0, 3).map((c, k) => `<circle cx="${188 + k * 12}" cy="${74 + (k % 2) * 13}" r="9" fill="${TINT[c]}" transform="rotate(${i * 30} 200 200)"/>`).join('')}`).join('')}</g><circle cx="200" cy="200" r="74" fill="var(--a)"/><path d="M160 214q-8-30 22-34 4-20 24-18 20 2 18 24l16 4-14 8q4 28-30 30-28 2-36-14" fill="#fff3cf"/><circle cx="212" cy="176" r="3.5" fill="#1d3321"/><path d="M168 212q18 10 36-6" fill="none" stroke="#1d3321" stroke-width="3" stroke-linecap="round"/><path d="M200 2l13 26h-26z" fill="var(--ink)"/>`);
  const ring = wheel.querySelector('.turn');
  const draw = () => {
    ring.style.transform = `rotate(${turn}deg)`;
    title.textContent = MONTHS[month];
    wheel.setAttribute('aria-valuenow', month + 1); wheel.setAttribute('aria-valuetext', MONTHS[month]);
    stickers.replaceChildren(...CROPS[month].map((c, i) => make('span', {class: 'pop', style: `--d:${i * 70}ms;background:${TINT[c]};color:${dark(TINT[c]) ? '#fff' : '#1d3321'}`}, c)));
    out.textContent = month === austin().month ? 'That’s now. This is what area farms usually have, not tonight’s menu.' : 'What area farms usually have. The menu follows along.';
  };
  const settle = () => { ring.style.transition = ''; turn = Math.round(turn / 30) * 30; month = ((-turn / 30) % 12 + 12) % 12; draw(); };
  const go = d => { turn -= d * 30; month = ((-turn / 30) % 12 + 12) % 12; draw(); };
  spinDrag(wheel, d => { ring.style.transition = 'none'; turn += d; ring.style.transform = `rotate(${turn}deg)`; }, settle);
  wheel.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1}[e.key]; if (d) { e.preventDefault(); go(d); } });
  root.append(wheel, make('div', {class: 'side'}, title, stickers, out, make('div', {class: 'btns'}, make('button', {class: 'btn alt', type: 'button', onclick: () => go(-1)}, '← Earlier'), make('button', {class: 'btn alt', type: 'button', onclick: () => go(1)}, 'Later →'))));
  draw();
};
