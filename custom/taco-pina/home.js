// The top of the home page: a pineapple standing in the snow under Maroon Bells, and a sun you can drag across the sky. After dark it turns into their neon sign.
import {makePineapple, SLICES} from './pineapple.js';
import {sound} from './sound.js';
import {$, still, clamp, mix, smooth, drag, aspen, tuesday, ready, BASE} from './kit.js';

// Links from when this was one long page still land in the right place
const OLD = {menu: 'menu/', maker: 'tacos/', pinata: 'pinata/', reserve: 'reserve/', reviews: 'reviews/', visit: 'visit/', tuesday: ''}, was = location.hash.slice(1); if (was in OLD && OLD[was]) location.replace(BASE + OLD[was]); else if (/^(breakfast|starters|soups-salads|tostadas-tacos|quesadillas-burritos|plates|sandwiches|margaritas|sweets-kids)$/.test(was)) location.replace(`${BASE}menu/#${was}`);

/* ---- Sky: five times of day, blended ---- */
const NAMES = ['s1', 's2', 's3', 'lit', 'shd', 'snow', 'far', 'hill', 'tree', 'dusk', 'bank', 'bankshade', 'sunc'];
const SKY = [
  {t: 0, name: 'Early', c: '3666ab 6f9acb f5c79a cf8072 57467f fff1e6 8299c6 35557a 1b3648 12283a f1e6ec c9cfe8 ffe9a8', sun: [1.2, .95, .75], sky: [.42, .48, .6], rim: [.4, .4, .5]},
  {t: .36, name: 'Midday', c: '10559a 2f8bcb 9fd6f0 ad5247 672c3f ffffff 5f98c4 2b744d 164c39 0d372d ffffff cde4f3 fff6c9', sun: [1.18, 1.1, .98], sky: [.5, .57, .66], rim: [.4, .5, .6]},
  {t: .64, name: 'Golden hour', c: '26398d 9a559f ffad63 ee7358 652d6d ffe0ca 9c62a0 382965 1c1a4a 14143c ffdccb e2a9b9 ffd27a', sun: [1.5, .98, .58], sky: [.46, .38, .5], rim: [1, .5, .4]},
  {t: .82, name: 'Alpenglow', c: '182161 563790 f06d88 f0527c 48286e ffc5d3 654193 231d56 13133c 0e0f30 efb3cd a586c6 ff9a6a', sun: [1.4, .66, .52], sky: [.42, .32, .54], rim: [1.1, .36, .62]},
  {t: 1, name: 'After dark', c: '050824 111a52 2b2f7e 34427e 161d4c 9fb0e8 1a2360 0e1338 080b26 060820 7c8bd0 4a569c dfe6ff', sun: [.22, .28, .55], sky: [.17, .19, .42], rim: [.3, .35, .85]}
].map(k => ({...k, c: k.c.split(' ').map(h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)))}));
const hero = $('#hero'), stage = $('.stage'), knob = $('.knob'), canvas = $('.fruit'), light = {};
let time = still ? .72 : .5, goal = .72, touched = false, W = 0, HH = 0, small = false;
const setSky = () => {
  let i = 0; while (i < SKY.length - 2 && time > SKY[i + 1].t) i++; const a = SKY[i], b = SKY[i + 1], u = clamp((time - a.t) / (b.t - a.t)), hex = n => a.c[n].map((v, k) => Math.round(mix(v, b.c[n][k], u))), css = c => `rgb(${c.join(' ')})`, st = stage.style; NAMES.forEach((n, k) => st.setProperty('--' + n, css(hex(k)))); const [lit, shd] = [hex(3), hex(4)], west = smooth(.3, .62, time), blend = k => css(lit.map((v, n) => Math.round(mix(shd[n], v, k))));
  st.setProperty('--faceL', blend(1 - west * .92)); st.setProperty('--faceR', blend(.08 + west * .92)); st.setProperty('--star', smooth(.8, .99, time)); const x = small ? mix(14, 84, time) : mix(9, 90, time), y = 80 - 66 * Math.sin(Math.PI * clamp(time * .93 + .035)); st.setProperty('--sx', x + '%'); st.setProperty('--sy', y + '%');
  ['sun', 'sky', 'rim'].forEach(k => { light[k] = a[k].map((v, n) => mix(v, b[k][n], u)); }); light.dir = [time * 2 - 1, Math.sin(Math.PI * clamp(time, .04, .96)) * .95 + .1, .62]; const name = SKY.reduce((p, q) => Math.abs(q.t - time) < Math.abs(p.t - time) ? q : p).name; knob.setAttribute('aria-valuenow', Math.round(time * 100)); knob.setAttribute('aria-valuetext', name); if (touched) knob.firstElementChild.textContent = time > .955 ? 'There’s the sign' : name;
};
drag(knob, e => { const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; touched = true; goal = clamp(small ? (x - .14) / .7 : (x - .09) / .81); wake(); });
knob.addEventListener('keydown', e => { const d = {ArrowRight: .04, ArrowUp: .04, ArrowLeft: -.04, ArrowDown: -.04, End: 1, Home: -1}[e.key]; if (!d) return; e.preventDefault(); touched = true; goal = clamp(goal + d); wake(); });

