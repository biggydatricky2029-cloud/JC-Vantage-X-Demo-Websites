// Marathon Lawn: drag across the yard to mow it, then ask for a quote.
import {$$, make, chips, messageButton, rnd, status, still, svg} from './kit.js';

const COLS = 14, ROWS = 8;
const MOWER = svg('0 0 90 70', '<path d="M62 30L84 4" stroke="#1b1b1b" stroke-width="5" stroke-linecap="round"/><path d="M76 2h12" stroke="#1b1b1b" stroke-width="6" stroke-linecap="round"/><path d="M10 34q0-12 14-12h30q14 0 14 14v14H10z" fill="#ff8f3f"/><path d="M22 22h22v-8q0-5-5-5H27q-5 0-5 5z" fill="#2b2b2b"/><path d="M6 44h66v10H6z" fill="#c95f17"/><circle cx="18" cy="56" r="10" fill="#1b1b1b"/><circle cx="18" cy="56" r="4" fill="#dff26b"/><circle cx="60" cy="54" r="13" fill="#1b1b1b"/><circle cx="60" cy="54" r="5" fill="#dff26b"/>');

export default root => {
  const lawn = make('div', {class: 'lawn', role: 'img', 'aria-label': 'A lawn that needs mowing'}), mower = make('span', {class: 'mower'}), bar = make('i'), out = status();
  mower.innerHTML = MOWER;
  let cut, answers = [0, 0, 0];
  const tiles = Array.from({length: COLS * ROWS}, (_, i) => {
    const t = make('i', {class: 'grass', style: `--h:${.75 + rnd(i) * .5};--w:${(rnd(i + 5) * 10 - 5).toFixed(1)}deg`});
    if (rnd(i + 200) > .86) t.classList.add('weed');
    // Every other pair of columns is darker, for those ballpark stripes.
    if (Math.floor(i % COLS / 2) % 2) t.classList.add('dark');
    return t;
  });
  lawn.append(...tiles, mower);
  const move = (x, y) => { mower.style.left = x + '%'; mower.style.top = y + '%'; };
  const mow = i => {
    if (tiles[i].classList.contains('cut')) return;
    tiles[i].classList.add('cut'); cut++;
    const part = cut / tiles.length;
    bar.style.width = part * 100 + '%';
    out.textContent = part === 1 ? 'Done, stripes and all. Want us to do the real one?' : part > .5 ? 'Looking good. Keep going.' : 'Drag across the grass to mow.';
  };
  const reset = () => { cut = 0; tiles.forEach(t => t.classList.remove('cut')); bar.style.width = 0; move(5, 90); out.textContent = 'Drag across the grass to mow.'; };
  lawn.addEventListener('pointermove', e => {
    const r = lawn.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (x < 0 || y < 0 || x >= 1 || y >= 1) return;
    move(x * 100, y * 100);
    // The mower cuts a swath two tiles tall.
    const c = Math.floor(x * COLS), w = Math.floor(y * ROWS);
    mow(w * COLS + c); if (w > 0 && y * ROWS % 1 < .5) mow((w - 1) * COLS + c); else if (w < ROWS - 1) mow((w + 1) * COLS + c);
  });
  const auto = async function () {
    this.disabled = true;
    for (let r = 0; r < ROWS; r++) for (let k = 0; k < COLS; k++) {
      const c = r % 2 ? COLS - 1 - k : k;
      move((c + .5) / COLS * 100, (r + .5) / ROWS * 100); mow(r * COLS + c);
      if (!still) await new Promise(d => setTimeout(d, 22));
    }
    this.disabled = false;
  };
  const ASK = [['What does the yard need?', ['Mowing', 'Landscape design', 'Cleanup and upkeep']], ['How big is it?', ['Small', 'Medium', 'Large']], ['How often?', ['One time', 'Every week', 'Every two weeks']]];
  const quote = make('div', {class: 'quote'}, ...ASK.map(([q, o], i) => make('div', {}, make('h3', {}, q), chips(o, {one: true, on: [0], label: q}, ([k]) => { answers[i] = k; }))),
    messageButton('Ask for a quote', () => { const [a, b, c] = ASK.map(([, o], i) => o[answers[i]]); return `Hi! I'd like a quote. Service: ${a}. Yard size: ${b.toLowerCase()}. How often: ${c.toLowerCase()}.`; }));
  root.append(lawn, make('div', {class: 'row'}, make('span', {class: 'meter'}, bar), out, make('span', {class: 'btns'}, make('button', {class: 'btn', type: 'button', onclick: auto}, 'Mow it for me'), make('button', {class: 'btn alt', type: 'button', onclick: reset}, 'Let it grow back'))), quote);
  reset();
};
