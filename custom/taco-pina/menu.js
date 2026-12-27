// The menu is a pineapple, labeled like a botanical print. Every slice is a section: pick one and it slides out.
// On a phone the pineapple lies on its side along the top, and you run a finger down it.
import {makePineapple, SLICES} from './pineapple.js';
import {$, $$, still, clamp, aspen, watch, sized, attempt, ready} from './kit.js';
import './closer.js';

const root = $('#carta'), canvas = $('.fruit'), tabs = $$('[role=tab]'), panels = $$('.panel'), KEYS = panels.map(p => p.id), lying = matchMedia('(max-width:820px)');
let on = 0, hot = -1, rot = .4, spin = 0, open = still ? 1 : 0, goal = 1, zip = 0; const out = new Float32Array(SLICES), GAP = .115;

/* ---- The fruit ---- */
const fruit = attempt(() => makePineapple(canvas)), fit = fruit && sized(canvas, fruit); if (!fruit) { canvas.hidden = true; root.classList.add('nofruit'); }
const draw = (t, dt) => {
  if (!fruit || !fit(dt)) return; const W = canvas.clientWidth, H = canvas.clientHeight, u = H / 4.822, side = lying.matches, long = 1.9 + GAP * (SLICES - 1) + 1.1; open = still ? goal : clamp(open + (goal - open) * Math.min(1, dt * 5)); zip = Math.max(0, zip - dt);
  for (let i = 0; i < SLICES; i++) { const want = goal ? i === on ? 1 : i === hot ? .4 : 0 : 0; out[i] = still ? want : out[i] + (want - out[i]) * Math.min(1, dt * 9); }
  spin += ((still ? 0 : .12 + (zip ? 15 : 0)) - spin) * Math.min(1, dt * (zip ? 5 : 3)); rot += spin * dt;
  // Room on the right for the names of the sections
  const pad = parseFloat(getComputedStyle($('.nudge')).left) || 40, words = 236, S = side ? Math.min(W * .97 / u / long, 1.02 * H / u / 1.86) : Math.min(.86 * 4.822 / long, (W - words - pad * .35) / (1.5 * u)), mid = (SLICES - 1) / 2, pop = side ? .2 : .13, wide = .74 * S * u, cx = side ? 0 : (pad * .35 + wide - W / 2) / u;
  fruit.draw({rot, scale: S, x: side ? .52 * S : cx, y: side ? -.05 * S : -.36 * S + .06, tilt: side ? 0 : .3, lean: side ? Math.PI / 2 : 0, neon: 0, glow: 1, open, hot: goal ? SLICES - 1 - (hot >= 0 ? hot : on) : -1,
    slices: Array.from({length: SLICES}, (_, k) => { const i = SLICES - 1 - k; return [out[i] * pop, (k - mid) * GAP * open, out[i] * (side ? .5 : .1), (k - mid) * .4 * open + out[i] * .7]; }), sun: side ? [.2, .8, .7] : [-.55, .75, .7], sunC: [1.1, 1.05, .96], sky: [.52, .55, .6], rim: [.3, .32, .4]});
  if (!side) { const line = Math.max(...tabs.map((_, i) => fruit.spot(SLICES - 1 - i, 1)[0])) + 26; tabs.forEach((b, i) => { const [x, y] = fruit.spot(SLICES - 1 - i, 1); b.style.setProperty('--x', x.toFixed(1) + 'px'); b.style.setProperty('--y', y.toFixed(1) + 'px'); b.style.setProperty('--l', (line - x).toFixed(1) + 'px'); }); }
};
const wake = fruit ? watch(canvas, draw) : () => {}; addEventListener('resize', wake); if (fruit) draw(performance.now() / 1000, .016);
const near = e => { const r = canvas.getBoundingClientRect(), side = lying.matches, at = side ? e.clientX - r.left : e.clientY - r.top; let best = 0, d = 1e9; for (let i = 0; i < SLICES; i++) { const q = fruit.spot(SLICES - 1 - i, 0)[side ? 0 : 1]; if (Math.abs(q - at) < d) { d = Math.abs(q - at); best = i; } } return best; };
if (fruit) {
  let sliding = false; const feel = i => { if (i === hot) return; hot = i; wake(); };
  canvas.addEventListener('pointerdown', e => { if (e.button) return; sliding = true; feel(near(e)); if (lying.matches) canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (sliding || e.pointerType === 'mouse') feel(near(e)); });
  canvas.addEventListener('pointerup', () => { if (sliding && hot >= 0) go(hot); sliding = false; hot = -1; wake(); });
  ['pointerleave', 'pointercancel'].forEach(k => canvas.addEventListener(k, () => { sliding = false; hot = -1; wake(); }));
}
tabs.forEach((b, i) => { b.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; hot = i; wake(); }); b.addEventListener('pointerleave', () => { hot = -1; wake(); }); });

