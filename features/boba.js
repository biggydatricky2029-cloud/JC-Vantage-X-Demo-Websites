// Tea Cup: a cup of boba with real bouncing pearls. Drag it, or press shake.
import {make, chips, clamp, money, rnd, slider, status, still} from './kit.js';

const W = 560, H = 650, R = 19, TOP = 120, FLOOR = 606;
const TEAS = [['Brown sugar milk tea', 'Brown sugar', '#d9a06c', '#7a3a16'], ['Thai milk tea', 'Thai', '#f0914a', '#ffd9b0'], ['Taro milk tea', 'Taro', '#b79be0', '#e6d9ff'], ['Creamy ube', 'Ube', '#8d5fc9', '#d9c2ff'], ['Horchata', 'Horchata', '#f1dfc2', '#b98a55'], ['Oolong milk tea', 'Oolong', '#c98f5c', '#f3dcc0']];
const MILKS = ['House', 'Almond', 'Coconut', 'Oat'];
// The cup is wider at the top
const wall = y => 66 + (y - TOP) / (FLOOR - TOP) * 44;

export default (root, {menu, cart, options}) => {
  let tea = 0, sugar = 50, ice = 0, milk = 0, sway = 0, speed = 0, hold = null, raf = 0, quiet = 0, seen = false;
  const cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'A cup of boba. Drag to shake it.'}), g = cv.getContext('2d'), out = status(), shake = make('button', {class: 'btn alt', type: 'button'}, 'Shake it'), buy = make('button', {class: 'btn', type: 'button'});
  const pearls = Array.from({length: 40}, (_, i) => ({x: 140 + rnd(i) * 280, y: 300 + rnd(i + 50) * 260, vx: 0, vy: 0}));
  const cubes = Array.from({length: 6}, (_, i) => ({x: 130 + i * 58, y: 196 + rnd(i) * 40, a: rnd(i) * 3, p: rnd(i + 7) * 6}));
  const step = () => {
    const before = sway; sway += speed; if (!hold) { speed += -sway * .05; speed *= .9; } const push = -(sway - before) * .7;
    for (let n = 0; n < 2; n++) {
      pearls.forEach(p => { p.vy += .3; p.vx += push * .5; p.vx *= .965; p.vy *= .965; p.x += p.vx / 2; p.y += p.vy / 2; });
      for (let i = 0; i < pearls.length; i++) for (let j = i + 1; j < pearls.length; j++) {
        const a = pearls[i], b = pearls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, gap = R * 2 - d;
        if (gap > 0) { const nx = dx / d, ny = dy / d, rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; a.x -= nx * gap / 2; a.y -= ny * gap / 2; b.x += nx * gap / 2; b.y += ny * gap / 2; if (rel < 0) { a.vx += nx * rel * .6; a.vy += ny * rel * .6; b.vx -= nx * rel * .6; b.vy -= ny * rel * .6; } }
      }
      pearls.forEach(p => { const w = wall(p.y) + R; if (p.x < w) { p.x = w; p.vx *= -.45; } if (p.x > W - w) { p.x = W - w; p.vx *= -.45; } if (p.y > FLOOR - R) { p.y = FLOOR - R; p.vy *= -.35; } if (p.y < 190) { p.y = 190; p.vy = Math.abs(p.vy) * .4; } });
    }
  };
  const cupPath = (y0 = TOP) => { g.beginPath(); g.moveTo(wall(y0), y0); g.lineTo(wall(FLOOR), FLOOR - 24); g.quadraticCurveTo(wall(FLOOR) + 4, FLOOR, wall(FLOOR) + 28, FLOOR); g.lineTo(W - wall(FLOOR) - 28, FLOOR); g.quadraticCurveTo(W - wall(FLOOR) - 4, FLOOR, W - wall(FLOOR), FLOOR - 24); g.lineTo(W - wall(y0), y0); };
  const draw = now => {
    const [, , base, swirl] = TEAS[tea], tilt = clamp(sway * .0016, -.22, .22), level = 176;
    g.clearRect(0, 0, W, H); g.save(); g.translate(W / 2 + clamp(sway * .22, -22, 22), FLOOR + 14); g.rotate(tilt * .8); g.scale(.88, .88); g.translate(-W / 2, -FLOOR);
    g.fillStyle = '#ffffff70'; cupPath(); g.fill(); g.save(); cupPath(); g.clip();
    g.fillStyle = base; g.beginPath(); g.moveTo(0, H); g.lineTo(0, level); for (let x = 0; x <= W; x += 14) g.lineTo(x, level + Math.sin(x / 46 + now / 420) * (3 + Math.min(16, Math.abs(speed) * 1.3)) - tilt * (x - W / 2) * 1.4); g.lineTo(W, H); g.fill();
    g.strokeStyle = swirl; g.globalAlpha = .28 + sugar / 260; g.lineWidth = 26; g.lineCap = 'round'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(80 + k * 120, 230 + k * 18); g.bezierCurveTo(40 + k * 130, 330, 180 + k * 90, 380, 110 + k * 110, 520); g.stroke(); } g.globalAlpha = 1;
    if (ice < 2) cubes.slice(0, ice ? 3 : 6).forEach(c => { g.save(); g.translate(c.x + Math.sin(now / 700 + c.p) * 8, c.y + 18 + Math.sin(now / 520 + c.p) * 6); g.rotate(c.a + Math.sin(now / 900 + c.p) * .16); g.fillStyle = '#ffffff85'; g.beginPath(); g.roundRect(-30, -30, 60, 60, 13); g.fill(); g.strokeStyle = '#ffffffc0'; g.lineWidth = 5; g.stroke(); g.restore(); });
    pearls.forEach(p => { g.fillStyle = '#23100a'; g.beginPath(); g.arc(p.x, p.y, R, 0, 7); g.fill(); g.strokeStyle = '#8f5c45'; g.lineWidth = 4; g.beginPath(); g.arc(p.x, p.y, R - 7, 3.5, 4.7); g.stroke(); }); g.restore();
    g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineJoin = 'round'; cupPath(); g.stroke(); g.lineWidth = 14; g.globalAlpha = .7; g.beginPath(); g.moveTo(104, 180); g.lineTo(132, 470); g.stroke(); g.globalAlpha = 1;
    g.fillStyle = '#ff5f93'; g.save(); g.translate(330, 0); g.rotate(.16); g.fillRect(-15, 0, 30, 116); g.fillStyle = '#ffb3cc'; g.fillRect(-9, 0, 9, 116); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(44, 96, W - 88, 30, 15); g.fill(); g.restore();
  };
  const loop = now => { step(); draw(now); quiet = Math.abs(speed) < .05 && !hold && pearls.every(p => Math.abs(p.vx) + Math.abs(p.vy) < .5) ? quiet + 1 : 0; raf = seen && (quiet < 90 || !still) ? requestAnimationFrame(loop) : 0; };
  const wake = () => { quiet = 0; raf ||= requestAnimationFrame(loop); };
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); hold = {x: e.clientX, y: e.clientY}; wake(); });
  cv.addEventListener('pointermove', e => { if (!hold) return; speed = clamp((e.clientX - hold.x) * .9, -46, 46); sway = clamp(sway, -220, 220); const lift = clamp((hold.y - e.clientY) * .5, -14, 14); pearls.forEach(p => { p.vy -= lift * (.6 + rnd(p.x) * .4); }); hold = {x: e.clientX, y: e.clientY}; wake(); });
  ['pointerup', 'pointercancel'].forEach(x => cv.addEventListener(x, () => { hold = null; }));
  shake.onclick = () => { let k = 0; clearInterval(shake.t); shake.t = setInterval(() => { speed = (k % 2 ? -1 : 1) * 34; pearls.forEach((p, i) => { p.vy -= 9 + rnd(i + k) * 9; }); wake(); if (++k > 6) clearInterval(shake.t); }, 130); };
  const at = () => menu.findIndex(m => m.name === TEAS[tea][0]), price = () => options(menu[at()])[0][1], ices = ['Regular ice', 'Light ice', 'No ice'];
  const tell = () => { out.textContent = `${TEAS[tea][1]} milk tea, ${sugar}% sugar, ${ices[ice].toLowerCase()}${milk ? `, ${MILKS[milk].toLowerCase()} milk` : ''}.`.replace('Horchata milk tea', 'Horchata').replace('Ube milk tea', 'Creamy ube'); buy.textContent = `Add, ${money(price())}`; wake(); };
  buy.onclick = () => { cart.add(`${at()}-${sugar}${ice}${milk}`, {name: menu[at()].name, option: `${sugar}% sugar, ${ices[ice].toLowerCase()}${milk ? `, ${MILKS[milk].toLowerCase()} milk` : ''}`, price: price(), src: menu[at()].small}); buy.textContent = 'Added'; setTimeout(tell, 1100); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(root);
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, chips(TEAS.map(t => t[1]), {one: true, on: [0], label: 'Tea'}, ([k]) => { tea = k; tell(); }), slider('Sugar', {min: 0, max: 100, step: 10, value: 50}, (v, o) => { sugar = v; o.textContent = v ? `${v}%` : 'None'; if (out.textContent) tell(); }), make('h3', {}, 'Ice'), chips(['Regular', 'Light', 'None'], {one: true, on: [0], label: 'Ice'}, ([k]) => { ice = k; tell(); }), make('h3', {}, 'Milk'), chips(MILKS, {one: true, on: [0], label: 'Milk'}, ([k]) => { milk = k; tell(); }), out, make('div', {class: 'btns'}, buy, shake)));
  for (let i = 0; i < 160; i++) step(); tell(); draw(0);
};
