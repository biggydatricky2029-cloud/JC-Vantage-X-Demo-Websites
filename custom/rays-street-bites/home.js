// The front page: the wall, and what its eyes are doing
import {$, D, clamp, openNow, phone, ready, store} from '../kit/kit.js';
import {wall} from './wall.js';
const c = $('#wall'), room = $('.room'), poke = $('#poke'), tag = $('#mine'), own = store.get('rays-eye'), good = own?.glass?.length === 4 && own?.ring?.length === 3;
let box = {x: 0, y: 0, w: 1, h: 1}; const measure = () => { const a = c.getBoundingClientRect(), b = room.getBoundingClientRect(); box = {x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height}; }; measure();
// With nobody around, the eyes wander: the food, the street, the far end of the wall, and you
const wander = [[.5, .5], [.5, .96], [.08, .7], [.5, .5], [.93, .25], [.5, .42]], at = () => { const a = c.getBoundingClientRect(); return p => [p[0] * a.width, p[1] * a.height]; };
const W = wall(c, {where: () => box, drowsy: () => openNow(D.times).on ? 0 : 1, mine: good ? own : null, seat: (w, h) => { measure(); return phone() ? [w * .5, box.y * .42] : [box.x * .35, box.y + box.h * .35]; }, idle: t => at()(wander[Math.floor(t / 2.7) % wander.length])});
if (!W) $('#hero').dataset.still = ''; else {
  W.done.then(() => { c.dataset.on = ''; place(); }).catch(() => { $('#hero').dataset.still = ''; });
  const spot = (x, y) => { const a = c.getBoundingClientRect(); return [x - a.left, y - a.top]; }; let rest = 0, n = 0; const see = (x, y, stay = 1600) => { W.look(...spot(x, y)); clearTimeout(rest); if (stay) rest = setTimeout(W.rest, stay); };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') see(e.clientX, e.clientY, 5000); }, {passive: true}); addEventListener('touchmove', e => see(e.touches[0].clientX, e.touches[0].clientY), {passive: true}); document.documentElement.addEventListener('pointerleave', () => W.rest());
  // Moving through the page with a keyboard? They watch that too.
  addEventListener('focusin', e => { if (!e.target.matches(':focus-visible')) return; const r = e.target.getBoundingClientRect(); see(r.left + r.width / 2, r.top + r.height / 2, 5000); });
  const SAID = ['Rude.', 'It saw that.', 'They talk to each other, you know.', 'That one was resting.', 'Now it knows your order.', 'Okay, okay. Go eat.']; 
  c.addEventListener('click', e => { const p = spot(e.clientX, e.clientY), k = W.eyeAt(...p); see(e.clientX, e.clientY, 2400); if (!k) return; W.wink(k); poke.textContent = SAID[n++ % SAID.length]; });
  // The one you made
  const place = () => { if (!W.own) return; const [x, y] = W.spot(W.own), your = String(own.w ?? '').replace(/^(my|our) /, 'your '); tag.textContent = `This one’s yours.${your ? ` It’s looking after ${your}.` : ''}`; // Beside the window there has to be room for the label. If there isn't, the corner label says it.
    if (!phone() && box.x < 236) { tag.hidden = true; if (!n) poke.textContent = tag.textContent; return; } tag.hidden = false; const half = tag.offsetWidth / 2 + 8; tag.style.left = clamp(x, half, c.clientWidth - half) + 'px'; tag.style.top = (phone() ? Math.max(8, y - W.tile * .5 - tag.offsetHeight) : y + W.tile * .52) + 'px'; };
  new ResizeObserver(() => { measure(); W.wake(); place(); }).observe(room); addEventListener('resize', () => setTimeout(place, 60)); document.fonts?.ready.then(() => { measure(); W.size(); place(); }); window.WALL = W;
}
ready();
