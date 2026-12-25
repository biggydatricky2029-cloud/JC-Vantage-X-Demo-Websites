// Lumi's: spread the batter by hand, choose a filling, fold it twice.
import {make, chips, money, rnd, status, still} from './kit.js';

const S = 940, C = S / 2, R = 408;
// Dish, filling name, sauces drizzled over it, and what's scattered on top
const FILLS = [['Pistachio kunafa crepe', 'Pistachio kunafa', ['#4a2212', '#9bbf4a'], ['#d98a2b', '#b7d56a', '#e6a94f']], ['Lotus Biscoff crepe', 'Lotus Biscoff', ['#8a4a24', '#fff1dc'], ['#c2702f', '#a4561f']], ['Nutella crepe', 'Nutella', ['#4a2212', '#6b3420'], ['#ffffff']], ['Churro crepe', 'Churro', ['#8a4a24', '#fff1dc'], ['#c98d4c', '#e6b877']], ['Cookies and cream crepe', 'Cookies and cream', ['#fff6ea', '#6b3420'], ['#221511', '#3b2a24', '#ffffff']], ['Triple chocolate crepe', 'Triple chocolate', ['#2b140c', '#6b3420', '#fff1dc'], []], ['Fruit crepe', 'Fruit', ['#4a2212'], ['#e0243a', '#ffe58a', '#ff5a6a']]];

