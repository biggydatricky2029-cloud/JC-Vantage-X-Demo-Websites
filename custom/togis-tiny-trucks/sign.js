// Find us: an arrow sign to spin, and the tube man, who's only up when the lot is open
import {$, D, calm, clamp, filled, form, mapButton, openNow, reachable, ready} from '../kit/kit.js';
import {all, garage, move, play, turnY, world} from './world.js';
import {BLUE, GRAY, INK, MATTE, PAINT, RUBBER, STEEL, WHITE, mesh} from './shapes.js';
import {BACK, SIGN, cell, sheet, write} from './ink.js';
import {tubeMan} from './tube.js';
const {PI, abs, min, max, sin, cos, round, tan, random} = Math, canvas = $('#sign'), TURN = PI * 2;
mapButton($('#map'), '6708 Burnet Rd, Austin, TX 78757');
form($('#hello'), [['name', filled, 'Who’s asking?'], ['reach', reachable, 'We need a phone number or an email to answer you.'], ['note', filled, 'Tell us what you’re after. Anything helps.']], v => [`Thanks, ${v.name}.`, 'This is a demo, so your note didn’t go anywhere.']);
await Promise.race([Promise.all([document.fonts.load('40px "Yusei Magic"', 'HELLO'), document.fonts.load('40px "Dela Gothic One"', 'TINY TRUCKS TOGIS’')]).catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
const w = world(canvas, {ink: write(sheet(), ['HELLO'], 'TINY TRUCKS')});
if (!w) { document.documentElement.classList.add('flat'); ready(); } else {
  const G = garage(w), board = mesh(), outline = k => [[-4.7, -1.2], [1.9, -1.2], [1.9, -2.5], [5, 0], [1.9, 2.5], [1.9, 1.2], [-4.7, 1.2]].map(([x, y]) => [(x - .15) * k + .15, y * k]);
  board.slab(outline(1), -.15, .15, {c: BLUE, b: .06, m: PAINT}).slab(outline(.91), -.24, .24, {c: WHITE, b: .06, m: PAINT}); for (const s of [1, -1]) board.sheet((u, v) => [s > 0 ? 3.25 - u * 7.35 : -4.1 + u * 7.35, -.78 + v * 1.56, s * .25], [0, 0, s], {uv: true, m: INK + .5});
  const post = mesh().bar([[0, 0, 0], [0, 6.5, 0]], .13, STEEL, PAINT, 12); post.lathe([[1.15, 0, GRAY, RUBBER], [1.15, .22, GRAY, RUBBER], [.95, .34, GRAY, RUBBER], [0, .34, GRAY, RUBBER]], [0, 0, 0], 'y', 30);
  const fan = mesh().box(0, .55, 0, 2.6, 1.1, 2.4, GRAY, RUBBER, .12); fan.lathe([[1, 1.1, STEEL, MATTE], [.92, 1.32, STEEL, MATTE], [.86, 1.32, STEEL, MATTE]], [0, 0, 0], 'y', 20);
  const B = w.model(board), P = w.model(post), F = w.model(fan), man = tubeMan(12), M = w.model(man, true), open = () => openNow(D.times).on;
  let a = calm ? 0 : -9, v = 0, hold = null, t = 0, up = open() ? 1 : 0, air = up, still = false;
  const wake = play(canvas, w, dt => {
    // Left alone, it slows down and points at the address
    t += dt; if (!hold) { const near = a - round(a / TURN) * TURN, slow = abs(v) < 7; v += (-sin(near) * (slow ? 26 : 0) - v * (slow ? 2.4 : .8)) * dt; a += v * dt; if (calm && !v) a = 0; } air += (up - air) * min(1, dt * 1.6); still = !hold && abs(v) < .004 && abs(sin(a / 2)) < .004;
    const W = canvas.clientWidth, H = canvas.clientHeight, small = W < 821, asp = W / H, fov = .3, wide = small ? 15.5 : 25, lean = clamp(v * -.05, -.12, .12), c = small ? {x: -1.6, z: -9, a: .5} : {x: -6.6, z: -6.5, a: .42}, f = small ? [4.6, -6.4] : [6.8, -5.4];
    w.see({at: small ? [.4, 4.3, 0] : [-.6, 4.4, 0], yaw: small ? 0 : .12, pitch: .16, far: max(wide / (2 * tan(fov / 2) * asp), 14.4 / (2 * tan(fov / 2))), fov});
    const tilt = new Float32Array([cos(lean), sin(lean), 0, 0, -sin(lean), cos(lean), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); M.set(man.update(calm ? 1.2 : t, .02 + air * .98, small ? -.1 : 0));
    w.draw([...G.parts(c, {cell: cell(0), back: BACK}), {shape: P, at: move(0, 0, 0), low: 0}, {shape: B, at: all(move(0, 6.5, 0), tilt, turnY(-a)), back: SIGN, low: 0}, {shape: F, at: move(f[0], 0, f[1]), low: 0}, {shape: M, at: all(move(f[0], 1.2, f[1]), turnY(-.1)), low: 0}], [c, {x: 0, z: 0, a: 0, body: [.8, .8]}, {x: f[0], z: f[1], a: 0, body: [1.3, 1.2]}], 20);
    return !calm || !still || hold || abs(up - air) > .01;
  });
  canvas.addEventListener('pointerdown', e => { hold = {x: e.clientX, a, at: performance.now(), px: e.clientX, v: 0, far: 0}; canvas.setPointerCapture(e.pointerId); wake(); });
  canvas.addEventListener('pointermove', e => { if (!hold) return; const now = performance.now(), dt = max(.004, (now - hold.at) / 1000), k = 7 / canvas.clientWidth; hold.far = max(hold.far, abs(e.clientX - hold.x)); hold.v = hold.v * .6 + (e.clientX - hold.px) * k / dt * .4; hold.px = e.clientX; hold.at = now; a = hold.a + (e.clientX - hold.x) * k; wake(); });
  const release = e => { if (!hold) return; v = hold.far < 6 && e.type === 'pointerup' ? v + 13 : performance.now() - hold.at > 90 ? 0 : clamp(hold.v, -24, 24); hold = null; wake(); }; ['pointerup', 'pointercancel'].forEach(n => canvas.addEventListener(n, release));
  $('#spin').addEventListener('click', () => { canvas.scrollIntoView({block: 'nearest', behavior: calm ? 'auto' : 'smooth'}); if (calm) return; v += 14 + random() * 6; wake(); });
  setInterval(() => { up = open() ? 1 : 0; if (abs(up - air) > .01) wake(); }, 20000); new ResizeObserver(wake).observe(canvas); window.sign = {get a() { return a; }, get v() { return v; }, get air() { return air; }, get still() { return still; }, world: w}; ready();
}
