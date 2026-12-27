// The arch, with Austin in it as it looks right now, and the pot in front
import {$, D, calm, stage, watch, ready} from '../kit/kit.js';
import {now, sun, paint, lamp} from './sky.js';
import {tajine} from './tajine.js';
const sky = $('.arch .sky'), btn = $('#lift'), dish = $('#dish'), t0 = performance.now(); let day = now(), up = sun(day.min, day).up;
const view = stage(sky, (c, w, h) => paint(c, w, h, day.min, day, calm ? 0 : (performance.now() - t0) / 1000), 1.5);
setInterval(() => { day = now(); up = sun(day.min, day).up; view.ask(); }, 30000);
// The water and the stars only need a few pictures a second
{ let wait = 0; watch(sky, (_, dt) => { wait += dt; if (wait > .066) { wait = 0; view.now(); } }); }
const pot = tajine($('.pot'), {texture: D.pot, light: () => lamp(up), changed: open => { btn.textContent = open ? 'Put it back' : 'Lift the lid'; btn.setAttribute('aria-expanded', open); dish.hidden = !open; }});
if (pot) btn.addEventListener('click', () => pot.lift(pot.open ? 0 : 1)); else { document.documentElement.dataset.flat = ''; btn.hidden = true; dish.hidden = false; }
ready();
