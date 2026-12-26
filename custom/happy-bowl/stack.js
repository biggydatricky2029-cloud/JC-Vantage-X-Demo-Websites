// Stack the bowls: one tap drops one dish onto the tower. When one misses it goes for a swim, and whatever is still standing is dinner.
import {SEE} from '../gl.js';
import {priceOf, soldOut} from '../desk/apply.js';
import {$, BASE, D, clamp, make, mix, now, ready, small, still, watch} from './kit.js';
import {STEP, TILT, flatTower, makeTower} from './tower.js';
import {water} from './water.js';

const box = $('#pile'), canvas = $('.bowls3d', box), tap = $('.drop', box), tall = $('.tall', box), coming = $('.coming', box), said = $('[role=status]', box), tally = $('.tally', box), enough = $('.enough', box), pond = $('.water', box), canal = water(pond), cosT = Math.cos(TILT);
// How high the next bowl hangs, how far off it can land, how close counts as perfect, gravity, and where the water is. All in bowl units.
const HANG = 1.5, LIMIT = .98, NEAR = .12, G = 27, WATER = -.18;
let T = null; try { T = makeTower(canvas); } catch (e) { console.warn(e.message); } T ??= flatTower(canvas, `${D.photos}bowl.webp`);
let tower = [], hold = null, loose = null, mode = 'play', phase = 0, deck = [], view = {x: 0, y: 3, k: .4}, nudges = [], ratio = 0, slow = 0, best = 0, clock = 0; const KEY = 'happy-bowl-best'; try { best = +localStorage.getItem(KEY) || 0; } catch { /* private window */ }

/* ---- What's in the bowls: main dishes, shuffled, with whatever the owner's desk says they cost ---- */
const next = () => { if (!deck.length) deck = D.pool.filter(([n]) => !soldOut(n)).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); const [name, was] = deck.pop(), price = +priceOf(name, was); T.warm(name); return {name, price, x: 0, y: 0, rz: 0, ry: (Math.random() - .5) * .3, sq: 0, vs: 0, look: [0, 0], open: .42, blinkAt: 1 + Math.random() * 3, love: 0, wow: 0}; }, money = v => `$${v.toFixed(2)}`;
const hang = () => { hold = next(); hold.v = 0; mode = 'play'; $('b', coming).textContent = hold.name; $('span', coming).textContent = money(hold.price); coming.hidden = false; };
const start = () => { deck = []; tower = [{...next(), x: 0, y: 0}]; loose = null; nudges = []; phase = -1.2; box.classList.remove('done'); tally.hidden = true; count(); hang(); wake(); };
const count = () => { const n = tower.length; tall.textContent = n; enough.hidden = n < 2 || mode === 'over'; if (!still) tall.animate([{scale: 1.25}, {scale: 1}], {duration: 380, easing: 'cubic-bezier(.3,1.8,.5,1)'}); };

/* ---- A little porcelain clink, if they want one ---- */
let loud = false, audio = null; const NOTES = [0, 2, 4, 7, 9]; $('.loud', box).addEventListener('click', e => { loud = !loud; e.currentTarget.setAttribute('aria-pressed', String(loud)); if (loud) { audio ??= new AudioContext(); audio.resume(); clink(1); } });
const clink = (n, good) => { if (!loud) return; const t = audio.currentTime, i = (n - 1) % 15, f = 523 * 2 ** ((NOTES[i % 5] + 12 * Math.floor(i / 5)) / 12); for (const [m, v, d] of [[1, .22, .5], [2.74, .1, .28], [5.36, .05, .14], ...(good ? [[1.5, .14, .7], [2, .12, .9]] : [])]) { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d); } };
const plop = () => { if (!loud) return; const t = audio.currentTime, n = audio.sampleRate * .5 | 0, b = audio.createBuffer(1, n, audio.sampleRate), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = audio.createBufferSource(), q = audio.createBiquadFilter(), g = audio.createGain(); s.buffer = b; q.type = 'lowpass'; q.frequency.setValueAtTime(1500, t); q.frequency.exponentialRampToValueAtTime(240, t + .4); g.gain.value = .5; s.connect(q).connect(g).connect(audio.destination); s.start(t); };

