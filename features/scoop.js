// Bésame: compose a scoop, plated-dessert style.
import {make, chips, list, rnd, status, svg} from './kit.js';

const FLAVORS = [['Vanilla', '#fff0c2', '#f1d98f'], ['Horlicks malt', '#e2bd86', '#c7995c'], ['Matcha', '#a9c46c', '#86a24a'], ['Earl gray', '#c9bbdb', '#a897c1'], ['Stracciatella', '#fffaf0', '#4a2a1c'], ['Dulce de leche', '#d08a45', '#a8652a']];
const EXTRAS = ['Rainbow sprinkles', 'Oreo crumble', 'Brownie chunks', 'Honey meringue', 'Chocolate sauce'];

export default root => {
  let scoops = [1, 0], extras = [1, 2];
  const stage = make('div', {class: 'stage'}), out = status();
  const draw = () => {
    const y = i => 262 - i * 78, top = y(scoops.length - 1) - 58;
    const ball = (k, i) => `<g class="pop" style="--d:${i * 90}ms"><g><path d="M78 ${y(i) + 8}a72 68 0 0 1 144 0q-8 22-26 10-14 22-32 4-14 20-32 0-18 16-30-2-16 10-24-12" fill="${FLAVORS[k][1]}"/><path d="M104 ${y(i) - 26}q16-28 46-28" stroke="#fffb" stroke-width="9" fill="none" stroke-linecap="round"/>${Array.from({length: 7}, (_, n) => `<circle cx="${96 + rnd(n + i * 9) * 108}" cy="${y(i) - 36 + rnd(n + i * 5) * 40}" r="${2 + rnd(n) * 3}" fill="${FLAVORS[k][2]}"/>`).join('')}</g></g>`;
    const on = n => extras.includes(n) && scoops.length;
    const more = (on(4) ? `<path class="pop" d="M92 ${top + 48}q58-88 116 0-8 34-20 6-12 36-26 2-12 24-26-2-14 36-28 0-10 14-16-6" fill="#4a2114"/>` : '')
      + (on(2) ? [[118, 26, -18], [168, 10, 22], [196, 38, 8]].map(([x, d, r]) => `<rect class="pop" x="${x - 13}" y="${top + d - 12}" width="28" height="24" rx="5" fill="#5b2f1c" transform="rotate(${r} ${x} ${top + d})"/>`).join('') : '')
      + (on(1) ? Array.from({length: 16}, (_, n) => `<circle class="pop" cx="${96 + rnd(n + 3) * 108}" cy="${top + 12 + rnd(n + 70) * 52}" r="${3 + rnd(n) * 5}" fill="${n % 4 ? '#2b1d22' : '#fff'}"/>`).join('') : '')
      + (on(3) ? `<path class="pop" d="M150 ${top - 44}q14 14 6 26 26 2 26 22 0 20-32 20t-32-20q0-18 24-22-6-10 8-26z" fill="#fff6e2" stroke="#e9b765" stroke-width="3"/>` : '')
      + (on(0) ? Array.from({length: 26}, (_, n) => { const x = 92 + rnd(n) * 114, v = top + 14 + rnd(n + 40) * 56; return `<rect class="pop" x="${x}" y="${v}" width="13" height="4.5" rx="2" fill="${['#ff4f8b', '#3fb8ff', '#ffd23f', '#55c96a', '#ff8a3d'][n % 5]}" transform="rotate(${rnd(n + 9) * 180} ${x + 6} ${v + 2})"/>`; }).join('') : '');
    stage.innerHTML = svg('0 0 300 470', `<ellipse cx="150" cy="452" rx="92" ry="12" fill="#0003"/>${scoops.map(ball).join('')}${more}<path d="M66 272h168l-20 150q-4 28-34 28h-60q-30 0-34-28z" fill="var(--c)"/><path d="M58 262h184q8 0 8 10t-8 10H58q-8 0-8-10t8-10z" fill="#fff"/><path d="M118 340q0-18 16-18 10 0 16 10 6-10 16-10 16 0 16 18 0 22-32 40-32-18-32-40z" fill="var(--a)"/>`, 'Your scoop');
    out.textContent = scoops.length ? `${list(scoops.map(k => FLAVORS[k][0]))}${extras.length ? ' with ' + list(extras.map(k => EXTRAS[k].toLowerCase())) : ', nothing else'}.` : 'Pick a flavor to begin.';
  };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'Up to three scoops'), chips(FLAVORS.map(f => f[0]), {max: 3, on: scoops, label: 'Flavors'}, x => { scoops = x; draw(); }), make('h3', {}, 'Pile it on'), chips(EXTRAS, {on: extras, label: 'Extras'}, x => { extras = x; draw(); }), out));
  draw();
};
