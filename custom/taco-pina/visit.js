// The map loads only when somebody asks for it
import {$, make, ready} from './kit.js';
$('#map').addEventListener('click', e => { const b = $('#mapbox'), t = e.currentTarget; if (!b.firstChild) b.append(make('iframe', {title: 'Map to Taco Piña', loading: 'lazy', src: 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent('Taco Piña, 300 Puppy Smith Street, Aspen, CO 81611')})); b.hidden = !b.hidden; t.setAttribute('aria-expanded', String(!b.hidden)); t.textContent = b.hidden ? 'Show the map' : 'Hide the map'; });
ready();
