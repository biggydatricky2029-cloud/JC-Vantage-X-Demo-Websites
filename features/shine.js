// Sammie's: rub the dust off a cowboy boot. The dirt is a layer that the brush wears away.
import {make, chips, status, rnd, list, messageButton, still} from './kit.js';

const W = 760, H = 720;
const LEATHER = [['Brown', '#9a4a1c', '#ffc94a'], ['Black', '#26232a', '#1fb5a8'], ['Oxblood', '#7c1a22', '#ffe9c9'], ['Turquoise', '#148a86', '#ffe9c9']];
const mix = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))).toString(16).padStart(2, '0'); }).join('');
const BOOT = new Path2D('M262 66Q300 128 362 96Q430 128 478 62Q486 240 474 372Q470 462 496 520Q508 566 486 602H398Q352 582 318 606Q190 628 62 612Q48 586 84 568Q190 536 238 470Q276 430 272 380Q256 220 262 66z');

export default root => {
  const cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'A dusty cowboy boot. Rub it to make it shine.'}), g = cv.getContext('2d'), dust = make('canvas', {width: W, height: H}), d = dust.getContext('2d', {willReadFrequently: true}), tiny = make('canvas', {width: 76, height: 72}), q = tiny.getContext('2d', {willReadFrequently: true});
  const word = make('p', {class: 'big', role: 'status'}, 'Dusty'), fill = make('i'), auto = make('button', {class: 'btn', type: 'button'}, 'Shine it for me'), again = make('button', {class: 'link', type: 'button', hidden: true}, 'Get it dirty again');
  let hide = 0, hand = null, clean = 0, first = 1, raf = 0, glint = 0, bits = [], needs = [];
  const muddy = () => {
    d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W, H); d.save(); d.clip(BOOT); d.fillStyle = '#c9a877'; d.globalAlpha = .8; d.fillRect(0, 0, W, H); d.globalAlpha = 1;
    for (let i = 0; i < 420; i++) { d.fillStyle = ['#b48d59', '#dcc198', '#8f6a3f', '#a88150'][i % 4]; d.globalAlpha = .25 + rnd(i) * .5; d.beginPath(); d.ellipse(rnd(i + 9) * W, rnd(i + 77) ** .7 * H, 5 + rnd(i + 5) * 26, 4 + rnd(i + 3) * 14, rnd(i) * 3, 0, 7); d.fill(); }
    d.globalAlpha = 1; d.fillStyle = '#6e4a26'; for (let i = 0; i < 46; i++) { d.beginPath(); d.ellipse(60 + rnd(i + 200) * 440, 560 + rnd(i + 300) * 60, 10 + rnd(i) * 30, 8 + rnd(i + 1) * 15, 0, 0, 7); d.fill(); } d.restore(); first = left(); clean = 0;
  };
  const left = () => { q.clearRect(0, 0, 76, 72); q.drawImage(dust, 0, 0, 76, 72); const p = q.getImageData(0, 0, 76, 72).data; let s = 0; for (let i = 3; i < p.length; i += 4) s += p[i]; return s || 1; };
  const boot = () => {
    const [, c, t] = LEATHER[hide]; g.fillStyle = '#0003'; g.beginPath(); g.ellipse(290, 686, 260, 20, 0, 0, 7); g.fill();
    g.fillStyle = '#2b1408'; g.beginPath(); g.moveTo(396, 604); g.lineTo(492, 600); g.lineTo(480, 682); g.lineTo(408, 682); g.fill(); g.beginPath(); g.moveTo(48, 606); g.quadraticCurveTo(190, 636, 322, 616); g.quadraticCurveTo(356, 594, 400, 612); g.lineTo(398, 598); g.quadraticCurveTo(350, 580, 318, 602); g.quadraticCurveTo(190, 620, 58, 594); g.fill();
    const l = g.createLinearGradient(230, 0, 520, 0); l.addColorStop(0, mix(c, -.3)); l.addColorStop(.3, mix(c, .16)); l.addColorStop(.62, c); l.addColorStop(1, mix(c, -.45)); g.fillStyle = l; g.fill(BOOT); g.save(); g.clip(BOOT);
    const toe = g.createLinearGradient(0, 500, 0, 620); toe.addColorStop(0, mix(c, .22)); toe.addColorStop(1, mix(c, -.35)); g.fillStyle = toe; g.beginPath(); g.moveTo(40, 640); g.lineTo(40, 540); g.quadraticCurveTo(220, 540, 262, 440); g.quadraticCurveTo(330, 560, 300, 640); g.fill();
    g.strokeStyle = t; g.lineWidth = 4; g.setLineDash([11, 6]); g.lineCap = 'round';
    for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(372, 360 - k * 26); g.bezierCurveTo(300 + k * 4, 330 - k * 30, 284 + k * 8, 250 - k * 16, 318 + k * 8, 170 + k * 10); g.moveTo(372, 360 - k * 26); g.bezierCurveTo(440 - k * 4, 330 - k * 30, 458 - k * 8, 250 - k * 16, 424 - k * 8, 170 + k * 10); g.stroke(); }
    g.beginPath(); g.moveTo(258, 446); g.quadraticCurveTo(330, 500, 322, 610); g.moveTo(272, 440); g.quadraticCurveTo(346, 498, 338, 606); g.moveTo(406, 604); g.quadraticCurveTo(398, 500, 478, 470); g.moveTo(420, 604); g.quadraticCurveTo(414, 512, 482, 486); g.stroke(); for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(92 + k * 28, 566 - k * 4); g.quadraticCurveTo(150 + k * 14, 530 - k * 8, 222, 548 - k * 26); g.stroke(); } g.setLineDash([]);
    g.strokeStyle = mix(c, -.5); g.lineWidth = 7; g.beginPath(); g.moveTo(258, 436); g.quadraticCurveTo(340, 490, 330, 614); g.stroke(); g.fillStyle = mix(c, -.25); [[300, 60], [440, 60]].forEach(([x, y]) => { g.beginPath(); g.roundRect(x - 13, y - 6, 26, 66, 8); g.fill(); });
    // The shine comes up as the dust goes
    g.globalAlpha = Math.max(0, clean - .2) * 1.05; g.strokeStyle = '#fff'; g.lineWidth = 17; g.beginPath(); g.moveTo(294, 150); g.quadraticCurveTo(286, 260, 296, 372); g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(118, 568); g.quadraticCurveTo(180, 544, 226, 506); g.stroke(); g.lineWidth = 8; g.beginPath(); g.moveTo(470, 540); g.quadraticCurveTo(480, 560, 474, 582); g.stroke(); g.restore(); g.globalAlpha = 1;
  };
  const brush = (x, y) => { g.save(); g.translate(x, y); g.rotate(Math.sin(performance.now() / 60) * (hand?.down ? .14 : 0) - .2); g.fillStyle = '#1b1210'; g.beginPath(); g.roundRect(-74, -8, 148, 44, 8); g.fill(); g.strokeStyle = '#4a3a30'; g.lineWidth = 2; for (let k = -68; k < 72; k += 9) { g.beginPath(); g.moveTo(k, -4); g.lineTo(k + 2, 34); g.stroke(); } g.fillStyle = '#d98f3f'; g.beginPath(); g.roundRect(-82, -44, 164, 40, 18); g.fill(); g.fillStyle = '#f0b468'; g.beginPath(); g.roundRect(-68, -39, 130, 10, 5); g.fill(); g.restore(); };
  const spark = (x, y, r) => { g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, l = k % 2 ? r * .24 : r; g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); } g.fill(); };
  const draw = () => { g.clearRect(0, 0, W, H); boot(); g.drawImage(dust, 0, 0); bits.forEach(b => { g.globalAlpha = b.t; g.fillStyle = '#e2c79c'; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill(); }); g.globalAlpha = 1; if (glint > 0) [[300, 170, 0], [140, 560, .25], [452, 300, .5], [420, 130, .7]].forEach(([x, y, o]) => { const k = Math.sin(Math.max(0, Math.min(1, (glint * 1.6 + o) % 1)) * Math.PI); spark(x, y, 46 * k); }); if (hand) brush(hand.x, hand.y); };
  const rub = (x, y) => { d.globalCompositeOperation = 'destination-out'; const s = d.createRadialGradient(x, y, 6, x, y, 62); s.addColorStop(0, '#000c'); s.addColorStop(1, '#0000'); d.fillStyle = s; d.fillRect(x - 62, y - 62, 124, 124); if (bits.length < 60) bits.push({x: x + Math.random() * 60 - 30, y, vx: Math.random() * 3 - 1.5, vy: 1 + Math.random() * 3, r: 3 + Math.random() * 6, t: .9}); };
  const tell = () => { const p = clean > .93 ? 1 : clean; fill.style.width = `${p * 100}%`; word.textContent = p >= 1 ? 'Look at that shine' : p > .66 ? 'Nearly there' : p > .33 ? 'Coming up nicely' : p > .04 ? 'Keep rubbing' : 'Dusty'; };
  let n = 0;
  const tick = () => { bits.forEach(b => { b.x += b.vx; b.y += b.vy; b.t -= .03; }); bits = bits.filter(b => b.t > 0); if (n++ % 6 === 0) { clean = 1 - left() / first; tell(); if (clean > .93 && !glint) { glint = 1; again.hidden = false; auto.hidden = true; } } if (glint > 0) glint = Math.max(.001, glint - .006); draw(); raf = hand?.down || bits.length || glint > .002 || busy ? requestAnimationFrame(tick) : 0; };
  let busy = 0; const wake = () => { raf ||= requestAnimationFrame(tick); };
  const spot = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); const [x, y] = spot(e); hand = {x, y, down: true}; rub(x, y); wake(); });
  cv.addEventListener('pointermove', e => { if (!hand && e.pointerType === 'touch') return; const [x, y] = spot(e); if (hand?.down) { const k = Math.ceil(Math.hypot(x - hand.x, y - hand.y) / 24); for (let i = 1; i <= k; i++) rub(hand.x + (x - hand.x) * i / k, hand.y + (y - hand.y) * i / k); } hand = {x, y, down: !!hand?.down}; wake(); });
  ['pointerup', 'pointercancel'].forEach(x => cv.addEventListener(x, e => { hand = e.pointerType === 'touch' ? null : hand && {...hand, down: false}; wake(); }));
  cv.addEventListener('pointerleave', () => { if (!hand?.down) { hand = null; wake(); } });
  auto.onclick = () => { let k = 0; busy = 1; clearInterval(auto.t); auto.t = setInterval(() => { for (let s = 0; s < 3; s++) { const y = 70 + k * 7, wide = y > 440 ? 460 : 250, x = (y > 440 ? 60 : 250) + (Math.sin(k * 1.1) + 1) / 2 * wide; hand = {x, y, down: true}; rub(x, y); rub(x + 40, y); k++; } if (k > 80) { k = -1e9; clearInterval(auto.t); d.clearRect(0, 0, W, H); hand = null; busy = 0; } }, still ? 6 : 34); wake(); };
  again.onclick = () => { muddy(); glint = 0; again.hidden = true; auto.hidden = false; tell(); wake(); };
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, word, make('div', {class: 'bar2', 'aria-hidden': 'true'}, fill), chips(LEATHER.map(l => l[0]), {one: true, on: [0], label: 'Leather'}, ([k]) => { hide = k; wake(); }), make('div', {class: 'btns'}, auto, again),
    make('h3', {}, 'What do yours need?'), chips(['New soles', 'New heels', 'A shine', 'A cleaning'], {label: 'What your shoes need'}, x => { needs = x.map(k => ['new soles', 'new heels', 'a shine', 'a cleaning'][k]); }), messageButton('Ask about mine', () => `I have a pair of boots that need ${needs.length ? list(needs) : 'some work'}. When can I bring them in?`)));
  muddy(); draw(); tell();
};
