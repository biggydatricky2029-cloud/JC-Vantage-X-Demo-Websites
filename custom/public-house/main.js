// Aspen Public House, on every page: the phone menu, what's being served right now, and the light on the wall.
import {$, $$, calm, aspen, NOON, FOUR, TEN, ready} from './kit.js';
const root = document.documentElement, salonPage = document.body.classList.contains('p-home');

/* ---- Phone menu ---- */
{ const b = $('.more'), panel = $('#panel'), set = on => { panel.hidden = !on; b.setAttribute('aria-expanded', String(on)); b.textContent = on ? 'Close' : 'Rooms'; root.style.overflow = on ? 'hidden' : ''; }; b.addEventListener('click', () => set(panel.hidden)); addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { set(false); b.focus(); } }); matchMedia('(min-width:901px)').addEventListener('change', () => set(false)); addEventListener('pageshow', () => set(false)); }

/* ---- What's on right now ---- */
{ const say = () => { const {min} = aspen(), t = min < 300 ? 'Good evening. The kitchen has finished for the night. Come back at noon.' : min < NOON ? 'Good morning. We open at noon.' : min < FOUR ? 'Good afternoon. Lunch is on until four.' : min < TEN ? 'Good evening. Dinner is on until ten.' : 'Good evening. The kitchen has finished for the night, and the bar hasn’t.'; $$('.status').forEach(p => { p.textContent = t; }); root.dataset.part = min >= NOON && min < 1020 ? 'day' : 'night'; }; say(); setInterval(say, 60000); }

/* ---- The light. It follows the pointer or a finger, and wanders from frame to frame when nobody is holding it. ---- */
{
  const salon = $('.salon'), at = {x: innerWidth * .56, y: innerHeight * .4}, to = {...at}; let frames = [], room = null, idle = 0, run = 0, turn = 0, seen = true;
  const measure = () => { if (salon) { const r = salon.getBoundingClientRect(); room = {x: r.left, y: r.top + scrollY}; } frames = salon ? $$('.pic .gilt', salon).map(el => { const r = el.getBoundingClientRect(); return {el, x: r.left, y: r.top + scrollY, w: r.width, h: r.height}; }) : []; };
  const paint = () => { root.style.setProperty('--x', at.x.toFixed(1) + 'px'); root.style.setProperty('--y', at.y.toFixed(1) + 'px'); if (room) { salon.style.setProperty('--gx', (at.x - room.x).toFixed(1) + 'px'); salon.style.setProperty('--gy', (at.y - room.y + scrollY).toFixed(1) + 'px'); } for (const f of frames) { const cx = f.x + f.w / 2 - at.x, cy = f.y - scrollY + f.h / 2 - at.y, d = Math.hypot(cx, cy) || 1, k = Math.min(1, d / 760), o = 5 + 24 * k; f.el.style.cssText = `--lx:${(at.x - f.x).toFixed(1)}px;--ly:${(at.y - f.y + scrollY).toFixed(1)}px;--sx:${(cx / d * o).toFixed(1)}px;--sy:${(cy / d * o * .8 + 5).toFixed(1)}px;--sb:${(10 + 26 * k).toFixed(0)}px;--b:${(1.14 - .3 * k).toFixed(3)}`; } };
  const tick = t => { run = 0; if (salon && !calm && t - idle > 3600 && frames.length) { idle = t; const f = frames[turn++ % frames.length]; to.x = f.x + f.w * .5; to.y = f.y - scrollY + f.h * .4; } const dx = to.x - at.x, dy = to.y - at.y, k = calm ? 1 : salon && t - idle < 60 || !salon ? .16 : .085; if (Math.abs(dx) + Math.abs(dy) > .4) { at.x += dx * k; at.y += dy * k; paint(); } if (seen && (salon && !calm || Math.abs(dx) + Math.abs(dy) > .4)) go(); };
  const go = () => { run ||= requestAnimationFrame(tick); }, aim = (x, y) => { to.x = x; to.y = y; idle = performance.now() + (salon ? 2600 : 0); go(); };
  measure(); addEventListener('load', () => { measure(); paint(); }); addEventListener('resize', () => { measure(); paint(); }); document.fonts?.ready.then(() => { measure(); paint(); });
  addEventListener('pointermove', e => { if (e.movementX || e.movementY || e.pointerType !== 'mouse') aim(e.clientX, e.clientY); }, {passive: true}); addEventListener('pointerdown', e => aim(e.clientX, e.clientY), {passive: true});
  salon?.addEventListener('focusin', e => { const a = e.target.closest('.pic'); if (a) { const r = a.getBoundingClientRect(); aim(r.left + r.width / 2, r.top + r.height * .4); } });
  if (salon) new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) go(); }).observe(salon);
  addEventListener('scroll', () => { if (salon) paint(); }, {passive: true}); paint(); go();
}

/* ---- The frame you pick comes along to the next page ---- */
$$('.pic').forEach(a => a.addEventListener('click', () => { $$('.pic').forEach(x => x.toggleAttribute('data-go', x === a)); }));
addEventListener('pageshow', () => $$('.pic').forEach(a => a.removeAttribute('data-go')));
if (salonPage) ready();
