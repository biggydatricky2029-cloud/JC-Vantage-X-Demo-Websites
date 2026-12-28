// Dragging the nugget through the sauces, what sticks to it, and what to order because of that
import {$, $$, D, calm, clamp, mix, ready} from '../kit/kit.js';
import {stir} from './stir.js';
const pool = $('.pool'), nug = $('#nug'), pics = $$('img', nug), say = $('#mix'), take = $('#take'), again = $('#again'), names = D.sauces.map(s => s[1]), keys = D.sauces.map(s => s[0]);
let S = null; try { S = stir($('#pool')); } catch (e) { console.warn(e); }
let W = 0, H = 0, at = {x: .5, y: .5}, to = {x: .5, y: .5}, tilt = 0, held = null, touched = false, self = !calm, clock = 0, on = false, seen = true, last = 0, slow = 0, got = [0, 0, 0, 0], wears = -1, told = 0;
const place = () => { nug.style.transform = `translate(${(at.x * W - nug.offsetWidth / 2).toFixed(1)}px,${(at.y * H - nug.offsetHeight / 2).toFixed(1)}px) rotate(${tilt.toFixed(2)}deg) scale(${held ? .96 : 1})`; };
const wear = i => { if (i === wears) return; wears = i; pics.forEach((p, n) => p.toggleAttribute('data-on', n === i + 1)); };
const tell = () => { const sum = got.reduce((a, b) => a + b, 0); if (sum < .12) return; const o = got.map((g, i) => [g / sum, i]).sort((a, b) => b[0] - a[0]), [[a, i], [b, j]] = o; say.textContent = a > .82 ? `All ${names[i]}. Good call.` : a > .42 && b < a * .8 ? `Mostly ${names[i]}, with some ${names[j]}.` : a + b > .8 ? `${names[i]} and ${names[j]}. Interesting.` : 'A bit of everything. We respect it.'; take.hidden = again.hidden = false; take.href = `${D.menu}?add=nuggets.${keys[i]}`; take.textContent = `Order it with ${names[i]}`; };
const loop = t => {
  const real = Math.max(.001, (t - last) / 1000 || .016), dt = Math.min(.1, real); last = t; if (!seen || document.hidden) { on = false; return; } clock += dt; slow = Math.max(0, slow + (real > .03 ? 1 : -1)); if (slow > 14) { slow = 0; S?.lighten(); }
  // Until somebody takes it, it shows how it's done
  if (self) { const k = Math.min(1, clock / 1.2); to = {x: .5 + .27 * k * Math.sin(clock * .95), y: .52 + .25 * k * Math.sin(clock * 1.9)}; if (clock > 13.2) { self = false; } }
  const f = 1 - Math.exp(-dt * (self ? 9 : 13)), ox = at.x, oy = at.y; at = {x: mix(at.x, to.x, f), y: mix(at.y, to.y, f)}; const dx = (at.x - ox) * W, dy = (at.y - oy) * H, far = Math.hypot(dx, dy); tilt += (clamp(dx * 1.1, -16, 16) - tilt) * Math.min(1, dt * 7); place();
  const r = nug.offsetWidth / H * .40, busy = S ? S.step(at.x, 1 - at.y, r, dt) : false; if (S) { const a = S.at(at.x, 1 - at.y + .02), i = a.indexOf(Math.max(...a)); if (a[i] > .55) wear(i); if (touched && far > .3) { a.forEach((v, n) => { got[n] = got[n] * (1 - Math.min(.5, far / H * .22)) + v * far / H; }); told += dt; if (told > .25) { told = 0; tell(); } } }
  if (self || held || busy || far > .05 || Math.abs(tilt) > .05) requestAnimationFrame(loop); else { on = false; if (touched) tell(); }
}, wake = () => { if (!on) { on = true; last = performance.now(); requestAnimationFrame(loop); } };
const size = () => { const o = [W, H]; W = pool.clientWidth; H = pool.clientHeight; if (o[0] !== W || o[1] !== H) { S?.size(); place(); } }; new ResizeObserver(size).observe(pool); size(); S?.put(.5, .5);
const free = (x, y) => ({x: clamp(x, .04, .96), y: clamp(y, .07, .93)}), mine = () => { self = false; touched = true; };
nug.addEventListener('pointerdown', e => { const b = pool.getBoundingClientRect(); mine(); held = [e.clientX - b.left - at.x * W, e.clientY - b.top - at.y * H]; to = {...at}; nug.setPointerCapture(e.pointerId); wake(); });
nug.addEventListener('pointermove', e => { if (!held) return; const b = pool.getBoundingClientRect(); to = free((e.clientX - b.left - held[0]) / W, (e.clientY - b.top - held[1]) / H); wake(); });
['pointerup', 'pointercancel'].forEach(n => nug.addEventListener(n, () => { held = null; wake(); }));
// Tapping a spot sends it there, and so do the arrow keys
pool.addEventListener('click', e => { if (e.target.closest('#nug')) return; const b = pool.getBoundingClientRect(); mine(); to = free((e.clientX - b.left) / W, (e.clientY - b.top) / H); wake(); });
nug.addEventListener('keydown', e => { const d = {ArrowLeft: [-.09, 0], ArrowRight: [.09, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12]}[e.key]; if (!d) return; e.preventDefault(); mine(); to = free(to.x + d[0], to.y + d[1]); wake(); });
again.addEventListener('click', () => { S?.reset(); got = [0, 0, 0, 0]; wear(-1); say.textContent = 'Fresh sauce. Drag the nugget around.'; take.hidden = again.hidden = true; nug.focus({preventScroll: true}); wake(); });
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(pool); document.addEventListener('visibilitychange', wake); wake(); window.pool = {get at() { return at; }, get got() { return got; }, get wears() { return keys[wears]; }, get live() { return !!S; }}; ready();
