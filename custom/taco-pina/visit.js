// The visit page: a map, and a form for big groups. The form is checked here and sent nowhere.
import {$, still, make, ready} from './kit.js';

$('#map').addEventListener('click', e => { const b = $('#mapbox'); if (!b.firstChild) b.append(make('iframe', {title: 'Map to Taco Piña', loading: 'lazy', src: 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent('Taco Piña, 300 Puppy Smith Street, Aspen, CO 81611')})); b.hidden = !b.hidden; e.target.textContent = b.hidden ? 'Show map' : 'Hide map'; });

// One dot for every two people
const f = $('#party'), dots = [...document.querySelectorAll('.heads i')], out = $('output', f), oops = $('.oops', f), thanks = $('#thanks'), v = k => f.elements[k].value.trim(), count = () => { const n = +v('size'); out.textContent = n === 80 ? '80 or more' : n; dots.forEach((d, i) => d.classList.toggle('on', i * 2 < n)); };
f.elements.size.addEventListener('input', count); count(); f.addEventListener('input', () => { oops.textContent = ''; });
f.addEventListener('submit', e => {
  e.preventDefault(); const bad = !v('what') ? ['what', 'What are we celebrating?'] : !v('name') ? ['name', 'We’ll need a name.'] : !/(@.+\.)|(\d.*){7,}/.test(v('reach')) ? ['reach', 'Leave a phone number or an email so we can reach you.'] : null;
  if (bad) { oops.textContent = bad[1]; f.elements[bad[0]].focus(); return; }
  thanks.replaceChildren(make('b', {}, `${v('what')}, ${out.textContent} people, ${v('where')}.`), make('span', {}, 'This is a demo, so nothing was sent. To plan it for real, call (970) 710-2836.'), make('button', {class: 'textlink', type: 'button', onclick() { thanks.hidden = true; f.hidden = false; }}, 'Change something')); f.hidden = true; thanks.hidden = false; thanks.focus({preventScroll: true}); thanks.scrollIntoView({block: 'center', behavior: still ? 'auto' : 'smooth'});
});
ready();
