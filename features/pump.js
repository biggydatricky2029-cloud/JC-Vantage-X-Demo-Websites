// Kuway's: hold the pump handle. The price climbs and the baguette fills, one layer at a time.
import {make, money, rnd, svg} from './kit.js';

const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const across = (n, fn) => Array.from({length: n}, (_, i) => fn(92 + i * 356 / (n - 1), i)).join('');
// From the bottom of the sandwich up
const LAYERS = [
  ['Pork pâté', '<path d="M78 262q190 26 384 0l-8-20H86z" fill="#a8674a"/><path d="M96 250q180 18 348 0" stroke="#d09a78" stroke-width="5" fill="none" stroke-linecap="round"/>'],
  ['Aioli', '<path d="M80 244q24 16 48 0t48 0 48 0 48 0 48 0 48 0 48 0 46 0l-4-12H84z" fill="#fff3c4"/>'],
  ['Cucumber', across(9, x => `<ellipse cx="${x}" cy="226" rx="27" ry="13" fill="#3f8f3a"/><ellipse cx="${x}" cy="224" rx="23" ry="9" fill="#d8f0b8"/>`)],
  ['Pickled carrot', across(26, (x, i) => line(`M${x - 18} ${212 + rnd(i) * 9}q14-${16 + rnd(i + 5) * 16} 36-${2 + rnd(i + 9) * 10}`, i % 4 ? '#ff8a1f' : '#fff6e4', 6))],
  ['Jalapeño', across(7, (x, i) => `<g transform="translate(${x} ${192 - rnd(i) * 9})"><circle r="15" fill="#2f7d33"/><circle r="11" fill="#a9d46a"/><circle r="4" fill="#e9f5c0"/></g>`)],
  ['Cilantro', across(12, (x, i) => `<g transform="translate(${x} ${176 - rnd(i) * 14}) rotate(${Math.round(rnd(i + 3) * 70 - 35)})">${line('M0 20V0', '#3a9444', 4)}<path d="M0-16q9 0 7 9 9 5 1 12-8 4-16 0-8-7 1-12-2-9 7-9z" fill="#4cae57"/></g>`)]
];
const BREAD = ['<path d="M56 262q-6 66 60 70h308q66-4 60-70-214 26-428 0z" fill="#b8651f"/><path d="M64 262q0 50 54 54h304q54-4 54-54-206 24-412 0z" fill="#e09a45"/>', '<path d="M52 176Q58 84 150 72h240q92 12 98 104-218 30-436 0z" fill="#b8651f"/><path d="M62 170Q70 92 154 82h232q84 10 92 88-208 26-416 0z" fill="#e6a552"/><path d="M150 96q22 22 12 58M232 88q24 24 14 66M314 88q24 24 12 64M392 98q18 18 8 48" stroke="#fbdc9d" stroke-width="10" stroke-linecap="round" fill="none"/>'];

export default (root, {menu, cart, options}) => {
  const i = menu.findIndex(m => m.name === 'Banh mi'), m = menu[i], price = options(m)[0][1];
  const stage = make('div', {class: 'stage'}), sale = make('b'), now = make('b'), handle = make('button', {class: 'handle', type: 'button'}, 'Hold to fill'), buy = make('button', {class: 'btn', type: 'button'}, `Add it, ${money(price)}`), again = make('button', {class: 'link', type: 'button'}, 'Fill another'), done = make('div', {class: 'btns', hidden: true}, buy, again);
  stage.innerHTML = svg('0 0 540 380', `<ellipse cx="270" cy="350" rx="220" ry="16" fill="#0003"/>${BREAD[0]}<g class="in"></g><g class="roof">${BREAD[1]}</g>`, 'A banh mi filling up');
  const inside = stage.querySelector('.in'), roof = stage.querySelector('.roof');
  let t = 0, held = false, last, raf, shown = 0;
  const draw = () => {
    const n = Math.min(LAYERS.length, Math.floor(t * LAYERS.length + .0001));
    while (shown < n) { inside.insertAdjacentHTML('beforeend', `<g class="ly">${LAYERS[shown][1]}</g>`); shown++; }
    roof.style.transform = t >= 1 ? 'translateY(-14px)' : `translateY(${-44 - 26 * Math.min(1, t * 1.6)}px) rotate(${-2 * t}deg)`;
    sale.textContent = `$${(price * t).toFixed(2)}`; now.textContent = t >= 1 ? 'Full tank' : shown ? LAYERS[shown - 1][0] : 'Bread’s ready';
  };
  const tick = at => {
    t = Math.min(1, t + Math.min(.12, (at - last) / 1000) / 3.4); last = at; draw();
    if (t >= 1) { stop(); handle.hidden = true; done.hidden = false; return; }
    if (held) raf = requestAnimationFrame(tick);
  };
  const start = () => { if (held || t >= 1) return; held = true; handle.classList.add('on'); last = performance.now(); raf = requestAnimationFrame(tick); };
  const stop = () => { held = false; handle.classList.remove('on'); cancelAnimationFrame(raf); };
  handle.addEventListener('pointerdown', e => { handle.setPointerCapture(e.pointerId); start(); });
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur', 'keyup'].forEach(x => handle.addEventListener(x, stop));
  handle.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(); } });
  handle.addEventListener('contextmenu', e => e.preventDefault());
  buy.onclick = () => { cart.add(`${i}-0`, {name: m.name, option: '', price, src: m.small}); buy.textContent = 'Added'; setTimeout(() => { buy.textContent = `Add it, ${money(price)}`; }, 1100); };
  again.onclick = () => { t = shown = 0; inside.innerHTML = ''; handle.hidden = false; done.hidden = true; draw(); };
  root.append(stage, make('div', {class: 'side'}, make('div', {class: 'dial', role: 'status'}, make('div', {}, make('span', {}, 'This sale'), sale), make('div', {}, make('span', {}, 'Going in'), now)), handle, done)); draw();
};
