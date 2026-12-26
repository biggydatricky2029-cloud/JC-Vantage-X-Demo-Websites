// The bar: a brass rule through the years, and a glass for reading the top shelf.
import {$, $$, data, fader, loupe, ready} from './kit.js';
const all = data('years'), past = fader($('.past')), pour = fader($('.pour')), range = $('.rule input'), box = $('.tell');
const set = (i, now) => { const d = all[i]; past(d.a, d.cap, now); pour(d.b, 'Served: ' + d.ask, now); $('.cap').textContent = d.cap; $('.yr').textContent = d.y; $('.fact').textContent = d.fact; $('h2', box).textContent = d.ask; $('.why').textContent = d.why; range.value = i; range.setAttribute('aria-valuetext', d.y); $$('.rule button').forEach((b, k) => b.toggleAttribute('aria-current', k === i)); if (!now) for (const el of box.children) el.animate?.([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}], {duration: 420, easing: 'ease-out'}); };
range.addEventListener('input', () => set(+range.value)); $$('.rule button').forEach(b => b.addEventListener('click', () => set(+b.dataset.i))); set(0, true);
all.forEach(d => { for (const u of [d.a, d.b]) new Image().src = u; });
const shelf = $('.glassy'), glass = loupe(shelf, {zoom: 2.1, fill: i => { i.style.background = 'url(/photos/public-house/backbar.webp) 50% 46%/cover'; }}); const start = () => glass.put(.2, .8); start(); addEventListener('load', start); ready();
