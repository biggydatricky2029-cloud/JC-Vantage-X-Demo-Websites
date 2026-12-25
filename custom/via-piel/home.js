// Home: one patch travels down the whole page. It gets peeled, turned around, left in the sun and worn for 12 hours.
import {$, $$, still, clamp, mix, ease, ramp, drag, stage, sharp, clock, make, measure, fitTo} from './app.js';
import {makePatch} from './patch.js';

const canvas = $('.gold'), hero = $('.hero'), says = $$('.say'), small = () => innerWidth < 821;
// How the patch sits at each stop: [turn x, turn y, turn z, bend]
const POSE = {hero: [-.34, .36, -.12, .13], peeled: [-.12, -.42, .07, .2], what: [-.14, Math.PI * 2 + .42, -.07, .16], tells: [-.05, Math.PI * 2, 0, .03], day: [-.02, Math.PI * 2, 0, 0], end: [.5, Math.PI * 3, .3, .1]};
let gl = null; try { gl = makePatch(canvas); } catch { gl = null; } if (!gl) { canvas.hidden = true; $$('.spot').forEach(s => { if (s.dataset.k !== 'end') s.append(make('img', {src: `/photos/via-piel/${s.dataset.k === 'hero' ? 'patch-film' : 'patch-flat'}.webp`, alt: ''})); }); }
let W = 0, H = 0, ratio = 1, pull = 0, held = false, aim = [0, 0], light = [0, 0], from = null, sun = 0, slow = 0, wake = () => {};
const spots = Object.fromEntries($$('.spot').map(s => [s.dataset.k, s])), place = s => { const r = s.getBoundingClientRect(); return {cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width}; };

/* ---- The three words. Each one stretches while you peel. ---- */
let widths = []; const words = p => { const t = p * 3; says.forEach((el, i) => { const a = clamp(t - i), on = i === 0 ? 1 - ramp(.94, 1, t) : i === 1 ? ramp(1, 1.06, t) * (1 - ramp(1.94, 2, t)) : ramp(2, 2.08, t); el.style.setProperty('--o', on.toFixed(3)); (i === 2 ? $$('span', el) : [el]).forEach((x, k) => { const m = widths[i]?.[k]; if (m) x.style.setProperty('--w', mix(i ? 60 : 50, m, ease(i === 2 ? clamp(t - 2) : a)).toFixed(1)); }); if (i === 2) el.style.fontVariationSettings = 'normal'; }); };
const measureWords = () => { const room = $('.says').clientWidth; widths = says.map((el, i) => (i === 2 ? $$('span', el) : [el]).map(x => { x.style.fontVariationSettings = "'wdth' var(--w)"; return fitTo(measure(x), room); })); };

/* ---- Where the patch is right now ---- */
const read = () => {
  const y = scrollY, heroEnd = hero.offsetTop + hero.offsetHeight - H, peel = Math.max(pull, clamp((y - H * .12) / (heroEnd - H * .3))), mid = s => { const p = s.closest('.pin'), box = (p ?? s).parentElement, r = s.getBoundingClientRect(); return p ? y + box.getBoundingClientRect().top + (box.offsetHeight - H) * .25 : y + r.top + r.height / 2 - H * .5; };
  const stops = [['hero', 0], ['peeled', heroEnd], ['what', mid(spots.what)], ['tells', mid(spots.tells)], ['day', mid(spots.day)], ['end', mid(spots.day) + H * 1.05]]; let i = 0; while (i < stops.length - 2 && y > stops[i + 1][1]) i++; const [a, ya] = stops[i], [b, yb] = stops[i + 1], hold = a === 'tells' ? spots.tells.closest('.pin').parentElement.offsetHeight - H - (spots.tells.closest('.pin').parentElement.offsetHeight - H) * .25 : 0, t = ease(clamp((y - ya - hold) / Math.max(1, yb - ya - hold)));
  const at = k => place(spots[k === 'peeled' ? 'hero' : k]), A = at(a), B = b === 'end' ? {...at('day'), cy: at('day').cy + H * .1, w: at('day').w * .5} : at(b), P = POSE[a], Q = POSE[b];
  // On a phone the text sits between the stops, so the patch rides with the page and fades across instead of flying over it
  if (small() && (b === 'tells' || b === 'day')) { const u = clamp((y - ya - hold) / Math.max(1, yb - ya - hold)), near = u < .5, C = near ? A : B, R = near ? P : Q; return {peel, y, cx: C.cx, cy: C.cy, w: C.w, turn: R, alpha: ramp(.1, .34, Math.abs(u - .5)), tells: (near ? a : b) === 'tells' ? 1 : 0}; }
  return {peel, y, cx: mix(A.cx, B.cx, t), cy: mix(A.cy, B.cy, t), w: mix(A.w, B.w, t), turn: P.map((v, k) => mix(v, Q[k], t)), alpha: b === 'end' ? 1 - ramp(.1, .7, t) : 1, tells: a === 'tells' ? 1 - t : b === 'tells' ? t : 0};
};
const draw = (time, dt) => {
  if (!held && pull > 0 && pull < 1) pull = pull > .5 ? Math.min(1, pull + dt * 1.4) : Math.max(0, pull - dt * 1.8);
  if (gl && dt > .034 && ratio > .7) { if (++slow > 45) { slow = 0; ratio *= .78; gl.resize(W, H, ratio); } } else slow = Math.max(0, slow - 1); // Before drawing, because resizing wipes the canvas
  const s = read(), unit = H / 4.596; light = light.map((v, i) => v + (aim[i] - v) * Math.min(1, dt * 5)); words(s.peel); hero.style.setProperty('--tip', 1 - ramp(.02, .1, s.peel)); if (!gl) return;
  const off = ramp(.86, 1, s.peel), idle = still ? 0 : 1; gl.clear(); if (s.alpha < .01) return;
  const calm = 1 - s.tells * .8, x = (s.cx - W / 2) / unit, yy = (H / 2 - s.cy) / unit, k = s.w / unit / 3.25;
  gl.draw({x, y: yy + Math.sin(time * .8) * .05 * idle * calm, s: k, rx: s.turn[0] - light[1] * .16 * calm, ry: s.turn[1] + light[0] * .22 * calm, rz: s.turn[2] + Math.sin(time * .6) * .02 * idle, flex: s.turn[3] + Math.sin(time * .9) * .03 * idle * calm, wave: .025 * idle, peel: clamp(s.peel / .92), fly: off, fade: s.tells * sun, glow: 1 - s.tells * sun * .5, dust: ramp(.2, .8, s.peel) * (1 - ramp(0, H * .9, s.y - hero.offsetHeight + H)), spot: [(light[0] * W / 2 / unit - x) / k, (-light[1] * H / 2 / unit - yy) / k], spotOn: .75 * (1 - s.tells), cool: 1 - s.tells * .7, alpha: s.alpha, key: [-.35 + light[0] * .5, .75, .8]}, time);
};
const size = () => { W = canvas.clientWidth || document.documentElement.clientWidth; H = canvas.clientHeight || innerHeight; ratio = sharp(W, H); gl?.resize(W, H, ratio); measureWords(); wake(); };
wake = stage(document.body, draw); document.fonts.load('800 80px Anybody').then(size); size(); addEventListener('resize', size); addEventListener('scroll', wake, {passive: true});
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { aim = [e.clientX / W * 2 - 1, e.clientY / H * 2 - 1]; wake(); } }, {passive: true});
drag($('.hero .pin'), (e, first) => { if (first) { from = [e.clientX, e.clientY, pull || read().peel]; held = true; return; } pull = clamp(from[2] + (Math.abs(e.clientX - from[0]) + Math.max(0, from[1] - e.clientY)) / Math.min(W, 900) * 1.15); aim = [e.clientX / W * 2 - 1, e.clientY / H * 2 - 1]; wake(); }, () => { held = false; wake(); });

