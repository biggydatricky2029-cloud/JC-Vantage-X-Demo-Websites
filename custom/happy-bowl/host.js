// The bowl that lives on every page. It watches your pointer, giggles when you poke it, spins when you drag it, and makes a face about whatever is in it.
import {makeBowl} from './bowl.js';
import {$, D, clamp, make, mix, now, small, still, watch} from './kit.js';

// mood(dish) says how it feels: {hot: 0 to 1, love, open, sleepy}
export const host = (nest, {mood = () => ({}), onpoke} = {}) => {
  const canvas = $('canvas', nest), btn = $('.poke', nest); let bowl = null; try { bowl = makeBowl(canvas); } catch (e) { console.warn(e.message); bowl = null; } if (!bowl) canvas.replaceWith(make('img', {src: `${D.photos}bowl.webp`, alt: ''}));
  let W = 0, H = 0, ratio = 0, slow = 0, dish = null, turn = 0, spin = 0, held = false, squash = 0, vs = 0, joy = 0, giggle = 0, blinkAt = 2, blink = 0, aim = [0, 0], look = [0, 0], glance = 0; const face = {open: .4, squint: 0, love: 0, heat: 0};
  const draw = (t, dt) => {
    if (!bowl) return; const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; if (!ratio) ratio = Math.min(devicePixelRatio || 1, w * h > 7e5 ? 1.4 : 2); if (dt > .034 && ratio > .6) { if (++slow > 40) { slow = 0; ratio *= .78; W = 0; } } else slow = Math.max(0, slow - 1); if (w !== W || h !== H) { W = w; H = h; bowl.resize(W, H, ratio); }
    if (!held) { spin *= Math.exp(-dt * 2); turn += spin * dt; if (Math.abs(spin) < .6) turn += (Math.round(turn / 6.2832) * 6.2832 - turn) * Math.min(1, dt * 2.2); } vs += (-150 * squash - 9 * vs) * dt; squash = clamp(squash + vs * dt, -.2, .2); joy = Math.max(0, joy - dt); giggle = Math.max(0, giggle - dt);
    if (t > blinkAt) { blink = 1; blinkAt = t + (Math.random() < .2 ? .24 : 2.4 + Math.random() * 3); } blink = Math.max(0, blink - dt * 7); if (t > glance) { glance = t + 1.6 + Math.random() * 2.5; if (small()) aim = [Math.random() * 1.6 - .8, Math.random() * .8 - .4]; } look = look.map((v, i) => mix(v, aim[i], Math.min(1, dt * 6)));
    const m = mood(dish), hot = m.hot ?? 0, near = (k, v, q = 5) => { face[k] = still ? v : mix(face[k], v, Math.min(1, dt * q)); }; near('heat', hot, 3); near('open', giggle ? 1 : joy > 0 ? .95 : hot > .85 ? 1 : m.open ?? .42); face.squint = face.heat > .84 ? 1 : 0; face.love = m.love ? 1 : 0; face.blink = giggle > .1 || m.sleepy ? 1 : blink > .5 ? 1 : 0; face.look = look;
    const unit = H / 4.596, k = nest.clientWidth / unit / 3.12, cx = nest.clientWidth / 2 - canvas.offsetLeft, cy = nest.clientHeight / 2 - canvas.offsetTop, bob = still ? 0 : 1, shake = face.heat > .84 ? Math.sin(t * 44) * .012 : 0;
    bowl.draw({x: (cx - W / 2) / unit + shake, y: (H / 2 - cy) / unit - .74 * k + Math.sin(t * 1.4) * .025 * bob, s: k, sy: 1.14 + squash, rx: .4 + Math.sin(t * 1.1) * .02 * bob - look[1] * .04, ry: turn + look[0] * .16, rz: Math.sin(t * .9) * .03 * bob + (giggle ? Math.sin(t * 26) * .05 * giggle : 0), face, settled: still}, t);
  };
  const wake = bowl ? watch(nest, draw) : () => {}; addEventListener('resize', wake);
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = nest.getBoundingClientRect(); aim = [clamp((e.clientX - r.left - r.width / 2) / (innerWidth * .4), -1, 1), clamp((r.top + r.height / 2 - e.clientY) / (innerHeight * .4), -1, 1)]; wake(); }, {passive: true});
  // Poke it and it giggles. Drag it and it spins.
  btn.addEventListener('pointerdown', e => { if (e.button) return; const x0 = e.clientX; let last = x0, moved = false; const go = q => { const dx = q.clientX - last; last = q.clientX; if (Math.abs(q.clientX - x0) > 6) { if (!moved) { moved = held = true; try { btn.setPointerCapture(e.pointerId); } catch { /* The pointer is already gone. */ } } turn += dx * .012; spin = clamp(dx * .7, -9, 9); wake(); } }, up = () => { btn.removeEventListener('pointermove', go); held = false; btn.dataset.moved = moved ? 1 : ''; }; btn.addEventListener('pointermove', go); ['pointerup', 'pointercancel'].forEach(k => btn.addEventListener(k, up, {once: true})); });
  btn.addEventListener('click', () => { if (btn.dataset.moved) { btn.dataset.moved = ''; return; } giggle = .75; vs += 4.5; onpoke?.(); wake(); });
  return {
    wake, jump(v = 4) { vs += v; wake(); }, get dish() { return dish; },
    // Serve a dish. An empty name means someone finished everything.
    serve(name) { if (name === dish) return; const first = dish === null; dish = name; const t = now(); if (name) bowl?.serve(name, t, first || still); else bowl?.clear(t); if (!first) { vs += 3; joy = 1.3; setTimeout(() => { vs -= 3.4; wake(); }, 430); } wake(); }
  };
};
