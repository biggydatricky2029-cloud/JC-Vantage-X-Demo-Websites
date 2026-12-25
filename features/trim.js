// Anderson Lane: a customer in the chair with a real head of hair. The same drawing made the haircut chart.
import {make, chips, status, rnd, clamp, messageButton, still} from './kit.js';

const mix = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))).toString(16).padStart(2, '0'); }).join('');
const CX = 450, CY = 430;
// Where each hair grows: a is the position from ear to ear (0 to 1), v is front to back
const ROOTS = Array.from({length: 1500}, (_, i) => { const a = rnd(i), v = Math.sqrt(rnd(i + 4000)), t = Math.PI * (1.02 + a * .96), rx = 168 + v * 34, ry = 158 + v * 78; return {a, v, x: CX + Math.cos(t) * rx, y: CY - 14 + Math.sin(t) * ry, t, r: rnd(i + 900), s: rnd(i + 1700)}; }).sort((p, q) => q.v - p.v);
const CHIN = Array.from({length: 620}, (_, i) => { const a = rnd(i + 60), v = rnd(i + 5000), t = Math.PI * (.07 + a * .86), k = 1 - v * .3; return {x: CX + Math.cos(t) * 196 * k * (Math.sin(t) > .8 ? .86 : 1), y: CY + 30 + Math.sin(t) * 296 * k, r: rnd(i + 70), a, v}; }).filter(p => p.y > CY + 60 && !(Math.abs(p.x - CX) < 78 && p.y < 690 && p.y > 600));
// Lengths for each style the shop does
const side = p => Math.min(p.a, 1 - p.a) * 2;
export const CUTS = {
  Shaggy: p => 118 + p.r * 54,
  Haircut: p => side(p) > .34 ? 58 + p.r * 14 : 10 + side(p) * 26, Fade: p => side(p) > .5 ? 56 + p.r * 10 : Math.max(0, side(p) - .16) * 68, 'Flat top': p => side(p) > .4 ? Math.max(8, p.y - 126 + p.r * 5) : side(p) * 13, 'High and tight': p => side(p) > .52 ? 30 + p.r * 5 : 2.5
};
const lean = (cut, p) => cut === 'Flat top' && side(p) > .4 ? -Math.PI / 2 : cut === 'Haircut' && side(p) > .34 ? -.5 - p.a * .9 + (p.r - .5) * .2 : p.t + (p.r - .5) * (cut === 'Shaggy' ? .9 : .4);
const strand = (g, x, y, a, l, c, w) => { if (l < 13) { g.globalAlpha = clamp(l / 13, 0, 1) * .75; g.fillStyle = c; g.beginPath(); g.arc(x, y, 4.6, 0, 7); g.fill(); g.globalAlpha = 1; return; } const dx = Math.cos(a) * l, dy = Math.sin(a) * l, sag = l * l * .0019 * Math.abs(Math.cos(a)); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + dx * .55, y + dy * .55, x + dx, y + dy + sag); g.stroke(); };
export const drawHead = (g, W, H, {hair = '#3a2416', skin = '#e2a77d', cape = '#16305c', bg, cut = 'Shaggy', lengths, beard = 0, lather = 0, razor = false}) => {
  const s = W / 900; g.save(); g.clearRect(0, 0, W, H); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); } g.scale(s, s); const floor = H / s; g.lineCap = 'round';
  g.fillStyle = mix(skin, -.16); g.fillRect(376, 640, 148, 170); g.save(); g.beginPath(); g.moveTo(40, floor + 20); g.quadraticCurveTo(110, 830, 372, 778); g.quadraticCurveTo(450, 826, 528, 778); g.quadraticCurveTo(790, 830, 860, floor + 20); g.closePath(); g.fillStyle = '#f7f3ea'; g.fill(); g.clip(); g.fillStyle = cape; for (let k = -1; k < 13; k++) g.fillRect(k * 80 + 10, 740, 34, floor); g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 26; g.beginPath(); g.moveTo(370, 772); g.quadraticCurveTo(450, 822, 530, 772); g.stroke();
  [252, 648].forEach(x => { g.fillStyle = mix(skin, -.08); g.beginPath(); g.ellipse(x, 462, 27, 48, 0, 0, 7); g.fill(); g.strokeStyle = mix(skin, -.3); g.lineWidth = 5; g.beginPath(); g.ellipse(x, 462, 12, 26, 0, x < 450 ? 1.6 : -1.6, x < 450 ? 4.6 : 1.6); g.stroke(); });
  const dark = [mix(hair, -.34), hair, mix(hair, .13), mix(hair, -.18)], len = (p, i) => lengths ? lengths[i] : CUTS[cut](p);
  // Hair behind the head first, then the face, then the front
  ROOTS.forEach((p, i) => { if (p.v > .82) strand(g, p.x, p.y, lean(cut, p), len(p, i), dark[i % 4], 7); });
  g.fillStyle = skin; g.beginPath(); g.moveTo(254, 430); g.bezierCurveTo(250, 262, 330, 188, 450, 188); g.bezierCurveTo(570, 188, 650, 262, 646, 430); g.bezierCurveTo(648, 560, 612, 672, 536, 738); g.quadraticCurveTo(450, 792, 364, 738); g.bezierCurveTo(288, 672, 252, 560, 254, 430); g.fill();
  if (beard) CHIN.forEach((p, i) => strand(g, p.x, p.y, Math.PI / 2 + (p.r - .5) * .5, beard * (1 - p.v * .5), dark[i % 4], 6));
  g.fillStyle = mix(hair, -.2); [[352, 1], [548, -1]].forEach(([x, m]) => { g.beginPath(); g.moveTo(x - 46, 424 + (m > 0 ? 10 : 0)); g.quadraticCurveTo(x, 396, x + 46, 424 + (m > 0 ? 0 : 10)); g.quadraticCurveTo(x, 414, x - 46, 438 + (m > 0 ? 6 : -4)); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 470, 27, 17, 0, 0, 7); g.fill(); g.fillStyle = '#2b1a12'; g.beginPath(); g.arc(x, 470, 12, 0, 7); g.fill(); g.fillStyle = mix(hair, -.2); });
  g.strokeStyle = mix(skin, -.3); g.lineWidth = 8; g.beginPath(); g.moveTo(450, 486); g.quadraticCurveTo(480, 556, 462, 572); g.quadraticCurveTo(446, 582, 430, 572); g.stroke();
  if (lather) { g.fillStyle = '#ffffff'; for (let i = 0; i < 120; i++) { const t = Math.PI * (.08 + rnd(i) * .84), k = 1 - rnd(i + 50) * .32, x = CX + Math.cos(t) * 190 * k, y = CY + 40 + Math.sin(t) * 292 * k; if (y > CY + 90 && !(Math.abs(x - CX) < 62 && y < 672 && y > 614) && !(razor && x > 520 && y < 640)) { g.globalAlpha = .96; g.beginPath(); g.arc(x, y, 24 + rnd(i + 9) * 18, 0, 7); g.fill(); } } g.strokeStyle = '#d8e4ea'; g.lineWidth = 4; g.globalAlpha = 1; for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(300 + rnd(i) * 300, 640 + rnd(i + 3) * 110, 14, 0, 2.4); g.stroke(); } }
  g.strokeStyle = '#8a3b30'; g.lineWidth = 10; g.beginPath(); g.moveTo(398, 642); g.quadraticCurveTo(450, 676, 502, 642); g.stroke();
  if (beard) CHIN.forEach((p, i) => { if (p.y < 604 && Math.abs(p.x - CX) < 78) strand(g, p.x, p.y, Math.PI / 2, 16, dark[i % 4], 6); });
  ROOTS.forEach((p, i) => { if (p.v <= .82) strand(g, p.x, p.y, lean(cut, p), len(p, i), dark[i % 4], 7); });
  if (razor) { g.save(); g.translate(640, 560); g.rotate(-.5); g.fillStyle = '#16305c'; g.beginPath(); g.roundRect(10, -20, 236, 40, 20); g.fill(); g.fillStyle = '#eef3f7'; g.beginPath(); g.moveTo(18, -14); g.lineTo(-128, -40); g.quadraticCurveTo(-146, -6, -126, 26); g.lineTo(18, 12); g.fill(); g.fillStyle = '#b9c6d0'; g.fillRect(-124, 14, 140, 6); g.fillStyle = '#e5b23c'; g.beginPath(); g.arc(24, 0, 9, 0, 7); g.fill(); g.restore(); }
  g.restore();
};

