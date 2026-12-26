// The breakfast slice of the menu: an egg cracks over the summit and the sun comes up. Poke the yolk and it runs down the mountain.
import {makeEgg} from './egg.js';
import {sound} from './sound.js';
import {$, $$, P, D, still, clamp, make, setWant, watch, sized, attempt, nextBreakfast} from './kit.js';

export function breakfast() {
  /* ---- The egg ---- */
  {
    const scene = $('.scene'), canvas = $('canvas', scene), btn = $('#poke'), egg = attempt(() => makeEgg(canvas)), fit = egg && sized(canvas, egg), small = () => innerWidth < 821; let phase = still ? 'on' : 'wait', fall = still ? 0 : .8, vf = 0, spread = still ? 1 : 0, vs = 0, sq = 0, vq = 0, run = 0, broken = false, grow = 1, wob = [0, 0], vw = [0, 0], pull = [0, 0], day = still ? 1 : 0;
    if (!egg) { canvas.replaceWith(make('img', {class: 'egg-still', src: `${P}sunrise.webp`, alt: ''})); btn.hidden = true; } if (!egg || still) scene.classList.add('up');
    const place = () => { const W = canvas.clientWidth, H = canvas.clientHeight; return small() ? {x: W * .72, base: H * .1, unit: Math.min(H * .72, W * .78)} : {x: W * .8, base: H * .06, unit: Math.min(H * .9, W * .4)}; }, say = () => { btn.textContent = broken ? 'Crack another one' : 'Poke the yolk'; };
    const state = () => ({...place(), wob, fall, spread, sq, run, grow, day});
    const draw = (t, dt) => {
      if (!egg || !fit(dt)) return; const spring = (x, v, to, k, c) => { v += ((to - x) * k - v * c) * dt; return [x + v * dt, v]; };
      if (phase === 'fall') { vf += 4.4 * dt; fall -= vf * dt; if (fall <= 0) { fall = 0; phase = 'on'; vq = 4.2; vs = 2; scene.classList.add('up'); sound.plop(); } }
      if (phase === 'clear') { grow = Math.max(0, grow - dt * 3.4); spread = Math.max(0, spread - dt * 3.4); if (!grow) { run = 0; broken = false; grow = 1; fall = .62; vf = 0; vs = 0; phase = 'fall'; say(); } }
      if (phase === 'on') { [spread, vs] = spring(spread, vs, 1, 70, 8.5); if (broken) run = Math.min(1, run + dt * (.62 - run * .4)); day = Math.min(1, day + dt * 1.5); } [sq, vq] = spring(sq, vq, 0, 230, 7); sq = clamp(sq, -.3, .34); for (const i of [0, 1]) [wob[i], vw[i]] = spring(wob[i], vw[i], pull[i], 120, 6);
      egg.draw({...state(), sq: sq + (still ? 0 : Math.sin(t * 2.1) * .012)}, still ? 3 : t);
    };
    const wake = egg ? watch(canvas, draw) : () => {}; addEventListener('resize', wake); if (egg && !still) new IntersectionObserver((es, me) => { if (!es.some(e => e.isIntersecting)) return; me.disconnect(); setTimeout(() => { phase = 'fall'; wake(); }, 250); }, {threshold: .34}).observe(scene);
    const poke = (dx = 0) => { if (!egg || phase === 'fall' || phase === 'wait' || phase === 'clear') return; if (broken) { sound.note(3); if (still) { broken = false; run = 0; } else { phase = 'clear'; } say(); wake(); return; } broken = true; if (still) run = 1; vq = 3.4; vw = [clamp(dx, -1, 1) * -.5, -.35]; sound.plop(); navigator.vibrate?.(25); say(); wake(); };
    btn.addEventListener('click', () => poke()); say();
    // How far the pointer is from the yolk, in yolk widths
    const near = e => { const c = canvas.getBoundingClientRect(), [x, y, r] = egg.heart(state()); return [(e.clientX - c.left - x) / r, (e.clientY - c.top - y) / r]; };
    if (egg) { const sec = $('#breakfast'); sec.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button,label,input')) return; const [x, y] = near(e); if (Math.hypot(x, y) < 1.25) poke(x); }); sec.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const [x, y] = near(e), d = Math.hypot(x, y); scene.parentElement.style.cursor = d < 1.15 && phase === 'on' ? 'pointer' : ''; pull = d < 3.4 && phase === 'on' ? [x * .012 * (3.4 - d), -y * .008 * (3.4 - d)] : [0, 0]; }); sec.addEventListener('pointerleave', () => { pull = [0, 0]; }); }
  }

  /* ---- Is it on right now? Weekdays, 9 until noon. ---- */
  {
    const p = $('#morning'), NAME = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const tick = () => { const [i, d, on] = nextBreakfast(); p.classList.toggle('on', on); p.textContent = on ? 'On right now, until noon.' : !i ? 'Starts at 9 AM today.' : i === 1 ? 'Back tomorrow at 9 AM.' : `Back ${NAME[d]} at 9 AM.`; }; tick(); setInterval(tick, 60000);
  }

  /* ---- Two dishes you get to choose in. Green chilaquiles get their own photo. ---- */
  $$('.pick1').forEach(box => { const key = box.dataset.key, form = $('form', box), want = $('.plus', box), img = $('img', box), red = img.src, set = () => { const v = form.elements[key].value, n = key === 'meat' ? `Breakfast burrito with ${v}` : `Chilaquiles ${v}`; want.dataset.want = n; want.setAttribute('aria-label', `I want this: ${n}`); if (key === 'salsa') { img.src = v === 'verdes' ? D.greens : red; box.classList.toggle('green1', v === 'verdes'); } setWant(n); }; form.addEventListener('change', () => { sound.note(3 + [...form.elements[key]].findIndex(x => x.checked) * 2); set(); }); form.addEventListener('submit', e => e.preventDefault()); set(); });
}
