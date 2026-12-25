// Midway Dogs: the high striker. Time the swing, watch the puck climb, and take home whatever you hit.
import {make, status, money, still} from './kit.js';

const RUNG = [[.18, 'Plain Dog'], [.34, 'French Fries'], [.49, 'Fried Pickles'], [.64, 'Chicago Dog'], [.79, 'Chili Cheese Dog'], [.93, 'Big Daddy Chicago Dog']];
let ac = null;
const tone = (f, at, len, vol, type = 'sine') => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0006, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .05); return o; };
const thud = () => { const o = tone(150, 0, .28, .9); o.frequency.exponentialRampToValueAtTime(42, ac.currentTime + .2); }, bell = () => { for (let k = 0; k < 3; k++) [[1244, 1], [2489, .5], [3350, .28], [5300, .14]].forEach(([f, v]) => tone(f, k * .13, 1.7, .16 * v)); };

export default (root, {menu, cart}) => {
  const W = 460, H = 700, cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'A carnival strength tester with a bell on top'}), g = cv.getContext('2d'), out = status(), big = make('p', {class: 'big'}, 'How strong are you?'), needle = make('i'), acts = make('div', {class: 'btns'});
  let p = 0, y = 0, v = 0, best = 0, swing = 0, state = 'aim', t = 0, last = 0, flash = 0, bits = [], tries = 0, seen = true, goal = 0;
  const BOT = 590, TOP = 112, cx = 262, at = h => BOT - h * (BOT - TOP);
  const draw = () => {
    g.clearRect(0, 0, W, H); const lit = flash > 0 && Math.floor(flash * 9) % 2;
    // Tower
    g.fillStyle = '#7d120b'; g.beginPath(); g.moveTo(cx - 96, 640); g.lineTo(cx - 66, 86); g.lineTo(cx + 66, 86); g.lineTo(cx + 96, 640); g.fill(); g.fillStyle = '#d42a1e'; g.beginPath(); g.moveTo(cx - 84, 640); g.lineTo(cx - 56, 96); g.lineTo(cx + 56, 96); g.lineTo(cx + 84, 640); g.fill();
    g.fillStyle = '#1b0503'; g.beginPath(); g.roundRect(cx - 11, TOP - 8, 22, BOT - TOP + 30, 11); g.fill();
    RUNG.forEach(([h, n], i) => { const yy = at(h), hit = best >= h; g.fillStyle = hit ? '#ffcf3f' : '#fff3d6'; g.beginPath(); g.roundRect(cx + 20, yy - 13, 44 + i * 0, 26, 6); g.fill(); g.fillStyle = '#3a0a06'; g.font = '700 15px "Crete Round",Georgia,serif'; g.textAlign = 'center'; g.fillText(`${(i + 1) * 100}`, cx + 42, yy + 5); g.textAlign = 'right'; g.fillStyle = hit ? '#ffcf3f' : '#fff3d6'; g.font = '700 17px "Crete Round",Georgia,serif'; const name = n.replace(' Chicago Dog', ''); g.fillText(name, cx - 104 + (1 - h) * -14, yy + 6); g.strokeStyle = hit ? '#ffcf3f' : '#fff3d680'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 98 - (1 - h) * 14, yy); g.lineTo(cx - 24, yy); g.stroke(); });
    for (let i = 0; i < 17; i++) for (const s of [-1, 1]) { const f = i / 16, x = cx + s * (90 - 28 * f), yy = 632 - f * 536; g.fillStyle = lit || (i + Math.floor(t * 5)) % 3 === 0 ? '#fffbe6' : '#ffcf3f80'; g.beginPath(); g.arc(x, yy, lit ? 7 : 5.5, 0, 7); g.fill(); }
    // Bell
    g.save(); g.translate(cx, 54); g.rotate(flash > 0 ? Math.sin(flash * 60) * .12 : 0); g.fillStyle = lit ? '#fff7c9' : '#ffcf3f'; g.beginPath(); g.arc(0, 0, 40, Math.PI, 0); g.lineTo(48, 10); g.lineTo(-48, 10); g.fill(); g.fillStyle = '#b8860b'; g.beginPath(); g.arc(0, 15, 9, 0, 7); g.fill(); g.fillStyle = '#fff8'; g.beginPath(); g.ellipse(-16, -18, 7, 14, .6, 0, 7); g.fill(); g.restore();
    // Puck, pad and hammer
    g.fillStyle = '#ffcf3f'; g.beginPath(); g.roundRect(cx - 21, at(y) - 11, 42, 22, 8); g.fill(); g.strokeStyle = '#3a0a06'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#082833'; g.fillRect(40, 640, 400, 34); g.fillStyle = '#fff3d6'; g.beginPath(); g.roundRect(64, 622 + (swing > .92 ? 9 : 0), 92, 20, 8); g.fill();
    const a = -1.15 + Math.min(1, swing) ** 3 * 1.32; g.save(); g.translate(0, 676); g.rotate(a + .06); g.fillStyle = '#a56a35'; g.beginPath(); g.roundRect(0, -9, 118, 16, 7); g.fill(); g.fillStyle = '#5b3414'; g.beginPath(); g.roundRect(84, -45, 56, 88, 10); g.fill(); g.fillStyle = '#7f4a1e'; g.fillRect(84, -45, 56, 14); g.fillRect(84, 29, 56, 14); g.restore();
    bits.forEach(b => { g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.fillStyle = b.c; g.fillRect(-6, -4, 12, 8); g.restore(); });
  };
  const land = () => {
    const i = RUNG.findLastIndex(([h]) => best >= h - .02), ring = best >= .985, item = menu.find(m => m.name === (ring ? 'Big Daddy Chicago Dog' : RUNG[Math.max(0, i)][1])); tries++;
    big.textContent = ring ? 'Ding ding ding!' : i < 0 ? 'Did you swing yet?' : item.name; out.textContent = ring ? 'We have a winner. That’s Big Daddy territory.' : i < 0 ? 'That barely moved. Loosen up those shoulders.' : i > 3 ? 'Whoa. Almost had the bell.' : 'Respectable. You’ve got a better one in you.';
    acts.replaceChildren(...(item && i >= 0 ? [make('button', {class: 'btn', type: 'button', onclick: () => cart.add(item.name, {name: item.name, price: item.price, src: item.small})}, `Get the ${item.name.replace(' Chicago Dog', '').replace('Big Daddy', 'Big Daddy')}, ${money(item.price)}`)] : [])); state = 'aim'; hit.disabled = false;
  };
  const loop = now => {
    const dt = Math.min(.03, (now - last) / 1000); last = now; t += dt; if (state === 'aim') { p = (Math.sin(t * 3.6) * .5 + .5); needle.style.left = `${p * 100}%`; }
    if (state === 'swing') { swing += dt * 4.4; if (swing >= 1) { state = 'fly'; thud(); v = Math.sqrt(2 * 2.1 * goal); } } if (state === 'fly') { y += v * dt; v -= 2.1 * dt; if (y > best) best = y; if (y >= 1) { y = 1; best = 1; v = -.4; flash = 1.8; bell(); if (!still) for (let i = 0; i < 70; i++) bits.push({x: cx, y: 60, vx: Math.random() * 460 - 230, vy: -Math.random() * 330, a: Math.random() * 6, c: ['#ffcf3f', '#fff3d6', '#ff7a2f', '#5fbdd6'][i % 4]}); } if (y <= 0 && v < 0) { y = 0; v = 0; land(); } }
    if (state === 'aim' && swing > 0) swing = Math.max(0, swing - dt * 2.4); flash = Math.max(0, flash - dt); bits.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 620 * dt; b.a += dt * 6; }); bits = bits.filter(b => b.y < H); draw(); if (seen) requestAnimationFrame(loop);
  };
  const hit = make('button', {class: 'btn swing', type: 'button', onclick() { if (state !== 'aim') return; ac ??= new AudioContext(); goal = p > .93 ? 1.08 : p ** 1.25 * .98; best = 0; swing = Math.max(swing, .05); state = 'swing'; hit.disabled = true; big.textContent = 'Swing!'; out.textContent = ''; acts.replaceChildren(); }}, 'Swing!');
  root.append(make('div', {class: 'stage', style: 'display:block'}, cv), make('div', {class: 'side'}, big, make('div', {class: 'gauge', 'aria-hidden': 'true'}, needle), hit, out, acts)); out.textContent = 'Wait for the red, then swing.';
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = performance.now(); requestAnimationFrame(loop); } }).observe(root); last = performance.now(); requestAnimationFrame(loop); draw(); document.fonts?.ready.then(draw);
};
