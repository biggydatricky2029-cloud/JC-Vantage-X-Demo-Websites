// Home: the pond, and a label that floats along with each boat
import {$, $$, phone, ready} from '../kit/kit.js';
import {pond} from './pond.js';
import {ART, market} from './scene.js';
const canvas = $('#pond'), tags = $$('.tag'); let P = null; try { P = pond(canvas, {art: ART, scene: market, tags, fish: phone() ? 4 : 7}); } catch (e) { console.warn(e.message); }
if (P) { for (const t of tags) for (const [k, on] of [['pointerenter', 1], ['focus', 1], ['pointerleave', 0], ['blur', 0]]) t.addEventListener(k, () => P.big(t.dataset.tag, on)); const wait = setInterval(() => { if (canvas.dataset.drawn) { clearInterval(wait); document.documentElement.dataset.afloat = ''; } }, 60); } else { canvas.remove(); $('.psst').remove(); }
ready();
