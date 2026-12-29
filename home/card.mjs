// One demo in a list. The build uses it to write the city pages, and the browser uses it when somebody searches.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
// Where it is: the part of town on a city's own page, and the city too when both are mixed together
const where = (r, city) => city === 'Aspen' ? '' : city || r.shop || /\b(Austin|Aspen)\b/.test(r.neighborhood) ? r.neighborhood : [r.neighborhood, r.city].filter(Boolean).join(', ');
export const card = (r, city) => `<a class="card" href="${esc(r.url)}" style="background:${r.bg};color:${r.ink}"><span class="pic"><img src="${esc(r.img)}" alt="" loading="lazy" decoding="async"></span><strong>${esc(r.name)}</strong><small>${[r.cuisine, where(r, city)].filter(Boolean).map(esc).join(' · ')}</small><b style="background:${r.accent};color:${r.on}">${esc(r.feature)}</b></a>`;

// Austin goes by work day, in the order you'd visit. Anything that isn't in one comes after.
import {DAYS} from './days.mjs';
const byDay = (list, city, open) => { const at = new Map(list.map(r => [r.url.split('/')[2], r])), used = new Set(), out = DAYS.map((d, i) => { const l = d.stops.map(s => at.get(s)).filter(Boolean); l.forEach(r => used.add(r)); return l.length ? `<section class="wd"><h2><a href="/daily-pitches/${i + 1}/"><b>${i + 1}</b><span><small>Work day ${i + 1}</small>${esc(d.name)}</span></a></h2><div class="cards strip">${l.map(r => card(r, city)).join('')}</div></section>` : ''; }); const rest = list.filter(r => !used.has(r) && !r.service); return out.join('') + (rest.length ? `<h2>No street address</h2><div class="cards" data-few="${Math.min(rest.length, 8)}">${rest.map(r => card(r, city)).join('')}</div>` : '') + more(list.filter(r => r.service), city, open); };

// How many of each kind a city page shows before you ask for the rest
export const GROUPS = [['Restaurants and food trucks', r => !r.service, 24], ['Services', r => r.service, 8]];
export const groups = (list, city, open = []) => city === 'Austin' ? byDay(list, city, open) : more(list, city, open);
const more = (list, city, open) => GROUPS.map(([name, ok, most], i) => { const l = list.filter(ok), all = open.includes(i) || l.length <= most + 4; return l.length ? `<h2>${city === 'Aspen' ? 'Restaurants' : name}</h2><div class="cards"${l.length < 9 ? ` data-few="${l.length}"` : ''}>${(all ? l : l.slice(0, most)).map(r => card(r, city)).join('')}</div>${all ? '' : `<button class="all" type="button" data-group="${i}">Show all ${l.length} ${i ? 'services' : 'restaurants'}</button>`}` : ''; }).join('');
