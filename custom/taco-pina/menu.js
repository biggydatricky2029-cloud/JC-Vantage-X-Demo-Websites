// The menu is a pineapple. Every slice is a section: pick one and it slides out, and its color washes over the page.
// On a phone the pineapple lies on its side along the top, and you run a finger down it.
import {makePineapple, SLICES} from './pineapple.js';
import {sound} from './sound.js';
import {priceOf, soldOut} from '../desk/apply.js';
import {breakfast} from './breakfast.js';
import {$, $$, P, D, still, clamp, mix, smooth, aspen, watch, sized, attempt, setWant, wants, ready} from './kit.js';

const root = $('#carta'), canvas = $('.fruit'), tabs = $$('[role=tab]'), panels = $$('.panel'), KEYS = panels.map(p => p.id), LOOK = panels.map(p => p.className.split(' ')[1]), lying = matchMedia('(max-width:820px)');
let on = 0, hot = -1, rot = .4, spin = 0, open = still ? 1 : 0, goal = 1, zip = 0; const out = new Float32Array(SLICES), GAP = .115;

/* ---- The fruit ---- */
const fruit = attempt(() => makePineapple(canvas)), fit = fruit && sized(canvas, fruit); if (!fruit) { canvas.hidden = true; root.classList.add('nofruit'); }
const draw = (t, dt) => {
  if (!fruit || !fit(dt)) return; const W = canvas.clientWidth, H = canvas.clientHeight, u = H / 4.822, side = lying.matches, long = 1.9 + GAP * (SLICES - 1) + 1.1; open = still ? goal : clamp(open + (goal - open) * Math.min(1, dt * 5)); zip = Math.max(0, zip - dt);
  for (let i = 0; i < SLICES; i++) { const want = goal ? i === on ? 1 : i === hot ? .4 : 0 : 0; out[i] = still ? want : out[i] + (want - out[i]) * Math.min(1, dt * 9); }
  spin += ((still ? 0 : .18 + (zip ? 15 : 0)) - spin) * Math.min(1, dt * (zip ? 5 : 3)); rot += spin * dt;
  const S = side ? Math.min(W * .97 / u / long, 1.02 * H / u / 1.86) : .89 * 4.822 / long, mid = (SLICES - 1) / 2, pop = side ? .2 : .24;
  fruit.draw({rot, scale: S, x: side ? .52 * S : -W / 2 / u - .02 * S, y: side ? -.05 * S : -.38 * S, tilt: side ? 0 : .3, lean: side ? Math.PI / 2 : 0, neon: 0, glow: 1, open, hot: goal ? SLICES - 1 - (hot >= 0 ? hot : on) : -1,
    slices: Array.from({length: SLICES}, (_, k) => { const i = SLICES - 1 - k; return [out[i] * pop, (k - mid) * GAP * open + (still ? 0 : Math.sin(t * 1.1 + k) * .008 * open), out[i] * (side ? .5 : .15), (k - mid) * .4 * open + out[i] * .7]; }), sun: side ? [.2, .8, .7] : [-.4, .75, .75], sunC: [1.12, 1.06, .95], sky: [.5, .53, .6], rim: [.5, .5, .7]});
  if (!side) tabs.forEach((b, i) => { const [x, y] = fruit.spot(SLICES - 1 - i, 1); b.style.setProperty('--x', x.toFixed(1) + 'px'); b.style.setProperty('--y', y.toFixed(1) + 'px'); });
};
const wake = fruit ? watch(canvas, draw) : () => {}; addEventListener('resize', wake); if (fruit) { const now = performance.now() / 1000; draw(now, .016); }
const near = e => { const r = canvas.getBoundingClientRect(), side = lying.matches, at = side ? e.clientX - r.left : e.clientY - r.top; let best = 0, d = 1e9; for (let i = 0; i < SLICES; i++) { const q = fruit.spot(SLICES - 1 - i, 0)[side ? 0 : 1]; if (Math.abs(q - at) < d) { d = Math.abs(q - at); best = i; } } return best; };
if (fruit) {
  let sliding = false; const feel = i => { if (i === hot) return; hot = i; if (i >= 0) sound.note(8 - i); wake(); };
  canvas.addEventListener('pointerdown', e => { if (e.button) return; sliding = true; feel(near(e)); if (lying.matches) canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (sliding || e.pointerType === 'mouse') feel(near(e)); });
  canvas.addEventListener('pointerup', () => { if (sliding && hot >= 0) pick(hot, {user: true}); sliding = false; hot = -1; wake(); });
  ['pointerleave', 'pointercancel'].forEach(k => canvas.addEventListener(k, () => { sliding = false; hot = -1; wake(); }));
}
tabs.forEach((b, i) => { b.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; hot = i; sound.note(8 - i); wake(); }); b.addEventListener('pointerleave', () => { hot = -1; wake(); }); });

