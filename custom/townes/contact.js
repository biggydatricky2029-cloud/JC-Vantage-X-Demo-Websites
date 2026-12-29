// The sketch follows your answers, and the words under it go along with your message
import {$, $$, form, filled, reachable, ready} from '../kit/kit.js';
import {draw, words} from './sketch.js';
const f = $('#ask'), pen = draw($('.sheet1 svg')), out = $('.words'), beds = $('[data-beds]'); let t = 0;
const read = () => ({floors: +f.elements.floors.value, beds: +f.elements.beds.value, roof: f.elements.roof.value, walls: f.elements.walls.value, place: f.elements.place.value, has: $$('[name=has]:checked', f).map(x => x.value)});
const go = () => { const v = read(); beds.textContent = v.beds; pen(v); $('.sheet1 title').textContent = words(v); clearTimeout(t); t = setTimeout(() => { out.textContent = words(v); }, 120); };
$('.qs').addEventListener('input', go); go();
form(f, [['name', filled, 'What’s your name?'], ['reach', reachable, 'Add a phone number or email so Stacey can reach you.']], v => [`Thanks, ${v.name.split(' ')[0]}`, `In the real version, Stacey gets your sketch with this note: “${words(read())}” Nothing was sent from this demo.`]);
ready();