export default (root, {menu, cart, options}) => {
  const cv = make('canvas', {width: S, height: S, role: 'img', 'aria-label': 'A crepe griddle. Drag to spread the batter.'}), g = cv.getContext('2d'), stage = make('div', {class: 'stage'}, cv), out = status(), fill = make('i'), meter = make('div', {class: 'bar2', 'aria-hidden': 'true'}, fill);
  const auto = make('button', {class: 'btn', type: 'button'}, 'Spread it for me'), fold = make('button', {class: 'btn', type: 'button'}, 'Fold it'), buy = make('button', {class: 'btn', type: 'button'}), again = make('button', {class: 'link', type: 'button'}, 'Make another'), next = make('div', {class: 'side', hidden: true}), last = make('div', {class: 'btns'}, fold, buy, again);
  let cells, done, pick = 0, at = null, run;
  const griddle = () => { g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, S, S); const m = g.createRadialGradient(C, C, 40, C, C, C); m.addColorStop(0, '#3a3438'); m.addColorStop(1, '#1b1719'); g.fillStyle = m; g.beginPath(); g.arc(C, C, C - 4, 0, 7); g.fill(); g.strokeStyle = '#6a6066'; g.lineWidth = 12; g.stroke(); };
  const dab = (x, y, r = 74) => {
    const d = Math.hypot(x - C, y - C); if (d > R - 30) { x = C + (x - C) * (R - 30) / d; y = C + (y - C) * (R - 30) / d; }
    g.fillStyle = '#f7dfa4'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.strokeStyle = '#fff0c4'; g.lineWidth = 6; g.globalAlpha = .35; g.beginPath(); g.arc(x, y, r * .7, 0, 4); g.stroke(); g.globalAlpha = 1;
    cells.forEach(c => { if (!c.on && Math.hypot(c.x - x, c.y - y) < r) c.on = true; });
  };
  const part = () => cells.filter(c => c.on).length / cells.length;
  const crepe = () => {
    const m = g.createRadialGradient(C, C, 60, C, C, R + 10); m.addColorStop(0, '#f6cf7c'); m.addColorStop(.8, '#eebb5c'); m.addColorStop(1, '#c98432'); g.fillStyle = m; g.beginPath();
    for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832, r = R + Math.sin(a * 7) * 7 + Math.sin(a * 13) * 5; g[i ? 'lineTo' : 'moveTo'](C + r * Math.cos(a), C + r * Math.sin(a)); } g.fill();
    for (let i = 0; i < 240; i++) { const a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 300)) * (R - 14); g.strokeStyle = `rgba(150,84,24,${.18 + rnd(i + 9) * .4})`; g.lineWidth = 3 + rnd(i + 4) * 7; g.beginPath(); g.arc(C + r * Math.cos(a), C + r * Math.sin(a), 5 + rnd(i + 600) * 24, rnd(i) * 6, rnd(i) * 6 + 2 + rnd(i + 1) * 3); g.stroke(); }
  };
  const top = () => {
    const [, , sauces, bits] = FILLS[pick]; crepe(); g.save(); g.beginPath(); g.arc(C, C, R - 18, 0, 7); g.clip(); g.lineCap = g.lineJoin = 'round';
    sauces.forEach((c, k) => { g.strokeStyle = c; g.lineWidth = 17 - k * 2; g.beginPath(); for (let i = 0; i <= 14; i++) { const t = i / 14, x = 70 + t * 800, y = (i % 2 ? 110 : 830) + k * 26, u = k % 2 ? [y, x] : [x, y]; g[i ? 'lineTo' : 'moveTo'](...u); } g.stroke(); });
    if (bits.length) for (let i = 0; i < 260; i++) { const a = rnd(i + 11) * 6.283, r = Math.sqrt(rnd(i + 911)) * (R - 40), x = C + r * Math.cos(a), y = C + r * Math.sin(a), s = FILLS[pick][1] === 'Fruit' ? 24 : 5 + rnd(i) * 9; if (s > 20 && i % 9) continue; g.fillStyle = bits[i % 9 === 0 && s > 20 ? (i / 9) % bits.length : i % bits.length]; g.beginPath(); s > 20 ? g.arc(x, y, s, 0, 7) : g.rect(x, y, s * 1.6, s); g.fill(); }
    g.restore();
  };
  const label = () => { const i = menu.findIndex(m => m.name === FILLS[pick][0]); buy.textContent = `Add, ${money(options(menu[i])[0][1])}`; };
  const finish = () => {
    if (done) return; done = true; cancelAnimationFrame(run); cv.style.cursor = 'default'; fill.style.width = '100%';
    out.textContent = 'Golden. What’s going in?'; setTimeout(() => { top(); auto.hidden = meter.hidden = true; next.hidden = last.hidden = false; label(); }, still ? 0 : 380); crepe();
  };
  const check = () => { const p = part(); fill.style.width = `${Math.min(100, p / .9 * 100)}%`; if (p > .9) finish(); else out.textContent = p < .35 ? 'Around and around.' : p < .7 ? 'Keep it thin and even.' : 'Nearly there. Get the edges.'; };
  const spot = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * S, (e.clientY - r.top) / r.height * S]; };
  cv.addEventListener('pointerdown', e => { if (done) return; cancelAnimationFrame(run); cv.setPointerCapture(e.pointerId); at = spot(e); dab(...at); check(); });
  cv.addEventListener('pointermove', e => { if (!at || done) return; const p = spot(e), n = Math.ceil(Math.hypot(p[0] - at[0], p[1] - at[1]) / 24); for (let i = 1; i <= n; i++) dab(at[0] + (p[0] - at[0]) * i / n, at[1] + (p[1] - at[1]) * i / n); at = p; check(); });
  ['pointerup', 'pointercancel'].forEach(x => cv.addEventListener(x, () => { at = null; }));
  auto.onclick = () => { let a = 0; const step = () => { for (let i = 0; i < (still ? 400 : 5); i++) { a += .085; const r = Math.min(R - 34, a * 14.5); dab(C + r * Math.cos(a), C + r * Math.sin(a), 66); } check(); if (!done) run = requestAnimationFrame(step); }; cancelAnimationFrame(run); step(); };
  // Folded, it shows its plain golden back with a last drizzle on top
  const outside = () => { g.clearRect(0, 0, S, S); crepe(); g.save(); g.beginPath(); g.arc(C, C, R - 6, 0, 7); g.clip(); FILLS[pick][2].forEach((c, k) => { g.strokeStyle = c; g.lineWidth = 13; g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) g[i ? 'lineTo' : 'moveTo'](60 + i * 44, (i % 2 ? 120 : 250) + k * 70); g.stroke(); }); g.restore(); };
  fold.onclick = () => { outside(); stage.classList.add('half'); fold.hidden = true; setTimeout(() => stage.classList.add('quarter'), still ? 0 : 520); out.textContent = `${FILLS[pick][1]}, folded and ready.`; };
  buy.onclick = () => { const i = menu.findIndex(m => m.name === FILLS[pick][0]); cart.add(`${i}-0`, {name: menu[i].name, option: '', price: options(menu[i])[0][1], src: menu[i].small}); buy.textContent = 'Added'; setTimeout(label, 1100); };
  const reset = () => {
    done = false; cells = []; for (let y = 60; y < S; y += 38) for (let x = 60; x < S; x += 38) if (Math.hypot(x - C, y - C) < R - 24) cells.push({x, y});
    stage.classList.remove('half', 'quarter'); griddle(); [[0, 0], [26, 14], [-20, 20], [6, -24]].forEach(([x, y]) => dab(C + x, C + y, 80)); auto.hidden = meter.hidden = fold.hidden = false; next.hidden = last.hidden = true; cv.style.cursor = 'grab'; fill.style.width = '8%'; out.textContent = 'The batter’s down. Start dragging.';
  };
  again.onclick = reset;
  next.append(chips(FILLS.map(f => f[1]), {one: true, on: [0], label: 'Filling'}, ([i]) => { pick = i; stage.classList.remove('half', 'quarter'); fold.hidden = false; top(); label(); }));
  root.append(stage, make('div', {class: 'side'}, out, meter, auto, next, last)); label(); reset();
};
