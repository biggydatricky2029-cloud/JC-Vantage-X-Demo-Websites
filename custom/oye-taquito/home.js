// Hold it down and the letters shout. Every dot on the wall feels it, and the taquitos come running.
import {$, $$, calm, clamp, mix, ready, stage} from '../kit/kit.js';
import {CAP, fit, letter, wide} from './voice.js';
const box = $('#shout'), cv = $('#stage'), hold = $('#hold'), mic = $('#mic'), tally = $('#tally'), G = 2600, MOST = 22;
let W = 0, H = 0, dots = [], rows = [], level = 0, goal = 0, peak = 0, t = 0, last = 0, on = false, seen = true, ear = null, held = false, came = 0, ate = 0, near = null, ringAt = 0, nudged = false;
const lv = [0, 0, 0, 0, 0], rings = [], T = [], crumbs = [], pics = Array.from({length: 6}, (_, i) => { const m = new Image(); m.src = `/photos/oye-taquito/mini-${i + 1}.webp`; return m; }), ROWS = [['¡', 'O', 'Y', 'E', '!']], TALL = [['¡', 'O'], ['Y', 'E', '!']];

/* ---- Where everything goes ---- */
const lay = (w, h) => {
  if (w === W && h === H) return; const was = W; W = w; H = h; const tall = w < h * 1.5, set = tall ? TALL : ROWS, gap = tall ? h * .045 : 0, top = h * (tall ? .05 : .07), bottom = h * (tall ? .80 : .86), rh = (bottom - top - gap * (set.length - 1)) / set.length; let i = 0;
  rows = set.map((L, r) => { const k = rh / CAP; const [most, heavy] = fit(L, w * .93 / k); return {L, at: L.map(() => i++), k, y: top + rh * (r + 1) + gap * r, most, heavy}; });
  const s = clamp(w / 52, 17, 27); dots = []; for (let r = 0, y = s / 2; y < h + s; y += s * .866, r++) for (let x = r % 2 ? 0 : s / 2; x < w + s; x += s) dots.push([x, y, s * (.05 + .235 * (y / h) ** 1.7), Math.hypot(x - w / 2, y - h * .45), s]);
  if (was) T.forEach(q => { q.x = clamp(q.x * w / was, q.r, w - q.r); q.r = size(); q.cv = null; q.y = Math.min(q.y, h - q.r); }); if (calm) rest();
};
const size = () => clamp(W * .046, 33, 64);

/* ---- Taquitos ---- */
const spawn = n => { const r = size(), room = MOST - T.length; n = Math.min(n, room); for (let i = 0; i < n; i++) { const left = (i + came) % 2 === 0, far = r * 2 + Math.floor(i / 2) * r * 2.5 + Math.random() * r; T.push({x: left ? -far : W + far, y: H - r - Math.random() * r * .6, vx: (left ? 1 : -1) * (W * .42 + Math.random() * W * .34), vy: -Math.random() * 380, a: Math.random() * 6, r, k: (came + i) % 6, in: false, bites: [], hit: 0}); } came += n; if (n) say(); else if (!room) tally.textContent = 'That’s every taquito we’ve got. Eat a few.'; };
const say = () => { tally.textContent = ate ? `You ate ${ate}. ${T.length ? 'Go on, there’s more.' : 'Shout for more.'}` : `${came} ${came === 1 ? 'taquito' : 'taquitos'} came running. Tap one to eat it.`; };
// With motion turned down, they just stand in line
const rest = () => { const r = size(); T.forEach((q, i) => { q.r = r; q.x = W / 2 + (i - (T.length - 1) / 2) * Math.min(r * 2.05, (W - r * 2) / Math.max(1, T.length - 1)); q.y = H - r; q.a = 0; }); };
const step = dt => {
  for (const q of T) { q.vy += G * dt; q.x += q.vx * dt; q.y += q.vy * dt; const floor = H - q.r; if (q.y > floor) { q.y = floor; q.vy = q.vy > 90 ? -q.vy * .38 : 0; q.vx *= Math.exp(-dt * 1.15); if (Math.abs(q.vx) < 5) q.vx = 0; } q.a += q.vx * dt / q.r; if (!q.in) { const way = q.x < W / 2 ? 1 : -1; q.vx += way * 520 * dt; if (q.y > floor - 2 && q.vx * way < 60) { q.vy = -560 - Math.random() * 420; q.vx = way * (190 + Math.random() * 170); } /* somebody's in the way, so jump */ if (q.x > q.r && q.x < W - q.r) q.in = true; } if (q.in) { if (q.x < q.r) { q.x = q.r; q.vx = Math.abs(q.vx) * .5; } if (q.x > W - q.r) { q.x = W - q.r; q.vx = -Math.abs(q.vx) * .5; } } }
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const a = T[i], b = T[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, o = a.r + b.r - d; if (o > 0) { const nx = dx / d, ny = dy / d, v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; a.x -= nx * o / 2; a.y -= ny * o / 2; b.x += nx * o / 2; b.y += ny * o / 2; if (v < 0) { const p = v * .66; a.vx += nx * p; a.vy += ny * p; b.vx -= nx * p; b.vy -= ny * p; } } }
  for (const c of crumbs) { c.vy += G * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.t -= dt; } while (crumbs[0]?.t < 0) crumbs.shift();
};
// A taquito somebody has bitten is drawn once, then reused
const bitten = q => { const d = Math.min(2, devicePixelRatio || 1), s = Math.ceil(q.r * 2.56 * d), c = q.cv = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = s; x.drawImage(pics[q.k], 0, 0, s, s); x.globalCompositeOperation = 'destination-out'; for (const [a, z] of q.bites) for (let i = -1; i < 2; i++) { x.beginPath(); x.arc(s / 2 + Math.cos(a + i * .42) * q.r * d * (z - Math.abs(i) * .03), s / 2 + Math.sin(a + i * .42) * q.r * d * (z - Math.abs(i) * .03), q.r * d * .36, 0, 7); x.fill(); } return c; };
const bite = (q, x, y) => { q.bites.push([Math.atan2(y - q.y, x - q.x) - q.a, .98]); q.cv = null; q.vy -= 210; for (let i = 0; i < 9; i++) crumbs.push({x, y, vx: (Math.random() - .5) * 420, vy: -Math.random() * 420, s: 1.5 + Math.random() * 3.5, c: ['#f0d391', '#7b4a2f', '#fff8ea', '#4f9b3a'][i % 4], t: .9}); if (q.bites.length > 2) { T.splice(T.indexOf(q), 1); ate++; say(); if (calm) rest(); } };

