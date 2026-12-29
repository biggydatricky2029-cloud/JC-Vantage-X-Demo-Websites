// Gliding over a development. Its artwork is stood up in 3D by house.js, and the camera drifts over it until someone takes the stick.
import {$, clamp, calm, phone} from '../kit/kit.js';
import {house} from '../kit/walk/house.js';
export const fly = async box => {
  const key = box.dataset.fly, sky = $('.sky', box), old = $('canvas', sky), canvas = old.cloneNode(); old.replaceWith(canvas); sky.classList.remove('up');
  let h = null; try { const H = await (await fetch(`/custom/pine-and-paul/homes/${key}.json`)).json(); if (box.dataset.fly !== key || !canvas.isConnected) return null; h = house(canvas, H, {photo: (p, big) => `/photos/pine-and-paul/fly/${p}${big ? '' : '-s'}.webp`, calm, small: phone()}); } catch (e) { console.warn(e); }
  if (!h) { box.dataset.still = ''; return null; }
  canvas.style.touchAction = 'pan-y'; h.jump(0); h.skip(1.3); const S = h.S, z = h.cams[0].z; S.keep = true; S.eye = z; let ox = 0, oy = 0, tx = 0, ty = 0, t = 0, last = 0, seen = true, on = true, grab = null, hands = 0;
  h.ongrab = (x, y) => { grab = [x, y, tx, ty]; hands = performance.now() + 6000; return grab; }; h.ondrag = (g, x, y) => { tx = clamp(g[2] - (x - g[0]) / canvas.clientWidth * .9, -.34, .34); ty = clamp(g[3] - (y - g[1]) / canvas.clientHeight * .9, -.55, .04); hands = performance.now() + 6000; canvas.dataset.flown = ''; }; h.ontap = () => true;
  canvas.addEventListener('keydown', e => { const d = {ArrowLeft: [-.06, 0], ArrowRight: [.06, 0], ArrowUp: [0, -.09], ArrowDown: [0, .09]}[e.key]; if (!d) return; e.preventDefault(); e.stopImmediatePropagation(); tx = clamp(tx + d[0], -.34, .34); ty = clamp(ty + d[1], -.55, .04); hands = performance.now() + 6000; canvas.dataset.flown = ''; }, true);
  const eye = new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = performance.now(); requestAnimationFrame(go); } }, {rootMargin: '80px'}); eye.observe(canvas);
  const go = n => { if (!on || !seen || document.hidden) return; const dt = Math.min(.05, (n - last) / 1000 || .016); last = n; const auto = !calm && n > hands; if (auto) { t += dt; tx += (.24 * Math.sin(t * .19) - tx) * (1 - Math.exp(-dt * .7)); ty += (-.26 * (1 - Math.cos(t * .15)) - ty) * (1 - Math.exp(-dt * .7)); } const k = 1 - Math.exp(-dt * 5); ox += (tx - ox) * k; oy += (ty - oy) * k; S.lens = S.fov; S.x = ox * z; S.y = oy * z; S.z = S.eye = z * (1 - oy * .1); S.yaw = -ox * 11; S.pitch = oy * 2.2; canvas.dataset.at = `${ox.toFixed(3)} ${oy.toFixed(3)}`; h.wake(); requestAnimationFrame(go); };
  const wait = setInterval(() => { const c = h.cams[0]; if (c.big !== 2 || !c.back) return; clearInterval(wait); S.lens = S.fov; sky.classList.add('up'); box.dataset.flying = key; last = performance.now(); requestAnimationFrame(go); }, 80); document.addEventListener('visibilitychange', () => { if (!document.hidden && on) { last = performance.now(); requestAnimationFrame(go); } });
  return {h, stop: () => { on = false; clearInterval(wait); eye.disconnect(); h.free(); }};
};
// Start one when it's close to being on screen
export const flyLater = box => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fly(box); } }, {rootMargin: '300px'}); io.observe(box); };
