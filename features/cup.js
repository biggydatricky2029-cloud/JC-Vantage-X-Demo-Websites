// Cafe Americano: pour a drink and see what you've made.
import {make, chips, clamp, list, status} from './kit.js';

const PARTS = ['Espresso', 'Hot water', 'Steamed milk', 'Foam'];
const DRINKS = {'Americano': [3, 7, 0, 0], 'Latte': [2, 0, 7, 1], 'Cappuccino': [3, 0, 3, 4], 'Cortado': [5, 0, 5, 0], 'Macchiato': [8, 0, 0, 2], 'Espresso': [6, 0, 0, 0]};

export default root => {
  let mix = [...DRINKS.Americano];
  const layer = name => make('i', {class: name});
  const foam = layer('foam'), milk = layer('milk'), coffee = layer('coffee');
  const mug = make('div', {class: 'mug', role: 'img', 'aria-label': 'Your drink'}, make('span', {class: 'steam'}, make('i'), make('i'), make('i')), make('div', {class: 'glass'}, foam, milk, coffee));
  const out = status(), sliders = [];
  const draw = () => {
    const [espresso, water, m, f] = mix, sum = espresso + water + m + f, scale = 92 / Math.max(10, sum);
    foam.style.height = f * scale + '%';
    milk.style.height = m * scale + '%';
    coffee.style.height = (espresso + water) * scale + '%';
    coffee.style.background = `color-mix(in srgb, #5a2a12 ${clamp(espresso / (espresso + water || 1) * 100, 25, 100)}%, #b86d34)`;
    milk.style.background = `color-mix(in srgb, #fbeedd ${clamp(100 - espresso * 9, 30, 100)}%, #b87842)`;
    mug.classList.toggle('empty', !sum);
    if (!sum) { out.textContent = 'An empty cup. Pour something in.'; return; }
    const share = mix.map(v => v / sum);
    const far = r => { const s = r.reduce((a, b) => a + b); return r.reduce((d, v, i) => d + (v / s - share[i]) ** 2, 0); };
    const [name, recipe] = Object.entries(DRINKS).sort((a, b) => far(a[1]) - far(b[1]))[0];
    const used = PARTS.filter((_, i) => mix[i] > 0).map(p => p.toLowerCase());
    out.textContent = !espresso ? `No espresso yet, just ${list(used)}.` : far(recipe) < .004 ? `That’s ${/^[AE]/.test(name) ? 'an' : 'a'} ${name.toLowerCase()}.` : `Close to ${/^[AE]/.test(name) ? 'an' : 'a'} ${name.toLowerCase()}, made your way.`;
  };
  const presets = chips(Object.keys(DRINKS).slice(0, 5), {one: true, on: [0], label: 'Start from a drink'}, ([i]) => {
    mix = [...Object.values(DRINKS)[i]];
    sliders.forEach((s, k) => { s.value = mix[k]; });
    draw();
  });
  const side = make('div', {class: 'side'}, presets);
  PARTS.forEach((p, i) => {
    const input = make('input', {type: 'range', min: 0, max: 10, step: .5, value: mix[i], oninput() { mix[i] = +this.value; presets.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')); draw(); }});
    sliders.push(input);
    side.append(make('label', {class: 'slide'}, make('span', {}, p), input));
  });
  side.append(out);
  root.append(make('div', {class: 'stage'}, mug), side);
  draw();
};