/* ---- Changing slices ---- */
const paint = i => { root.className = `carta ${LOOK[i]}${fruit ? '' : ' nofruit'}`; };
function pick(i, {user, quiet} = {}) {
  if (i === on && !quiet) return; const old = panels[on], next = panels[i]; on = i;
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); panels.forEach(p => { p.classList.remove('on', 'was'); p.hidden = p !== next && (p !== old || quiet || still); }); next.classList.add('on'); paint(i);
  if (!quiet) {
    // The new color spreads out from the slice it came from
    const box = next.parentElement.getBoundingClientRect(), side = lying.matches, c = canvas.getBoundingClientRect(), [x, y] = fruit ? fruit.spot(SLICES - 1 - i, 0) : [60, innerHeight / 2]; next.style.setProperty('--x', c.left + x - box.left + 'px'); next.style.setProperty('--y', (side ? 0 : c.top + y - box.top) + 'px'); if (old !== next) { old.classList.add('was'); setTimeout(() => { if (!old.classList.contains('on')) { old.hidden = true; old.classList.remove('was'); } }, still ? 0 : 800); }
    history.replaceState(null, '', '#' + KEYS[i]); if (user) sound.note(8 - i); spin += 4; root.dispatchEvent(new CustomEvent('slice', {detail: KEYS[i]}));
    const top = root.getBoundingClientRect().top; if (top < -40) scrollTo({top: scrollY + top, behavior: still ? 'auto' : 'smooth'});
  }
  const row = tabs[i].parentElement; if (lying.matches) row.scrollTo({left: tabs[i].offsetLeft - row.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: quiet || still ? 'auto' : 'smooth'}); wake();
}
tabs.forEach((b, i) => { b.addEventListener('click', () => pick(i, {user: true})); b.addEventListener('keydown', e => { const d = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[e.key], to = e.key === 'Home' ? 0 : e.key === 'End' ? SLICES - 1 : d ? (i + d + SLICES) % SLICES : -1; if (to < 0) return; e.preventDefault(); pick(to, {user: true}); tabs[to].focus(); }); });
// A sideways swipe over the dishes goes to the next slice
{ let from = null; const box = $('.panels'); box.addEventListener('touchstart', e => { const t = e.changedTouches[0]; from = [t.clientX, t.clientY]; }, {passive: true}); box.addEventListener('touchend', e => { if (!from) return; const t = e.changedTouches[0], dx = t.clientX - from[0], dy = t.clientY - from[1]; from = null; if (Math.abs(dx) > 70 && Math.abs(dy) < 45) pick(clamp(on - Math.sign(dx), 0, SLICES - 1), {user: true}); }, {passive: true}); }
const wanted = () => KEYS.indexOf(location.hash.slice(1)); addEventListener('hashchange', () => { const i = wanted(); if (i >= 0) pick(i); });
// Open on the slice in the address, or on breakfast while it's being served, or on the starters
{ const {day, min} = aspen(), i = wanted(); pick(i >= 0 ? i : day > 0 && day < 6 && min >= 540 && min < 690 ? 0 : 1, {quiet: true});
  // The address points at a slice, not at a place on the page, so don't let the browser scroll to it
  if (i >= 0) { const top = () => scrollTo({top: 0, behavior: 'instant'}); top(); addEventListener('load', () => setTimeout(top), {once: true}); } }

/* ---- Let the piña decide: it closes up, spins, and hands you a slice ---- */
{
  const said = $('.said'), LINES = ['The fruit has spoken.', 'No take-backs.', 'It didn’t even hesitate.', 'Don’t argue with a pineapple.', 'Honestly, good call.']; let turns = 0, busy = false;
  $('#decide').addEventListener('click', () => {
    if (busy) return; busy = true; $$('.dish.chosen').forEach(d => d.classList.remove('chosen')); said.textContent = ''; goal = 0; zip = still ? 0 : 1.1; wake();
    setTimeout(() => { goal = 1; const can = KEYS.map((_, i) => i).filter(i => i !== on), i = can[Math.random() * can.length | 0], list = $$('.dish', panels[i]), d = list[Math.random() * list.length | 0]; pick(i); d.classList.add('chosen'); said.replaceChildren(Object.assign(document.createElement('b'), {textContent: $('h3', d).textContent}), ` `, Object.assign(document.createElement('span'), {textContent: LINES[turns++ % LINES.length]})); setTimeout(() => { d.scrollIntoView({block: 'nearest', behavior: still ? 'auto' : 'smooth'}); busy = false; }, still ? 0 : 500); }, still ? 0 : 1000);
  });
}

/* ---- What's on your list so far ---- */
{ const tray = $('.tray'), show = () => { tray.hidden = !wants.size; }; show(); document.addEventListener('click', () => setTimeout(show)); }

/* ---- Up close ---- */
{
  const look = $('#look'), big = $('img', look), swap = (before, change) => { if (!document.startViewTransition || still) { change(); return; } before.style.viewTransitionName = 'dish'; const root = document.documentElement; root.classList.add('zoom'); const t = document.startViewTransition(() => { before.style.viewTransitionName = ''; change(); }); t.finished.finally(() => { big.style.viewTransitionName = ''; root.classList.remove('zoom'); }); };
  document.addEventListener('click', async e => { const b = e.target.closest('[data-look]'); if (!b) return; const d = D.dishes[b.dataset.look], alone = d.cut === 'sandwich', src = `${P}${alone ? d.cut : d.photo}.webp`; await Object.assign(new Image(), {src}).decode().catch(() => {}); look.classList.toggle('cutout', alone); $('h3', look).textContent = d.name; $('p', look).textContent = d.desc; $('.cost', look).innerHTML = soldOut(d.name) ? 'Sold out' : priceOf(d.name, d.price); $('.want', look).dataset.want = d.name; setWant(d.name); swap($('img', b), () => { big.src = src; big.alt = d.name; big.style.viewTransitionName = 'dish'; look.showModal(); }); });
  const shut = () => { if (look.open) swap(big, () => { look.close(); big.style.viewTransitionName = ''; }); }; $('[data-close]').addEventListener('click', shut); look.addEventListener('click', e => { if (e.target === look) shut(); });
}
breakfast();
// When the owner's desk asks for a dish, pull out its slice
addEventListener('desk-show', e => { const i = panels.indexOf(e.target.closest('.panel')); if (i >= 0) pick(i); });
ready();
