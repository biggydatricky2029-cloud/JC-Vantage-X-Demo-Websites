// Find us: the map, and a note about a party. The note is checked here and sent nowhere.
import {$, mapButton, form, filled, reachable, ready} from '../kit/kit.js';
mapButton($('#map'), 'South First Food Court, 601 W Live Oak St, Austin, TX 78704');
form($('#hello'), [['name', filled, 'Who’s asking?'], ['reach', reachable, 'We need an email or a phone number to answer.'], ['many', x => +x > 0, 'About how many people?']], v => [`Salamat, ${v.name}!`, 'That’s “thank you.” This is a demo, so your note didn’t go anywhere. To reach the truck, message @oragonatx on Instagram.']);
ready();
