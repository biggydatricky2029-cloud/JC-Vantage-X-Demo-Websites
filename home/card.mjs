// One demo in a list. The build uses it to write the city pages, and the browser uses it when somebody searches.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
// Where it is: the part of town on a city's own page, and the city too when both are mixed together
const where = (r, city) => city === 'Aspen' ? '' : city || r.shop || /\b(Austin|Aspen)\b/.test(r.neighborhood) ? r.neighborhood : [r.neighborhood, r.city].filter(Boolean).join(', ');
export const card = (r, city) => `<a class="card" href="${esc(r.url)}" style="background:${r.bg};color:${r.ink}"><span class="pic"><img src="${esc(r.img)}" alt="" loading="lazy" decoding="async"></span><strong>${esc(r.name)}</strong><small>${[r.cuisine, where(r, city)].filter(Boolean).map(esc).join(' · ')}</small><b style="background:${r.accent};color:${r.on}">${esc(r.feature)}</b></a>`;

// How many of each kind a city page shows before you ask for the rest
export const GROUPS = [['Restaurants and food trucks', r => !r.service, 24], ['Services', r => r.service, 8]];
export const groups = (list, city, open = []) => GROUPS.map(([name, ok, most], i) => { const l = list.filter(ok), all = open.includes(i) || l.length <= most + 4; return l.length ? `<h2>${city === 'Aspen' ? 'Restaurants' : name}</h2><div class="cards"${l.length < 9 ? ` data-few="${l.length}"` : ''}>${(all ? l : l.slice(0, most)).map(r => card(r, city)).join('')}</div>${all ? '' : `<button class="all" type="button" data-group="${i}">Show all ${l.length} ${i ? 'services' : 'restaurants'}</button>`}` : ''; }).join('');
