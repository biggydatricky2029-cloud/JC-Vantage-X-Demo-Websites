// Find us: the map, and a note that's checked here and sent nowhere
import {$, D, filled, form, mapButton, reachable, ready} from '../kit/kit.js';
mapButton($('#map'), 'Abo Youssef Mediterranean Food, 2101 Manor Rd, Austin, TX 78722');
form($('#hello'), [['name', filled, 'Who’s it for?'], ['reach', reachable, 'We need a phone number to call you back.'], ['note', filled, 'What would you like, and when?']], v => [`Shukran, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To set it up, call ${D.phone}.`]);
ready();
