// The menu: the dish you point at speaks up, and its picture comes in one dot at a time
import {$, $$, money, ready, tabs} from '../kit/kit.js';
import {change, count, lines, out, price, total} from './phrase.js';
const look = $('#look'), tab = $('.tab');
const pick = li => { const ul = li.parentElement; $$('li', ul).forEach(x => x.toggleAttribute('data-on', x === li)); $$('.say', ul).forEach(b => b.setAttribute('aria-expanded', b.closest('li') === li)); $$('img', look).forEach(i => i.toggleAttribute('data-on', i.dataset.k === li.dataset.k)); };
const show = panel => { const li = $('li[data-on]', panel) ?? $('li', panel); if (li) pick(li); };
tabs($('[role=tablist]'), show);
$$('.dishes li').forEach(li => { $('.say', li).addEventListener('click', () => pick(li)); li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pick(li); }); });
const paint = () => { const L = lines(), n = count(L); tab.hidden = !n; $('span', tab).textContent = `Your order (${n})`; $('b', tab).textContent = money(total(L)); $$('[data-add]').forEach(b => { b.disabled = out(b.dataset.add); const i = $('i', b); if (i) i.textContent = money(price(b.dataset.add)); }); };
$$('[data-add]').forEach(b => b.addEventListener('click', () => { change(b.dataset.add, 1); paint(); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); $('#said').textContent = `Added: ${b.dataset.said}`; }));
addEventListener('desk', paint); addEventListener('storage', paint); paint(); ready();
