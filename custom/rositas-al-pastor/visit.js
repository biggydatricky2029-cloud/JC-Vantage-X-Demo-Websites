// Find us: today's row lights up, and a note about a big night. The note is checked here and sent nowhere.
import {$, $$, D, austin, mapButton, form, filled, reachable, ready} from '../kit/kit.js';
{ const {day, min} = austin(), late = min < 240 ? (day + 6) % 7 : day; $$('.week div').forEach(r => { if (+r.dataset.d !== late) return; r.classList.add('today'); const x = ((min < 240 ? min + 1440 : min) / 60 - 6) / 22 * 100; if (x > 0 && x < 100) { const n = document.createElement('u'); n.style.left = x + '%'; $('span', r).append(n); } }); }
mapButton($('#map'), 'Rosita’s Al Pastor, 1801 E Riverside Dr, Austin, TX 78741');
form($('#hello'), [['name', filled, 'Who’s asking?'], ['reach', reachable, 'We need an email or a phone number to answer.'], ['many', x => +x > 0, 'About how many people?']], v => [`Órale, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To set it up, call ${D.phone}.`]);
ready();
