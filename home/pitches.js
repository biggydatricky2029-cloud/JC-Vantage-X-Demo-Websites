// The Daily pitches tab: the map, who's open when you get there, QR codes, and notes that stay in this browser
import {$, $$, D, austin, calm, clamp, hour, mix, openNow, ready, store} from '../custom/kit/kit.js';
import {drawing} from '../custom/desk/qr.js';
const box = $('.map'), world = $('#world'), pins = $$('.pin'), van = $('#van'), stops = $$('.stop'), S = D.stops, KEY = 'jcvx-pitches', DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/* ---- The map ---- */
const R = D.route, far = [0]; for (let i = 1; i < R.length; i++) far.push(far[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]));
const all = far.at(-1), along = d => { d = ((d % all) + all) % all; let i = 1; while (far[i] < d) i++; const k = (d - far[i - 1]) / (far[i] - far[i - 1] || 1), [a, b] = [R[i - 1], R[i]]; return [mix(a[0], b[0], k), mix(a[1], b[1], k), b[0] - a[0]]; };
// How far along the loop each stop is
let from = 0; const spot = S.map((s, i) => { let best = [1e9, 0]; for (let k = from; k < R.length; k++) { const d = Math.hypot(R[k][0] - s.on[0], R[k][1] - s.on[1]); if (d < best[0]) best = [d, k]; if (d < 2) break; } from = i ? best[1] : 0; return i ? far[best[1]] : 0; });
const names = D.names.map(([t, x, y, a]) => { const el = document.createElement('span'); el.textContent = t; $('#names').append(el); return {el, x, y, a}; });
let W = 1, H = 1, view = null, on = 0, ride = 0, face = 1, busy = false, last = 0, chosen = false, sent = -1e9;
// The whole loop, or one stop and its neighbors
const aim = () => { const small = innerWidth < 900, xs = S.map(s => s.at[0]), ys = S.map(s => s.at[1]), L = Math.min(...xs), T = Math.min(...ys), w = Math.max(...xs) - L, h = Math.max(...ys) - T, fit = Math.min((W - (small ? 104 : 170)) / w, (H - (small ? 104 : 250)) / h), whole = [L + w / 2, T + h / 2 + (small ? 0 : 200), fit]; if (!chosen) return whole; const s = S[on].at; return [mix(whole[0], s[0], .72), mix(whole[1], s[1], .72), fit * (small ? 1.7 : 1.45)]; };
const draw = () => {
  const [cx, cy, z] = view, X = x => (x - cx) * z + W / 2, Y = y => (y - cy) * z + H / 2; world.setAttribute('transform', `translate(${W / 2 - cx * z} ${H / 2 - cy * z}) scale(${z})`);
  // Pins that would touch step aside
  const P = S.map(s => [X(s.at[0]), Y(s.at[1])]), gap = innerWidth < 900 ? 47 : 68; for (let n = 0; n < 14; n++) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const dx = P[j][0] - P[i][0] || .5, dy = P[j][1] - P[i][1] || .8, d = Math.hypot(dx, dy), o = gap - d; if (o > 0) { const k = o / d / 2; P[i][0] -= dx * k; P[i][1] -= dy * k; P[j][0] += dx * k; P[j][1] += dy * k; } }
  pins.forEach((p, i) => { p.style.transform = `translate(${P[i][0].toFixed(1)}px,${P[i][1].toFixed(1)}px) translate(-50%,-50%) scale(${i === on && chosen ? 1.32 : 1})`; });
  names.forEach(n => { n.el.style.transform = `translate(${X(n.x).toFixed(1)}px,${Y(n.y).toFixed(1)}px) translate(-50%,-50%) rotate(${n.a}deg)`; }); const v = along(ride); if (Math.abs(v[2]) > 6) face = Math.sign(v[2]); van.style.transform = `translate(${X(v[0]).toFixed(1)}px,${Y(v[1]).toFixed(1)}px) translate(-50%,-78%) scaleX(${face})`;
};
const go = t => { const dt = clamp((t - last) / 1000, .001, .05); last = t; const goal = aim(); view ??= goal; const k = calm ? 1 : 1 - Math.exp(-dt * 4.6); view = view.map((v, i) => mix(v, goal[i], k)); let d = spot[on] - ride; if (d > all / 2) d -= all; if (d < -all / 2) d += all; const step = calm ? d : Math.sign(d) * Math.min(Math.abs(d), Math.max(260, Math.abs(d) * 1.7) * dt); ride += step; draw(); if (Math.abs(d) > 2 || Math.abs(view[2] - goal[2]) > goal[2] * .002 || Math.hypot(view[0] - goal[0], view[1] - goal[1]) > 6) requestAnimationFrame(go); else busy = false; }, wake = () => { if (busy) return; busy = true; last = performance.now(); requestAnimationFrame(go); };
const pick = (i, scroll) => { on = i; chosen = true; if (scroll) sent = performance.now(); pins.forEach((p, k) => p.classList.toggle('on', k === i)); stops.forEach((s, k) => s.classList.toggle('on', k === i)); if (scroll) stops[i].scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: innerWidth < 900 ? 'start' : 'center'}); wake(); };
pins.forEach((p, i) => p.addEventListener('click', () => pick(i, true))); stops.forEach((s, i) => $('.face', s).addEventListener('click', () => pick(i, false)));
new ResizeObserver(() => { W = box.clientWidth; H = box.clientHeight; view = null; wake(); }).observe(box);
// The map follows the list
let still = 0; const seen = new IntersectionObserver(l => { const e = l.filter(x => x.isIntersecting).at(-1); if (!e) return; clearTimeout(still); still = setTimeout(() => { if (performance.now() - sent < 1500) return; /* the page is on its way to a stop somebody tapped */ if (scrollY > 60) pick(+e.target.dataset.i, false); else if (chosen) { chosen = false; on = 0; pins.forEach(p => p.classList.remove('on')); stops.forEach(s => s.classList.remove('on')); wake(); } }, 160); }, {rootMargin: innerWidth < 900 ? '-46% 0px -44% 0px' : '-40% 0px -50% 0px'}); stops.forEach(s => seen.observe(s));

