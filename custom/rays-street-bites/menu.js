// The menu: one kind of food at a time, dealt out on painted plates
import {$, $$, ready, tabs} from '../kit/kit.js';
import {send} from './table.js';
tabs($('.tabs'), (panel, by) => { if (by === 'load') return; panel.classList.remove('deal'); void panel.offsetWidth; panel.classList.add('deal'); });
$$('[data-add]').forEach(b => b.addEventListener('click', () => { const was = b.innerHTML; send(b.closest('.dish').querySelector('.plate'), b.dataset.add); if (b.classList.contains('one')) { b.textContent = 'Added'; clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = 'Add'; }, 1300); } else { b.dataset.did = ''; clearTimeout(b.t); b.t = setTimeout(() => { delete b.dataset.did; }, 900); } void was; }));
ready();
