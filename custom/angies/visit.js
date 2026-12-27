// Find us: a paper wheel with a day in every slice, the map, and a note that's checked here and sent nowhere
import {$, D, austin, calm, mapButton, form, filled, reachable, ready} from '../kit/kit.js';
const wheel = $('.wheel'), disc = $('.disc'), STEP = 360 / 7; let turn = 0, held = null;
const day = () => ((Math.round(-turn / STEP) % 7) + 7) % 7, show = () => { disc.style.transform = `rotate(${turn}deg)`; const [d, h, w] = D.week[day()]; wheel.setAttribute('aria-valuenow', day() + 1); wheel.setAttribute('aria-valuetext', `${d}: ${h}. ${w}.`); wheel.dataset.day = d; $('.on').textContent = w; };
const settle = n => { disc.classList.toggle('soft', !calm); turn = -n * STEP; show(); }, by = n => settle(Math.round(-turn / STEP) + n);
const angle = e => { const r = wheel.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
wheel.addEventListener('pointerdown', e => { held = {a: angle(e), t: turn, far: 0}; wheel.setPointerCapture(e.pointerId); disc.classList.remove('soft'); });
wheel.addEventListener('pointermove', e => { if (!held) return; let d = angle(e) - held.a; d = ((d + 540) % 360) - 180; held.a = angle(e); held.far += Math.abs(d); turn += d; show(); });
for (const k of ['pointerup', 'pointercancel']) wheel.addEventListener(k, () => { if (!held) return; const far = held.far; held = null; if (far < 4) by(1); else settle(Math.round(-turn / STEP)); });
wheel.addEventListener('keydown', e => { const n = {ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1}[e.key]; if (n) { e.preventDefault(); by(n); } });
$('#on').addEventListener('click', () => by(1)); $('#back').addEventListener('click', () => by(-1)); turn = -austin().day * STEP; show();
mapButton($('#map'), 'Angie’s Mexican Restaurant, 1307 E 7th St, Austin, TX 78702');
form($('#hello'), [['name', filled, 'Who’s asking?'], ['reach', reachable, 'We need an email or a phone number to answer.'], ['note', filled, 'How many of you, and when?']], v => [`Thank you, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To tell us about a big table, call ${D.phone}.`]);
ready();
