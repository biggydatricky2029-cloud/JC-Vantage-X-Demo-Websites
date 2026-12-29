// One work day: the map, when you'd get to each stop, QR codes, and notes that stay in this browser
import {$, $$, D, austin, calm, clamp, hour, mix, ready, store} from '../custom/kit/kit.js';
import {drawing} from '../custom/desk/qr.js';
import {schedule} from './schedule.js';
const box = $('.map'), world = $('#world'), pins = $$('.pin'), van = $('#van'), stops = $$('.stop'), S = D.stops, KEY = 'jcvx-pitches', DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], log = store.get(KEY) ?? {};

/* ---- The map ---- */
const R = D.route, far = [0]; for (let i = 1; i < R.length; i++) far.push(far[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]));
const all = far.at(-1), spot = D.spot, along = d => { d = clamp(d, 0, all); let i = 1; while (i < R.length - 1 && far[i] < d) i++; const k = (d - far[i - 1]) / (far[i] - far[i - 1] || 1), [a, b] = [R[i - 1], R[i]]; return [mix(a[0], b[0], k), mix(a[1], b[1], k), b[0] - a[0]]; };
const names = D.names.map(([t, x, y, a]) => { const el = document.createElement('span'); el.textContent = t; $('#names').append(el); return {el, x, y, a}; });
let W = 1, H = 1, view = null, on = 0, ride = 0, face = 1, busy = false, last = 0, chosen = false, sent = -1e9;
// The whole route, or one stop and its neighbors
const xs = [...S.map(s => s.at[0]), ...R.map(p => p[0])], ys = [...S.map(s => s.at[1]), ...R.map(p => p[1])], L = Math.min(...xs), T = Math.min(...ys), wide = Math.max(Math.max(...xs) - L, 260), tall = Math.max(Math.max(...ys) - T, 260);
const aim = () => { const small = innerWidth < 900, fit = Math.min((W - (small ? 96 : 170)) / wide, (H - (small ? 84 : 170)) / tall, small ? 1 : 1.5), whole = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, fit]; if (!chosen) return whole; const s = S[on].at; return [mix(whole[0], s[0], .78), mix(whole[1], s[1], .78), fit * (small ? 1.7 : 1.5)]; };
const draw = () => {
  const [cx, cy, z] = view, X = x => (x - cx) * z + W / 2, Y = y => (y - cy) * z + H / 2; world.setAttribute('transform', `translate(${W / 2 - cx * z} ${H / 2 - cy * z}) scale(${z})`);
  // Pins that would touch step aside
  const P = S.map(s => [X(s.at[0]), Y(s.at[1])]), gap = innerWidth < 900 ? 47 : 68; for (let n = 0; n < 16; n++) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const dx = P[j][0] - P[i][0] || .5, dy = P[j][1] - P[i][1] || .8, d = Math.hypot(dx, dy), o = gap - d; if (o > 0) { const k = o / d / 2; P[i][0] -= dx * k; P[i][1] -= dy * k; P[j][0] += dx * k; P[j][1] += dy * k; } }
  pins.forEach((p, i) => { p.style.transform = `translate(${P[i][0].toFixed(1)}px,${P[i][1].toFixed(1)}px) translate(-50%,-50%) scale(${i === on && chosen ? 1.32 : 1})`; });
  names.forEach(n => { n.el.style.transform = `translate(${X(n.x).toFixed(1)}px,${Y(n.y).toFixed(1)}px) translate(-50%,-50%) rotate(${n.a}deg)`; }); const v = along(ride); if (Math.abs(v[2]) > 1.5) face = Math.sign(v[2]); van.style.transform = `translate(${X(v[0]).toFixed(1)}px,${Y(v[1]).toFixed(1)}px) translate(-50%,-78%) scaleX(${face})`;
};
const go = t => { const dt = clamp((t - last) / 1000, .001, .05); last = t; const goal = aim(); view ??= goal; const k = calm ? 1 : 1 - Math.exp(-dt * 4.6); view = view.map((v, i) => mix(v, goal[i], k)); const d = spot[on] - ride, step = calm ? d : Math.sign(d) * Math.min(Math.abs(d), Math.max(all * .02, Math.abs(d) * 1.7) * dt); ride += step; draw(); if (Math.abs(d) > .5 || Math.abs(view[2] - goal[2]) > goal[2] * .002 || Math.hypot(view[0] - goal[0], view[1] - goal[1]) > 1) requestAnimationFrame(go); else busy = false; }, wake = () => { if (busy) return; busy = true; last = performance.now(); requestAnimationFrame(go); };
const pick = (i, scroll) => { on = i; chosen = true; if (scroll) sent = performance.now(); pins.forEach((p, k) => p.classList.toggle('on', k === i)); stops.forEach((s, k) => s.classList.toggle('on', k === i)); if (scroll) stops[i].scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: innerWidth < 900 ? 'start' : 'center'}); wake(); };
pins.forEach((p, i) => p.addEventListener('click', () => pick(i, true))); stops.forEach((s, i) => $('.face', s).addEventListener('click', () => pick(i, false)));
new ResizeObserver(() => { W = box.clientWidth; H = box.clientHeight; view = null; wake(); }).observe(box);
// The map follows the list
let still = 0; const seen = new IntersectionObserver(l => { const e = l.filter(x => x.isIntersecting).at(-1); if (!e) return; clearTimeout(still); still = setTimeout(() => { if (performance.now() - sent < 1500) return; /* the page is on its way to a stop somebody tapped */ if (scrollY > 60) pick(+e.target.dataset.i, false); else if (chosen) { chosen = false; on = 0; pins.forEach(p => p.classList.remove('on')); stops.forEach(s => s.classList.remove('on')); wake(); } }, 160); }, {rootMargin: innerWidth < 900 ? '-46% 0px -44% 0px' : '-40% 0px -50% 0px'}); stops.forEach(s => seen.observe(s));