/* ---- The gold tells you ---- */
const tells = $('.tells'), bar = $('.sunbar input'), verdict = $('.verdict'); bar.addEventListener('input', () => { sun = bar.value / 100; tells.style.setProperty('--sun', sun); const [b, t] = sun < .3 ? ['Golden.', 'Good to go.'] : sun < .72 ? ['Fading.', 'Put it back in the pouch.'] : ['Faded.', 'Time for a new one.']; if ($('b', verdict).textContent !== b) { $('b', verdict).textContent = b; $('span', verdict).textContent = t; } wake(); });

/* ---- Twelve hours ---- */
const dial = $('.dial svg'), pics = $$('.face-p img'), who = $$('.who button'), text = $('.face-t'), PEOPLE = [['4:45 AM.', 'The patch goes on before the world wakes up.'], ['Boardroom to evening workout.', 'One thing that doesn’t change all day.'], ['Every edge matters.', 'Every detail counts. This one takes ten seconds.']]; let on = 285, face = -1;
const pol = (m, r) => { const a = m / 1440 * Math.PI * 2 + Math.PI / 2; return [Math.cos(a) * r, Math.sin(a) * r]; };
const setDial = m => { on = (Math.round(m / 5) * 5 + 1440) % 1440; const [x, y] = pol(on, 178), [X, Y] = pol(on + 720, 178); $('.arc', dial).setAttribute('d', `M${x} ${y}A178 178 0 0 1 ${X} ${Y}`); $('.hand', dial).setAttribute('transform', `translate(${x} ${y}) rotate(${on / 4 + 90})`); $('.end', dial).setAttribute('transform', `translate(${X} ${Y})`); $('.t-on').textContent = clock(on); $('.t-off').textContent = clock(on + 720); dial.setAttribute('aria-valuenow', on); dial.setAttribute('aria-valuetext', `On at ${clock(on)}, off by ${clock(on + 720)}`); const f = on >= 180 && on < 420 ? 0 : on >= 420 && on < 960 ? 1 : 2; if (f !== face) { face = f; pics.forEach((p, i) => p.classList.toggle('on', i === f)); who.forEach((b, i) => b.setAttribute('aria-pressed', String(i === f))); text.innerHTML = `<b>${PEOPLE[f][0]}</b>${PEOPLE[f][1]}`; } };
drag(dial, e => { const r = dial.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); setDial((a - Math.PI / 2) / (Math.PI * 2) * 1440 + 1440); }); dial.addEventListener('keydown', e => { const d = {ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15, PageUp: 60, PageDown: -60}[e.key]; if (d) { e.preventDefault(); setDial(on + d); } }); who.forEach(b => b.addEventListener('click', () => { const to = +b.dataset.at, a = on, t0 = performance.now(), d = ((to - a + 2160) % 1440) - 720; if (still) { setDial(to); return; } const go = t => { const u = clamp((t - t0) / 700); setDial(a + d * ease(u)); if (u < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); })); setDial(285);
document.documentElement.dataset.ready = '';
