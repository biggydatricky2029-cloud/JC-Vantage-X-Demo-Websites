// Say what you need, and it points to the right person
import {$, $$, D, calm, ready} from '../kit/kit.js';
const all = $$('.people>li'), out = $('.point'); $$('[data-n]').forEach(b => b.addEventListener('click', () => { $$('[data-n]').forEach(x => x.setAttribute('aria-pressed', x === b)); const [k, t] = D.need[b.dataset.n]; out.textContent = t; all.forEach(p => { p.classList.toggle('yes', p.dataset.who === k); p.classList.toggle('no', p.dataset.who !== k); }); const p = $(`[data-who=${k}]`), r = p.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) p.scrollIntoView({block: 'center', behavior: calm ? 'auto' : 'smooth'}); }));
ready();
