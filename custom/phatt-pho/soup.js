// A bowl of broth you can stir. Chopsticks follow your pointer, and stir by themselves while you decide.
import {makeBroth} from './broth.js';
import {$, D, clamp, make, still, watch} from './kit.js';

const STICKS = '<svg class="sticks" viewBox="0 0 920 90" aria-hidden="true"><defs><linearGradient id="dip" x1="0" x2="1"><stop offset="0" stop-color="#b0682a" stop-opacity=".25"/><stop offset=".09" stop-color="#ff5fa8"/></linearGradient><linearGradient id="dip2" x1="0" x2="1"><stop offset="0" stop-color="#b0682a" stop-opacity=".25"/><stop offset=".09" stop-color="#2a1038"/></linearGradient></defs><g transform="rotate(-2.500 0 45)"><path d="M0 36 905 20q15 0 15 13t-15 13L0 42z" fill="url(#dip)"/><path d="M700 23.500l205-3.500q15 0 15 13t-15 13l-205-3z" fill="#2a1038"/><path d="M660 24.500h22v18h-22z" fill="#c8f135"/></g><g transform="rotate(3.500 0 45)"><path d="M10 48 905 46q15 0 15 13t-15 13L10 54z" fill="url(#dip2)"/><path d="M700 46.500l205-.5q15 0 15 13t-15 13l-205-5z" fill="#ff5fa8"/><path d="M660 47h22v20h-22z" fill="#c8f135"/></g></svg>';
export const bowl = (el, opts, words) => {
  const canvas = $('canvas', el); let b = null; try { b = makeBroth(canvas, opts); } catch (e) { console.warn(e.message); } if (!b) return null; if (!still) el.insertAdjacentHTML('beforeend', STICKS); const sticks = $('.sticks', el); let W = 1, H = 1, pad = 0, ratio = 1, lag = 0, n = 0, inside = false, aim = [.8, .3], tip = [1.2, -.2], idle = 1.4, t0 = -1, wake = () => {}, spun = 0;
  const size = () => { W = canvas.clientWidth; H = canvas.clientHeight; pad = canvas.offsetLeft; if (!W || !H) return; b.resize(W, H, ratio = n > 90 ? ratio : Math.min(devicePixelRatio || 1, W * H > 5e5 ? 1.35 : 1.8)); if (words) b.write(words(W, H), still ? 1 : 0); wake(); };
  const spot = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }, on = e => { inside = true; aim = spot(e); wake(); };
  wake = watch(el, (t, dt) => {
    if (t0 < 0) { t0 = t; b.letters.forEach((l, i) => setTimeout(() => { l.want = 1; }, 350 + i * 95)); }
    // Slow machines get fewer pixels
    n++; lag = lag * .9 + dt * .1; if ((n === 5 || n % (lag > .044 ? 8 : 45) === 0) && lag > .031 && ratio > .45) { ratio *= n === 5 && lag > .044 ? .5 : .8; b.resize(W, H, ratio); }
    if (!inside) { idle += dt * (.55 + .5 * Math.sin(t * .5)); aim = [.5 + Math.cos(idle) * .33, .5 + Math.sin(idle * 1.07) * .29]; } const was = tip, k = Math.min(1, dt * (inside ? 16 : 5)); tip = tip.map((v, i) => v + (aim[i] - v) * k); const vx = (tip[0] - was[0]) * W / H / dt, vy = (tip[1] - was[1]) / dt; if (n > 3 && !still) b.stir(tip[0], tip[1], vx * 1.1, vy * 1.1, .085, inside ? .42 : .2); spun += Math.hypot(vx, vy) * dt;
    b.step(Math.min(dt, .033)); b.draw(t, Math.min(dt, .033)); if (sticks) sticks.style.transform = `translate(${pad + tip[0] * W}px, ${pad + tip[1] * H}px) translateY(-50%) rotate(${-52 + (tip[0] - .5) * 34 + clamp(vx, -2, 2) * 3}deg)`; opts.each?.(t, spun);
  });
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(e); }); el.addEventListener('pointermove', on); el.addEventListener('pointerleave', () => { inside = false; }); el.addEventListener('pointercancel', () => { inside = false; }); el.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') inside = false; });
  // Slurp a letter and it goes skinny, then fills back out
  el.addEventListener('pointerdown', e => { on(e); const [x, y] = spot(e), l = b.letters[b.hit(x * W, y * H)]; b.ripple(x, y, 1.1); if (l) { l.want = .03; setTimeout(() => { l.want = 1; }, 420); } });
  new ResizeObserver(size).observe(canvas); size(); return {b, wake};
};
// Without 3D there is a picture of the soup, and the name is plain text on top
export const picture = el => { $('canvas', el).replaceWith(make('img', {class: 'still', src: `${D.photos}${el.classList.contains('big') ? 'soup' : 'combo'}.webp`, alt: ''})); el.classList.add('flat'); };
