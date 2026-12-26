// The map on the visit page.
import {$, make, ready} from './kit.js';
/* ---- The map takes the picture's place in the frame ---- */
$('#map')?.addEventListener('click', e => { const v = $('.view'), old = $('iframe', v); if (old) old.remove(); else v.append(make('iframe', {title: 'Map to Aspen Public House', src: 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent('Aspen Public House, 328 East Hyman Avenue, Aspen, CO 81611')})); e.target.textContent = old ? 'Hang the map instead' : 'Hang the picture instead'; });
ready();
