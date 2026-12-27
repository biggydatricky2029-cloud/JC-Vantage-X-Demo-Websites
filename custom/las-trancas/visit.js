// Find us: the map, and a note about a big order. The note is checked here and sent nowhere.
import {$, D, openNow, mapButton, form, filled, reachable, ready} from '../kit/kit.js';
mapButton($('#map'), 'Las Trancas Taco Stand, 1210 E Cesar Chavez St, Austin, TX 78702');
form($('#crowd'), [['name', filled, 'Who’s asking?'], ['reach', reachable, 'We need an email or a phone number to answer.'], ['many', x => +x > 0, 'About how many people?']], v => [`Thanks, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To set up a big order, call ${D.phone}.`]);
// The small gate is open whenever the stand is
{ const live = $('.live'), look = () => { live.dataset.on = openNow(D.times).on; }; setTimeout(look, 500); setInterval(look, 60000); }
ready();
