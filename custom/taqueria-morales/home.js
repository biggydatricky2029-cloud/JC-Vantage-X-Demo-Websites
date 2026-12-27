// Home: the tree moves in the wind, and the pointer is a gust. The lamps come on when it gets dark in Austin.
import {$, phone, ready} from '../kit/kit.js';
import {dusk} from './dusk.js';
import {tree} from './tree.js';
const hero = $('.hero'), canvas = $('#tree'), n = dusk(); hero.style.setProperty('--n', n.toFixed(2)); hero.classList.toggle('dark', n > .5);
try { const T = tree(canvas, {night: n, view: a => !phone() ? {x: .718, base: .165, tall: Math.max(4.45, 8.1 / a)} : {x: .515, base: .13, tall: Math.max(4.3, 4.75 / a)}}); if (T) hero.addEventListener('pointermove', T.wind, {passive: true}); else canvas.remove(); } catch (e) { console.warn(e.message); canvas.remove(); }
ready();
