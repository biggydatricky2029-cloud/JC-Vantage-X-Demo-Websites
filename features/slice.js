// EloFrut 2: swipe through flying fruit. Every slice pours two ounces into a 24-ounce cup.
import {make, money, rnd, status, tr, onLang} from './kit.js';

const FULL = 24;
// Skin, flesh, seeds, size
const KIND = {watermelon: ['#0f5a2c', '#ff4a5f', '#2b0710', 74], cantaloupe: ['#d9b679', '#ff9d4a', '#f7e2b0', 64], mango: ['#ff9d1f', '#ffc83d', '#e8b04a', 56], papaya: ['#8fbf3c', '#ff7a3c', '#2b2b2b', 66], jicama: ['#b08a5a', '#fbf4de', '#efe3c0', 58], strawberry: ['#e0233f', '#ff8f9c', '#ffe08a', 44]};
const NAMES = Object.keys(KIND);

export default (root, {menu, cart, options}) => {
  const small = root.clientWidth < 620, W = small ? 660 : 1120, H = small ? 700 : 560, G = 760;
  const cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'Fruit flying through the air, next to an empty cup'}), g = cv.getContext('2d');
  const out = status(), go = make('button', {class: 'btn', type: 'button'}), help = make('button', {class: 'btn alt', type: 'button', hidden: true}), buy = make('button', {class: 'btn', type: 'button', hidden: true});
  const i = menu.findIndex(m => m.name === 'Licuado'), price = options(menu[i])[0][1];
  let state = 'idle', fruit = [], halves = [], drops = [], trail = [], oz = 0, shown = 0, wait = 0, raf = 0, last = 0, was = null, pours = [], swirl = 0, auto = 0;

  const shape = (name, q) => { g.beginPath(); if (name === 'mango') g.ellipse(0, 0, q * 1.15, q * .86, .3, 0, 7); else if (name === 'papaya') g.ellipse(0, 0, q * .78, q * 1.15, 0, 0, 7); else if (name === 'strawberry') { g.moveTo(0, q * 1.15); g.bezierCurveTo(-q * 1.3, q * .1, -q * .9, -q, 0, -q * .8); g.bezierCurveTo(q * .9, -q, q * 1.3, q * .1, 0, q * 1.15); } else g.arc(0, 0, q, 0, 7); };
  const whole = f => {
    const [skin, , , q] = KIND[f.name]; g.save(); g.translate(f.x, f.y); g.rotate(f.a); g.fillStyle = skin; shape(f.name, q); g.fill(); g.save(); g.clip();
    if (f.name === 'watermelon') { g.strokeStyle = '#8fd14f'; g.lineWidth = 9; for (let k = -2; k < 3; k++) { g.beginPath(); g.moveTo(k * 34, -q); g.quadraticCurveTo(k * 34 + 16, 0, k * 34, q); g.stroke(); } } else if (f.name === 'cantaloupe') { g.strokeStyle = '#f6e3b8'; g.lineWidth = 4; for (let k = 0; k < 8; k++) { g.beginPath(); g.arc(rnd(k) * 120 - 60, rnd(k + 9) * 120 - 60, 26, 0, 7); g.stroke(); } } else if (f.name === 'strawberry') { g.fillStyle = '#ffe08a'; for (let k = 0; k < 16; k++) g.fillRect(rnd(k) * 70 - 35, rnd(k + 5) * 80 - 34, 4, 7); } else if (f.name === 'mango') { g.fillStyle = '#e8452f99'; g.beginPath(); g.arc(-q * .7, -q * .6, q * .9, 0, 7); g.fill(); } else if (f.name === 'papaya') { g.fillStyle = '#ffc83d99'; g.beginPath(); g.arc(0, q * .9, q * .8, 0, 7); g.fill(); }
    g.fillStyle = '#ffffff40'; g.beginPath(); g.ellipse(-q * .36, -q * .42, q * .3, q * .16, -.6, 0, 7); g.fill(); g.restore(); if (f.name === 'strawberry') { g.fillStyle = '#4fae3a'; for (let k = -2; k < 3; k++) { g.save(); g.translate(0, -q * .8); g.rotate(k * .55); g.beginPath(); g.ellipse(0, -10, 7, 20, 0, 0, 7); g.fill(); g.restore(); } } g.restore();
  };
  const half = f => {
    const [skin, flesh, seeds, q] = KIND[f.name]; g.save(); g.translate(f.x, f.y); g.rotate(f.a); g.fillStyle = skin; g.beginPath(); g.arc(0, 0, q, 0, Math.PI); g.fill(); g.fillStyle = f.name === 'watermelon' ? '#fff6d8' : flesh; g.beginPath(); g.arc(0, 0, q * .92, 0, Math.PI); g.fill(); g.fillStyle = flesh; g.beginPath(); g.ellipse(0, 0, q * .86, q * .8, 0, 0, Math.PI); g.fill(); g.fillStyle = f.name === 'watermelon' ? '#ff7484' : '#ffffff55'; g.beginPath(); g.ellipse(0, 0, q * .92, q * .2, 0, 0, 7); g.fill();
    g.fillStyle = seeds; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse((k - 2.5) * q * .26, q * (.24 + (k % 2) * .18), 4, 7, (k - 2.5) * .2, 0, 7); g.fill(); } g.restore();
  };
  const cupX = () => W - (small ? 118 : 150), CW = small ? 78 : 96, TOP = small ? 330 : 190, BOT = H - 44;
  const cup = now => {
    const x = cupX(), wall = y => CW - (y - TOP) / (BOT - TOP) * CW * .28, fill = BOT - (BOT - TOP - 34) * Math.min(1, shown / FULL); g.save();
    g.beginPath(); g.moveTo(x - CW, TOP); g.lineTo(x - wall(BOT), BOT); g.lineTo(x + wall(BOT), BOT); g.lineTo(x + CW, TOP); g.closePath(); g.fillStyle = '#ffffff66'; g.fill(); g.save(); g.clip(); let y = BOT;
    if (state === 'full') { const grad = g.createLinearGradient(0, fill, 0, BOT); [...pours].forEach((p, k) => grad.addColorStop(Math.min(1, k / pours.length), p)); g.fillStyle = grad; g.fillRect(x - CW, fill - 4, CW * 2, BOT - fill + 8); g.strokeStyle = '#ffffff66'; g.lineWidth = 14; for (let k = 0; k < 4; k++) { g.beginPath(); for (let q = 0; q < 24; q++) g.lineTo(x + Math.sin(q / 3 + swirl * 9 + k) * CW * .8, fill + 20 + q / 24 * (BOT - fill) ); g.stroke(); } }
    else pours.forEach((c, k) => { const h = Math.max(0, Math.min(1, shown / 2 - k)) * (BOT - TOP - 34) / (FULL / 2); y -= h; g.fillStyle = c; g.beginPath(); g.moveTo(x - CW, y + h + 1); for (let q = 0; q <= 12; q++) g.lineTo(x - CW + q * CW / 6, y + Math.sin(q + now / 300 + k) * 4); g.lineTo(x + CW, y + h + 1); g.fill(); });
    g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - CW, TOP); g.lineTo(x - wall(BOT), BOT); g.lineTo(x + wall(BOT), BOT); g.lineTo(x + CW, TOP); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x - CW - 12, TOP - 14, CW * 2 + 24, 20, 10); g.fill();
    if (state === 'full') { g.fillStyle = '#ff4a5f'; g.save(); g.translate(x + 26, TOP); g.rotate(.14); g.fillRect(-9, -96, 18, 100); g.restore(); }
    g.fillStyle = '#fff6d8'; g.font = `${small ? 44 : 50}px Ranchers,sans-serif`; g.textAlign = 'center'; g.lineWidth = 9; g.strokeStyle = '#2b0710'; g.strokeText(`${Math.round(shown)} oz`, x, BOT - 20); g.fillText(`${Math.round(shown)} oz`, x, BOT - 20); g.restore();
  };
  const draw = now => {
    g.fillStyle = '#6fcfe0'; g.fillRect(0, 0, W, H); for (let k = 0; k < 18; k++) { g.fillStyle = k % 2 ? '#62c5d8' : '#86dbea'; g.beginPath(); g.moveTo(W / 2, H * 1.2); g.arc(W / 2, H * 1.2, W, -Math.PI + k * Math.PI / 18, -Math.PI + (k + 1) * Math.PI / 18); g.fill(); }
    cup(now); halves.forEach(half); fruit.forEach(whole); drops.forEach(d => { g.globalAlpha = Math.max(0, d.t); g.fillStyle = d.c; g.beginPath(); g.arc(d.x, d.y, d.q, 0, 7); g.fill(); }); g.globalAlpha = 1;
    trail = trail.filter(p => now - p.t < 130); if (trail.length > 1) { g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; for (let k = 1; k < trail.length; k++) { g.lineWidth = 3 + k / trail.length * 11; g.beginPath(); g.moveTo(trail[k - 1].x, trail[k - 1].y); g.lineTo(trail[k].x, trail[k].y); g.stroke(); } }
  };
  const cut = (f, angle) => {
    fruit.splice(fruit.indexOf(f), 1); const [, flesh, , q] = KIND[f.name];
    halves.push({...f, a: angle, vx: f.vx - Math.sin(angle) * 130, vy: f.vy + 60, s: 1.6}, {...f, a: angle + Math.PI, vx: f.vx + Math.sin(angle) * 130, vy: f.vy - 120, s: -1.6});
    for (let k = 0; k < 26; k++) drops.push({x: f.x, y: f.y, vx: Math.random() * 620 - 310, vy: Math.random() * -460, q: 4 + Math.random() * 9, t: 1, c: flesh});
    if (oz < FULL) { oz += 2; pours.push(flesh); if (oz >= FULL) finish(); else say(); }
  };
  const swipe = (a, b) => { for (const f of [...fruit]) { const q = KIND[f.name][3], dx = b.x - a.x, dy = b.y - a.y, len = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((f.x - a.x) * dx + (f.y - a.y) * dy) / len)); if (Math.hypot(a.x + dx * t - f.x, a.y + dy * t - f.y) < q && len > 90) cut(f, Math.atan2(dy, dx)); } };
  const toss = () => { const name = NAMES[Math.floor(Math.random() * NAMES.length)], x = W * (.1 + Math.random() * .58); fruit.push({name, x, y: H + 80, vx: (W * .4 - x) * (.15 + Math.random() * .3), vy: -Math.sqrt(2 * G * H * (.72 + Math.random() * .3)), a: Math.random() * 6, s: Math.random() * 4 - 2}); };
  const tick = now => {
    const dt = Math.min(.034, (now - last) / 1000); last = now;
    if (state === 'play') { wait -= dt; if (wait < 0) { const n = 1 + Math.floor(Math.random() * 3); for (let k = 0; k < n; k++) toss(); wait = .95 + Math.random() * .5; } }
    [...fruit, ...halves].forEach(f => { f.vy += G * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.a += f.s * dt; }); fruit = fruit.filter(f => f.y < H + 160); halves = halves.filter(f => f.y < H + 160);
    drops.forEach(d => { d.vy += G * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.t -= dt * 1.4; }); drops = drops.filter(d => d.t > 0);
    if (auto > 0) { auto -= dt; const f = fruit.find(x => x.y < H * .62 && x.vy > -420); if (f) { trail.push({x: f.x - 110, y: f.y + 40, t: now}, {x: f.x, y: f.y, t: now}, {x: f.x + 110, y: f.y - 40, t: now}); cut(f, -.35); } }
    shown += Math.min(dt * 9, oz - shown); if (state === 'full') swirl += dt * Math.max(0, 1 - swirl / 2);
    draw(now); raf = state === 'play' || fruit.length || halves.length || drops.length || shown < oz - .01 || (state === 'full' && swirl < 1.9) ? requestAnimationFrame(tick) : 0;
  };
  const say = () => {
    out.textContent = state === 'idle' ? tr('An empty cup. That won’t do.', 'Un vaso vacío. Así no.') : state === 'full' ? tr('That’s 24 ounces. Drink up.', 'Son 24 onzas. A tomar.') : oz ? tr(`${oz} ounces in, ${FULL - oz} to go.`, `Van ${oz} onzas, faltan ${FULL - oz}.`) : tr('Here comes the fruit.', 'Ahí va la fruta.');
    go.textContent = state === 'full' ? tr('Make another', 'Otro') : tr('Throw some fruit', 'Que salga la fruta'); help.textContent = tr('Slice it for me', 'Córtala tú'); buy.textContent = tr(`Order a licuado, ${money(price)}`, `Pedir un licuado, ${money(price)}`);
  };
  const finish = () => { state = 'full'; swirl = 0; auto = 0; cv.style.touchAction = 'auto'; go.hidden = buy.hidden = false; help.hidden = true; say(); };
  go.onclick = () => { state = 'play'; oz = shown = 0; pours = []; wait = 0; auto = 0; cv.style.touchAction = 'none'; go.hidden = buy.hidden = true; help.hidden = false; say(); last = performance.now(); raf ||= requestAnimationFrame(tick); };
  help.onclick = () => { auto = 30; };
  buy.onclick = () => { cart.add(`${i}-0`, {name: menu[i].name, option: '', price, src: menu[i].small}); buy.textContent = tr('Added', 'Agregado'); setTimeout(say, 1100); };
  const spot = e => { const b = cv.getBoundingClientRect(); return {x: (e.clientX - b.left) / b.width * W, y: (e.clientY - b.top) / b.height * H, t: performance.now()}; };
  cv.addEventListener('pointermove', e => { if (state !== 'play') return; const p = spot(e); if (was && p.t - was.t < 120) swipe(was, p); trail.push(p); was = p; });
  cv.addEventListener('pointerdown', e => { was = spot(e); if (state === 'idle') go.click(); });
  cv.addEventListener('pointerleave', () => { was = null; });
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, out, buy, help, go)); say(); onLang(say);
  ['watermelon', 'mango', 'cantaloupe', 'strawberry', 'papaya', 'jicama'].forEach((name, k) => { if (!small || k < 5) fruit.push({name, x: small ? [130, 330, 520, 170, 360][k] : 96 + k * 142 - (k === 5 ? 30 : 0), y: small ? [150, 120, 190, 400, 460][k] : 190 + (k % 2) * 160, a: k * .7, vx: 0, vy: 0, s: 0}); });
  const still = () => { if (state === 'idle') draw(0); }; still(); document.fonts.ready.then(still);
  go.addEventListener('click', () => { fruit.forEach(f => { f.vy = -260 - Math.random() * 200; f.s = 2; }); }, {once: true});
};
