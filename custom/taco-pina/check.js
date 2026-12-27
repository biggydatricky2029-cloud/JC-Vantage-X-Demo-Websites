// On the owner's desk: is Toast connected, and does it know every dish?
import {$, D, make} from './kit.js';
import {dollars} from './live.js';

const box = $('#toast'), say = $('.up-s', box), list = $('.up-l', box), dot = c => box.style.setProperty('--dot', c), t = s => make('span', {}, s), short = s => s.length > 34 ? `${s.slice(0, 32)}…` : s;
const WHY = {key: 'Toast turned the key down. Check that both parts were copied whole.', scope: 'The key works, but it can’t read the menu. In Toast, give it menus:read and stock:read.', place: 'The key works, but not for this restaurant. In Toast, check that its location is ticked.', away: 'Toast didn’t answer. Try again in a minute.', toast: 'Toast answered with an error. The details are in the website’s log.'};
let j = {on: false}; try { const r = await fetch('/api/taco-pina/menu?check=1'); if (r.ok) j = await r.json(); } catch { /* Not on the web host. Same as not connected. */ }
if (j.on) {
  const known = D.names.filter(([k]) => j.dishes[k]).length; dot('#2c9a57'); say.replaceChildren(t('Connected.'), ' ', t(`${known} of ${D.names.length} dishes found.`), ...(j.exact ? [] : [' ', t('Order buttons open the whole ordering page, because Toast’s dish links couldn’t be confirmed.')])); list.hidden = false;
  list.replaceChildren(...D.names.map(([k, n]) => { const d = j.dishes[k]; return make('li', {class: d ? '' : 'no'}, t(n), make('i', {}, ...(d ? [t(short(j.toast[k])), ', ', t(d.out ? 'sold out' : d.off ? 'not online' : d.price === null ? 'no set price' : dollars(d.price))] : [t('Not in Toast')]))); }));
} else { dot(j.trouble ? '#c2493f' : '#8d95ac'); say.textContent = j.trouble ? WHY[j.trouble] ?? WHY.toast : 'Order buttons already open your Toast page. Once the key is added, this list shows every dish, its price in Toast, and anything that’s missing.'; }
