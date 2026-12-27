// Writes the order the way you'd say it in Spanish. The words are put together here, so any mix of things comes out right.
import {$, $$, D, money, cap, austin, tabs, ready} from '../kit/kit.js';
import {order, set, empty, onChange} from './list.js';
import {soldOut, priceOf} from '../desk/apply.js';
const NUM = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiún', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve', 'treinta'], EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
// [one, several, feminine]
const WORD = {taco: ['taco', 'tacos', 0], burrito: ['burrito', 'burritos', 0], quesadilla: ['plato de quesadilla', 'platos de quesadilla', 0], torta: ['torta', 'tortas', 1], drink: ['refresco', 'refrescos', 0]}, WAYS = Object.keys(WORD);
const es = $('.sign .es'), en = $('.sign .en'), sum = $('.sign .sum'), told = $('.sign .told'), card = $('#card'), crisp = $('.crisp'), pick = n => $(`[name=${n}]:checked`).value;
const list = (a, and) => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${and} ${a.at(-1)}`;
export const speak = (items, {top, where, crispy, min}) => {
  if (!items.length) return null; const say = [], tell = [];
  for (const way of WAYS) items.filter(x => x.way === way).forEach((x, i) => {
    const [one, many, f] = WORD[way], n = x.n; let ask = x.ask;
    // On a plate of quesadilla the filling goes with "quesadilla", so it's campechana even when the plates are several
    if (ask.endsWith('*')) ask = ask.slice(0, -1) + (way === 'quesadilla' ? 'a' : (f ? 'a' : 'o') + (n > 1 ? 's' : ''));
    const digit = n === 1 ? f ? 'una' : i ? 'uno' : 'un' : NUM[n].replace(/ún$/, f ? 'una' : 'ún'); say.push([digit, i ? '' : n > 1 ? many : one, ask, x.id.startsWith('tripa') && crispy ? 'bien doradita' : ''].filter(Boolean).join(' '));
    const what = way === 'drink' ? x.meat.toLowerCase() + (n > 1 ? 's' : '') : `${x.meat.toLowerCase()} ${way === 'quesadilla' ? 'quesadilla plate' : way}${n > 1 ? 's' : ''}`; tell.push(`${EN[n] ?? n} ${what}${x.id.startsWith('tripa') && crispy ? ', extra crispy' : ''}`);
  });
  const hello = min >= 300 && min < 720 ? ['Buenos días', 'Good morning'] : min >= 720 && min < 1140 ? ['Buenas tardes', 'Good afternoon'] : ['Buenas noches', 'Good evening'], food = items.some(x => x.way !== 'drink'), t = food ? {todo: ['Con todo', 'With everything'], cebolla: ['Sin cebolla', 'No onion'], cilantro: ['Sin cilantro', 'No cilantro']}[top] : null, w = where === 'llevar' ? ['para llevar', 'to go'] : ['para comer aquí', 'to eat here'];
  return {es: `${hello[0]}. ¿Me da ${list(say, 'y')}, por favor? ${t ? `${t[0]}, ${w[0]}` : cap(w[0])}.`, en: `${hello[1]}. May I have ${list(tell, 'and')}, please? ${t ? `${t[1]}, ${w[1]}` : cap(w[1])}.`};
};
const items = () => WAYS.flatMap(w => Object.entries(D.dishes).filter(([id, d]) => d.way === w && order()[id] && !soldOut(d.name)).map(([id, d]) => ({...d, id, n: order()[id]}))), cost = d => +String(priceOf(d.name, String(d.price))).replace(/[^\d.]/g, '');
const write = () => {
  const I = items(); crisp.hidden = !I.some(x => x.id.startsWith('tripa')); const s = speak(I, {top: pick('top'), where: pick('where'), crispy: $('[name=crisp]').checked, min: austin().min}), all = I.reduce((a, x) => a + x.n * cost(x), 0);
  es.textContent = s?.es ?? '¿Qué va a llevar?'; en.textContent = s?.en ?? '“What’ll it be?” Pick something, and your half of the conversation shows up here.'; sum.textContent = s ? `${money(Math.round(all * 100) / 100)} before tax` : ''; for (const b of ['#show', '#copy', '#clear']) $(b).hidden = !s; $('.es', card).textContent = es.textContent; for (const x of [es, $('.es', card)]) x.dataset.long = es.textContent.length > 165 ? 2 : es.textContent.length > 95 ? 1 : 0; $('.sum', card).textContent = sum.textContent;
  $$('.picker li').forEach(li => { const n = order()[li.dataset.id] ?? 0; $('output', li).textContent = n; li.classList.toggle('some', n > 0); $('[data-n="-1"]', li).disabled = !n; });
};
$('.picker').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; const id = b.closest('li').dataset.id; set(id, (order()[id] ?? 0) + +b.dataset.n); told.textContent = ''; });
$('.how').addEventListener('change', write); onChange(write); addEventListener('desk', write); setInterval(write, 300000);
let lock = null; $('#show').addEventListener('click', async () => { card.showModal(); try { lock = await navigator.wakeLock?.request('screen'); } catch { /* the screen may dim */ } }); card.addEventListener('close', () => { lock?.release?.(); lock = null; });
$('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(`${es.textContent}\n\n${en.textContent}`); told.textContent = 'Copied. Paste it anywhere.'; } catch { told.textContent = 'Your browser won’t let us copy, so press and hold the text instead.'; } });
$('#clear').addEventListener('click', () => { empty(); told.textContent = 'All clear.'; });
tabs($('.tabs')); write(); ready();
