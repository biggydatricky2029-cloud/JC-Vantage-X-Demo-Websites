// Small helpers every page of Taco Piña uses
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], P = '/photos/taco-pina/', BASE = '/sites/taco-pina/', D = JSON.parse($('#data').textContent);
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const make = (tag, props = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in el && typeof v !== 'string' ? el[k] = v : el.setAttribute(k, v); el.append(...kids.filter(x => x !== null && x !== undefined && x !== false && x !== '')); return el; };
export const drag = (el, move, end) => el.addEventListener('pointerdown', e => { if (e.button) return; el.setPointerCapture(e.pointerId); const go = q => move(q), up = () => { el.removeEventListener('pointermove', go); end?.(); }; move(e, true); el.addEventListener('pointermove', go); ['pointerup', 'pointercancel'].forEach(k => el.addEventListener(k, up, {once: true})); });
export const store = {get: k => { try { return JSON.parse(sessionStorage.getItem('taco-pina-' + k)); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem('taco-pina-' + k, JSON.stringify(v)); } catch { /* private window */ } }};
export const ready = () => { document.documentElement.dataset.ready = ''; };

/* ---- The clock in Aspen ---- */
export const aspen = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: 'America/Denver', weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value])); return {day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: p.hour * 60 + +p.minute, date: new Date(Date.UTC(p.year, p.month - 1, p.day))}; };
export const clock = m => { const h = Math.floor(m / 60) % 24, n = m % 60; return m === 720 ? 'noon' : `${h % 12 || 12}${n ? `:${String(n).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`; }, hoursOn = d => D.times.find(t => t[0] === d);
// Breakfast: weekdays, 9 until noon. [days from now, weekday, on right now]
export const OPEN = 540, NOON = 720, nextBreakfast = () => { const {day, min} = aspen(); for (let i = 0; i < 8; i++) { const d = (day + i) % 7; if (d > 0 && d < 6 && (i || min < NOON)) return [i, d, !i && min >= OPEN]; } return [1, 1, false]; };
// How many days until the next Taco Tuesday that still has time left in it
export const tuesday = () => { const {day, min} = aspen(), d = (2 - day + 7) % 7; return d === 0 && min > 1260 ? 7 : d; };

/* ---- Drawing loops ---- */
// Runs draw(seconds, step) only while the element is on screen
export const watch = (el, draw) => { let seen = false, on = false, last = 0, once = true; const loop = t => { const dt = Math.min(.04, (t - last) / 1000 || .016); last = t; if (!seen || document.hidden || (still && !once)) { on = false; return; } once = false; draw(t / 1000, dt); requestAnimationFrame(loop); }, wake = () => { once = true; if (!on && seen) { on = true; last = performance.now(); requestAnimationFrame(loop); } }; new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }, {rootMargin: '60px'}).observe(el); document.addEventListener('visibilitychange', wake); return wake; };
// Keeps a 3D canvas the right size, and drops the resolution on slow machines. Call before drawing.
export const sized = (canvas, thing) => { let r = 0, slow = 0, w = 0, h = 0; return dt => { const W = canvas.clientWidth, H = canvas.clientHeight; if (!W) return false; if (!r) r = Math.min(devicePixelRatio || 1, W * H > 600000 ? 1.4 : 2); if (dt > .03 && r > .6) { if (++slow > 36) { slow = 0; r *= .78; w = 0; } } else slow = Math.max(0, slow - 1); if (W !== w || H !== h) { w = W; h = H; thing.resize(W, H, r); } return true; }; };
export const attempt = f => { try { return f(); } catch (e) { console.warn(e.message); return null; } }, now = () => performance.now() / 1000;

/* ---- Things you want. The list follows you to the reservation. ---- */
export const wants = new Set(store.get('wants') ?? []);
export const setWant = (name, on) => {
  if (on !== undefined) { if (on) wants.add(name); else wants.delete(name); store.set('wants', [...wants]); }
  $$('[data-want]').filter(b => b.dataset.want === name).forEach(b => { const yes = wants.has(name), t = $('span', b); b.setAttribute('aria-pressed', String(yes)); if (t) t.textContent = yes ? 'On your list' : 'I want this'; });
  $$('.count').forEach(c => { c.hidden = !wants.size; c.textContent = wants.size; });
  const h = $('.hungry'); if (h) { h.hidden = !wants.size; $('ul', h).replaceChildren(...[...wants].map(n => make('li', {}, make('button', {type: 'button', 'aria-label': `Remove ${n}`, onclick: () => setWant(n, false)}, `${n} ×`)))); }
};
export const wantButton = name => make('button', {class: 'want', type: 'button', 'aria-pressed': String(wants.has(name)), 'data-want': name}, make('i'), make('span', {}, wants.has(name) ? 'On your list' : 'I want this'));