/* ---- Changing sections ---- */
function go(i, quiet) {
  if (i === on && !quiet) return; on = i; tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); panels.forEach((p, k) => { p.hidden = k !== i; p.classList.toggle('on', k === i && !quiet); });
  if (!quiet) { history.replaceState(null, '', '#' + KEYS[i]); spin += 3; const top = root.getBoundingClientRect().top - $('.bar').offsetHeight; if (top < -4) scrollTo({top: scrollY + top, behavior: 'instant'}); }
  const row = tabs[i].parentElement; if (lying.matches) row.scrollTo({left: tabs[i].offsetLeft - row.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: quiet || still ? 'auto' : 'smooth'}); wake();
}
tabs.forEach((b, i) => { b.addEventListener('click', () => go(i)); b.addEventListener('keydown', e => { const d = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[e.key], to = e.key === 'Home' ? 0 : e.key === 'End' ? SLICES - 1 : d ? (i + d + SLICES) % SLICES : -1; if (to < 0) return; e.preventDefault(); go(to); tabs[to].focus(); }); });
// A sideways swipe over the dishes goes to the next section
{ let from = null; const box = $('.panels'); box.addEventListener('touchstart', e => { const t = e.changedTouches[0]; from = [t.clientX, t.clientY]; }, {passive: true}); box.addEventListener('touchend', e => { if (!from) return; const t = e.changedTouches[0], dx = t.clientX - from[0], dy = t.clientY - from[1]; from = null; if (Math.abs(dx) > 70 && Math.abs(dy) < 45) go(clamp(on - Math.sign(dx), 0, SLICES - 1)); }, {passive: true}); }
const wanted = () => KEYS.indexOf(location.hash.slice(1)); addEventListener('hashchange', () => { const i = wanted(); if (i >= 0) go(i); });
// Open on the section in the address, or on breakfast while it's being served, or on the starters
{ const {day, min} = aspen(), i = wanted(); go(i >= 0 ? i : day > 0 && day < 6 && min >= 540 && min < 690 ? 0 : 1, true);
  // The address points at a section, not at a place on the page, so don't let the browser scroll to it
  if (i >= 0) { const top = () => scrollTo({top: 0, behavior: 'instant'}); top(); addEventListener('load', () => setTimeout(top), {once: true}); } }

/* ---- Choose for me: the pineapple closes up, spins, and hands you a slice ---- */
{
  const said = $('.said'); let busy = false; $('#decide').addEventListener('click', () => {
    if (busy) return; busy = true; $$('.dish.chosen').forEach(d => d.classList.remove('chosen')); said.textContent = ''; goal = 0; zip = still ? 0 : 1; wake();
    setTimeout(() => { goal = 1; const can = KEYS.map((_, i) => i).filter(i => i !== on && KEYS[i] !== 'margaritas'), i = can[Math.random() * can.length | 0], list = $$('.dish:not([data-sold])', panels[i]), d = list[Math.random() * list.length | 0]; go(i); d.classList.add('chosen'); said.replaceChildren('How about the ', Object.assign(document.createElement('b'), {textContent: $('h3', d).textContent}), '?'); setTimeout(() => { const r = d.getBoundingClientRect(); if (r.bottom > innerHeight - 20) d.scrollIntoView({block: 'center', behavior: still ? 'auto' : 'smooth'}); busy = false; }, still ? 0 : 450); }, still ? 0 : 900);
  });
}
// When the owner's desk asks for a dish, open its section
addEventListener('desk-show', e => { const i = panels.indexOf(e.target.closest('.panel')); if (i >= 0) go(i); });
ready();
