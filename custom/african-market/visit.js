// Find us: the map, and a note that's checked here and sent nowhere
import {$, D, filled, form, mapButton, reachable, ready} from '../kit/kit.js';
mapButton($('#map'), 'African Market Nigerian Restaurant, 10805 N Lamar Blvd, Austin, TX 78753');
form($('#hello'), [['name', filled, 'Who’s it for?'], ['reach', reachable, 'We need a phone number to call you back.'], ['note', filled, 'What would you like, and when?']], v => [`Thank you, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To set it up, call ${D.phone}.`]);
ready();
