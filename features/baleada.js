// El Sazón Catracho: fill a baleada, then fold it. English or Spanish.
import {make, chips, list, rnd, status, svg, tr, onLang} from './kit.js';

const FILL = [['Beans', 'Frijoles'], ['Cheese', 'Queso'], ['Cream', 'Mantequilla'], ['Egg', 'Huevo'], ['Avocado', 'Aguacate'], ['Beef', 'Carne'], ['Plantain', 'Plátano']];
// Each filling is drawn on the lower half of the tortilla, so folding hides most of it.
const scatter = (n, seed, fn) => Array.from({length: n}, (_, i) => { const a = Math.PI * (.08 + .84 * rnd(i + seed)), r = 40 + 118 * Math.sqrt(rnd(i + seed + 40)); return fn(200 + r * Math.cos(a), 206 + r * Math.sin(a) * .92, i); }).join('');
const DRAW = [
  () => '<path d="M52 214q8 128 148 140 140-10 148-140-60 26-148 24T52 214" fill="#7a3b24"/><path d="M84 244q60 34 116 32t112-32M106 284q50 28 94 26t90-26" fill="none" stroke="#935038" stroke-width="7" stroke-linecap="round"/>',
  () => scatter(34, 3, (x, y, i) => `<rect x="${x - 6}" y="${y - 5}" width="13" height="10" rx="2" fill="${i % 3 ? '#fffdf2' : '#f4ecd2'}" transform="rotate(${rnd(i) * 90} ${x} ${y})"/>`),
  () => '<path d="M76 250q30 40 60 4t62 14 64-10 62-14M100 296q40 26 72-2t66 10 58-16" fill="none" stroke="#fffaf0" stroke-width="12" stroke-linecap="round"/>',
  () => scatter(12, 9, (x, y, i) => `<path d="M${x - 16} ${y}q2-14 16-13t17 12-12 13-21-12" fill="${i % 4 ? '#ffd44d' : '#fff3c4'}"/>`),
  () => scatter(8, 17, (x, y, i) => `<path d="M${x - 20} ${y + 6}q18-26 40-6-18-8-40 6" fill="#a7cf4e" stroke="#5f8f2c" stroke-width="3" transform="rotate(${rnd(i) * 120 - 60} ${x} ${y})"/>`),
  () => scatter(16, 23, (x, y, i) => `<path d="M${x - 12} ${y}q4-10 14-7t9 11-13 7-10-11" fill="${i % 2 ? '#5a2b18' : '#6e3a22'}"/>`),
  () => scatter(9, 31, (x, y, i) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="8" fill="#d98a2b" stroke="#a45d14" stroke-width="3" transform="rotate(${rnd(i) * 160} ${x} ${y})"/>`)];

export default root => {
  let on = [0, 1, 2], folded = false;
  const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'}), out = status(), fold = make('button', {class: 'btn', type: 'button', onclick() { folded = !folded; draw(); }});
  const draw = () => {
    const spots = seed => Array.from({length: 12}, (_, i) => { const a = Math.PI * (1.06 + .88 * rnd(i + seed)), r = 40 + rnd(i + seed + 9) * 120; return `<ellipse cx="${200 + r * Math.cos(a)}" cy="${206 + r * Math.sin(a)}" rx="${5 + rnd(i) * 9}" ry="${4 + rnd(i + 2) * 6}" fill="#c98a44" opacity=".75"/>`; }).join('');
    stage.innerHTML = svg('0 0 400 400', `<ellipse cx="200" cy="378" rx="170" ry="14" fill="#0003"/><path d="M28 206a172 166 0 0 0 344 0z" fill="#f0d3a0"/><path d="M40 208a160 154 0 0 0 320 0z" fill="#fbe8c4"/>${on.map(k => `<g class="pop">${DRAW[k]()}</g>`).join('')}<g class="flap${folded ? ' down' : ''}"><path d="M28 206a172 166 0 0 1 344 0z" fill="#f0d3a0"/><path d="M40 206a160 154 0 0 1 320 0z" fill="#fbe8c4"/>${spots(1)}</g>`, 'Your baleada');
    fold.textContent = folded ? tr('Open it up', 'Ábrela') : tr('Fold it', 'Dóblala');
    const basic = on.length === 3 && [0, 1, 2].every(k => on.includes(k));
    out.textContent = !on.length ? tr('Just a warm flour tortilla. Add something!', 'Solo una tortilla de harina calientita. ¡Ponle algo!')
      : basic ? tr('Beans, cheese and cream: the baleada sencilla.', 'Frijoles, queso y mantequilla: la baleada sencilla.')
      : `${tr('A baleada with', 'Una baleada con')} ${list(on.map(k => tr(...FILL[k]).toLowerCase()))}.`;
  };
  const build = () => {
    side.replaceChildren(chips(FILL.map(f => tr(...f)), {on, label: tr('Fillings', 'Ingredientes')}, x => { on = x; folded = false; draw(); }), out, fold);
    draw();
  };
  root.append(stage, side);
  build(); onLang(build);
};