/* ---- Drawing ---- */
const paint = (c, w, h) => {
  lay(w, h); c.fillStyle = '#d3125c'; c.beginPath(); for (const [x, y, r] of dots) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } c.fill();
  if (rings.length) { c.fillStyle = '#ffe23d'; c.beginPath(); for (const [x, y, r, d, s] of dots) { let k = 0; for (const g of rings) { const u = (d - g.r) / g.w; if (u > -2.4 && u < 2.4) k += g.p * Math.exp(-u * u); } if (k > .06) { const q = r + s * .66 * Math.min(1, k); c.moveTo(x + q, y); c.arc(x, y, q, 0, 7); } } c.fill(); }
  c.fillStyle = '#1c0511'; const shake = calm ? 0 : Math.max(0, level - .62) * 13;
  for (const {L, at, k, y, most, heavy} of rows) { const A = at.map(i => lv[i]), g = A.map(a => a ** .85 * heavy), U = L.map((ch, i) => wide(ch, A[i] * most, g[i]) * k); let x = (w - U.reduce((a, b) => a + b, 0)) / 2; c.beginPath(); L.forEach((ch, i) => { letter(c, ch, x + (Math.random() - .5) * shake, y + (ch === '¡' ? -294 * k : 0) + (Math.random() - .5) * shake, k, A[i] * most, g[i]); x += U[i]; }); c.fill(); }
  for (const q of T) { const p = pics[q.k]; if (!p.complete || !p.naturalWidth) continue; const s = q.r * 2.56; c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.drawImage(q.bites.length ? q.cv ?? bitten(q) : p, -s / 2, -s / 2, s, s); c.restore(); }
  for (const {x, y, s, c: k} of crumbs) { c.fillStyle = k; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); }
};
const view = stage(cv, paint);
const hear = () => { ear.an.getFloatTimeDomainData(ear.buf); let s = 0; for (const v of ear.buf) s += v * v; const r = Math.sqrt(s / ear.buf.length); ear.floor = Math.min(ear.floor * 1.002 + .00002, Math.max(.002, r)); return clamp((r - ear.floor * 1.7 - .006) / .13) ** .6; };
const tick = now => {
  if (!on) return; const dt = clamp((now - last) / 1000, .001, .05); last = now; t += dt; goal = held ? 1 : ear ? hear() : intro(t); const rise = goal > level ? 9 : 5; level = mix(level, goal, 1 - Math.exp(-dt * rise)); if (level > peak) peak = level;
  // Each letter is as loud as the shout, or as close as the pointer is
  let i = 0; for (const {L, k, y, most, heavy} of rows) { let x = 0; const U = L.map((ch, j) => wide(ch, lv[i + j] * most, lv[i + j] * heavy) * k), all = U.reduce((a, b) => a + b, 0); L.forEach((_, j) => { const cx = (W - all) / 2 + x + U[j] / 2, cy = y - CAP * k / 2, close = near ? .62 * Math.exp(-(((near[0] - cx) / (W * .13)) ** 2) - ((near[1] - cy) / (H * .5)) ** 2) : 0, aim = Math.max(level, close, .1 + .055 * Math.sin(t * 1.5 - i * .9)); lv[i] = mix(lv[i], aim, 1 - Math.exp(-dt * 11)); x += U[j]; i++; }); }
  if (level > .34 && t > ringAt) { ringAt = t + .17; rings.push({r: 0, p: clamp((level - .2) * 1.3), w: W * .05 + 16, hit: new Set()}); } for (const g of rings) { g.r += dt * (W * .55 + 560); g.p *= Math.exp(-dt * .9); for (const q of T) if (!g.hit.has(q) && Math.hypot(q.x - W / 2, q.y - H * .45) < g.r) { g.hit.add(q); q.vy -= g.p * (330 + Math.random() * 330); q.vx += Math.sign(q.x - W / 2) * g.p * 70 + (Math.random() - .5) * 200; } } while (rings[0] && rings[0].r > Math.hypot(W, H)) rings.shift();
  if (peak > .4 && level < peak * .45) { spawn(Math.max(1, Math.round(peak * 5))); peak = 0; if (nudged) box.dataset.used = ''; } if (level < .06) peak = 0; for (let n = 0; n < 2; n++) step(dt / 2); hold.style.setProperty('--l', level.toFixed(3)); view.now(); if (seen && !document.hidden) requestAnimationFrame(tick); else on = false;
};
const wake = () => { if (calm) { view.ask(); return; } if (on || !seen || document.hidden) return; on = true; last = performance.now(); requestAnimationFrame(tick); };
// It says it once by itself, so everybody knows what the button does
const intro = s => !nudged && s > .7 && s < 1.25 ? .82 : 0;
if (calm) { lv.fill(.7); spawn(6); rest(); say(); }

