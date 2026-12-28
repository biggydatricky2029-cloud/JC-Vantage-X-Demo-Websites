// The Don Juan: a pile of real egg, potato, bacon and cheese that grows for as long as you keep asking for more.
// Every helping is a new skin over the last one. A piece knows where on the pile it belongs, and falls there.
import {calm, clamp} from '../kit/kit.js';
import {PIECES} from './pieces.js';
const P = '/photos/juan-in-a-million/', {sin, cos, PI, max, min, abs, sqrt, floor, round} = Math, load = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = P + n; });
// How tall each helping makes it, compared with half the width of the pile, and what's in it
export const TALL = [.40, .62, .88, 1.2, 1.62, 2.15, 2.8, 3.6], MIX = [{pot: 7, egg: 3}, {egg: 7, pot: 2, che: 1}, {bac: 5, egg: 4, pot: 2, che: 1}, {che: 4, shr: 5, egg: 2, bac: 1, pot: 1}, {egg: 4, pot: 3, bac: 2, che: 2, shr: 3}];
const dice = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export async function pile(canvas, {place, landed = () => {}, seed = 7} = {}) {
  const c = canvas.getContext('2d'), layer = document.createElement('canvas'), l = layer.getContext('2d'), [food, plate] = await Promise.all([load('pieces.webp'), load('plate.webp')]), rnd = dice(seed);
  let W = 0, H = 0, d = 1, X = 0, Y = 0, R = 1, K = 1, items = [], n = 0, tall = 0, to = 0, on = false, seen = true, last = 0, shake = 0, due = null, cut = 1;
  // The pile's half width, from its foot (0) to its top (1)
  const wide = t => sqrt(max(0, 1 - t ** 1.7)) * (1 - .14 * t), near = p => p.z * .94 + p.y * .22, at = p => [X + p.x * R, Y - p.y * K * R * .95 + p.z * R * .3];
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; W = w; H = h; d = min(devicePixelRatio || 1, 2); for (const k of [canvas, layer]) { k.width = round(w * d); k.height = round(h * d); } ({x: X, y: Y, r: R, rise: K = 1} = place(w, h)); wake(); };
  const helping = quick => {
    const k = n++, h = TALL[min(k, TALL.length - 1)] + max(0, k - TALL.length + 1) * .9, mix = MIX[k < 4 ? k : 4], bag = Object.entries(mix).flatMap(([a, b]) => Array(b).fill(a)), many = round(34 + h * K * 54); to = h; const skin = [];
    for (let i = 0; i < many; i++) { const t = ((i + rnd() * .9) / many) ** 1.12, w = wide(t), a = (rnd() * 2 - 1) * PI * .56, r = w * (.96 + rnd() * .08), kind = bag[floor(rnd() * bag.length)], L = PIECES[kind], sp = L[floor(rnd() * L.length)], s = kind === 'shr' ? .92 : kind === 'che' ? .92 : kind === 'bac' ? 1.02 : .9; skin.push({x: sin(a) * r, z: cos(a) * r, y: max(.02, t * h * .985 + (rnd() - .5) * .07), sp, kind, s: s * (.86 + rnd() * .3), a: (rnd() - .5) * (kind === 'shr' ? 6 : 1.5), flip: rnd() < .5 ? -1 : 1, wait: quick ? 0 : t * .75 + rnd() * .5, v: 0, up: quick ? 0 : 1, sq: 0, k}); }
    // A crown, so the top isn't a point
    for (let i = 0; i < 7; i++) { const L = PIECES[i % 3 ? 'egg' : 'che'], a = i / 7 * PI * 2; skin.push({x: cos(a) * .16, z: sin(a) * .16, y: h * (.93 + rnd() * .05), sp: L[floor(rnd() * L.length)], kind: 'egg', s: .85, a: rnd() * 2 - 1, flip: 1, wait: quick ? 0 : .95 + rnd() * .3, v: 0, up: quick ? 0 : 1, sq: 0, k}); }
    items.push(...skin); due = {k, done: false};
  };
  const step = dt => {
    let busy = abs(shake) > .02; shake *= Math.exp(-dt * 9); const speed = 5200; for (const p of items) { if (p.up <= 0) { if (p.sq > .001) { p.sq *= Math.exp(-dt * 11); busy = true; } continue; } busy = true; if (p.wait > 0) { p.wait -= dt; continue; } if (!p.go) { p.go = true; const [, y] = at(p); p.drop = max(260, y + 120); } p.v += speed * dt; p.drop -= p.v * dt; if (p.drop <= 0) { p.up = 0; p.sq = .22; shake = min(1.2, shake + (p.kind === 'shr' ? .02 : .10)); } }
    if (due && !due.done && !items.some(p => p.k === due.k && p.up > 0)) { due.done = true; items = items.filter(p => p.k > due.k - 3); landed(n); } const goal = due && !due.done ? (() => { const S = items.filter(p => p.k === due.k), f = S.filter(p => p.up <= 0).length / S.length, was = due.k ? TALL[min(due.k - 1, TALL.length - 1)] : 0; return was + (to - was) * f; })() : to; if (abs(goal - tall) > .002) { tall += (goal - tall) * min(1, dt * 14); busy = true; } return busy;
  };
  const piece = (g, p) => { const [x, y0] = at(p), y = p.up > 0 ? y0 - p.drop : y0, k = p.s * R / 330, [sx, sy, sw, sh] = p.sp, q = p.sq; g.save(); g.translate(x, y); g.rotate(p.a + (p.up > 0 ? p.drop * .0016 * p.flip : 0)); g.scale(k * p.flip * (1 + q * .6), k * (1 - q)); g.drawImage(food, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh); g.restore(); };
  const draw = () => {
    const wob = shake * R * .006; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); c.imageSmoothingQuality = 'high'; const pw = R * 3.02, ph = pw * plate.height / plate.width; c.drawImage(plate, X - pw / 2, Y - ph * .468, pw, ph); if (!items.length) return;
    l.setTransform(d, 0, 0, d, 0, 0); l.globalCompositeOperation = 'source-over'; l.clearRect(0, 0, W, H); l.imageSmoothingQuality = 'high'; const top = tall * cut, rest = items.filter(p => p.up <= 0 && p.y <= top + .04 && !(p.gone >= 1));
    // What's underneath: only ever seen through the gaps
    if (top > .06) { l.fillStyle = '#7c4312'; l.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, y = tall * t; if (y > top) break; l.lineTo(X - wide(t) * R * .93, Y - y * K * R * .95); } for (let i = 40; i >= 0; i--) { const t = i / 40, y = tall * t; if (y > top) continue; l.lineTo(X + wide(t) * R * .93, Y - y * K * R * .95); } l.ellipse(X, Y, R * .93, R * .28, 0, 0, PI); l.fill(); }
    rest.sort((a, b) => near(a) - near(b)); for (const p of rest) piece(l, p);
    // Light from the upper left, shade on the right and at the foot
    l.globalCompositeOperation = 'source-atop'; const g = l.createLinearGradient(X - R, 0, X + R, 0); g.addColorStop(0, 'rgba(80,28,0,.14)'); g.addColorStop(.2, 'rgba(70,22,0,0)'); g.addColorStop(.62, 'rgba(70,22,0,.03)'); g.addColorStop(1, 'rgba(70,20,0,.38)'); l.fillStyle = g; l.fillRect(0, 0, W, H); const f = l.createLinearGradient(0, Y - R * .5, 0, Y + R * .3); f.addColorStop(0, 'rgba(60,18,0,0)'); f.addColorStop(1, 'rgba(70,22,0,.28)'); l.fillStyle = f; l.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha = .34 * min(1, top / .3); c.fillStyle = '#4a2005'; c.filter = 'none'; c.beginPath(); c.ellipse(X + R * .06, Y + R * .035, R * 1.1, R * .315, 0, 0, 7); c.fill(); c.restore(); c.drawImage(layer, 0, 0, layer.width, layer.height, wob * sin(last * .09), wob * cos(last * .11), W, H); for (const p of items) if (p.up > 0 && p.wait <= 0) piece(c, p);
  };
  const loop = t => { const dt = clamp((t - last) / 1000, .001, .04); last = t; if (!seen || document.hidden) { on = false; return; } let busy = step(dt / 2); busy = step(dt / 2) || busy; draw(); if (busy) requestAnimationFrame(loop); else on = false; }, wake = () => { if (on) return; on = true; last = performance.now(); requestAnimationFrame(loop); };
  new ResizeObserver(size).observe(canvas); new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(canvas); document.addEventListener('visibilitychange', wake); size();
  return {more: () => { helping(calm); if (calm) { tall = to; due.done = true; items = items.filter(p => p.k > n - 4); wake(); landed(n); } else wake(); }, set: k => { items = []; n = 0; tall = 0; cut = 1; for (let i = 0; i < k; i++) helping(true); tall = to; if (due) due.done = true; items = items.filter(p => p.k > n - 4); wake(); }, eat: f => { cut = clamp(1 - f); shake = calm ? 0 : .5; wake(); }, get helpings() { return n; }, get busy() { return !!due && !due.done; }, get top() { return Y - tall * cut * K * R * .95; }, get spot() { return {x: X, y: Y, r: R, tall}; }, get count() { return items.length; }, fit: size};
}
