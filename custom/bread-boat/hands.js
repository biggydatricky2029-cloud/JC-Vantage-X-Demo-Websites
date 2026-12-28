// What a finger does to the cloth: ripples on the water, boats to push around, cheese to stir
import {calm, clamp} from '../kit/kit.js';
// told(kind, boat, x, y) hears about it: 'down', 'stir', 'move' and 'up'. can(boat, x, y) says 'stir', 'push' or nothing.
export const hands = (S, canvas, {told = () => {}, can = (b, x, y) => b.cheese && S.cheeseAt(b, x, y) > .05 ? 'stir' : 'push'} = {}) => {
  const at = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; let act = null, px = 0, py = 0;
  const under = (x, y) => S.boats.filter(b => b.shown && b.touch !== false).sort((a, b) => (b.z ?? 0) - (a.z ?? 0)).find(b => S.hit(b, x, y)), what = (x, y) => { const b = under(x, y), how = b && can(b, x, y); return how ? [b, how] : [null, 'water']; };
  // A touch that lands on a boat belongs to the boat. Anywhere else, the page still scrolls.
  canvas.addEventListener('touchstart', e => { if (what(...at(e.touches[0]))[0]) e.preventDefault(); }, {passive: false});
  canvas.addEventListener('pointerdown', e => { if (e.button) return; const [x, y] = at(e), [b, how] = what(x, y); act = {b, how, dx: b ? x - b.x : 0, dy: b ? y - b.y : 0}; [px, py] = [x, y]; if (b) canvas.setPointerCapture(e.pointerId); if (how === 'push') { b.held = true; b.tx = b.x; b.ty = b.y; } if (how === 'water') S.push(x, y, 26, .5); told('down', b, x, y); S.wake(); });
  canvas.addEventListener('pointermove', e => { const [x, y] = at(e), far = Math.hypot(x - px, y - py); if (!act) { if (e.pointerType === 'mouse') { const [b, how] = what(x, y); canvas.style.cursor = b ? how === 'stir' ? 'pointer' : 'grab' : ''; if (!b && !calm && far > 1) { S.push(x, y, 15, Math.min(.12, far * .006)); S.wake(); } } [px, py] = [x, y]; return; }
    const {b, how} = act; if (how === 'stir') { S.stir(b, px, py, x, y); told('stir', b, x, y); } else if (how === 'push') { b.tx = clamp(x - act.dx, 0, S.w); b.ty = clamp(y - act.dy, 0, S.h); told('move', b, x, y); } else if (far > 2) S.push(x, y, 20, Math.min(.2, far * .012)); canvas.style.cursor = how === 'push' ? 'grabbing' : ''; [px, py] = [x, y]; S.wake(); });
  const up = e => { if (!act) return; const {b} = act; if (b) b.held = false; act = null; canvas.style.cursor = ''; told('up', b, ...at(e)); S.wake(); }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  // Puts something else in the hand that's already down, or takes it away
  const take = b => { if (!act) return; if (act.b) act.b.held = false; act = {b, how: b ? 'push' : 'none', dx: 0, dy: 0}; if (b) { b.held = true; b.tx = px; b.ty = py; } };
  return {under, take, get busy() { return !!act; }};
};
// Stirs by itself, round and round, for people who'd rather watch
export const swirl = (S, b, ms, done = () => {}) => { const N = 170, spot = i => { const k = i / N, a = k * 21 - 1, r = .1 + .66 * Math.sin(Math.min(1, k * 1.5) * 1.57) * (1 - .35 * Math.max(0, k - .75) * 4), [cx, cy, rx, ry] = b.cheese; return S.spot(b, cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r); }; let i = 0, off = false; const to = n => { while (i < n) { S.stir(b, ...spot(i), ...spot(i + 1)); i++; } S.wake(); }; if (calm || !ms) { to(N); done(); return () => {}; } const t0 = performance.now(), go = t => { if (off) return; const k = clamp((t - t0) / ms); to(Math.floor(k * N)); if (k < 1) requestAnimationFrame(go); else done(); }; requestAnimationFrame(go); return () => { off = true; }; };
// How stirred it is, from 0 to 1
export const mixed = b => clamp(b.spun / 1.75);
