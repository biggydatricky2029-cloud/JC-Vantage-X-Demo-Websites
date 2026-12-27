// Find us: the map, and a note that's checked here and sent nowhere
import {$, D, filled, form, mapButton, reachable, ready} from '../kit/kit.js';
mapButton($('#map'), 'Sabor Cubano El Habanero, 10601 N Lamar Blvd, Austin, TX 78753');
form($('#hello'), [['name', filled, 'Who’s it for?'], ['reach', reachable, 'We need a phone number to call you back.'], ['note', filled, 'What should we save, and until when?']], v => [`Gracias, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To save a plate, call ${D.phone}.`]);
ready();
