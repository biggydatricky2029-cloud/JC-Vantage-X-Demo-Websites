// Wrigleyville South: three pitches, and the bat is a hot dog. Your best swing picks your order.
import {make, money, rnd, status, austin, $} from './kit.js';

const W = 960, H = 580, PLATE = .92;
const HITS = [[.03, 'Home run', 'HR'], [.065, 'Triple', '3B'], [.105, 'Double', '2B'], [.165, 'Single', '1B']];
const ORDER = {HR: 'The Combo', '3B': 'Italian Beef', '2B': 'Italian Sausage', '1B': 'Chicago Dog', K: 'Frito Pie'};

export default (root, {menu, options}) => {
  // The clock on the scoreboard keeps Austin time.
  const tell = () => { const n = austin(), m = n.mins; $('#hh')?.setAttribute('transform', `rotate(${m / 2} 330 96)`); $('#mm')?.setAttribute('transform', `rotate(${m % 60 * 6} 330 96)`); };
  tell(); setInterval(tell, 20000);

  const cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'Batting practice. The bat is a hot dog.'}), g = cv.getContext('2d'), park = make('canvas', {width: W, height: H}), b = park.getContext('2d');
  const out = status(), swing = make('button', {class: 'btn', type: 'button'}, 'Play ball'), board = [0, 1, 2].map(() => make('b', {}, '–'));
  let state = 'idle', n = 0, u = 0, t = 0, bat = 0, drift = 0, hit = null, calls = [], sparks = [], raf = 0, last = 0;
  const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

  const build = () => {
    const sky = b.createLinearGradient(0, 0, 0, 200); sky.addColorStop(0, '#5fa8e0'); sky.addColorStop(1, '#d8ecf5'); b.fillStyle = sky; b.fillRect(0, 0, W, H);
    b.fillStyle = '#324766'; b.fillRect(0, 92, W, 92); for (let k = 0; k < 900; k++) disc(b, rnd(k) * W, 98 + rnd(k + 4000) * 80, 3.4, ['#fdf8ea', '#c8102e', '#ffc72c', '#1b4fa0', '#e2a77d'][k % 5]);
    b.fillStyle = '#0f4a34'; b.fillRect(330, 14, 300, 112); b.strokeStyle = '#fff6dc'; b.lineWidth = 4; b.strokeRect(338, 22, 284, 96); b.fillStyle = '#fff6dc'; b.font = '26px Graduate,Georgia,serif'; b.textAlign = 'center'; b.fillText('SOUTH LAMAR', 480, 62); b.fillStyle = '#ffc72c'; b.fillText('1320', 480, 100);
    b.fillStyle = '#8e2f22'; b.fillRect(0, 176, W, 44); for (let k = 0; k < 520; k++) { b.fillStyle = ['#1f7a3f', '#2c9150', '#15602f', '#48ab5c'][k % 4]; b.beginPath(); b.ellipse(rnd(k + 70) * W, 178 + rnd(k + 900) * 36, 11, 7, rnd(k) * 3, 0, 7); b.fill(); }
    for (let k = 0; k < 9; k++) { b.fillStyle = k % 2 ? '#3f9a4b' : '#4cab57'; b.beginPath(); b.moveTo(W / 2 + (k - 4.5) * 90, 218); b.lineTo(W / 2 + (k - 3.5) * 90, 218); b.lineTo(W / 2 + (k - 3.5) * 330, H); b.lineTo(W / 2 + (k - 4.5) * 330, H); b.fill(); }
    b.fillStyle = '#c08a55'; b.beginPath(); b.ellipse(W / 2, 336, 128, 22, 0, 0, 7); b.fill(); b.beginPath(); b.ellipse(W / 2, H + 34, 500, 112, 0, 0, 7); b.fill(); b.fillStyle = '#fff'; b.beginPath(); b.moveTo(420, 520); b.lineTo(540, 520); b.lineTo(562, 548); b.lineTo(480, 572); b.lineTo(398, 548); b.fill(); b.strokeStyle = '#fff'; b.lineWidth = 6; b.beginPath(); b.moveTo(190, 480); b.lineTo(350, 480); b.lineTo(310, H); b.moveTo(770, 480); b.lineTo(610, 480); b.lineTo(650, H); b.stroke();
  };
  const pitcher = () => {
    const wind = state === 'wind' ? Math.min(1, t / .7) : state === 'pitch' ? 1.2 : 0; g.save(); g.translate(W / 2, 330); g.lineCap = 'round'; g.strokeStyle = '#e8e4d6'; g.lineWidth = 15; g.beginPath(); g.moveTo(-8, -40); g.lineTo(-14, 0); g.moveTo(8, -40); g.lineTo(wind > 0 && wind < 1 ? 26 : 16, wind > 0 && wind < 1 ? -30 : 0); g.stroke(); g.fillStyle = '#1b4fa0'; g.beginPath(); g.roundRect(-19, -88, 38, 52, 12); g.fill(); g.strokeStyle = '#1b4fa0'; g.lineWidth = 12; g.beginPath(); g.moveTo(-16, -78); g.lineTo(-28, -54); g.moveTo(16, -78); const a = -2.4 + wind * 3.1; g.lineTo(16 + Math.sin(a) * 34, -78 - Math.cos(a) * 34); g.stroke(); disc(g, 0, -103, 16, '#e2a77d'); g.fillStyle = '#c8102e'; g.beginPath(); g.arc(0, -106, 17, Math.PI, 0); g.fill(); g.fillRect(-4, -108, 26, 6); g.restore();
  };
  const ball = (x, y, r) => { disc(g, x, y, r, '#fff'); g.strokeStyle = '#c8102e'; g.lineWidth = Math.max(1, r / 8); g.beginPath(); g.arc(x - r * .9, y, r * .8, -.8, .8); g.stroke(); g.beginPath(); g.arc(x + r * .9, y, r * .8, 2.35, 3.95); g.stroke(); };
  const sausage = () => {
    g.save(); g.translate(742, 566); g.rotate(-.25 - bat * 1.95); const L = 330;
    g.fillStyle = '#d99a4e'; g.beginPath(); g.roundRect(-36, -L, 72, L - 74, 34); g.fill(); g.fillStyle = '#a63a22'; g.beginPath(); g.roundRect(-21, -L - 24, 42, L - 34, 21); g.fill(); g.fillStyle = '#ecb566'; g.beginPath(); g.roundRect(-36, -L, 22, L - 74, 11); g.fill(); g.strokeStyle = '#ffc72c'; g.lineWidth = 9; g.lineJoin = g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 11; k++) g.lineTo(k % 2 ? 12 : -10, -L + 6 + k * 23); g.stroke(); g.fillStyle = '#7a4a22'; g.beginPath(); g.roundRect(-13, -84, 26, 92, 10); g.fill(); g.restore();
  };
  const draw = () => {
    g.drawImage(park, 0, 0); pitcher();
    if (state === 'pitch') { const k = Math.min(1.25, u), p = k * k; ball(W / 2 + drift * Math.sin(k * 2.2), 262 + p * 238, 5 + p * 27); }
    if (hit) { const k = Math.min(1, hit.t / 1.25), far = {HR: 1.25, '3B': 1, '2B': .82, '1B': .6}[hit.call], x = W / 2 + hit.side * 380 * k * far, y = 480 - 300 * far * k - Math.sin(k * Math.PI) * (hit.call === 'HR' ? 150 : 70) + (hit.call === 'HR' ? -90 * k : 0); ball(x, y, Math.max(3, 30 * (1 - k * .88))); }
    sausage(); sparks.forEach(s => { g.fillStyle = s.c; g.fillRect(s.x, s.y, 10, 10); });
  };
  const price = m => money(options(m)[0][1]);
  const finish = () => {
    state = 'done'; const best = HITS.map(h => h[2]).find(c => calls.includes(c)) ?? 'K', m = menu.find(x => x.name === ORDER[best]);
    out.textContent = `${best === 'K' ? 'Swing and a miss' : HITS.find(h => h[2] === best)[1]}. That calls for ${m.name === 'The Combo' ? 'the Combo' : `${/^[AEIOU]/.test(m.name) ? 'an' : 'a'} ${m.name}`}, ${price(m)}.`; swing.textContent = 'Play again';
  };
  const call = c => { board[n].textContent = c; calls.push(c); n++; t = 0; state = 'after'; swing.classList.remove('now'); };
  const pitch = () => { state = 'wind'; t = u = bat = 0; hit = null; drift = Math.random() * 90 - 45; swing.textContent = 'Swing'; out.textContent = ['Here comes an easy one.', 'A bit faster.', 'And the heat.'][n]; };
  const hack = () => {
    if (state !== 'pitch') return; state = 'swung'; const miss = u - PLATE, h = HITS.find(x => Math.abs(miss) <= x[0]); bat = .01;
    if (h) { hit = {call: h[2], side: Math.max(-1, Math.min(1, miss * 7 + (Math.random() - .5) * .3)), t: 0}; out.textContent = `${h[1]}!`; if (h[2] === 'HR') for (let k = 0; k < 130; k++) sparks.push({x: W / 2, y: 200, vx: Math.random() * 760 - 380, vy: -Math.random() * 420, c: ['#ffc72c', '#c8102e', '#4cab57', '#fff'][k % 4]}); call(h[2]); } else { out.textContent = miss < 0 ? 'Too early.' : 'Too late.'; call('K'); }
  };
  const tick = now => {
    const dt = Math.min(.034, (now - last) / 1000); last = now; t += dt;
    if (bat && bat < 1) bat = Math.min(1, bat + dt * 8);
    if (state === 'wind' && t > .7) { state = 'pitch'; u = 0; }
    if (state === 'pitch') { u += dt / [1.25, 1.02, .84][n]; swing.classList.toggle('now', Math.abs(u - PLATE) < .1); if (u > 1.2) { out.textContent = 'Strike. You have to swing.'; call('K'); } }
    if (hit) hit.t += dt; sparks.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 620 * dt; }); sparks = sparks.filter(s => s.y < H);
    if (state === 'after' && t > 1.5) { if (n > 2) finish(); else pitch(); }
    draw(); raf = state !== 'done' || sparks.length ? requestAnimationFrame(tick) : 0;
  };
  const press = () => { if (state === 'idle' || state === 'done') { n = 0; calls = []; board.forEach(x => { x.textContent = '–'; }); pitch(); last = performance.now(); raf ||= requestAnimationFrame(tick); } else hack(); };
  swing.addEventListener('pointerdown', e => { if (state === 'pitch') { e.preventDefault(); hack(); } });
  swing.addEventListener('click', () => { if (state === 'idle' || state === 'done' || state === 'pitch') press(); });
  cv.addEventListener('pointerdown', () => { if (state === 'pitch' || state === 'idle') press(); });
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, make('div', {class: 'tally', role: 'img', 'aria-label': 'Your three swings'}, ...board), out, swing));
  out.textContent = 'You’re up.'; build(); draw(); document.fonts.ready.then(() => { build(); if (state === 'idle') draw(); });
};
