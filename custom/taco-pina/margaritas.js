// The margarita page: stir the real photo, then pick a size. The stirring itself is in stir.js.
import {makeStir} from './stir.js';
import {sound} from './sound.js';
import {$, $$, P, still, clamp, mix, smooth, drag, ready} from './kit.js';

/* ---- Stir it ---- */
const glass = $('.glass'), mood = $('.mood'), fresh = $('#unstir'), say = n => { const t = n > 30 ? 'It’s just pink now. Drink it.' : n > 16 ? 'Okay, bartender.' : n > 6 ? 'Look at you go.' : n > .4 ? 'There it goes.' : ''; if (mood.textContent !== t) mood.textContent = t; fresh.hidden = n < .4; }, stir = makeStir($('canvas', glass), `${P}swirl.webp`, say);
if (!stir) { $('#stir').hidden = true; mood.hidden = true; } else { let a = null; const at = e => { const r = $('canvas', glass).getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; }; drag(glass, (e, first) => { const q = at(e); if (!first && a) stir.push(a, q); a = q; }, () => { a = null; }); $('#stir').addEventListener('click', () => stir.whirl()); fresh.addEventListener('click', () => stir.reset()); }

/* ---- How thirsty are you? ---- */
const box = $('#thirst'), bar = $('input', box), [b, c, s] = $('.said-size', box).children, WHAT = [['A glass', '$10', 'Sensible.'], ['A liter', '$48', 'For the table. Right?'], ['A gallon', '$150', 'You know who you are.']]; let was = -1;
const set = () => { const v = +bar.value; $$('.v', box).forEach((g, i) => { g.style.setProperty('--l', smooth(i - .85, i - .05, v).toFixed(3)); g.classList.toggle('on', Math.round(v) === i); }); if (!i0(v)) return; };
const i0 = v => { const i = Math.round(v); if (i === was) return false; if (was >= 0) sound.note(9 - i * 3); was = i; [b.textContent, c.textContent, s.textContent] = WHAT[i]; bar.setAttribute('aria-valuetext', `${WHAT[i][0]}, ${WHAT[i][1]}`); return true; };
bar.addEventListener('input', set); bar.addEventListener('change', () => { const to = Math.round(bar.value), from = +bar.value, t0 = performance.now(); if (still) { bar.value = to; set(); return; } const go = t => { const u = clamp((t - t0) / 260); bar.value = mix(from, to, u * u * (3 - 2 * u)); set(); if (u < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }); set();
ready();
