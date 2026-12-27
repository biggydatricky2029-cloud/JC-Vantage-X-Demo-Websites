// Small things every page of the newer Austin sites uses
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = JSON.parse($('#data').textContent);
export const make = (tag, props = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in el && typeof v !== 'string' ? el[k] = v : el.setAttribute(k, v); el.append(...kids.filter(x => x || x === 0)); return el; };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ease = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2, out = k => 1 - (1 - k) ** 3, money = n => `$${n % 1 ? n.toFixed(2) : n}`, cap = t => t && t[0].toUpperCase() + t.slice(1);
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = () => innerWidth < 821;
export const store = {get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } }};
export const ready = () => { document.documentElement.dataset.ready = ''; };
// Runs step(progress) for a while. Calling what it returns stops it.
export const run = (ms, step, done) => { if (calm || !ms) { step(1); done?.(); return () => {}; } let on = true; const t0 = performance.now(), tick = t => { if (!on) return; const k = clamp((t - t0) / ms); step(k); if (k < 1) requestAnimationFrame(tick); else done?.(); }; requestAnimationFrame(tick); return () => { on = false; }; };
// A canvas that keeps itself sharp. paint(ctx, width, height) draws in CSS pixels.
export const stage = (canvas, paint, most = 2) => { const c = canvas.getContext('2d'); let w = 0, h = 0, due = 0; const now = () => { due = 0; if (!w) return; const d = canvas.width / w; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); paint(c, w, h); }, ask = () => { due ||= requestAnimationFrame(now); }; new ResizeObserver(() => { const a = canvas.clientWidth, b = canvas.clientHeight; if (!a || !b) return; w = a; h = b; const d = Math.min(most, devicePixelRatio || 1); canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); now(); }).observe(canvas); return {ask, now, get w() { return w; }, get h() { return h; }}; };
// Calls draw(seconds, step) on every frame while el is on screen. What it returns wakes it up again.
export const watch = (el, draw) => { let seen = false, on = false, last = 0, once = true; const loop = t => { const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (!seen || document.hidden || (calm && !once)) { on = false; return; } once = false; draw(t / 1000, dt); requestAnimationFrame(loop); }, wake = () => { once = true; if (!on && seen) { on = true; last = performance.now(); requestAnimationFrame(loop); } }; new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }, {rootMargin: '60px'}).observe(el); document.addEventListener('visibilitychange', wake); return wake; };

/* ---- Opening hours, in Austin's time. times is [[day, from, to]…] in minutes; a night past midnight is two of them. ---- */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const austin = (at = new Date()) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: 'America/Chicago', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'}).formatToParts(at).map(x => [x.type, +x.value])); const date = new Date(Date.UTC(p.year, p.month - 1, p.day)); return {day: date.getUTCDay(), min: p.hour * 60 + p.minute, date}; };
export const hour = m => m % 1440 === 0 ? 'midnight' : m === 720 ? 'noon' : `${Math.floor(m / 60) % 12 || 12}${m % 60 ? ':' + String(m % 60).padStart(2, '0') : ''} ${m % 1440 < 720 ? 'AM' : 'PM'}`;
export const openNow = (times, {day, min} = austin()) => {
  const now = times.find(([d, a, b]) => d === day && min >= a && min < b);
  if (now) { let end = now[2]; if (end === 1440) { const over = times.find(([d, a]) => d === (day + 1) % 7 && a === 0); if (over) end = over[2]; } return {on: true, text: `Open now, until ${hour(end)}`}; }
  for (let i = 0; i < 8; i++) { const next = times.filter(([d, a]) => d === (day + i) % 7 && a > 0 && (i || a > min)).sort((x, y) => x[1] - y[1])[0]; if (next) return {on: false, text: `Closed now. Opens ${i === 0 ? '' : i === 1 ? 'tomorrow ' : DAYS[next[0]] + ' '}at ${hour(next[1])}`}; }
  return {on: false, text: ''};
};
export const say = times => { const go = () => $$('.open').forEach(o => { const {on, text} = openNow(times); o.textContent = text; o.hidden = !text; o.dataset.on = on; }); go(); setInterval(go, 60000); };

/* ---- Dialogs, tabs and forms ---- */
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));
{ const box = $('#pages'), btn = $('.burger'); if (box && btn) { btn.addEventListener('click', () => { box.showModal(); btn.setAttribute('aria-expanded', 'true'); }); box.addEventListener('close', () => btn.setAttribute('aria-expanded', 'false')); } }
// A row of tabs. An address ending in #name opens that one, and so does the owner's desk when it's looking for a dish.
export const tabs = (list, shown = () => {}) => {
  const T = $$('[role=tab]', list), panel = t => document.getElementById(t.getAttribute('aria-controls'));
  const show = (t, by = 'user') => { if (!t) return; T.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; panel(x).hidden = !on; }); const r = t.getBoundingClientRect(), l = list.getBoundingClientRect(); if (list.scrollWidth > list.clientWidth) list.scrollTo({left: list.scrollLeft + r.left - l.left - (l.width - r.width) / 2, behavior: by === 'user' && !calm ? 'smooth' : 'auto'}); shown(panel(t), by, T.indexOf(t)); };
  list.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) { show(t); history.replaceState(null, '', '#' + t.getAttribute('aria-controls')); } });
  list.addEventListener('keydown', e => { const i = T.indexOf(document.activeElement), n = {ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: T.length - 1}[e.key]; if (i < 0 || n === undefined) return; e.preventDefault(); const t = T[(n + T.length) % T.length]; t.focus(); show(t); });
  T.forEach(t => panel(t).addEventListener('desk-show', () => show(t, 'desk')));
  const named = () => T.find(t => '#' + t.getAttribute('aria-controls') === location.hash); addEventListener('hashchange', () => show(named(), 'link')); show(named() ?? T[0], 'load'); return show;
};
export const mapButton = (btn, where) => btn.addEventListener('click', () => { const b = document.getElementById(btn.getAttribute('aria-controls')); if (!b.firstChild) b.append(make('iframe', {title: `Map to ${where}`, loading: 'lazy', src: 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent(where)})); b.hidden = !b.hidden; btn.setAttribute('aria-expanded', !b.hidden); btn.textContent = b.hidden ? 'Show the map' : 'Hide the map'; });
// A form that's checked here and sent nowhere. asks: [[field, test, what to say if it isn't right]…]. thanks(values) says what to show instead.
export const form = (f, asks, thanks) => { const oops = $('.oops', f); f.noValidate = true; f.addEventListener('input', () => { oops.textContent = ''; }); f.addEventListener('submit', e => { e.preventDefault(); const v = Object.fromEntries([...new FormData(f)].map(([k, x]) => [k, String(x).trim()])), bad = asks.find(([k, ok]) => !ok(v[k] ?? '', v)); if (bad) { oops.textContent = bad[2]; const el = f.elements[bad[0]]; (el.focus ? el : el[0]).focus(); return; } const [h, p] = thanks(v), box = make('div', {class: 'thanks', role: 'status', tabindex: '-1'}, make('h2', {}, h), make('p', {}, p)); f.replaceWith(box); box.focus({preventScroll: true}); box.scrollIntoView({block: 'nearest'}); }); };
export const filled = x => x.length > 1, reachable = x => /(@.+\.)|(\d.*){7,}/.test(x);
