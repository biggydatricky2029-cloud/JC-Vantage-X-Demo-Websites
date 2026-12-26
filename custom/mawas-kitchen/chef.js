// The chef: her story is a book on the table. Turn a page by dragging it, tapping its edge, using the arrows, or picking a chapter.
// A page that's turning is cut into strips, each bent a little more than the last, so the paper curls the way paper does.
import {$, $$, calm, make, ready} from './kit.js';

const V = $('#bk'), sp = $$('.bk-sp', V), toc = $$('.bk-toc [data-to]'), back = $('#bk-back'), next = $('#bk-next'), said = $('#bk-said'), STRIPS = 14, last = sp.length - 1, clamp = x => Math.min(1, Math.max(0, x)), wide = () => innerWidth > 820; let at = 0, turn = null, busy = 0;
const name = n => sp[n].dataset.t, eager = n => { if (sp[n]) $$('img', sp[n]).forEach(i => { i.loading = 'eager'; }); };
const show = (n, move) => {
  at = n; sp.forEach((s, i) => { s.hidden = i !== n; s.classList.remove('bk-half-l', 'bk-half-r'); }); V.dataset.at = n; V.style.setProperty('--open', n ? 1 : 0); V.style.setProperty('--el', n ? 2 + n * .8 : 0); V.style.setProperty('--er', 2 + (last - n) * .8); V.classList.toggle('bk-shut', !n);
  toc.forEach(b => { if (+b.dataset.to === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); back.disabled = !n; next.disabled = n === last; $('span', next).textContent = n ? 'Turn the page' : 'Open the book'; $('.bk-at').textContent = n ? name(n) : ''; eager(n + 1); eager(n - 1);
  if (move) { history.replaceState(null, '', n ? '#' + sp[n].dataset.k : location.pathname); said.textContent = `${name(n)}. ${n} of ${last}.`; }
};

/* ---- One turning page, from spread a to spread b. dir is the way it's going. ---- */
const lift = (a, b, dir) => {
  const w = wide(), hard = a === 0, n = hard ? 1 : STRIPS, leaf = make('div', {class: `bk-leaf${hard ? ' bk-hard' : ''}`, 'aria-hidden': 'true', style: `--n:${n}`}), copy = (n, half) => { const c = sp[n].cloneNode(true); c.classList.remove('bk-half-l', 'bk-half-r'); if (half) { $(half, c)?.remove(); c.classList.add('bk-one'); } $$('img', c).forEach(i => { i.loading = 'eager'; }); c.hidden = false; return c; }, front = () => copy(a, w && '.bk-l'), rear = () => w ? copy(b, '.bk-r') : make('div', {class: 'bk-pg bk-blank'}), st = []; let on = leaf;
  for (let i = 0; i < n; i++) { const s = make('div', {class: 'bk-st', style: `--i:${i}`}, make('div', {class: 'bk-f'}, front()), make('div', {class: 'bk-b'}, rear())); on.append(s); st.push(s); on = s; }
  for (const k of [a, b]) sp[k].hidden = false; sp[a].classList.add('bk-half-l'); sp[b].classList.add('bk-half-r'); V.classList.add('bk-turning'); V.append(leaf); eager(b); turn = {a, b, dir, leaf, st, t: dir > 0 ? 0 : 1}; set(turn.t);
};
const set = t => { const {st, a, dir} = turn, n = st.length, bend = n > 1 ? t * (1 - t) * 1.7 * dir : 0; turn.t = t; let was = 0, dark = 0; st.forEach((s, i) => { const th = 180 * clamp(t + bend * ((i + .5) / n - .42)); s.style.transform = `rotateY(${(was - th).toFixed(3)}deg)`; was = th; const now = Math.sin(th * Math.PI / 180) * .2; s.style.setProperty('--s0', (i ? dark : now).toFixed(3)); s.style.setProperty('--s', now.toFixed(3)); dark = now; }); const up = Math.sin(t * Math.PI); V.style.setProperty('--sr', (up * (1 - t) * 1.1).toFixed(3)); V.style.setProperty('--sl', (a ? up * t * 1.1 : 0).toFixed(3)); if (!a) V.style.setProperty('--open', t.toFixed(4)); };
const drop = () => { const {a, b, leaf, t} = turn, to = t > .5 ? b : a; leaf.remove(); V.classList.remove('bk-turning'); turn = null; show(to, true); };
const glide = (to, ms) => new Promise(done => { const from = turn.t, t0 = performance.now(), dur = Math.max(180, ms * Math.abs(to - from)), id = ++busy; const step = now => { if (id !== busy || !turn) return done(); const k = clamp((now - t0) / dur), q = from > .02 && from < .98 ? 1 - (1 - k) ** 2.4 : k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; set(from + (to - from) * q); if (k < 1) requestAnimationFrame(step); else { drop(); done(); } }; requestAnimationFrame(step); });
const go = n => { if (n < 0 || n > last || n === at) return; if (turn) { busy++; drop(); if (n === at) return; } if (calm) { show(n, true); sp[n].animate([{opacity: .2}, {opacity: 1}], 260); return; } const dir = n > at ? 1 : -1; lift(Math.min(at, n), Math.max(at, n), dir); glide(dir > 0 ? 1 : 0, 1150); };

next.addEventListener('click', () => go(at + 1)); back.addEventListener('click', () => go(at - 1)); toc.forEach(b => b.addEventListener('click', () => go(+b.dataset.to))); V.addEventListener('click', e => { const b = e.target.closest('[data-to]'); if (b) go(+b.dataset.to); });
addEventListener('keydown', e => { if (e.target.matches('input,select,textarea') || e.altKey || e.metaKey || e.ctrlKey) return; if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); });
// By hand: the page follows your finger, and finishes the turn or falls back when you let go
V.addEventListener('pointerdown', e => {
  if (e.button || turn || e.target.closest('a,button')) return; const x0 = e.clientX, y0 = e.clientY, r = V.getBoundingClientRect(), w = wide(), W = w ? r.width : r.width * 1.15, t0 = performance.now(); let dir = 0, vx = 0, xl = x0, tl = t0;
  const move = q => { const dx = q.clientX - x0; const now = performance.now(); vx = vx * .6 + (q.clientX - xl) / Math.max(1, now - tl) * .4; xl = q.clientX; tl = now; if (!dir) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(q.clientY - y0)) return; dir = dx < 0 ? 1 : -1; if (calm || at + dir < 0 || at + dir > last) { end(); if (calm) go(at + dir); return; } try { V.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ } lift(Math.min(at, at + dir), Math.max(at, at + dir), dir); } const part = clamp(Math.abs(dx) / W * 1.12 * (Math.sign(dx) === -dir ? 1 : 0)); set(dir > 0 ? part : 1 - part); };
  const up = q => { end(); if (turn && dir) { const fast = performance.now() - tl < 90 && Math.abs(vx) > .45 && Math.sign(vx) === -dir, past = dir > 0 ? turn.t > .3 : turn.t < .7; glide((fast || past) === (dir > 0) ? 1 : 0, 900); } else if (!dir && q.type === 'pointerup' && performance.now() - t0 < 500) { const u = (x0 - r.left) / r.width; if (at === 0 || u > (w ? .82 : .7)) go(at + 1); else if (u < (w ? .18 : .3)) go(at - 1); } }, end = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
const from = () => Math.max(0, sp.findIndex(s => s.dataset.k === location.hash.slice(1))); show(from()); addEventListener('hashchange', () => { const n = from(); if (n) go(n); });
window.book = {get at() { return at; }, get turning() { return !!turn; }, set(t) { if (turn) { busy++; set(t); } }}; ready();
