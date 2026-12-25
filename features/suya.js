// AfroGrill: dust the skewers by dragging the shaker. The spice that lands stays put, and the heat climbs.
import {make, chips, money, rnd, still} from './kit.js';

const W = 960, H = 640, LEVEL = ['Mild', 'Warm', 'Hot', 'Very hot', 'Fire', 'Bring water'];

export default (root, {menu, cart, options}) => {
  const i = menu.findIndex(m => m.name === 'Beef suya'), m = menu[i], sizes = options(m);
  const cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'Three beef skewers. Drag to shake spice on them.'}), g = cv.getContext('2d'), base = make('canvas', {width: W, height: H}), b = base.getContext('2d');
  const word = make('p', {class: 'big', role: 'status'}), fill = make('i'), buy = make('button', {class: 'btn', type: 'button'}), auto = make('button', {class: 'btn alt', type: 'button'}, 'Shake it for me'), wipe = make('button', {class: 'link', type: 'button'}, 'Start over');
  let size = 1, stuck = 0, dust = [], hand = null, raf, shake = 0, busy = 0;
  const MEAT = Array.from({length: 3}, (_, r) => Array.from({length: 7}, (_, k) => ({x: 190 + k * 92 + rnd(r * 9 + k) * 12, y: 150 + r * 172 + rnd(r * 7 + k + 30) * 12, w: 84, h: 92 + rnd(r + k * 3) * 16, t: rnd(r * 5 + k) * .3 - .15}))).flat();
  const paint = () => {
    b.clearRect(0, 0, W, H); const f = b.createRadialGradient(W / 2, H, 60, W / 2, H * .7, W * .7); f.addColorStop(0, '#8a2a14'); f.addColorStop(.5, '#3a1230'); f.addColorStop(1, '#190d33'); b.fillStyle = f; b.fillRect(0, 0, W, H);
    b.strokeStyle = '#5a4a6e'; b.lineWidth = 10; for (let x = 20; x < W; x += 62) { b.beginPath(); b.moveTo(x, 0); b.lineTo(x, H); b.stroke(); }
    for (let r = 0; r < 3; r++) { b.strokeStyle = '#e8c48a'; b.lineWidth = 13; b.lineCap = 'round'; b.beginPath(); b.moveTo(40, 162 + r * 172); b.lineTo(W - 60, 162 + r * 172); b.stroke(); }
    MEAT.forEach((p, k) => { b.save(); b.translate(p.x + 42, p.y); b.rotate(p.t); b.fillStyle = '#4a1c0e'; b.beginPath(); b.roundRect(-p.w / 2, -p.h / 2 + 5, p.w, p.h, 26); b.fill(); b.fillStyle = ['#8a4222', '#97502a', '#7c3719'][k % 3]; b.beginPath(); b.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, 26); b.fill(); b.strokeStyle = '#c98a55'; b.lineWidth = 7; b.beginPath(); b.moveTo(-p.w * .26, -p.h * .3); b.lineTo(p.w * .18, -p.h * .34); b.stroke(); b.strokeStyle = '#3a140a'; b.lineWidth = 8; [-.1, .14].forEach(q => { b.beginPath(); b.moveTo(-p.w * .3, p.h * q); b.lineTo(p.w * .3, p.h * (q + .06)); b.stroke(); }); b.restore(); });
  };
  const over = (x, y) => MEAT.some(p => Math.abs(x - p.x - 42) < p.w / 2 && Math.abs(y - p.y) < p.h / 2);
  const say = () => { const t = Math.min(1, stuck / 2100); fill.style.width = `${t * 100}%`; word.textContent = stuck ? LEVEL[Math.min(5, Math.floor(t * 6))] : 'No spice yet'; wipe.hidden = !stuck; };
  const pour = (x, y, n) => { for (let k = 0; k < n; k++) dust.push({x: x + (Math.random() - .5) * 74, y: y + 40 + Math.random() * 20, v: 3 + Math.random() * 4, d: 20 + Math.random() * 150, c: ['#e0572a', '#ff8a3c', '#b32a16', '#ffc46b', '#7a2413'][Math.floor(Math.random() * 5)], s: 2.5 + Math.random() * 4}); };
  const shaker = (x, y) => { g.save(); g.translate(x, y - 40 + Math.sin(shake) * 14); g.rotate(2.7 + Math.sin(shake) * .12); g.fillStyle = '#fff2d6'; g.beginPath(); g.roundRect(-38, -96, 76, 106, 16); g.fill(); g.fillStyle = '#d8262f'; g.fillRect(-38, -62, 76, 40); g.fillStyle = '#c9ccd6'; g.beginPath(); g.roundRect(-42, -132, 84, 42, 14); g.fill(); g.fillStyle = '#5a5f70'; [-22, 0, 22].forEach(q => { g.beginPath(); g.arc(q, -118, 5, 0, 7); g.fill(); }); g.restore(); };
  const frame = () => {
    g.drawImage(base, 0, 0);
    dust = dust.filter(p => { p.y += p.v; p.d -= p.v; g.fillStyle = p.c; g.fillRect(p.x, p.y, p.s, p.s); if (p.d > 0) return p.y < H; if (over(p.x, p.y)) { b.fillStyle = p.c; b.globalAlpha = .9; b.fillRect(p.x, p.y, p.s, p.s); b.globalAlpha = 1; stuck++; } return false; });
    if (hand) { if (hand.down) { shake += .8; pour(hand.x, hand.y, 12); } shaker(hand.x, hand.y); }
    say();
    raf = hand || dust.length || busy ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { raf ||= requestAnimationFrame(frame); };
  const spot = e => { const r = cv.getBoundingClientRect(); return {x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H}; };
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); hand = {...spot(e), down: true}; wake(); });
  cv.addEventListener('pointermove', e => { if (!hand && e.pointerType === 'touch') return; hand = {...spot(e), down: !!hand?.down}; wake(); });
  ['pointerup', 'pointercancel'].forEach(x => cv.addEventListener(x, e => { hand = e.pointerType === 'touch' ? null : hand && {...hand, down: false}; wake(); }));
  cv.addEventListener('pointerleave', () => { if (!hand?.down) { hand = null; wake(); } });
  auto.onclick = () => { let k = 0; busy = 1; clearInterval(auto.t); auto.t = setInterval(() => { const t = k++ / 46; hand = {x: 150 + (Math.floor(t * 3) % 2 ? 1 - (t * 3) % 1 : (t * 3) % 1) * 660, y: 60 + Math.floor(t * 3) * 172, down: true}; if (t >= 1) { clearInterval(auto.t); hand = null; busy = 0; } }, still ? 8 : 40); wake(); };
  wipe.onclick = () => { stuck = 0; dust = []; paint(); say(); wake(); };
  const label = () => { buy.textContent = `Add ${sizes[size][0].toLowerCase()}, ${money(sizes[size][1])}`; };
  buy.onclick = () => { cart.add(`${i}-${size}`, {name: m.name, option: `${sizes[size][0]}${stuck ? `, ${word.textContent.toLowerCase()}` : ''}`, price: sizes[size][1], src: m.small}); buy.textContent = 'Added'; setTimeout(label, 1100); };
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, word, make('div', {class: 'heat', 'aria-hidden': 'true'}, fill), chips(sizes.map(s => s[0]), {one: true, on: [1], label: 'Size'}, ([k]) => { size = k; label(); }), make('div', {class: 'btns'}, buy, auto, wipe)));
  paint(); label(); say(); wake();
};