/* ---- The schedule ---- */
const start = $('#start'), stay = $('#stay'), days = $$('.days button'), now = $('#now'), link = $('#maps'), hrs = w => w.map(([a, b]) => a === 0 && b >= 1440 ? 'all day' : `${hour(a)} to ${hour(b % 1440 || 0)}`).join(', ').replace(/to 12 AM/g, 'to midnight'); let day = 0;
const done = i => +(log[S[i].slug]?.go ?? 0) > 0;
const show = () => {
  // “Now” plans the stops you haven't made yet, from this minute. It only means something today.
  const a = austin(), live = start.value === 'now'; if (live) day = a.day; const n = +stay.value, left = S.map((s, i) => i).filter(i => !live || !done(i)), r = schedule(S.map((s, i) => left.includes(i) ? s : {...s, open: Array(7).fill([])}), day, n, live ? a.min : start.value ? +start.value : null), plan = new Map([...r.at]), ask = [];
  stops.forEach((el, i) => {
    const s = S[i], t = plan.get(i), eta = $('.eta', el), h = $('.hrs', el), w = s.open?.[day]; let state = t ? s.open ? 'yes' : 'unknown' : 'no';
    eta.textContent = t ? hour(5 * Math.round(t.t / 5)) : live && done(i) ? 'Done' : s.open && !w.length ? 'Closed' : 'Too late'; el.dataset.open = pins[i].dataset.open = state;
    h.textContent = !s.open ? 'Hours aren’t listed. Call first.' : !w.length ? `Closed on ${DAY[day]}s.` : `${s.heard ? 'One listing says' : 'Open'} ${hrs(w)}.${s.call || s.heard ? ' Call first.' : ''}${t && t.wait > 4 ? ` You’d wait ${Math.round(t.wait)} minutes.` : ''}`; if (t) ask.push(i);
  });
  const out = r.closed.filter(i => left.includes(i)), miss = r.missed, list = l => new Intl.ListFormat('en').format(l.map(i => S[i].name));
  now.textContent = !ask.length ? live ? 'Nobody left to visit now.' : `Nobody’s open on ${DAY[day]}s.` : `${DAY[day]}: start at ${hour(5 * Math.round(r.from / 5))}, done by ${hour(5 * Math.ceil(r.to / 5))}. ${ask.length === left.length ? `All ${ask.length} are open when you get there.` : `${ask.length} of ${left.length} are open when you get there.${out.length ? ` ${list(out)} ${out.length > 1 ? 'are' : 'is'} closed that day.` : ''}${miss.length ? ` You’d miss ${list(miss)}.` : ''}`}`;
  const to = ask.map(i => S[i].to); link.hidden = !to.length; if (to.length) link.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(to.at(-1))}${to.length > 1 ? `&waypoints=${encodeURIComponent(to.slice(0, -1).join('|'))}` : ''}&travelmode=driving`;
  $('#stay-n').textContent = n; stay.setAttribute('aria-valuetext', `${n} minutes`); days.forEach((b, i) => { b.setAttribute('aria-checked', i === day); b.tabIndex = i === day ? 0 : -1; b.dataset.good = D.good.includes(i) ? '' : 'no'; b.setAttribute('aria-label', `${DAY[i]}, ${D.good.includes(i) ? 'every stop is open' : 'some are closed'}`); }); plans = {day, r};
};
let plans = null;
{ // Today, if there's still time to do it all. Otherwise the next day when every stop is open.
  const a = austin(), ok = d => D.good.includes(d), set = +new URLSearchParams(location.search).get('d'); day = D.on; if (location.search && set >= 0 && set < 7) day = set; else for (let k = 0; k < 7; k++) { const d = (a.day + k) % 7; if (!ok(d)) continue; if (!k && (schedule(S, d).from ?? 0) < a.min + 10) continue; day = d; break; } const saved = +(store.get('jcvx-stay') ?? 20); stay.value = saved; }
start.addEventListener('change', show); stay.addEventListener('input', () => { store.set('jcvx-stay', +stay.value); show(); }); const choose = d => { day = d; if (start.value === 'now') start.value = ''; show(); }; days.forEach((b, i) => b.addEventListener('click', () => choose(i))); $('.days').addEventListener('keydown', e => { const n = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (!n) return; e.preventDefault(); choose((day + n + 7) % 7); days[day].focus(); }); show(); setInterval(() => { if (start.value === 'now') show(); }, 60000);

/* ---- QR codes ---- */
const qr = $('#qr'); $$('[data-qr]').forEach(b => b.addEventListener('click', () => { $('#qr-n').textContent = S[+b.closest('.stop').dataset.i].name; $('#qr-c').replaceChildren(drawing(b.dataset.qr)); qr.showModal(); }));

/* ---- How it went ---- */
const score = $('#score'), tally = () => { const v = S.map(s => +(log[s.slug]?.go ?? 0)), n = v.filter(Boolean).length, y = v.filter(x => x === 3).length; score.textContent = n ? `${n} of ${S.length} pitched${y ? `, ${y} said yes` : ''}.` : 'Nobody pitched yet. Good luck out there.'; v.forEach((g, i) => { stops[i].dataset.go = g; pins[i].dataset.go = g; }); };
stops.forEach((el, i) => { const k = S[i].slug, note = $('.note input', el); if (log[k]) { const r = $(`input[type=radio][value="${log[k].go ?? 0}"]`, el); if (r) r.checked = true; note.value = log[k].note ?? ''; } el.addEventListener('input', () => { log[k] = {go: +$('input[type=radio]:checked', el).value, note: note.value}; store.set(KEY, log); tally(); if (start.value === 'now') show(); }); });
$('#clear').addEventListener('click', () => { for (const s of S) delete log[s.slug]; store.set(KEY, log); stops.forEach(el => { $('input[type=radio]', el).checked = true; $('.note input', el).value = ''; }); tally(); show(); }); tally(); window.plan = {get on() { return on; }, get view() { return view; }, get ride() { return ride; }, get now() { return plans; }, spot, pick}; ready();
