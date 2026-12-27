// The menu: tabs, and which of the special days is today
import {$, $$, austin, ready, tabs} from '../kit/kit.js';
tabs($('.chips')); const d = austin().day, N = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
for (const l of $$('[data-on]')) { const on = l.dataset.on.split(' ').map(Number), p = $('.now', l), yes = on.includes(d); let k = 1; while (!on.includes((d + k) % 7)) k++; p.hidden = false; p.textContent = yes ? 'Today!' : `Back ${k === 1 ? 'tomorrow' : `on ${N[(d + k) % 7]}`}`; l.classList.toggle('yes', yes); } ready();
