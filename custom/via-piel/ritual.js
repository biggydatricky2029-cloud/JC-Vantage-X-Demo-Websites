// The Ritual: patches fan out of the pouch, one gets peeled, a body to try them on, and a 12-hour timer that survives closing the page.
import {$, $$, still, clamp, mix, ease, ramp, drag, stage, sharp, make, clock} from './app.js';
import {makePatch} from './patch.js';

/* ---- The pouch: scroll fans the patches out ---- */
const fan = $('.fan'), spread = () => { const r = fan.getBoundingClientRect(); fan.style.setProperty('--f', still ? 1 : ramp(.02, .54, 1 - (r.top + r.height * .3) / innerHeight).toFixed(3)); }; addEventListener('scroll', spread, {passive: true}); addEventListener('resize', spread); spread();

/* ---- The peel ---- */
const box = $('.m2'), canvas = $('.peelc'); let gl = null; try { gl = makePatch(canvas); } catch { gl = null; } if (!gl) { canvas.replaceWith(make('img', {class: 'peelc flat', src: '/photos/via-piel/patch-film.webp', alt: ''})); }
let W = 0, H = 0, pull = 0, held = false, from = null, lean = 0, aim = 0, wake = () => {};
const draw = (t, dt) => {
  if (!gl) return; if (!held && pull > 0 && pull < 1) pull = pull > .5 ? Math.min(1, pull + dt * 1.3) : Math.max(0, pull - dt * 1.8); const r = box.getBoundingClientRect(), p = Math.max(pull, clamp((-r.top - innerHeight * .08) / (r.height - innerHeight * 1.3))), off = ramp(.86, 1, p), wide = W / H; lean += (aim - lean) * Math.min(1, dt * 5);
  gl.clear(); gl.draw({x: wide > 1 ? wide * .74 : 0, y: wide > 1 ? -.16 : .12, s: Math.min(1.06, wide * 1.18), rx: mix(-.5, -.16, p), ry: mix(.42, -.34, ease(p)) + lean * .2, rz: mix(-.2, .06, p), flex: .14 + (still ? 0 : Math.sin(t * .9) * .03), peel: clamp(p / .92), fly: off, dust: ramp(.15, .7, p), spotOn: .3, spot: [mix(-2, 2, p), .4], key: [mix(-.6, .5, p), .75, .8]}, t);
};
const size = () => { W = canvas.clientWidth; H = canvas.clientHeight; if (gl && W) { gl.resize(W, H, sharp(W, H)); wake(); } }; wake = stage(box, draw); size(); addEventListener('resize', size); addEventListener('scroll', wake, {passive: true});
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { aim = e.clientX / innerWidth * 2 - 1; wake(); } }, {passive: true});
drag($('.m2 .pin'), (e, first) => { if (first) { from = [e.clientX, e.clientY, pull]; held = true; return; } pull = clamp(from[2] + (Math.abs(e.clientX - from[0]) + Math.max(0, from[1] - e.clientY)) / Math.min(innerWidth, 900) * 1.2); wake(); }, () => { held = false; wake(); });

