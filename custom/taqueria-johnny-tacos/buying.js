// Toma todo: six sides, six ways to split the bill. The pirinola decides, and it doesn't take sides.
import {$, calm, clamp, D, money, ready} from '../kit/kit.js';
import {desk, id} from '../desk/apply.js';
import {spinner} from './spin.js';
import {brush, sides, tray} from './tray.js';
import {drive} from './drive.js';
const cv = $('#tray'), btn = $('#spin'), who = $('#who'), out = $('#out'), box = $('#ruling'), T = D.sides; let S = null, n = 0;
const one = () => parseFloat(desk.dish[id('Al pastor')]?.p) || D.taco, fill = t => t.replace('$1', money(one())).replace('$2', money(one() * 2));
const show = k => { const [es, en, what] = T[k]; $('h2', box).textContent = es; $('i', box).textContent = en; $('p', box).textContent = fill(what); const name = who.value.trim(); $('#for').textContent = name ? `${name}, you got` : 'You got'; box.dataset.on = ''; btn.textContent = 'Next person'; out.querySelectorAll('li').forEach((l, i) => l.toggleAttribute('data-on', i === k)); };
const go = k => { if (S && S.mode === 'up' && S.w > 14) return; n++; delete box.dataset.on; out.querySelectorAll('li').forEach(l => l.removeAttribute('data-on')); const r = Math.floor(Math.random() * 6); if (!S || calm) { if (S) { S.set(.4, r); S.draw(); show(S.answer()); } else show(r); return; } S.go(k); loop.wake(); };
let loop = {wake() {}}; brush().then(() => { try { S = spinner(cv, {kind: 'pirinola', tray: tray([]), sides: sides(T.map(([es]) => es.split(' '))), done: show}); } catch { S = null; } if (S) { S.set(.6, 1); loop = drive(cv, S); } else document.documentElement.classList.add('flat'); ready(); });
btn.addEventListener('click', () => go(.2 + Math.random() * .5)); { let from = null; cv.addEventListener('pointerdown', e => { if (!e.button) from = [e.clientX, e.clientY]; }); cv.addEventListener('pointerup', e => { if (from) go(clamp(Math.hypot(e.clientX - from[0], e.clientY - from[1]) / 260, .2, 1)); from = null; }); cv.addEventListener('pointercancel', () => { from = null; }); }
addEventListener('desk', () => { out.querySelectorAll('li p').forEach((p, i) => { p.textContent = fill(T[i][2]); }); }); out.querySelectorAll('li p').forEach((p, i) => { p.textContent = fill(T[i][2]); }); window.toma = {get S() { return S; }, get n() { return n; }};
