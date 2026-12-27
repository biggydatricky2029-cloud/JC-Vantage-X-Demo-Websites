// Home: the headline turns to face you, the lights come on after dark, and the jeepney drives off with you when you pick a sign
import {$, $$, calm, austin, clamp, ready} from '../kit/kit.js';
const stop = $('.stop'), h = $('.stop h1'), btn = $('#lights'); let on = false, tx = 0, ty = 0, x = 0, y = 0, going = false;
const light = v => { on = v; stop.classList.toggle('lit', v); btn.setAttribute('aria-pressed', v); btn.textContent = v ? 'Switch the lights off' : 'Switch the lights on'; };
{ const {min} = austin(); light(min > 1110 || min < 380); } btn.addEventListener('click', () => light(!on));
// The letters are cut like a sign, and the font can turn them. They follow the pointer, or how the phone's held.
const aim = () => { x += (tx - x) * .09; y += (ty - y) * .09; h.style.setProperty('--yr', (x * 30).toFixed(1)); h.style.setProperty('--xr', (-y * 24).toFixed(1)); if (Math.abs(tx - x) + Math.abs(ty - y) > .004) requestAnimationFrame(aim); else going = false; }, nudge = (a, b) => { tx = clamp(a, -1, 1); ty = clamp(b, -1, 1); if (!going) { going = true; requestAnimationFrame(aim); } };
if (!calm) { addEventListener('pointermove', e => { if (e.pointerType === 'mouse') nudge(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); }); addEventListener('scroll', () => nudge(0, clamp(scrollY / 300)), {passive: true}); }
$$('.board').forEach(a => a.addEventListener('click', e => { if (calm || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); stop.classList.add('off'); setTimeout(() => { location.href = a.getAttribute('href'); }, 560); }));
// Coming back with the back button finds it parked again
addEventListener('pageshow', () => stop.classList.remove('off')); ready();
