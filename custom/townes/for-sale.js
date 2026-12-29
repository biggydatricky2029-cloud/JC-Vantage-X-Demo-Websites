import {$, $$, ready} from '../kit/kit.js';
const B = $$('[data-show]'), L = $$('.lot'), say = $('.lead [role=status]');
B.forEach(b => b.addEventListener('click', () => { const k = b.dataset.show; B.forEach(x => x.setAttribute('aria-pressed', x === b)); L.forEach(l => { l.hidden = !!k && l.dataset.kind !== k; }); say.textContent = `${L.filter(l => !l.hidden).length} shown`; })); ready();
