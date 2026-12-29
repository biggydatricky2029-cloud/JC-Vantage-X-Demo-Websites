// The property files: show only the ones that sold, are for sale or came off the market
import {$, $$, ready} from '../kit/kit.js';
const all = $$('.file'), say = $('[role=status]'); $$('[data-show]').forEach(b => b.addEventListener('click', () => { $$('[data-show]').forEach(x => x.setAttribute('aria-pressed', x === b)); let n = 0; all.forEach(f => { f.hidden = b.dataset.show !== '' && f.dataset.state !== b.dataset.show; n += !f.hidden; }); say.textContent = `${n} ${n === 1 ? 'property' : 'properties'} shown`; }));
ready();