/* ---- The tower leans a little more the higher and messier it gets ---- */
const sway = (i, t) => { const n = tower.length; if (still || n < 2) return 0; const mess = tower.reduce((a, b, j) => j ? a + Math.abs(b.x - tower[j - 1].x) : 0, 0); return Math.sin(t * 1.5) * Math.min(.62, .004 * n * n + .009 * mess * n) * (i / (n - 1)) ** 1.7 * (mode === 'over' ? .45 : 1); };
const drop = () => { if (mode !== 'play') return; if (still) hold.x = tower.at(-1).x; mode = 'drop'; hold.v = 0; wake(); };
const petals = (x, y) => { if (still) return; const [px, py] = T.spot(view, x, y), {width, height} = box.getBoundingClientRect(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + Math.random() * .5, r = 90 + Math.random() * 90, el = make('i', {class: 'petal', 'aria-hidden': 'true', style: `left:${width / 2 + px}px;top:${height / 2 + py}px`}); box.append(el); el.animate([{transform: `translate(-50%,-50%) rotate(${a}rad) scale(.3)`, opacity: 1}, {transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r * .5 + 60}px)) rotate(${a + 2.4}rad) scale(1)`, opacity: 0}], {duration: 950 + Math.random() * 350, easing: 'cubic-bezier(.1,.7,.4,1)'}).finished.then(() => el.remove(), () => el.remove()); } };
const land = t => {
  const n = tower.length, top = tower[n - 1], dx = hold.x - top.x - sway(n - 1, t), off = Math.abs(dx); if (off > LIMIT) { loose = {...hold, y: n * STEP, vx: Math.sign(dx) * 2.3, vy: 3, vr: -Math.sign(dx) * 3.4, spill: 0, wet: 0}; hold = null; mode = 'fall'; coming.hidden = true; enough.hidden = true; tower.forEach(b => { b.wow = t + 2.4; }); return; }
  const good = off < NEAR, b = {...hold, x: top.x + (good ? 0 : dx), y: n * STEP, rz: good ? 0 : -dx * .1, vs: -2.6, wow: t + .35}; tower.push(b); for (let j = 0; j < Math.min(n, 8); j++) nudges.push([t + j * .032, n - 1 - j, -3.4 * .74 ** j]); if (good) { b.love = top.love = t + 1.3; petals(b.x + sway(n - 1, t), b.y + .1); } clink(n + 1, good); hang(); count(); said.textContent = `${good ? 'Perfect. ' : ''}${n + 1} bowls. ${b.name} is on. Next is ${hold.name}.`;
};
// The bowl that missed hits the canal, spills, and floats off
const swim = t => { loose.wet = t; plop(); const [x] = T.spot(view, loose.x, 0); canal.splash(pond.clientWidth / 2 + x, 16, 1.6); setTimeout(() => canal.splash(pond.clientWidth / 2 + x, 16, .9), 260); setTimeout(finish, still ? 0 : 650); };

/* ---- How it all fits on the screen, while stacking and at the end ---- */
const aim = () => {
  const W = canvas.clientWidth, H = canvas.clientHeight, n = tower.length; if (mode !== 'over') { const k = small() ? .345 : .4, V = SEE / k / cosT, low = V * (small() ? .2 : .27), top = (loose ? Math.max(loose.y, 0) : n * STEP + HANG) + 1.3; return {k, x: loose && !loose.wet ? mix(tower.at(-1).x, 0, .5) : tower.at(-1).x * .85, y: Math.max(low, top - V * .29)}; }
  const pw = tally.offsetWidth, ph = tally.offsetHeight, z = small() ? {l: 0, r: W, t: 74, b: H - ph - 34} : {l: 0, r: W - pw - W * .06, t: 96, b: H * .83}, k = clamp((z.b - z.t) * SEE / H / ((n * STEP + .5) * cosT), .05, small() ? .3 : .4), mid = tower.reduce((a, b) => a + b.x, 0) / n; return {k, x: mid - ((z.l + z.r) / 2 - W / 2) * SEE / H / k, y: (z.b - H / 2) * SEE / H / k / cosT};
};
let base0 = 0; const place = () => { const [bx, by] = T.spot(view, 0, 0), u = view.k * canvas.clientHeight / SEE; base0 ||= by; const s = box.style; s.setProperty('--base', `${by.toFixed(1)}px`); s.setProperty('--bx', `${bx.toFixed(1)}px`); s.setProperty('--u', `${u.toFixed(2)}px`); s.setProperty('--far', `${(base0 * .15 + by * .85 - 10).toFixed(1)}px`); const rise = clamp((view.y - 4.5) / 15) * (mode === 'over' ? .5 : 1); s.setProperty('--rise', rise.toFixed(3)); box.classList.toggle('night', rise > .42); };

const draw = (_, dt) => {
  const t = clock += dt, W = canvas.clientWidth, H = canvas.clientHeight; if (!W) return; if (!ratio) ratio = Math.min(devicePixelRatio || 1, W * H > 7e5 ? 1.5 : 2); if (dt > .034 && ratio > .55) { if (++slow > 30) { slow = 0; ratio *= .78; T.size[0] = 0; } } else slow = Math.max(0, slow - 1); if (T.size[0] !== W || T.size[1] !== H) { T.resize(W, H, ratio); base0 = 0; }
  const n = tower.length, top = tower[n - 1];
  if (mode === 'play') { phase += dt * Math.min(3.5, 1.65 + n * .12); const wide = Math.min(small() ? 2.1 : 2.7, W / 2 / (view.k * H / SEE)); hold.x = still ? top.x : view.x + Math.sin(phase) * wide; hold.rz = still ? 0 : -Math.cos(phase) * .13; hold.y = n * STEP + HANG + Math.sin(phase * 2) * .05; }
  if (mode === 'drop') { hold.v += G * dt; hold.y -= hold.v * dt; hold.rz *= Math.exp(-dt * 9); if (still || hold.y <= n * STEP) land(t); }
  if (loose) { if (!loose.wet) { loose.vy -= 15 * dt; loose.x += loose.vx * dt; loose.y += loose.vy * dt; loose.rz += loose.vr * dt; if (Math.abs(loose.rz) > .8) loose.spill = Math.min(1, loose.spill + dt * 1.1); const u = view.k * H / SEE, shore = Math.min(2.75, W / 2 / u - .6); if (Math.abs(loose.x) > shore && loose.y > 1) loose.vx *= Math.exp(-dt * 6); if (loose.y < WATER || still) { loose.y = WATER; loose.spill = 1; swim(t); } } else { const a = t - loose.wet; loose.y = WATER + Math.exp(-a * 1.6) * -.5 * Math.cos(a * 6) + Math.sin(t * 1.9) * .05; loose.rz = mix(loose.rz % 6.283, Math.abs(loose.rz % 6.283) > 3.1416 ? Math.sign(loose.rz) * 6.283 : Math.sin(t * 1.4) * .09, Math.min(1, dt * 4)); loose.x += Math.sign(loose.vx) * .16 * dt; } }
  nudges = nudges.filter(([at, i, v]) => { if (t < at) return true; if (tower[i]) tower[i].vs += v; return false; });
  const g = aim(), q = still ? 1 : 1 - Math.exp(-dt * (mode === 'over' ? 2.6 : 4.2)); view = {x: mix(view.x, g.x, q), y: mix(view.y, g.y, q), k: mix(view.k, g.k, q)}; place();
  const eye = loose ?? hold, all = [...tower]; if (hold) all.push(hold); if (loose) all.push(loose);
  canvas.dataset.drawn = 1; T.draw(view, all.map((b, i) => {
    const own = i < n, x = b.x + (own ? sway(i, t) : 0); if (own || b === hold) { b.vs += (-170 * b.sq - 11 * b.vs) * dt; b.sq = clamp(b.sq + b.vs * dt, -.16, .16); }
    if (t > b.blinkAt) b.blinkAt = t + 1.8 + Math.random() * 3.4; const shut = b.blinkAt - t > 0 && t - (b.last ?? -9) < .12; if (b.blinkAt !== b.seen) { b.seen = b.blinkAt; b.last = t; }
    const to = eye && eye !== b ? [clamp((eye.x - x) / 2.4, -1, 1), clamp((eye.y - b.y) / 2.4, -1, 1)] : mode === 'over' ? [Math.sin(t * .6 + i) * .5, 0] : [0, -.7]; b.look = b.look.map((v, j) => mix(v, to[j], Math.min(1, dt * 8))); b.open = mix(b.open, t < b.wow ? 1 : b === loose ? (b.wet ? .8 : 1) : .42, Math.min(1, dt * 10)); const over = own && tower[i + 1], strain = over && Math.abs(over.x - b.x) > .62 && mode !== 'over';
    return {...b, x, rz: b.rz + (own && n > 1 ? -sway(i, t) * .05 : 0), sy: 1 + b.sq, under: !!over, face: {open: b.open, look: b.look, love: t < b.love ? 1 : 0, squint: strain || (b === loose && !b.wet) ? 1 : 0, blink: shut ? 1 : 0}};
  }), t);
  if (T.spot(view, 0, 0)[1] < H * .62) canal.draw(still ? 1 : t, dt, null);
};
const wake = watch(box, draw); addEventListener('resize', wake);

/* ---- Dinner is served ---- */
const SAY = n => n === 1 ? 'Dinner for one. Nothing wrong with that.' : n < 4 ? 'Short tower. Good dinner.' : n < 7 ? 'Now that’s a table.' : n < 11 ? 'Somebody’s good at this.' : n < 16 ? 'Are you looking for a job?' : 'We don’t have a table this tall.';
const finish = () => {
  if (mode === 'over') return; mode = 'over'; hold = null; coming.hidden = true; enough.hidden = true; const n = tower.length, sum = tower.reduce((a, b) => a + b.price, 0), rec = n > best && n > 1; if (rec) { best = n; try { localStorage.setItem(KEY, n); } catch { /* private window */ } }
  $('h2', tally).textContent = n === 1 ? 'one bowl' : `${n} bowls high`; $('.how', tally).textContent = SAY(n); $('.top', tally).textContent = rec ? 'Your best yet.' : best > 1 ? `Your best is ${best}.` : ''; $('ul', tally).replaceChildren(...tower.map(b => make('li', {}, make('span', {}, b.name), make('b', {}, money(b.price))))); $('.sum b', tally).textContent = money(sum); const go = $('.btn', tally); go.href = `${BASE}book/?size=${n}&want=${encodeURIComponent(tower.map(b => b.name).join(', '))}`; go.textContent = n === 1 ? 'Book it for one' : `Book it for ${n}`; box.classList.add('done'); tally.hidden = false; said.textContent = `${n === 1 ? 'One bowl' : `${n} bowls`}. ${money(sum)} of dinner.`; tally.focus({preventScroll: true}); wake();
};
const go = () => { if (mode === 'play') { box.classList.add('going'); drop(); } };
// A finger that turns out to be scrolling gets its bowl back
tap.addEventListener('pointerdown', e => { if (!e.button) go(); }); tap.addEventListener('pointercancel', () => { if (mode === 'drop') mode = 'play'; }); tap.addEventListener('click', e => { if (!e.detail) go(); }); enough.addEventListener('click', finish); $('#more', tally).addEventListener('click', () => { start(); tap.focus({preventScroll: true}); });

/* ---- A picture to brag with ---- */
$('#brag', tally).addEventListener('click', () => {
  const W = 1200, H = 1500, c = make('canvas', {width: W, height: H}), g = c.getContext('2d'), n = tower.length, sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#a9c0ff'); sky.addColorStop(.7, '#f7faff'); g.fillStyle = sky; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.fillStyle = '#ffffffb3'; g.font = '400 900px Pattaya, cursive'; g.fillText(n, W / 2, 1010);
  const k = clamp(1010 * SEE / H / ((n * STEP + .6) * cosT), .05, .46), mid = tower.reduce((a, b) => a + b.x, 0) / n, v = {k, x: mid, y: (1190 - H / 2) * SEE / H / k / cosT}, [w0, h0] = T.size; T.resize(W, H, 1); T.draw(v, tower.map((b, i) => ({...b, under: i < n - 1, sy: 1, face: {open: .9, look: [0, 0], love: i === n - 1 ? 1 : 0}})), clock); const u = k * H / SEE, [bx, by] = T.spot(v, 0, 0), hull = new Path2D('M3 5Q12 42 42 67 47 72 56 72H144Q153 72 158 67 188 42 197 2 180 24 150 27H50Q18 25 3 5z'); g.drawImage(canvas, 0, 0, W, H); T.resize(w0, h0, ratio); wake();
  const bw = Math.max(u * 4.6, 230), bh = bw * .33; g.save(); g.translate(W / 2 + bx - bw / 2, H / 2 + by - bh * .44); g.scale(bw / 200, bh / 76); g.fillStyle = '#f7faff'; g.fill(hull); g.restore(); g.save(); g.translate(W / 2 + bx - bw / 2, H / 2 + by - bh * .44); const s = new Path2D(); s.addPath(hull, new DOMMatrix([bw / 200, 0, 0, bh / 76, 0, 0])); g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = '#16318f'; g.stroke(s); g.restore(); const sea = H / 2 + by + bh * .3; g.fillStyle = '#c3d3ff'; g.fillRect(0, sea, W, H - sea); g.strokeStyle = '#3f66dc'; g.lineCap = 'round'; for (let r = 0; r < 3; r++) for (let x = -40 + (r % 2) * 70; x < W; x += 140) { const y = sea + 14 + r * r * 3 + r * 13; g.lineWidth = 3 + r * .6; g.globalAlpha = .55; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 18, y - 9, x + 36, y); g.quadraticCurveTo(x + 54, y + 8, x + 72, y - 1); g.stroke(); } g.globalAlpha = 1;
  g.fillStyle = '#16318f'; g.font = '400 92px Pattaya, cursive'; g.fillText(n === 1 ? 'one happy bowl' : `${n} happy bowls`, W / 2, 1400); g.font = "600 34px Anuphan, sans-serif"; g.fillText('Bangkok Happy Bowl, Aspen', W / 2, 1454);
  c.toBlob(b => { const a = make('a', {href: URL.createObjectURL(b), download: 'happy-bowls.png'}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
});
start(); window.pile = {get high() { return tower.length; }, get mode() { return mode; }, get names() { return tower.map(b => b.name); }, get top() { const n = tower.length; return tower[n - 1].x + sway(n - 1, clock); }, get next() { return hold?.name; }, get view() { return view; }, spot: (x, y) => T.spot(view, x, y), aim(x) { if (mode === 'play') { hold.x = x; drop(); } }}; ready();