/* ---- Where will you wear it? About 9 units to an inch, on a body 5 ft 8 in tall ---- */
const NOTE = {shoulder: 'Easy to reach, easy to hide under a T-shirt.', forearm: 'Turn your arm over. The inside is nice and flat.', thigh: 'Lots of room here, even for an XL.', knee: 'It’s thin and flexible, so it bends when you do.', upper: 'You might want a friend for this one.', lower: 'The XL covers a lot of ground back here.', arm: 'Tucks right under a sleeve.', calf: 'Fits under your socks, your boots or your jeans.'};
const card = $('.spotcard'), areas = $$('.area'), IN = 9, DIM = {cool: [3.25, 2.125], xl: [5, 3]}, worn = {}; let now = null; const svg = (tag, at) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, v] of Object.entries(at)) n.setAttribute(k, v); return n; };
const dress = g => { const k = g.dataset.k, s = worn[k]; $('rect', g)?.parentNode.remove(); g.setAttribute('aria-pressed', String(!!s)); if (!s) return; const [w, h] = DIM[s].map(x => x * IN), hold = svg('g', {transform: `rotate(${g.dataset.a})`}); hold.append(svg('rect', {x: -w / 2, y: -h / 2, width: w, height: h, rx: IN * .42})); g.append(hold); };
const show = g => {
  if (!g) { card.replaceChildren(make('h3', {}, 'Pick a spot'), make('p', {}, 'Shoulders, back, thighs, wherever there’s clean, dry skin.')); return; } const k = g.dataset.k, s = worn[k], name = s === 'xl' ? 'XL' : 'Cool';
  const seg = make('div', {class: 'seg', role: 'group', 'aria-label': 'Patch size'}, ...[['cool', 'Cool'], ['xl', 'XL']].map(([id, n]) => make('button', {type: 'button', 'aria-pressed': String(id === s), onclick: () => { worn[k] = id; dress(g); show(g); $(`.seg button:nth-child(${id === 'xl' ? 2 : 1})`, card).focus(); }}, n)));
  card.replaceChildren(make('h3', {}, g.dataset.n), make('p', {}, NOTE[k]), make('div', {class: 'btns'}, seg, make('button', {class: 'btn', type: 'button', 'data-add': s}, `Add ${name} to cart`), make('button', {class: 'link', type: 'button', onclick: () => { delete worn[k]; dress(g); now = null; show(); g.focus(); }}, 'Take it off')));
};
const tap = g => { const k = g.dataset.k; if (worn[k] && now === g) { delete worn[k]; now = null; } else { worn[k] ??= +g.dataset.big ? 'xl' : 'cool'; now = g; } dress(g); show(now); };
areas.forEach(g => { g.addEventListener('click', () => tap(g)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g); } }); }); show();

/* ---- Twelve hours, counted from when it went on ---- */
const KEY = 'via-piel-on', FULL = 12 * 36e5, form = $('#wearing'), after = $('#after'), left = $('.left'), ring = $('.r1'), pad = n => String(n).padStart(2, '0'); let start = 0; try { start = +localStorage.getItem(KEY) || 0; } catch { start = 0; }
const keep = () => { try { start ? localStorage.setItem(KEY, start) : localStorage.removeItem(KEY); } catch { /* Counts until the page closes. */ } };
const tick = () => { const gone = start ? Date.now() - start : 0, rest = clamp(FULL - gone, 0, FULL), min = Math.ceil(rest / 6e4), [b, s] = left.children; b.textContent = `${Math.floor(min / 60)}h ${pad(min % 60)}m`; s.textContent = !start ? 'per patch' : rest ? `to go. Off by ${clock(new Date(start + FULL).getHours() * 60 + new Date(start + FULL).getMinutes())}` : 'Time to take it off'; ring.style.setProperty('--done', start ? (rest / FULL * 100).toFixed(2) : 100); form.hidden = !!start; after.hidden = !start; };
const d = new Date(); form.elements.on.value = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
form.addEventListener('submit', e => { e.preventDefault(); const [h, m] = form.elements.on.value.split(':').map(Number), t = new Date(); if (Number.isNaN(h)) return; t.setHours(h, m, 0, 0); if (t - Date.now() > 6e4) t.setDate(t.getDate() - 1); start = +t; keep(); tick(); $('#ics').focus(); });
$('#stop').addEventListener('click', () => { start = 0; keep(); tick(); form.elements.on.focus(); });
$('#ics').addEventListener('click', () => { const z = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, ''), end = start + FULL, text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Via Piel//Patch timer//EN', 'BEGIN:VEVENT', `UID:${start}@via-piel-demo`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(end)}`, `DTEND:${z(end + 9e5)}`, 'SUMMARY:Take off your Via Piel patch', 'DESCRIPTION:It’s been 12 hours. Peel it off slowly.', 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Take off your Via Piel patch', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'), a = make('a', {href: URL.createObjectURL(new Blob([text], {type: 'text/calendar'})), download: 'via-piel-patch.ics'}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
tick(); setInterval(tick, 5000); document.addEventListener('visibilitychange', tick); document.documentElement.dataset.ready = '';
