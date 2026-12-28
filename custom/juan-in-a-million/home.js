// Say when: the Don Juan grows until you do, or until it goes off the top of the screen
import {$, calm, ready} from '../kit/kit.js';
import {pile, TALL} from './pile.js';
const hero = $('#hero'), frame = $('.frame', hero), canvas = $('#pile'), call = $('#call'), ask = $('#ask'), done = $('#done'), more = $('#more'), when = $('#when'), flag = $('#flag'), MOST = TALL.length;
const SAY = ['Potatoes.', 'Eggs. Say when.', 'Bacon.', 'Cheese.', 'You haven’t said when.', 'Still haven’t.', 'There goes the top of it.', 'We can’t see the top anymore.'];
// It stands on the bottom edge of the card, and the canvas reaches up over the header to the very top of the page
const place = (w, h) => { const c = canvas.getBoundingClientRect(), f = frame.getBoundingClientRect(), small = w < 821, r = small ? Math.min(w * .325, h * .2) : Math.min(w * .2, h * .285, 320), y = f.bottom - c.top + (small ? 8 : 16) - .463 * r; return {x: w / 2, y, r, rise: Math.max(1, (y + 60) / (TALL[MOST - 1] * .95 * r))}; };
let P, said = false, want = 0, held = 0, holding = false, auto = 1;
const next = () => { if (said || P.busy || P.helpings >= MOST) return; if (want > 0) { want--; serve(); } else if (holding) serve(); }, serve = () => { P.more(); call.textContent = SAY[P.helpings - 1]; more.disabled = P.helpings >= MOST; };
const landed = () => { if (said) { flag.hidden = !plant(); return; } if (auto && P.helpings < 2) { setTimeout(() => { if (!said && P.helpings < 2) serve(); }, calm ? 0 : 260); return; } auto = 0; next(); };
const once = () => { if (said) return; want = Math.min(2, want + 1); next(); }, letGo = () => { clearTimeout(held); holding = false; };
// Where the flag goes. If the pile's off the top, so is the flag.
const plant = () => { const c = canvas.getBoundingClientRect(), h = hero.getBoundingClientRect(), y = P.top + c.top - h.top; flag.style.top = y + 8 + 'px'; flag.style.left = P.spot.x + c.left - h.left + 'px'; return P.top > 40; };
const stop = () => { if (said) return; said = true; want = 0; letGo(); const n = P.helpings, seen = plant(); flag.hidden = !seen; call.textContent = n < 3 ? 'That’s only potatoes and eggs, but you said when.' : n < 4 ? 'No cheese? OK. You said when.' : n === 4 ? 'That’s a Don Juan.' : seen ? 'That’s a Don Juan, more or less.' : 'Your flag’s up there somewhere.'; ask.hidden = true; done.hidden = false; P.fit(); if (seen) plant(); $('a', done).focus({preventScroll: true}); };
more.addEventListener('click', once); when.addEventListener('click', stop);
// Hold the button, and it keeps coming
more.addEventListener('pointerdown', () => { clearTimeout(held); held = setTimeout(() => { holding = true; next(); }, 420); }); for (const t of ['pointerup', 'pointercancel', 'pointerleave', 'blur']) more.addEventListener(t, letGo); more.addEventListener('contextmenu', e => e.preventDefault());
frame.addEventListener('click', once);
$('#again').addEventListener('click', () => { said = false; want = 0; auto = 1; flag.hidden = true; ask.hidden = false; done.hidden = true; more.disabled = false; P.set(0); P.fit(); serve(); more.focus({preventScroll: true}); });
P = await pile(canvas, {place, landed}); globalThis.plate = P; await document.fonts.ready; P.fit(); addEventListener('resize', () => { P.fit(); if (said) flag.hidden = !plant(); }); serve(); ready();