/* ---- The pineapple ---- */
let fruit = null; try { fruit = makePineapple(canvas); } catch { fruit = null; } const flat = () => { fruit = null; $('.flat').removeAttribute('hidden'); canvas.hidden = true; }; if (!fruit) flat();
// If the browser drops the 3D drawing, fall back to the flat one
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); flat(); });
let rot = .5, spin = 0, turnBy = 0, lastX = 0, ratio = 1, slow = 0, seen = false, running = false, last = 0, flick = 1, flickAt = 0, burst = 0, land = still ? 1 : 0, hitSnow = false;
drag(canvas, (e, first) => { if (first) { lastX = e.clientX; turnBy = 0; return; } const d = (e.clientX - lastX) / (small ? 130 : 190); lastX = e.clientX; rot += d; turnBy = d * 40; wake(); });
// The fruit stands in the snow, stays under the header, and fits between the two words
let fit = {S: 1, y: 0};
const place = () => {
  const front = $('.front').clientHeight, k = Math.max(W / 1600, front / 340), snowline = 282 * k, foot = snowline - (small ? 56 : 120) * k, head = small ? 136 + .015 * HH + .78 * Math.min(.234 * W, .17 * HH) : 124, unit = HH / 4.82;
  const S = Math.min(small ? .95 : 1.1, (HH - head - foot) / (2.9 * unit), (small ? .64 : .255) * W / (1.5 * unit)); fit = {S, y: -2.41 + foot / unit + .95 * S}; stage.style.setProperty('--snowline', snowline + 'px');
};
const size = () => { W = stage.clientWidth; HH = stage.clientHeight; small = W < 821; place(); stage.style.setProperty('--low', hero.offsetTop + 'px'); ratio = Math.min(devicePixelRatio || 1, W > 1100 ? 1.5 : 2); fruit?.resize(W, HH, ratio); flakes.width = W; flakes.height = HH; setSky(); wake(); };
// Snow
const flakes = $('.flakes'), g = flakes.getContext('2d'), FEW = innerWidth < 821 ? 46 : 100, snow = Array.from({length: FEW * 4}, () => ({x: Math.random(), y: Math.random(), r: .8 + Math.random() ** 2 * 3.2, s: Math.random() * 7})), WHOLE = Array.from({length: SLICES}, () => [0, 0, 0, 0]); let flurries = 1, puff = [];
const flurry = dt => { g.clearRect(0, 0, W, HH); g.fillStyle = '#fff'; puff = puff.filter(q => (q.a += dt) < 1.1); puff.forEach(q => { q.vy += dt * 900; q.x += q.vx * dt; q.y += q.vy * dt; g.globalAlpha = 1 - q.a / 1.1; g.beginPath(); g.arc(q.x, q.y, q.r * (1 + q.a), 0, 7); g.fill(); }); snow.slice(0, FEW * flurries).forEach(f => { f.y += dt * (.03 + f.r * .02) * (flurries > 1 ? 1.7 : 1); f.x += Math.sin(last / 1100 + f.s) * dt * .012; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } g.globalAlpha = .3 + f.r * .16; g.beginPath(); g.arc(f.x * W, f.y * HH, f.r, 0, 7); g.fill(); }); };
const frame = (now, dt) => {
  if (Math.abs(goal - time) > .0005) { time += (goal - time) * (touched ? Math.min(1, dt * 9) : Math.min(1, dt * 1.1)); setSky(); }
  // It drops in from above and kicks up the snow
  if (land < 1 && !still) { land = Math.min(1, land + dt / .95); if (land >= .62 && !hitSnow) { hitSnow = true; const y = HH - parseFloat(getComputedStyle(stage).getPropertyValue('--snowline')) + 6; for (let i = 0; i < 90; i++) { const a = -Math.PI * Math.random(), v = 120 + Math.random() * 460; puff.push({x: W / 2 + Math.cos(a) * 60 * Math.random(), y, vx: Math.cos(a) * v * 1.2, vy: Math.sin(a) * v, r: 1.5 + Math.random() * 5, a: 0}); } } } const air = land < .62 ? 1 - (land / .62) ** 2 : 0, hop = land < .62 ? 0 : Math.sin((land - .62) / .38 * Math.PI) * .085;
  // Once it's dark, the sign stutters on the way a real one does
  const night = smooth(.9, .985, time); if (night > .2 && now > flickAt) { const age = burst += dt; flick = age < 1.3 ? (Math.random() > .45 ? 1 : .18) : Math.random() > .985 ? .55 : 1; flickAt = now + (age < 1.3 ? 55 : 90); } if (night < .1) burst = 0;
  spin += ((still ? 0 : .22) - spin) * Math.min(1, dt * 3); rot += (spin + turnBy) * dt; turnBy *= Math.exp(-dt * 2.6);
  fruit?.draw({rot, scale: fit.S, x: 0, y: fit.y + air * 5 + hop, tilt: .07, lean: Math.sin(now / 1900) * .018 + air * .3 - hop * .7, slices: WHOLE, neon: night, glow: flick, open: 0, hot: -1, sun: light.dir, sunC: light.sun, sky: light.sky, rim: light.rim});
  if (!still) flurry(dt);
};
const loop = now => { const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (!seen || document.hidden) { running = false; return; }
  // On a slow machine, draw at a lower resolution. Resizing wipes the canvas, so it has to happen before the frame is drawn.
  if (dt > .032 && fruit && ratio > .6) { if (++slow > 40) { slow = 0; ratio *= .75; fruit.resize(W, HH, ratio); } } else slow = Math.max(0, slow - 1);
  frame(now, dt); if (still && Math.abs(goal - time) < .001) { running = false; return; } requestAnimationFrame(loop); };
