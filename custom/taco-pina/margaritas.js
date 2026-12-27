// The bar: stir the real photo of the frozen margarita. The stirring itself is in stir.js.
import {makeStir} from './stir.js';
import {$, P, drag, ready} from './kit.js';
const glass = $('.glass'), fresh = $('#unstir'), stir = makeStir($('canvas', glass), `${P}swirl.webp`, n => { fresh.hidden = n < .4; });
if (!stir) $('#stir').hidden = true; else { let a = null; const at = e => { const r = $('canvas', glass).getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; }; drag(glass, (e, first) => { const q = at(e); if (!first && a) stir.push(a, q); a = q; }, () => { a = null; }); $('#stir').addEventListener('click', () => stir.whirl()); fresh.addEventListener('click', () => stir.reset()); }
ready();
