// The house: the bank and the bar share one picture, and the 1893 map has a building to find.
import {$, loupe, ready} from './kit.js';
/* Both photos look down the same long counter, so they're scaled to meet at the point where it disappears. */
{ const w = $('.wipe'), r = $('input', w), then = $('.then', w), old = $('img', then), now = $('.now', w), set = () => w.style.setProperty('--cut', r.value + '%');
  const fit = () => { const W = w.clientWidth, H = w.clientHeight, wide = W / H > 1.7, place = (img, iw, ih, vx, vy, k) => { const s = Math.max(k * W, H / ih); img.style.cssText = `width:${iw * s}px;height:${ih * s}px;left:${W * .5 - vx * iw * s}px;top:${Math.min(0, Math.max(H - ih * s, H * .45 - vy * ih * s))}px`; };
    if (wide) { place(old, 1480, 851, .709, .454, .00055); place(now, 2200, 1545, .418, .31, .00047); r.min = 8; r.max = 72; } else { for (const [i, p] of [[old, '18% 50%'], [now, '74% 40%']]) i.style.cssText = `width:100%;height:100%;left:0;top:0;object-fit:cover;object-position:${p}`; r.min = 4; r.max = 96; } set(); };
  r.addEventListener('input', set); addEventListener('resize', fit); addEventListener('load', fit); fit();
  // Let a mouse or finger drag anywhere on the picture
  let on = false; const go = e => { const b = w.getBoundingClientRect(); r.value = (e.clientX - b.left) / b.width * 100; set(); }; w.addEventListener('pointerdown', e => { on = true; w.setPointerCapture(e.pointerId); go(e); }); w.addEventListener('pointermove', e => on && go(e)); for (const n of ['pointerup', 'pointercancel']) w.addEventListener(n, () => { on = false; }); }
{ const chart = $('.chart'), HERE = [.6349, .4594], said = $('.found'); let t = 0, won = false, tiles = [];
  const glass = loupe(chart, {zoom: innerWidth < 900 ? 8 : 4.6, fill: i => { for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const im = new Image(); im.alt = ''; im.dataset.src = `/photos/public-house/map/${r}${c}.webp`; im.style.cssText = `left:${c * 25}%;top:${r * 100 / 3}%;width:25.05%;height:33.4%`; tiles.push([im, c, r]); i.append(im); } }, seen: (x, y) => { if (!chart.dataset.near) return; for (const [im, c, r] of tiles) if (!im.src && Math.abs(x * 4 - c - .5) < 1 && Math.abs(y * 3 - r - .5) < 1) im.src = im.dataset.src; clearTimeout(t); if (Math.hypot(x - HERE[0], (y - HERE[1]) * .69) < .02) t = setTimeout(() => { if (won) return; won = true; chart.dataset.won = ''; said.textContent = 'There we are, on the corner of Hyman and Mill. The bar is just inside.'; }, 260); }});
  new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); chart.dataset.near = '1'; glass.put(.3, .62); } }, {rootMargin: '300px'}).observe(chart);
  $('#showme').addEventListener('click', () => { chart.dataset.near = '1'; glass.glide(...HERE); }); }
ready();
