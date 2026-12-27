// Find us: the map, and a note that's checked here and sent nowhere
import {$, D, mapButton, form, filled, reachable, ready} from '../kit/kit.js';
mapButton($('#map'), 'Tan My Restaurant, 1601 Ohlen Rd, Austin, TX 78758');
form($('#hello'), [['name', filled, 'Who’s asking?'], ['reach', reachable, 'We need an email or a phone number to answer.'], ['note', filled, 'How many of you, and when?']], v => [`Cảm ơn, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To set it up, call ${D.phone}.`]);
ready();
