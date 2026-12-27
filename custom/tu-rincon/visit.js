// Find us: the map, and a note that's checked here and sent nowhere
import {$, D, filled, form, mapButton, reachable, ready} from '../kit/kit.js';
import {sky} from './sky.js';
mapButton($('#map'), 'Arepera Tu Rincon Venezolano, 7701 Colton Bluff Springs Rd, Austin, TX 78744');
form($('#hello'), [['name', filled, 'Who’s it for?'], ['reach', reachable, 'We need a phone number to call you back.'], ['note', filled, 'What do you need, and when?']], v => [`Gracias, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To set it up, call ${D.phone}.`]);
sky(); ready();