const wake = () => { if (running || !seen) return; running = true; last = performance.now(); requestAnimationFrame(loop); };
addEventListener('resize', size); document.addEventListener('visibilitychange', wake); new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(hero); size();

/* ---- Taco Tuesday ---- */
{
  const box = $('#tuesday'), say = $('p[role]', box);
  const tick = () => { const d = tuesday(); box.classList.toggle('today', d === 0); if (!d) { say.textContent = 'It’s today. What are you doing on a website?'; return; } const left = d * 1440 - aspen().min, n = Math.floor(left / 1440), h = Math.floor(left % 1440 / 60); say.textContent = `Next one’s in ${n ? `${n} ${n === 1 ? 'day' : 'days'}` : ''}${n && h ? ' and ' : ''}${h || !n ? `${h} ${h === 1 ? 'hour' : 'hours'}` : ''}.`; }; tick(); setInterval(tick, 60000);
}

/* ---- What it's like outside, from the weather station at Aspen's airport (National Weather Service, free, no key) ---- */
{
  const box = $('#now'), [temp, word, link] = box.children, btn = $('button', box); let state = null, on = false;
// On a phone the weather sits with the opening hours. On a bigger screen it has its own corner.
const hello = $('.hello'), phone = matchMedia('(max-width:820px)'), seat = () => phone.matches ? $('.btns', hello).before(box) : hello.after(box); seat(); phone.addEventListener('change', seat);
// Where the sun is right now over Aspen, turned into a spot on the page's own clock
const sunTime = () => { const {min, date} = aspen(), day = (date - Date.UTC(date.getUTCFullYear(), 0, 0)) / 864e5, rad = Math.PI / 180, dec = -23.44 * Math.cos(2 * Math.PI * (day + 10) / 365) * rad, half = Math.acos(clamp(-Math.tan(39.19 * rad) * Math.tan(dec), -1, 1)) / rad * 4, B = 2 * Math.PI * (day - 81) / 364, eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B), dst = /GMT-6/.test(new Intl.DateTimeFormat('en-US', {timeZone: 'America/Denver', timeZoneName: 'shortOffset'}).format(new Date())) ? 60 : 0, noon = 727.3 - eot + dst, up = noon - half, down = noon + half, K = [[up - 45, 1], [up - 8, .06], [up + 60, .16], [noon, .36], [down - 75, .6], [down - 20, .74], [down + 8, .84], [down + 45, 1]]; if (min <= K[0][0] || min >= K[7][0]) return 1; let i = 0; while (min > K[i + 1][0]) i++; return mix(K[i][1], K[i + 1][1], (min - K[i][0]) / (K[i + 1][0] - K[i][0])); };
const morning = () => { const {day, min} = aspen(); return day > 0 && day < 6 && min >= 540 && min < 720; }, pick = (f, snow) => morning() ? ['Get the chilaquiles.', `${BASE}menu/#breakfast`] : snow || f < 25 ? ['Get the birriamen.', `${BASE}menu/#soups-salads`] : f < 45 ? ['Get the pozole.', `${BASE}menu/#soups-salads`] : f < 68 ? ['Taco weather.', `${BASE}tacos/`] : ['Margarita weather.', `${BASE}margaritas/`];
const show = p => { const c = p.temperature?.value; if (typeof c !== 'number') return; const f = Math.round(c * 9 / 5 + 32), text = `${p.textDescription ?? ''} ${(p.presentWeather ?? []).map(w => `${w.intensity ?? ''} ${w.weather ?? ''}`).join(' ')}`.toLowerCase(), snow = /snow|flurr|ice|sleet/.test(text), rain = /rain|shower|drizzle|thunder/.test(text), heavy = /heavy/.test(text), gray = snow || rain || /overcast|mostly cloudy|broken|fog/.test(text), what = snow ? 'and snowing' : rain ? 'and raining' : /fog|mist/.test(text) ? 'and foggy' : /overcast|mostly cloudy|broken/.test(text) ? 'and cloudy' : /partly|scattered|few/.test(text) ? 'with a few clouds' : sunTime() > .9 ? 'and clear' : 'and sunny', [a, href] = pick(f, snow); state = {snow: snow ? heavy ? 4 : 3 : f < 34 ? .5 : 0, gray}; temp.textContent = `${f}°`; word.textContent = `${what} in Aspen right now.`; link.textContent = a; link.href = href; box.hidden = false; };
btn.addEventListener('click', () => { on = !on; btn.setAttribute('aria-pressed', String(on)); btn.textContent = on ? 'Back to golden hour' : 'Show me outside'; stage.classList.toggle('out', on); if (on) { touched = true; goal = sunTime(); flurries = state.snow; stage.classList.toggle('gray', state.gray); } else { goal = .72; touched = false; flurries = 1; knob.firstElementChild.textContent = 'Drag the sun'; stage.classList.remove('gray'); } wake(); sound.note(on ? 7 : 4); });
const stop = new AbortController(); setTimeout(() => stop.abort(), 7000); fetch('https://api.weather.gov/stations/KASE/observations/latest', {signal: stop.signal, headers: {Accept: 'application/geo+json'}}).then(r => r.ok ? r.json() : null).then(j => { if (j?.properties) show(j.properties); }).catch(() => { /* No weather today. The rest of the page doesn't need it. */ });
}
ready();