/* ---- Hold it, or say it ---- */
const loud = v => { if (v === held) return; held = v; nudged = true; hold.toggleAttribute('data-on', v); if (calm) { lv.fill(v ? 1 : .7); if (!v) { spawn(3); rest(); } view.ask(); } else wake(); };
hold.addEventListener('pointerdown', e => { if (e.button) return; hold.setPointerCapture?.(e.pointerId); loud(true); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) hold.addEventListener(n, () => loud(false)); hold.addEventListener('contextmenu', e => e.preventDefault());
hold.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); loud(true); } }); hold.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') loud(false); });
// A tap that was over too soon to see still counts. So does a click from a screen reader.
let down = 0; hold.addEventListener('pointerdown', () => { down = performance.now(); }); hold.addEventListener('click', e => { if (!e.detail || !calm && performance.now() - down < 260) { loud(true); setTimeout(() => loud(false), 340); } });
const spot = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { near = spot(e); cv.style.cursor = T.some(q => Math.hypot(q.x - near[0], q.y - near[1]) < q.r) ? 'pointer' : ''; } }); cv.addEventListener('pointerleave', () => { near = null; });
cv.addEventListener('click', e => { const [x, y] = spot(e), q = T.findLast ? T.findLast(q => Math.hypot(q.x - x, q.y - y) < q.r * 1.1) : [...T].reverse().find(q => Math.hypot(q.x - x, q.y - y) < q.r * 1.1); if (q) { bite(q, x, y); view.ask(); } else { loud(true); setTimeout(() => loud(false), 420); } });
const quiet = () => { ear?.st.getTracks().forEach(k => k.stop()); ear?.ac.close(); ear = null; mic.setAttribute('aria-pressed', 'false'); mic.lastElementChild.textContent = 'Use your voice'; };
if (navigator.mediaDevices?.getUserMedia && !calm) { mic.hidden = false; mic.addEventListener('click', async () => { if (ear) { quiet(); say(); return; } nudged = true; const ac = new (window.AudioContext ?? window.webkitAudioContext)(); try { const st = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}}), an = ac.createAnalyser(); an.fftSize = 1024; ac.createMediaStreamSource(st).connect(an); ac.resume(); ear = {st, ac, an, buf: new Float32Array(1024), floor: .01}; mic.setAttribute('aria-pressed', 'true'); mic.lastElementChild.textContent = 'Stop listening'; tally.textContent = 'We’re listening. Go on, say it: ¡Oye!'; wake(); } catch { ac.close(); tally.textContent = 'We can’t hear you from here. Hold the button instead.'; } }); addEventListener('pagehide', quiet); }
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen && ear) quiet(); wake(); }).observe(box); document.addEventListener('visibilitychange', wake);

/* ---- The five tacos: whichever one is closest gets the loudest ---- */
const names = $$('.five li'); let ask = 0; const swell = () => { ask = 0; const mid = innerHeight * .56; for (const li of names) { const r = li.getBoundingClientRect(), d = (r.top + r.height / 2 - mid) / (innerHeight * .24); li.style.setProperty('--l', li.matches(':hover,:focus-within') ? 1 : names.some(n => n.matches(':hover')) ? .06 : clamp(Math.exp(-d * d), .06).toFixed(3)); } }, later = () => { ask ||= requestAnimationFrame(swell); };
addEventListener('scroll', later, {passive: true}); addEventListener('resize', later); names.forEach(n => ['pointerenter', 'pointerleave', 'focusin', 'focusout'].forEach(k => n.addEventListener(k, later))); swell();
window.oye = {T, lv, get level() { return level; }, get came() { return came; }, get ate() { return ate; }, get rings() { return rings.length; }}; ready();
