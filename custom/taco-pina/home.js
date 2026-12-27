// The top of the home page: a pineapple standing on the bar, and a dimmer. Turn the lights down and its leaves glow, like the neon on the wall.
import {makePineapple, SLICES} from './pineapple.js';
import {$, still, clamp, mix, smooth, drag, aspen, ready, store, BASE} from './kit.js';

// Links from when this was one long page still land in the right place
const OLD = {menu: 'menu/', maker: 'tacos/', visit: 'visit/', reviews: 'reviews/'}, was = location.hash.slice(1); if (OLD[was]) location.replace(BASE + OLD[was]); else if (/^(breakfast|starters|soups-salads|tostadas-tacos|quesadillas-burritos|plates|sandwiches|margaritas|sweets-kids)$/.test(was)) location.replace(`${BASE}menu/#${was}`);

const hero = $('#hero'), stand = $('.stand'), canvas = $('.fruit'), knob = $('.dimmer input'), hello = $('.hello'), WHOLE = Array.from({length: SLICES}, () => [0, 0, 0, 0]);
// Down after dark in Aspen, up during the day, unless you've touched it
const {min, date} = aspen(), month = date.getUTCMonth(), dusk = [1025, 1060, 1155, 1190, 1220, 1240, 1235, 1200, 1150, 1100, 1010, 1000][month], saved = store.get('lights', sessionStorage), start = saved ?? (min > dusk + 20 || min < 380 ? 12 : 100);
let light = 1 - start / 100, goal = light, rot = .5, spin = 0, by = 0, last = 0, seen = false, on = false, prev = 0, fit = {S: 1, y: 0}, ratio = 1, slow = 0, flick = 1, next = 0, warm = 0; knob.value = start;
const words = v => v > 85 ? 'Up' : v > 45 ? 'Low' : v > 15 ? 'Lower' : 'Down', set = () => { hero.style.setProperty('--dim', light.toFixed(3)); hero.classList.toggle('dark', light > .5); };
knob.setAttribute('aria-valuetext', words(start)); knob.addEventListener('input', () => { goal = 1 - knob.value / 100; knob.setAttribute('aria-valuetext', words(+knob.value)); store.set('lights', +knob.value, sessionStorage); wake(); });

/* ---- The pineapple ---- */
let fruit = null; try { fruit = makePineapple(canvas); } catch { fruit = null; } const flat = () => { fruit = null; $('.flat').removeAttribute('hidden'); canvas.hidden = true; }; if (!fruit) flat();
// If the browser drops the 3D drawing, fall back to the flat one
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); flat(); });
drag(canvas, (e, first) => { if (first) { last = e.clientX; by = 0; return; } const d = (e.clientX - last) / 170; last = e.clientX; rot += d; by = d * 36; wake(); });
// It stands on the marble and fills the space it has. Everything on the wall behind lines up with its leaves.
const size = () => {
  const W = stand.clientWidth, H = stand.clientHeight, small = innerWidth < 821; if (small) hero.style.setProperty('--h', `${hello.offsetHeight + parseFloat(getComputedStyle(hero).getPropertyValue('--front')) * 0}px`); if (!W || !H) return;
  const unit = H / 4.82, S = Math.min((small ? 4.5 : 4.36) / 3.02, W * .62 / (1.5 * unit)), foot = -2.41 + .95 * S + .02; fit = {S, y: foot}; const h = hero.clientHeight, base = stand.offsetTop + H; hero.style.setProperty('--fw', `${1.44 * S * unit}px`); hero.style.setProperty('--py', `${(base - 2.35 * S * unit) / h * 100}%`);
  ratio = Math.min(devicePixelRatio || 1, W * H > 500000 ? 1.5 : 2); fruit?.resize(W, H, ratio); set(); wake();
};
const DAY = {sun: [1.22, 1.14, 1], sky: [.44, .47, .53], rim: [.34, .38, .46]}, DARK = {sun: [.2, .24, .36], sky: [.12, .15, .27], rim: [.3, .42, .7]}, at = k => DAY[k].map((v, i) => mix(v, DARK[k][i], light));
const frame = (t, dt) => {
  if (Math.abs(goal - light) > .001) { light += (goal - light) * Math.min(1, dt * 7); set(); } else if (light !== goal) { light = goal; set(); }
  // Neon catches a moment after the room goes dark, with a stutter
  const night = smooth(.42, .8, light); if (night > .05) { warm += dt; if (t > next) { flick = still || warm > 1.1 ? 1 : Math.random() > .42 ? 1 : .2; next = t + 60; } } else { warm = 0; flick = 1; } hero.style.setProperty('--flick', (night * flick).toFixed(2));
  spin += ((still ? 0 : .16) - spin) * Math.min(1, dt * 3); rot += (spin + by) * dt; by *= Math.exp(-dt * 2.6);
  fruit?.draw({rot, scale: fit.S, x: 0, y: fit.y, tilt: .05, lean: 0, slices: WHOLE, neon: night, glow: flick, open: 0, hot: -1, sun: [-.72, .62, .62], sunC: at('sun'), sky: at('sky'), rim: at('rim')});
};
const loop = t => { const dt = Math.min(.05, (t - prev) / 1000 || .016); prev = t; if (!seen || document.hidden) { on = false; return; } if (dt > .032 && fruit && ratio > .6) { if (++slow > 40) { slow = 0; ratio *= .75; fruit.resize(stand.clientWidth, stand.clientHeight, ratio); } } else slow = Math.max(0, slow - 1); frame(t, dt); if (still && Math.abs(goal - light) < .001) { on = false; return; } requestAnimationFrame(loop); };
const wake = () => { if (on || !seen) return; on = true; prev = performance.now(); requestAnimationFrame(loop); };
addEventListener('resize', size); document.addEventListener('visibilitychange', wake); new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(hero); size(); document.fonts.ready.then(size);

/* ---- Taco Tuesday ---- */
{ const say = $('.tue-n'), box = $('#tuesday'), tick = () => { const n = aspen(), d = (2 - n.day + 7) % 7, left = d === 0 && n.min >= 1260 ? 7 : d; box.classList.toggle('today', !left); say.textContent = left ? left === 1 ? 'Tomorrow.' : `Next: ${new Date(n.date.getTime() + left * 864e5).toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC'})}.` : 'Today, until 9 PM.'; }; tick(); setInterval(tick, 60000); }
ready();
