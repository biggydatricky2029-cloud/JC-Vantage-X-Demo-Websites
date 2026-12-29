// The highlighter: pick a topic, and it marks what people said about it
import {$, $$, ready} from '../kit/kit.js';
const notes = $$('.note'), out = $('.count'), B = $$('[data-t]', $('.pens'));
const mark = b => { const on = b.getAttribute('aria-pressed') !== 'true'; B.forEach(x => x.setAttribute('aria-pressed', x === b && on)); let n = 0; notes.forEach((q, i) => { let hit = false; $$('mark', q).forEach(m => { const yes = on && m.dataset.t === b.dataset.t; m.style.transitionDelay = yes ? `${(i % 5) * 90}ms` : ''; m.classList.toggle('on', yes); hit ||= yes; }); q.classList.toggle('dim', on && !hit); n += hit; }); out.textContent = on ? `${n} of ${notes.length} people brought this up.` : ''; };
B.forEach(b => b.addEventListener('click', () => mark(b))); mark(B[0]); ready();
