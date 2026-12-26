// Visit: a map, and a bowl with nothing left in it
import {host} from './host.js';
import {$, make, ready} from './kit.js';

$('#map').addEventListener('click', e => { const b = $('#mapbox'); if (!b.firstChild) b.append(make('iframe', {title: 'Map to Bangkok Happy Bowl', loading: 'lazy', src: 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent('Bangkok Happy Bowl, 300 Puppy Smith Street, Aspen, CO 81611')})); b.hidden = !b.hidden; e.target.textContent = b.hidden ? 'Show map' : 'Hide map'; });
const bowl = host($('.n-bye'), {mood: () => ({open: .5, sleepy: true})}); bowl.serve(''); ready();
