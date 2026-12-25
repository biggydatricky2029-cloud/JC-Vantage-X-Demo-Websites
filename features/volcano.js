// Highway Hibachi: drop five onion rings into a tower, then light it.
import {make, status, money, rnd, still} from './kit.js';

const RING = [210, 172, 136, 102, 70], HGT = 46;
let ac = null;
const roar = long => { const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * long, ac.sampleRate), d = b.getChannelData(0); let last = 0; for (let i = 0; i < d.length; i++) { last = (last + .04 * (Math.random() * 2 - 1)) / 1.04; d[i] = last * 9; } const g = ac.createGain(), t = ac.currentTime; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.55, t + .25); g.gain.linearRampToValueAtTime(0, t + long); n.buffer = b; n.connect(g).connect(ac.destination); n.start(); };

export default (root, {menu, cart}) => {
  const small = root.clientWidth < 620, W = small ? 640 : 1100, H = small ? 640 : 540, BASE = H - 92, cx = W / 2, cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'Onion rings sliding over a hot flat top. Click to drop one.'}), g = cv.getContext('2d'), out = status(), burrito = menu.find(m => m.name === 'Steak Burrito');
  let tower = [], x = 0, t = 0, drop = null, fire = 0, heat = [], off = [], state = 'stack', last = 0, seen = true, power = 1, sway = 0, auto = false;
  const topY = () => BASE - tower.length * HGT * .82, topX = () => tower.length ? tower.at(-1).x : cx;
  const ring = (rx, ry, w, k) => {
    const h = HGT, l = g.createLinearGradient(rx - w / 2, 0, rx + w / 2, 0); l.addColorStop(0, '#d9c6e6'); l.addColorStop(.16, '#fbf6ff'); l.addColorStop(.5, '#ffffff'); l.addColorStop(.86, '#f3eaf9'); l.addColorStop(1, '#c9b0da'); g.fillStyle = l; g.beginPath(); g.moveTo(rx - w / 2, ry - h); g.quadraticCurveTo(rx - w / 2 - 12, ry - h / 2, rx - w / 2 + 4, ry); g.quadraticCurveTo(rx, ry + 20, rx + w / 2 - 4, ry); g.quadraticCurveTo(rx + w / 2 + 12, ry - h / 2, rx + w / 2, ry - h); g.fill();
    g.strokeStyle = '#b48fc9'; g.lineWidth = 2; [.34, .66].forEach(q => { g.beginPath(); g.moveTo(rx - w / 2 - 5, ry - h * (1 - q)); g.quadraticCurveTo(rx, ry - h * (1 - q) + 18, rx + w / 2 + 5, ry - h * (1 - q)); g.stroke(); });
    g.fillStyle = '#efe4f6'; g.beginPath(); g.ellipse(rx, ry - h, w / 2, 15, 0, 0, 7); g.fill(); g.fillStyle = state === 'fire' ? '#ff8a2a' : '#8d6b3a'; g.beginPath(); g.ellipse(rx, ry - h + 1, w / 2 - 13, 10, 0, 0, 7); g.fill();
  };
  const draw = () => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, fire > 0 ? '#3a1408' : '#17181c'); bg.addColorStop(1, '#26282e'); g.fillStyle = bg; g.fillRect(0, 0, W, H); if (fire > 0) { const r = g.createRadialGradient(cx, topY(), 10, cx, topY(), W * .5); r.addColorStop(0, `rgba(255,150,40,${.5 * Math.min(1, fire)})`); r.addColorStop(1, '#ff960000'); g.fillStyle = r; g.fillRect(0, 0, W, H); }
    const top = g.createLinearGradient(0, BASE - 26, 0, H); top.addColorStop(0, '#8b929a'); top.addColorStop(.25, '#5e656d'); top.addColorStop(1, '#30343a'); g.fillStyle = top; g.beginPath(); g.moveTo(40, BASE - 26); g.lineTo(W - 40, BASE - 26); g.lineTo(W, H); g.lineTo(0, H); g.fill(); g.fillStyle = '#fff2'; g.fillRect(40, BASE - 26, W - 80, 3);
    // Fried rice waiting on either side
    for (let i = 0; i < 260; i++) { const s = i % 2 ? 1 : -1, d = Math.sqrt(rnd(i)) * (small ? 80 : 130), a = rnd(i + 400) * 6.28, px = cx + s * (small ? 215 : 370) + Math.cos(a) * d, py = BASE + 18 + Math.sin(a) * d * .28 - (1 - d / 140) * 14; g.fillStyle = ['#f5d37a', '#fff0c4', '#e8b04a', '#7cb342', '#e0562f'][i % 13 === 0 ? 3 : i % 17 === 0 ? 4 : i % 3]; g.save(); g.translate(px, py); g.rotate(a); g.fillRect(-6, -2.4, 12, 4.8); g.restore(); }
    for (let i = 0; i < 7; i++) { const q = (t * .35 + i / 7) % 1; g.fillStyle = `rgba(255,255,255,${.06 * (1 - q)})`; g.beginPath(); g.arc(cx + (i - 3) * (small ? 80 : 140) + Math.sin(t + i) * 14, BASE - 30 - q * 220, 24 + q * 40, 0, 7); g.fill(); }
    tower.forEach((o, i) => ring(o.x, BASE - i * HGT * .82, RING[i])); if (drop) ring(drop.x, drop.y, RING[tower.length]); else if (state === 'stack') { const w = RING[tower.length]; g.fillStyle = '#ffffff14'; g.beginPath(); g.ellipse(x, topY() + 2, w / 2, 9, 0, 0, 7); g.fill(); ring(x, 100, w); g.strokeStyle = '#ffcd00'; g.lineWidth = 3; g.setLineDash([9, 9]); g.beginPath(); g.moveTo(x, 116); g.lineTo(x, topY() - HGT); g.stroke(); g.setLineDash([]); }
    g.globalCompositeOperation = 'lighter'; heat.forEach(p => { const q = p.l / p.m; g.fillStyle = q > .72 ? `rgba(255,240,170,${q * .55})` : q > .4 ? `rgba(255,150,40,${q * .6})` : `rgba(200,50,20,${q * .5})`; g.beginPath(); g.arc(p.x, p.y, p.r * (.35 + q), 0, 7); g.fill(); }); g.globalCompositeOperation = 'source-over';
  };
  const say = m => { out.textContent = m; };
  const release = () => { if (state === 'stack' && !drop) { ac ??= new AudioContext(); drop = {x, y: 100, v: 0}; } };
  const settle = () => {
    const w = RING[tower.length], d = drop.x - topX(), lim = tower.length ? RING[tower.length - 1] * .5 : W * .3; if (Math.abs(d) > lim) { say('That one rolled into the rice. Try again.'); drop = null; return; } tower.push({x: drop.x}); if (tower.length > 1) off.push(Math.abs(d)); drop = null; const left = RING.length - tower.length;
    if (left) say(Math.abs(d) < 9 && tower.length > 1 ? `Dead center. ${left} to go.` : `${left} to go.`); else { state = 'ready'; auto = false; go.hidden = self.hidden = true; const avg = off.reduce((s, q) => s + q, 0) / off.length; power = Math.max(.35, 1 - avg / 60); say(avg < 10 ? 'Look at that. Straight as a lane line.' : avg < 24 ? 'Good enough to burn.' : 'It’s leaning, but it’ll hold.'); light.hidden = false; }
  };
  const loop = now => {
    const dt = Math.min(.03, (now - last) / 1000); last = now; t += dt; sway += dt * (1.2 + tower.length * .14); x = cx + Math.sin(sway) * ((small ? 190 : 330) - tower.length * (small ? 16 : 28)); if (auto && state === 'stack' && !drop && Math.abs(x - (tower.length ? topX() : cx)) < 9) release(); if (drop) { drop.v += 2400 * dt; drop.y += drop.v * dt; if (drop.y >= topY()) settle(); }
    if (fire > 0) { fire -= dt; const n = still ? 1 : Math.ceil(9 * power * Math.min(1, fire)); for (let i = 0; i < n; i++) { const m = .5 + Math.random() * .7; heat.push({x: tower.at(-1).x + Math.random() * 40 - 20, y: topY() - 4, vx: (Math.random() * 130 - 65), vy: -(260 + Math.random() * 420) * power, r: 16 + Math.random() * 26, l: m, m}); } if (fire <= 0) { say(power > .82 ? 'Perfect. Eyebrows still on? Great.' : 'Small, but mighty.'); again.hidden = false; buy.hidden = false; } }
    heat.forEach(p => { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= 1 - dt * 1.1; }); heat = heat.filter(p => p.l > 0); draw(); if (seen) requestAnimationFrame(loop);
  };
  const light = make('button', {class: 'btn', type: 'button', hidden: true, onclick() { state = 'fire'; fire = 3.4; light.hidden = true; roar(3.4); say('Stand back!'); }}, 'Light it'), again = make('button', {class: 'link', type: 'button', hidden: true, onclick() { tower = []; off = []; state = 'stack'; again.hidden = buy.hidden = true; go.hidden = self.hidden = false; say('Fresh onion. Five rings.'); }}, 'Build another'), buy = make('button', {class: 'btn', type: 'button', hidden: true, onclick: () => cart.add(burrito.name, {name: burrito.name, price: burrito.price, src: burrito.small})}, `Now you’re hungry. Burrito, ${money(burrito.price)}`);
  cv.addEventListener('pointerdown', release); const go = make('button', {class: 'btn alt', type: 'button', onclick: release}, 'Drop the ring'), self = make('button', {class: 'link', type: 'button', onclick() { auto = true; }}, 'Stack it for me');
  root.append(cv, make('div', {class: 'side'}, out, make('div', {class: 'btns'}, go, self, light, buy, again))); say('Tap to drop the first ring.'); new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = performance.now(); requestAnimationFrame(loop); } }).observe(root); last = performance.now(); requestAnimationFrame(loop);
};
