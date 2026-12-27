// Find us: slide through a day, watch the sky go by, and see whether the truck's open
import {$, $$, D, calm, stage, watch, austin, openNow, hour, mapButton, form, filled, reachable, ready} from '../kit/kit.js';
import {now, paint} from './sky.js';
const NIGHTS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], sky = $('.arch .sky'), dial = $('#clock'), verdict = $('.verdict'), here = austin(), day = now(), t0 = performance.now();
// Before nine in the morning still counts as the night before
let min = here.min < 540 ? here.min + 1440 : here.min, d = here.min < 540 ? (here.day + 6) % 7 : here.day; min = Math.min(1680, Math.max(540, Math.round(min / 15) * 15)); dial.value = min;
const view = stage(sky, (c, w, h) => paint(c, w, h, min, day, calm ? 0 : (performance.now() - t0) / 1000), 1.5); { let wait = 0; watch(sky, (_, dt) => { wait += dt; if (wait > .066) { wait = 0; view.now(); } }); }
const look = () => { const late = min >= 1440, at = {day: (d + (late ? 1 : 0)) % 7, min: min % 1440}, {on, text} = openNow(D.times, at), when = `${NIGHTS[d]}${late ? ' night' : ''}, ${hour(min % 1440)}`; verdict.innerHTML = `<b>${when}</b> ${on ? text.replace('Open now', 'Open') : text.replace('Closed now. ', 'Closed. ')}`; verdict.dataset.on = on; dial.setAttribute('aria-valuetext', `${when}. ${on ? 'Open' : 'Closed'}`); $$('.days button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === d)); view.ask(); };
dial.addEventListener('input', () => { min = +dial.value; look(); }); $('.days').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { d = +b.dataset.d; look(); } }); look();
mapButton($('#map'), 'AustinMed Break, 1502 S 1st St, Austin, TX 78704');
form($('#hello'), [['name', filled, 'Who’s this from?'], ['reach', reachable, 'We need an email or a phone number to answer.'], ['note', x => x.length > 2, 'You left out the message.']], v => [`Thanks, ${v.name}.`, `This is a demo, so your message didn’t go anywhere. To reach the truck, call ${D.phone}.`]);
ready();
