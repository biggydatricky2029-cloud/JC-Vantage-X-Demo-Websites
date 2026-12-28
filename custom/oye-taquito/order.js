// How to say your order: the whole sentence, in English or Spanish, one piece at a time. It makes no sound. The words get loud instead.
import {$, $$, calm, make, money, ready, store} from '../kit/kit.js';
import {change, count, empty, known, lines, name, out, phrase, price, total} from './phrase.js';
const says = $('#says'), list = $('#lines'), go = $('#go'), KEY = 'oye-taquito-tongue', bubble = $('.bubble'); let es = store.get(KEY) !== 'en', at = -1, clock = 0;
const stop = () => { clearTimeout(clock); at = -1; bubble.removeAttribute('data-live'); go.textContent = 'Practice with me'; $$('.bit', says).forEach(b => b.removeAttribute('data-on')); };
const SAMPLE = [['mini.beef', 3], ['agua.watermelon', 1]];
const paint = () => {
  stop(); const L = lines(), S = L.length ? L : SAMPLE, P = phrase(S, es), long = P.reduce((n, p) => n + p[0].length, 0); says.lang = es ? 'es' : 'en'; says.style.setProperty('--fit', Math.max(.46, Math.min(1, 84 / Math.max(84, long)) ** .56).toFixed(3)); bubble.toggleAttribute('data-empty', !L.length);
  says.replaceChildren(...P.flatMap(([t, s], i) => { const b = make('span', {class: 'bit'}, make('b', {}, t), s && make('small', {'aria-hidden': 'true'}, s)); return i ? [' ', b] : [b]; })); $('#sample').hidden = !!L.length; $$('[data-tongue]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.tongue === 'es') === es));
  list.replaceChildren(...L.map(([k, c]) => make('li', {}, make('span', {}, name(k)), make('div', {class: 'step'}, make('button', {type: 'button', 'data-k': k, 'data-by': '-1', 'aria-label': `One less: ${name(k)}`}, '−'), make('b', {}, String(c)), make('button', {type: 'button', 'data-k': k, 'data-by': '1', 'aria-label': `One more: ${name(k)}`}, '+')), make('i', {}, money(price(k) * c))))); $('#none').hidden = !!L.length; $('#sum').hidden = !L.length; $('#total').textContent = money(total(L)); $('#clear').hidden = !L.length; $('#n').textContent = L.length ? `Your order (${count(L)})` : 'Your order';
  $$('#quick [data-add]').forEach(b => { b.disabled = out(b.dataset.add); });
};
// One piece at a time, at the speed you'd say it
const next = () => { const B = $$('.bit', says); B[at]?.removeAttribute('data-on'); at++; const b = B[at]; if (!b) { bubble.removeAttribute('data-live'); go.textContent = 'One more time'; at = -1; $('#cheer').textContent = es ? '¡Eso! You’re ready.' : 'You’re ready.'; return; } b.setAttribute('data-on', ''); b.scrollIntoView({block: 'nearest', behavior: calm ? 'auto' : 'smooth'}); clock = setTimeout(next, 520 + b.querySelector('b').textContent.length * 72); };
go.addEventListener('click', () => { if (at >= 0) { stop(); return; } $('#cheer').textContent = ''; bubble.setAttribute('data-live', ''); go.textContent = 'Stop'; at = -1; next(); });
$$('[data-tongue]').forEach(b => b.addEventListener('click', () => { es = b.dataset.tongue === 'es'; store.set(KEY, es ? 'es' : 'en'); $('#cheer').textContent = ''; paint(); }));
list.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const {k, by} = b.dataset; change(k, +by); paint(); ($(`[data-k="${k}"][data-by="${by}"]`, list) ?? $('[data-k]', list) ?? $('#quick button')).focus({preventScroll: true}); });
$('#quick').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { change(b.dataset.add, 1); paint(); } }); $('#clear').addEventListener('click', () => { empty(); paint(); $('#quick button').focus({preventScroll: true}); });
{ const q = new URLSearchParams(location.search).get('add'); if (q && known(q) && !out(q)) change(q, 1); if (q) history.replaceState(null, '', location.pathname); } addEventListener('desk', paint); addEventListener('storage', paint); paint(); ready();