/* ---- Who's open ---- */
const at = $('#at'), days = $$('.days button'), now = $('#now'); let day = 0;
// Hours on one day, in words. A night past midnight belongs to the day it started.
const span = (T, d) => T.filter(([x, a]) => x === d && a > 0 || x === d && T.every(y => y[0] !== (d + 6) % 7 || y[2] !== 1440)).map(([, a, b]) => { const over = b === 1440 && T.find(([x, s]) => x === (d + 1) % 7 && s === 0); return [a, over ? 1440 + over[2] : b]; });
const show = () => { const m = +at.value; let open = 0, known = 0; stops.forEach((el, i) => { const T = S[i].times, p = $('.hrs', el), on = T && openNow(T, {day, min: m}).on, L = T ? span(T, day) : null; if (T) known++; if (on) open++; el.dataset.open = T ? on ? 'yes' : 'no' : 'unknown'; pins[i].dataset.open = el.dataset.open; p.textContent = !T ? 'Hours aren’t listed. Call first.' : !L.length ? `Closed on ${DAY[day]}s.` : `${on ? 'Open' : 'Closed'} at ${hour(m)}. ${DAY[day]}: ${L.map(([a, b]) => `${hour(a)} to ${hour(b)}`).join(', ')}.`; }); now.textContent = `At ${hour(m)} on ${DAY[day]}, ${open} of the ${known} with listed hours ${open === 1 ? 'is' : 'are'} open.`; at.setAttribute('aria-valuetext', hour(m)); days.forEach((b, i) => { b.setAttribute('aria-checked', i === day); b.tabIndex = i === day ? 0 : -1; }); };
{ const a = austin(); day = a.day; at.value = clamp(a.min, 420, 1425); if (a.min < 420 || a.min > 1320) { if (a.min > 1320) day = (day + 1) % 7; at.value = 840; } } at.addEventListener('input', show); days.forEach((b, i) => b.addEventListener('click', () => { day = i; show(); })); $('.days').addEventListener('keydown', e => { const n = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (!n) return; e.preventDefault(); day = (day + n + 7) % 7; show(); days[day].focus(); }); show();

/* ---- QR codes ---- */
const qr = $('#qr'); $$('[data-qr]').forEach(b => b.addEventListener('click', () => { $('#qr-n').textContent = S[+b.closest('.stop').dataset.i].name; $('#qr-c').replaceChildren(drawing(b.dataset.qr)); qr.showModal(); }));

/* ---- How it went ---- */
const log = store.get(KEY) ?? {}, score = $('#score'), tally = () => { const v = S.map(s => +(log[s.slug]?.go ?? 0)), n = v.filter(Boolean).length, y = v.filter(x => x === 3).length; score.textContent = n ? `${n} of ${S.length} pitched${y ? `, ${y} said yes` : ''}.` : 'Nobody pitched yet. Good luck out there.'; v.forEach((g, i) => { stops[i].dataset.go = g; pins[i].dataset.go = g; }); };
stops.forEach((el, i) => { const k = S[i].slug, note = $('.note input', el); if (log[k]) { const r = $(`input[type=radio][value="${log[k].go ?? 0}"]`, el); if (r) r.checked = true; note.value = log[k].note ?? ''; } el.addEventListener('input', () => { log[k] = {go: +$('input[type=radio]:checked', el).value, note: note.value}; store.set(KEY, log); tally(); }); });
$('#clear').addEventListener('click', () => { for (const k of Object.keys(log)) delete log[k]; store.set(KEY, log); stops.forEach(el => { $('input[type=radio]', el).checked = true; $('.note input', el).value = ''; }); tally(); }); tally(); window.plan = {get on() { return on; }, get view() { return view; }, get ride() { return ride; }, spot, pick}; ready();