const WHO = [['#3a2416', '#e2a77d'], ['#141012', '#8a5434'], ['#c9782c', '#f3c9a8'], ['#d9b25c', '#efc3a0'], ['#1d1512', '#c98a5c']];
const TOOL = [['Scissors', null], ['No. 4', 30], ['No. 2', 14], ['No. 0', 1]];

export default root => {
  let who = 0, tool = 1, cut = 'Shaggy', len = ROOTS.map(CUTS.Shaggy), goal = null, bits = [], hand = null, raf = 0, cuts = 0, wish = 'a haircut';
  const cv = make('canvas', {width: 900, height: 1000, role: 'img', 'aria-label': 'A customer who needs a haircut. Drag the clippers over the hair.'}), g = cv.getContext('2d'), out = status();
  const clipper = (x, y) => { g.save(); g.translate(x, y); g.rotate(.5); if (TOOL[tool][1] === null) { g.strokeStyle = '#16305c'; g.lineWidth = 13; [[-1, 1], [1, 1]].forEach(([m]) => { g.beginPath(); g.ellipse(m * 26, 132, 22, 30, 0, 0, 7); g.stroke(); g.fillStyle = '#dfe7ee'; g.beginPath(); g.moveTo(m * 18, 104); g.lineTo(-m * 9, -52); g.lineTo(-m * 1, 98); g.fill(); }); } else { g.fillStyle = '#c93a2a'; g.beginPath(); g.roundRect(-34, 14, 68, 176, 24); g.fill(); g.fillStyle = '#e65a48'; g.beginPath(); g.roundRect(-24, 30, 20, 130, 10); g.fill(); g.fillStyle = '#dfe7ee'; g.fillRect(-40, -8, 80, 26); g.fillStyle = '#8d9aa8'; for (let k = 0; k < 9; k++) g.fillRect(-38 + k * 9, -24, 5, 20); } g.restore(); };
  const draw = () => { const [hair, skin] = WHO[who]; drawHead(g, 900, 1000, {hair, skin, cut, lengths: len, bg: '#bfe3d8'}); g.lineCap = 'round'; bits.forEach(b => { g.strokeStyle = hair; g.lineWidth = 6; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + Math.cos(b.a) * b.l, b.y + Math.sin(b.a) * b.l); g.stroke(); }); if (hand) clipper(hand.x, hand.y); };
  const snip = (x, y) => {
    const guard = TOOL[tool][1]; ROOTS.forEach((p, i) => {
      const a = lean(cut, p), l = len[i]; if (l < 2) return; const dx = Math.cos(a), dy = Math.sin(a), t = clamp((x - p.x) * dx + (y - p.y) * dy, 0, l); if (Math.hypot(p.x + dx * t - x, p.y + dy * t - y) > (guard === null ? 30 : 46)) return;
      const to = guard === null ? Math.max(6, t) : Math.min(l, guard + p.r * 3); if (l - to > 5) { if (bits.length < 260) bits.push({x: p.x + dx * to, y: p.y + dy * to, l: Math.min(40, l - to), a, vx: Math.random() * 5 - 2.5, vy: Math.random() * 2, s: Math.random() * .3 - .15}); cuts++; } len[i] = to;
    });
  };
  const tick = () => { bits.forEach(b => { b.vy += .55; b.x += b.vx; b.y += b.vy; b.a += b.s; }); bits = bits.filter(b => b.y < 1040); if (goal) { let far = 0; len = len.map((l, i) => { const d = goal[i] - l; far = Math.max(far, Math.abs(d)); return still ? goal[i] : l + d * .16; }); if (far < .6 || still) { len = goal; goal = null; } } draw(); raf = hand?.down || bits.length || goal ? requestAnimationFrame(tick) : 0; };
  const wake = () => { raf ||= requestAnimationFrame(tick); }, spot = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 900, (e.clientY - r.top) / r.height * 1000]; };
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); const [x, y] = spot(e); goal = null; hand = {x, y, down: true}; snip(x, y); wake(); });
  cv.addEventListener('pointermove', e => { if (!hand && e.pointerType === 'touch') return; const [x, y] = spot(e); if (hand?.down) { const n = Math.ceil(Math.hypot(x - hand.x, y - hand.y) / 30); for (let k = 1; k <= n; k++) snip(hand.x + (x - hand.x) * k / n, hand.y + (y - hand.y) * k / n); } hand = {x, y, down: !!hand?.down}; wake(); });
  ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, e => { hand = e.pointerType === 'touch' ? null : hand && {...hand, down: false}; if (cuts) out.textContent = cuts > 2400 ? 'Bold. Hair grows back.' : cuts > 700 ? 'Now we’re talking.' : 'Little more off the sides?'; wake(); }));
  cv.addEventListener('pointerleave', () => { if (!hand?.down) { hand = null; wake(); } });
  const names = ['Haircut', 'Fade', 'Flat top', 'High and tight'], ask = make('div', {class: 'chips', role: 'group', 'aria-label': 'Styles'}, ...names.map(n => make('button', {type: 'button', onclick() { cut = n; goal = ROOTS.map(CUTS[n]); wish = {Haircut: 'a haircut', Fade: 'a fade', 'Flat top': 'a flat top', 'High and tight': 'a high and tight'}[n]; out.textContent = `One ${n.toLowerCase()}, coming up.`; for (let k = 0; k < 90; k++) bits.push({x: 250 + Math.random() * 400, y: 150 + Math.random() * 260, l: 14 + Math.random() * 30, a: Math.random() * 6, vx: Math.random() * 6 - 3, vy: -Math.random() * 4, s: Math.random() * .3 - .15}); wake(); }}, n)));
  const next = () => { who = (who + 1) % WHO.length; cut = 'Shaggy'; len = ROOTS.map(CUTS.Shaggy); goal = null; cuts = 0; out.textContent = 'Who’s next?'; wake(); };
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, make('h3', {}, 'Pick up the'), chips(TOOL.map(t => t[0]), {one: true, on: [1], label: 'Tool'}, ([k]) => { tool = k; }), make('h3', {}, 'Or just ask for a'), ask, out, make('div', {class: 'btns'}, messageButton('Tell the barber', () => `I’m coming in for ${wish}. Is there a wait right now?`), make('button', {class: 'link', type: 'button', onclick: next}, 'Next customer')))); out.textContent = 'It’s been a while for this one.'; draw();
};
