// Visit: the map, and a note to the restaurant.
import {$, make, form, reach, PHONE, MAIL, ready} from './kit.js';
$('#map').addEventListener('click', e => { const b = $('#mapbox'); if (!b.firstChild) b.append(make('iframe', {title: 'Map to Mawa’s Kitchen', src: 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent('Mawa’s Kitchen, 305 Aspen Airport Business Center, Aspen, CO 81611')})); b.hidden = !b.hidden; e.target.textContent = b.hidden ? 'Show the map' : 'Show the bar'; });
form('#note', [['name', v => v, 'What’s your name?'], ['reach', reach, 'We need an email or a phone number to reply.'], ['note', v => v.length > 2, 'Write us a line first.']], v => [`Thank you, ${v('name')}.`, 'We’d have your note by now.', `This is a demo, so nothing was sent. To reach the restaurant, write to ${MAIL} or call ${PHONE}.`]);
ready();
