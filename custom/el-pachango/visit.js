// Find us: today's tile stands out, and a note that's checked here and sent nowhere
import {$, $$, D, austin, mapButton, form, filled, reachable, ready} from '../kit/kit.js';
$$('.days li').forEach(l => l.classList.toggle('now', +l.dataset.d === austin().day));
mapButton($('#map'), 'El Pachango, 2701 E Martin Luther King Jr Blvd, Austin, TX 78702');
form($('#hello'), [['name', filled, 'Who’s asking?'], ['reach', reachable, 'We need an email or a phone number to answer.'], ['note', filled, 'When is it, and how many are coming?']], v => [`¡Wepa, ${v.name}!`, `This is a demo, so your note didn’t go anywhere. To set it up, call ${D.phone}.`]);
ready();
