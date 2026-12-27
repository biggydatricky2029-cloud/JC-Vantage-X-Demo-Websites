// Find us: the map, and a note that's checked here and sent nowhere
import {$, D, filled, form, mapButton, reachable, ready} from '../kit/kit.js';
mapButton($('#map'), 'La Sangucheria, 318 E 5th St, Austin, TX 78701');
form($('#hello'), [['name', filled, 'Who’s this?'], ['reach', reachable, 'We need a phone number to call you back.'], ['note', filled, 'Tell us something. Anything.']], v => [`Gracias, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To set it up, call ${D.phone}.`]);
ready();
