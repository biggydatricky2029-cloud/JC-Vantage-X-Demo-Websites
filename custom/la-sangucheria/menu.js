// The menu: three walls of posters, and a little black light that follows you around
import {$, ready, tabs} from '../kit/kit.js';
tabs($('.chips')); const m = $('.menu'); m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.setProperty('--x', `${e.clientX - r.left}px`); m.style.setProperty('--y', `${e.clientY - r.top}px`); }, {passive: true}); ready();
