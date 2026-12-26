// Small helpers every page of Phatt Pho uses
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = JSON.parse($('#data').textContent), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), small = () => innerWidth < 821, ease = t => t * t * (3 - 2 * t);
export const make = (tag, props = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in el && typeof v !== 'string' ? el[k] = v : el.setAttribute(k, v); el.append(...kids); return el; };
export const watch = (el, draw) => { let seen = false, on = false, last = 0, once = true; const loop = t => { const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (!seen || document.hidden || (still && !once)) { on = false; return; } once = false; draw(t / 1000, dt); requestAnimationFrame(loop); }, wake = () => { once = true; if (!on && seen) { on = true; last = performance.now(); requestAnimationFrame(loop); } }; new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }, {rootMargin: '60px'}).observe(el); document.addEventListener('visibilitychange', wake); return wake; };
export const aspen = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: 'America/Denver', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value])); return p.hour * 60 + +p.minute; };
export const ready = () => { document.documentElement.dataset.ready = ''; };
// "a, b and c"
export const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
