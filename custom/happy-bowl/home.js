// The home page: the bowl floats on the canal and changes its mind about dinner every few seconds
import {host} from './host.js';
import {water} from './water.js';
import {$, BASE, clamp, now, ready, still, watch} from './kit.js';

// Links from when this was one long page still land in the right place
const OLD = {menu: 'menu/', lunch: 'menu/#lunch', spice: 'hot/', sweets: 'sweets/', story: 'story/', table: 'book/', wishes: 'wishes/', visit: 'visit/'}, was = location.hash.slice(1); if (OLD[was]) location.replace(BASE + OLD[was]); else if (was.startsWith('m-')) location.replace(`${BASE}menu/#${was.slice(2)}`);

const HERO = ['Pad Thai', 'Green Curry', 'Hawaiian Fried Rice', 'Tom Yum', 'Pad See Ew', 'Royal Duck Curry', 'Orange Chicken', 'Papaya Salad']; let turn = 0, timer = 0;
const hero = $('#hero'), nest = $('.n-hero'), cw = $('.water', hero), canal = water(cw), seat = () => { const c = cw.getBoundingClientRect(), n = nest.getBoundingClientRect(); return {x: n.left + n.width / 2 - c.left, y: n.top + n.height * .86 - c.top, w: n.width}; };
const next = () => { turn = (turn + 1) % HERO.length; bowl.serve(HERO[turn]); clearInterval(timer); if (!still) timer = setInterval(() => { if (!document.hidden && nest.getBoundingClientRect().bottom > 0) next(); }, 5500); }, bowl = host(nest, {mood: d => ({hot: /Curry|Tom Yum|Papaya/.test(d) ? .3 : 0}), onpoke() { next(); const s = seat(); canal.splash(s.x, clamp(s.y, 20, cw.clientHeight - 12), 1.3); }}); bowl.serve(HERO[0]); if (!still) timer = setInterval(next, 6000);

/* ---- The canal ---- */
let hush = 0; watch(cw, (t, dt) => canal.draw(still ? 1 : t, dt, seat())); const at = (e, el) => { const c = el.getBoundingClientRect(); return [e.clientX - c.left, e.clientY - c.top]; };
hero.addEventListener('pointermove', e => { const [x, y] = at(e, cw); if (y > 0 && performance.now() - hush > 240) { hush = performance.now(); canal.splash(x, y, .45); } }); hero.addEventListener('pointerdown', e => { const [x, y] = at(e, cw); if (y > 0) canal.splash(x, y, 1); });
{ const box = $('.canal'), c = $('.water', box), w = water(c); watch(c, (t, dt) => w.draw(still ? 1 : t, dt, null)); box.addEventListener('pointermove', e => { const [x, y] = at(e, c); if (y > 0 && performance.now() - hush > 260) { hush = performance.now(); w.splash(x, y, .5); } }); }
ready();
