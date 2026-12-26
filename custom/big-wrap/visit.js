// Find us: the map and a note. The note is checked here and sent nowhere.
import {$, make, ready} from './kit.js';

$('#map').addEventListener('click', e => { const b = $('#mapbox'); if (!b.firstChild) b.append(make('iframe', {title: 'Map to the Big Wrap', loading: 'lazy', src: 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent('Big Wrap, 520 E Durant Ave, Aspen, CO 81611')})); b.hidden = !b.hidden; e.target.textContent = b.hidden ? 'Show the map' : 'Hide the map'; });
{ const f = $('#note'), oops = $('.oops', f); f.addEventListener('input', () => { oops.textContent = ''; }); f.addEventListener('submit', e => { e.preventDefault(); const v = k => f.elements[k].value.trim(), bad = !v('name') ? ['name', 'Who’s this from?'] : !/(@.+\.)|(\d.*){7,}/.test(v('reach')) ? ['reach', 'We need an email or a phone number to answer.'] : v('note').length < 3 ? ['note', 'You left out the note.'] : null; if (bad) { oops.textContent = bad[1]; f.elements[bad[0]].focus(); return; } f.replaceChildren(make('h2', {}, `Thanks, ${v('name')}.`), make('p', {role: 'status'}, `This is a demo, so your note didn’t go anywhere. To reach the shop, call ${data.phone}.`)); }); }
ready();
