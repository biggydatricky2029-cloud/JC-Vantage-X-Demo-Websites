// Zeds: choose your fruit, pull the lever, watch the swirl.
import {make, chips, list, rnd, status, still, svg} from './kit.js';

const FRUIT = [['Strawberry', [255, 92, 122], '#d91f4c'], ['Raspberry', [214, 44, 104], '#a3103f'], ['Blueberry', [104, 98, 206], '#3a3590'], ['Mango', [255, 176, 46], '#e07f10']];
const TOPS = ['Chocolate drizzle', 'Sprinkles', 'Cookie crumble'];

export default root => {
  let fruit = [0], tops = [], cone = true, turn = 0;
  const stage = make('div', {class: 'stage machine'}), out = status();
  const lever = make('button', {class: 'lever', type: 'button', onclick() { turn++; this.classList.remove('pull'); void this.offsetWidth; this.classList.add('pull'); draw(true); }}, 'Pull the lever');
  const draw = (pour = false) => {
    const mix = fruit.length ? [0, 1, 2].map(c => Math.round((fruit.reduce((t, k) => t + FRUIT[k][1][c], 0) / fruit.length) * .52 + [255, 246, 228][c] * .48)) : [255, 246, 228];
    const shade = mix.map(v => Math.round(v * .86));
    // Six ribbons, wide at the bottom, narrowing to a curl.
    const W = [84, 78, 66, 50, 33, 16], ribbons = W.map((w, i) => {
      const y = 262 - i * 31;
      return `<g class="${pour ? 'pop' : ''}" style="--d:${still ? 0 : 250 + i * 260}ms"><g><path d="M${150 - w} ${y}q${w} ${34 - i * 2} ${w * 2} ${-10}q14-20-6-30q${-w * .9} 24 ${-w * 1.85} 12q-18 10-${8} 28z" fill="rgb(${mix})"/><path d="M${150 - w + 6} ${y + 4}q${w * .9} ${26 - i * 2} ${w * 1.8} ${-10}" fill="none" stroke="rgb(${shade})" stroke-width="6" stroke-linecap="round"/>${fruit.flatMap(k => Array.from({length: Math.max(1, 5 - i)}, (_, n) => `<circle cx="${150 - w * .8 + rnd(n + i * 7 + k * 13) * w * 1.6}" cy="${y - 12 + rnd(n + i * 3 + k) * 16}" r="${2 + rnd(n + k) * 3}" fill="${FRUIT[k][2]}"/>`)).join('')}</g></g>`;
    }).join('');
    const tip = `<path class="${pour ? 'pop' : ''}" style="--d:${still ? 0 : 1850}ms" d="M138 88q-4-26 20-40-4 14 8 22 8 14-10 24z" fill="rgb(${mix})"/>`;
    const extra = (tops.includes(0) ? '<path d="M96 206q30 22 56 0t50 4M112 148q24 18 44 0t36 2M128 100q14 12 40 0" fill="none" stroke="#4a2114" stroke-width="8" stroke-linecap="round"/>' : '')
      + (tops.includes(1) ? Array.from({length: 30}, (_, n) => { const y = 90 + rnd(n) * 170, w = 20 + (y - 90) / 170 * 58, x = 150 - w + rnd(n + 40) * w * 2; return `<rect x="${x}" y="${y}" width="12" height="4" rx="2" fill="${['#ffd23f', '#3fb8ff', '#fff', '#55c96a'][n % 4]}" transform="rotate(${rnd(n + 8) * 180} ${x} ${y})"/>`; }).join('') : '')
      + (tops.includes(2) ? Array.from({length: 22}, (_, n) => { const y = 100 + rnd(n + 2) * 160, w = 20 + (y - 90) / 170 * 56; return `<path d="M0 0l9-4 7 6-4 8-10-1z" fill="#b87a3d" transform="translate(${150 - w + rnd(n + 60) * w * 2} ${y}) rotate(${rnd(n) * 360})"/>`; }).join('') : '');
    stage.innerHTML = svg('0 0 300 470', `<path d="M112 0h76v34q0 10-12 10h-14l-6 16h-12l-6-16h-14q-12 0-12-10z" fill="#c9d6dc"/><path d="M112 14h76" stroke="#fff" stroke-width="5"/>${ribbons}${tip}<g class="${pour ? 'pop' : ''}" style="--d:${still ? 0 : 2100}ms">${extra}</g>${cone ? '<path d="M70 268h160l-22 34H92z" fill="#e8b060"/><path d="M92 302h116l-50 150q-8 14-16 0z" fill="#dc9a45"/><path d="M104 302l66 110M146 302l42 66M196 302l-66 110M154 302l-42 66" stroke="#b97527" stroke-width="4"/>' : '<path d="M62 266h176l-24 160q-4 22-28 22h-72q-24 0-28-22z" fill="var(--a)"/><path d="M54 258h192q8 0 8 9t-8 9H54q-8 0-8-9t8-9z" fill="#fff"/><path d="M86 330q64 30 128 0" stroke="#fff" stroke-width="8" fill="none"/>'}`, 'Your ice cream');
    out.textContent = fruit.length ? `Vanilla ice cream blended with real ${list(fruit.map(k => FRUIT[k][0].toLowerCase()))}, in a ${cone ? 'cone' : 'cup'}${tops.length ? ', with ' + list(tops.map(k => TOPS[k].toLowerCase())) : ''}.` : 'Plain vanilla. Add some fruit!';
  };
  root.append(make('div', {class: 'rig'}, stage, lever), make('div', {class: 'side'}, make('h3', {}, 'Pick one or two fruits'), chips(FRUIT.map(f => f[0]), {max: 2, on: fruit, label: 'Fruit'}, x => { fruit = x; draw(); }), make('h3', {}, 'Cone or cup'), chips(['Cone', 'Cup'], {one: true, on: [0], label: 'Cone or cup'}, ([i]) => { cone = !i; draw(); }), make('h3', {}, 'Finish it'), chips(TOPS, {label: 'Toppings'}, x => { tops = x; draw(); }), out));
  draw();
};
