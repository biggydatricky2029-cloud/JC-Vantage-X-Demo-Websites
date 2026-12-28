// Pull the string, and the trompo picks your taco
import {$, calm, clamp, D, money, ready} from '../kit/kit.js';
import {desk, id, soldOut} from '../desk/apply.js';
import {spinner} from './spin.js';
import {brush, tray} from './tray.js';
import {drive} from './drive.js';
const cv = $('#tray'), btn = $('#spin'), card = $('#got'), say = $('#say'), list = () => D.tacos.filter(t => !soldOut(t[0])); let T = list(), S = null, spins = 0;
const price = t => parseFloat(desk.dish[id(t[0])]?.p) || t[2];
const show = i => { const t = T[i]; if (!t) return; $('img', card).src = t[3]; $('h2', card).textContent = t[0]; $('p', card).textContent = t[1]; $('b', card).textContent = money(price(t)); card.dataset.on = ''; btn.textContent = 'Spin again'; say.textContent = spins ? ['It has spoken.', 'No arguing with the trompo.', 'Best of three?', 'That’s fate. Or physics.', 'Go on, then. Order it.'][Math.min(spins - 1, 4)] : ''; };
const go = k => { if (!S) { spins++; show(Math.floor(Math.random() * T.length)); return; } if (S.mode === 'up' && S.w > 14) return; spins++; delete card.dataset.on; say.textContent = 'Round and round…'; if (calm) { const i = Math.floor(Math.random() * T.length); S.set(i / T.length * Math.PI * 2); S.draw(); show(i); return; } S.go(k); loop.wake(); };
let loop = {wake() {}}; const start = () => { try { S = spinner(cv, {tray: tray(T.map(t => t[0])), slices: T.length, done: show}); } catch { S = null; } if (!S) { document.documentElement.classList.add('flat'); return; } S.set(0); loop = drive(cv, S); };
btn.addEventListener('click', () => go(.35 + Math.random() * .5));
// The string: hold the top, pull, and let go. The farther you pull, the longer it spins.
{ const rope = $('#rope path'); let from = null, far = 0; const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r.width, r.height]; }, line = (x, y) => { const [w, h] = [cv.clientWidth, cv.clientHeight], b = S.belly, X = b[0] * w, Y = b[1] * h; rope.setAttribute('d', `M${X} ${Y}Q${(X + x) / 2} ${(Y + y) / 2 + Math.max(0, 46 - far * .2)} ${x} ${y}`); };
  cv.addEventListener('pointerdown', e => { if (!S || e.button || S.mode !== 'rest') return; const [x, y, w, h] = at(e), b = S.belly; if (Math.hypot(x - b[0] * w, y - b[1] * h) > Math.min(w, h) * .3) return; from = [x, y]; far = 0; cv.setPointerCapture(e.pointerId); document.body.dataset.pull = ''; line(x, y); });
  cv.addEventListener('pointermove', e => { if (!from) return; const [x, y] = at(e); far = Math.hypot(x - from[0], y - from[1]); line(x, y); }); const drop = e => { if (!from) return; from = null; delete document.body.dataset.pull; rope.removeAttribute('d'); if (e.type === 'pointerup') go(far < 12 ? .5 : clamp(far / 260, .15, 1)); }; cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); }
addEventListener('desk', () => { const n = list(); if (n.map(t => t[0]).join() === T.map(t => t[0]).join()) return; T = n; if (S) { S.tray(tray(T.map(t => t[0]))); S.slices(T.length); S.set(0); S.draw(); delete card.dataset.on; } });
brush().then(() => { start(); show(0); say.textContent = 'Can’t decide? Let the trompo do it.'; btn.textContent = 'Give it a spin'; ready(); if (!calm && S) setTimeout(() => { if (!spins && S.mode === 'rest') { S.go(.12); delete card.dataset.on; loop.wake(); } }, 900); }); window.top5 = {get S() { return S; }, get T() { return T; }, get spins() { return spins; }};
