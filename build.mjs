// Builds every demo page from data/. Run: node build.mjs
import {mkdirSync, writeFileSync, rmSync, readFileSync, readdirSync, existsSync} from 'node:fs';
import {sites} from './data/sites.mjs';
import {design} from './data/design.mjs';
import {art} from './data/art.mjs';
import home, {inOrder} from './home/home.mjs';

// Sites added later each have one file in data/added/ holding their facts, layout and artwork.
// A file can also export its own page function, and then that site doesn't use the shared layouts.
const custom = {}, extra = {};
for (const f of readdirSync('data/added').filter(f => f.endsWith('.mjs')).sort()) {
  const {site, layout, drawing, page: own, files = {}} = await import(`./data/added/${f}`);
  sites.push(site); design[site.slug] = layout; art[site.slug] = drawing; if (own) custom[site.slug] = own; Object.assign(extra, files);
}

const stock = JSON.parse(readFileSync('data/stock.json', 'utf8'));
const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const tel = p => 'tel:+1' + p.replace(/\D/g, '');
const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const usedStock = new Set();

/* ---- Photos ---- */
const find = path => ['webp', 'jpg'].map(x => `${path}.${x}`).find(existsSync);
const photo = (slug, name) => {
  const isStock = name[0] === '@', key = isStock ? name.slice(1) : name, base = isStock ? `photos/stock/${key}` : `photos/${slug}/${key}`;
  const src = find(base);
  if (!src) throw Error(`${slug}: missing photo ${base}`);
  if (isStock) { if (!stock[key]) throw Error(`${slug}: no credit for ${key} in data/stock.json`); usedStock.add(key); }
  const small = find(base + '-s');
  return {src: '/' + src, small: '/' + (small ?? src), stock: isStock, both: !!small};
};
const img = (p, alt, sizes, {eager = false} = {}) => `<img src="${p.src}"${p.both ? ` srcset="${p.small} 520w, ${p.src} 1000w" sizes="${sizes}"` : ''} alt="${e(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;

/* ---- Opening hours ----
   Turns "Tue–Thu, Sun: 11:30 AM – 10 PM" into [[day, start, end]] in minutes.
   Returns null if any line is unclear, and then the page shows no open or closed badge. */
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const openTimes = lines => {
  if (!lines) return null;
  const out = [];
  for (const line of lines) {
    if (/^Happy hour/.test(line)) continue;
    const m = line.replace(/^(Breakfast|Lunch|Dinner|Dim sum brunch), /, '').match(/^([A-Za-z–, ]+): (.+)$/);
    if (!m) return null;
    const on = m[1].toLowerCase() === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : [];
    if (!on.length) for (const part of m[1].split(', ')) {
      const [a, b = a] = part.split('–').map(d => DAYS.indexOf(d));
      if (a < 0 || b < 0) return null;
      for (let d = a; ; d = (d + 1) % 7) { on.push(d); if (d === b) break; }
    }
    if (m[2] === 'Closed') continue;
    let start, end;
    if (m[2] === 'Open 24 hours') [start, end] = [0, 1440];
    else if (m[2] === '7 AM – open all night') [start, end] = [420, 1440];
    else {
      const t = m[2].match(/^(\d+)(?::(\d+))?(?: (AM|PM))? – (\d+)(?::(\d+))? (AM|PM)$/);
      if (!t) return null;
      const at = (h, mm, ap) => (h % 12 + (ap === 'PM' ? 12 : 0)) * 60 + +(mm || 0);
      start = at(+t[1], t[2], t[3] ?? t[6]);
      end = at(+t[4], t[5], t[6]) || 1440;
      if (end <= start) {
        // Open past midnight: split it into tonight and the start of tomorrow. Anything else is unclear.
        if (!t[3] || end > 300) return null;
        on.forEach(d => out.push([d, start, 1440], [(d + 1) % 7, 0, end]));
        continue;
      }
    }
    on.forEach(d => out.push([d, start, end]));
  }
  return out.length ? out : null;
};

/* ---- Text in two languages ----
   L('Menu', 'Menú') writes English now and keeps the Spanish for the language switch. */
const L = (en, es) => es ? `<span data-es="${e(es)}">${e(en)}</span>` : e(en);
const SECTION_ES = {More: 'Más', Tacos: 'Tacos', Plates: 'Platos', Antojitos: 'Antojitos', 'From the griddle': 'De la plancha', 'Also try': 'Prueba también', 'Breakfast tacos': 'Tacos de desayuno', Drinks: 'Bebidas', Birria: 'Birria', Breakfast: 'Desayuno', Soups: 'Sopas', 'Sides, sweets and drinks': 'Acompañantes, postres y bebidas', 'Baleadas and pupusas': 'Baleadas y pupusas', Extras: 'Para acompañar', Fruit: 'Fruta', 'Juice and licuados': 'Jugos y licuados', 'Ice and spice': 'Hielo y chamoy', 'Corn and snacks': 'Elotes y botanas', 'Alambres and favorites': 'Alambres y favoritos', 'Tacos and platters': 'Tacos y combos'};
// How the mosaic menu tiles, by number of dishes, so the last row always comes out full.
// B is a big square, W is wide, s is single.
const MOSAIC = {5: 'sBsss', 6: 'BssWWW', 7: 'BssWssW', 8: 'BssWssBW', 9: 'BssWsBsss', 10: 'BssWssWWss', 11: 'BssWssWssBW', 12: 'BssWsBsssssW', 13: 'BssWssWssBWWW', 14: 'BssWssWssBWWss'};
const TILE = {B: 'lg', W: 'wide', s: 'one'};
const TAG = {v: 'Vegetarian', vg: 'Vegan', gf: 'Gluten free', n: 'Contains nuts'};

function page(s) {
  const d = design[s.slug], a = art[s.slug] ?? {}, two = !!s.es, t = (en, es) => L(en, two && es);
  const pic = name => photo(s.slug, name);
  const [bg, ink, A, onA, B, onB, C, onC] = d.pal, [head, body] = d.font.split('|');
  const times = openTimes(s.hours), phone = s.phone?.[0]?.[1];
  const word = s.service ? ['Services', 'Servicios'] : ['Menu', 'Menú'];

  /* The illustrated border on the menu */
  const [dir, ew, eh, drawing] = a.edge;
  const edge = `<svg class="edge ${dir}" height="${eh}" aria-hidden="true"><defs><pattern id="edge" width="${ew}" height="${eh}" patternUnits="userSpaceOnUse">${drawing}</pattern></defs><rect width="100%" height="${eh}" fill="url(#edge)"/></svg>`;

  /* Menu */
  const menu = s.menu.flatMap(([sec, items]) => items.map(([name, desc, price, ph, more = {}]) => ({name, desc, price, sec, ...more, tags: more.tags ? more.tags.split(' ') : [], ...pic(ph)})));
  const priceText = p => typeof p === 'number' ? money(p) : Array.isArray(p) ? p.map(([l, n]) => `<span>${e(l)} ${money(n)}</span>`).join(' ') : e(p);
  const buys = m => d.cart && (typeof m.price === 'number' || Array.isArray(m.price));
  const sizes = {panels: '(max-width:820px) 94vw, 620px', flyer: '(max-width:820px) 45vw, 290px', signs: '(max-width:820px) 120px, 170px', flags: '(max-width:820px) 38vw, 200px', domino: '(max-width:820px) 40vw, 210px', slant: '(max-width:820px) 94vw, 380px', posters: '(max-width:820px) 46vw, 300px', keys: '(max-width:820px) 40vw, 240px', trays: '(max-width:820px) 45vw, 340px', circles: '(max-width:820px) 45vw, 260px', paper: '110px', spots: '130px', index: '180px', accordion: '(max-width:820px) 94vw, 640px', bento: '(max-width:820px) 94vw, 620px', shelf: '(max-width:820px) 45vw, 290px', tickets: '170px', checker: '(max-width:820px) 48vw, 330px', rails: '(max-width:820px) 70vw, 270px', spotlight: '(max-width:820px) 90px, 600px', strips: '(max-width:820px) 112px, 280px', polaroid: '(max-width:820px) 45vw, 250px', hex: '(max-width:820px) 45vw, 240px', stack: '(max-width:820px) 45vw, 280px', sticky: '190px', flow: '300px', drawers: '100px', trail: '200px', foil: '(max-width:820px) 92vw, 380px', wheel: '(max-width:820px) 45vw, 440px', labels: '(max-width:820px) 40vw, 200px', planks: '(max-width:820px) 44vw, 290px', zigzag: '(max-width:820px) 94vw, 640px'}[d.menu] ?? '(max-width:820px) 80vw, 340px';
  // Long menus keep their section headings. The rest run together and rely on the filter.
  const grouped = ['paper', 'index', 'trays', 'spots', 'shelf', 'rails', 'stack', 'sticky', 'drawers', 'slant'].includes(d.menu) || d.sections;
  // Trays are four across, so the first dish is double wide, and the last ones too if the row needs filling.
  const trayRow = n => 'W' + 's'.repeat(n - 1 - (3 - n % 4)) + 'W'.repeat(3 - n % 4);
  const tiles = d.menu === 'trays' ? s.menu.flatMap(([, items]) => [...trayRow(items.length)]) : d.menu === 'bento' ? [...(MOSAIC[menu.length] ?? '')] : [];
  if (d.menu === 'bento' && !tiles.length) throw Error(`${s.slug}: no mosaic pattern for ${menu.length} dishes`);
  const item = (m, i) => `<article class="item${tiles[i] ? ' ' + TILE[tiles[i]] : ''}"${d.menu === 'wheel' ? ` style="--at:${(i / menu.length).toFixed(4)};--far:${i % 2 ? 25.5 : 40}"` : ''} data-sec="${e(m.sec)}" data-tags="${m.tags.join(' ')}"><button class="pic" type="button" data-dish="${i}" aria-label="View ${e(m.name)}">${img(m, '', sizes)}</button><div class="inf">${m.zh ? `<span class="zh" lang="zh">${m.zh}</span>` : ''}<h3>${t(m.name, m.es?.[0])}</h3>${m.desc ? `<p>${t(m.desc, m.es?.[1])}</p>` : ''}${m.tags.length ? `<ul class="tags">${m.tags.map(x => `<li>${TAG[x]}</li>`).join('')}</ul>` : ''}${m.price !== '' ? `<b class="price">${priceText(m.price)}</b>` : ''}${buys(m) ? `<button class="add" type="button" data-add="${i}">${t('Add', 'Agregar')}</button>` : ''}</div></article>`;
  let at = 0;
  const set = html => ['accordion', 'shelf', 'rails', 'checker', 'sticky', 'drawers', 'slant'].includes(d.menu) ? `<div class="set">${html}</div>` : html;
  const list = grouped
    ? s.menu.map(([sec, items, when], g) => {
      const name = `${t(sec, SECTION_ES[sec])}${when ? ` <small>${e(when)}</small>` : ''}`, body = set(items.map(() => item(menu[at], at++)).join('\n'));
      return d.menu === 'drawers' ? `<details class="grp g${g + 1}"${g ? '' : ' open'}><summary class="gt">${name}</summary>${body}</details>` : `<div class="grp g${g + 1}"><h3 class="gt">${name}</h3>${body}</div>`;
    }).join('\n')
    : set(menu.map(item).join('\n'));
  // The spotlight menu keeps one big photo beside the list. app.js swaps it.
  const shown = d.menu === 'spotlight' ? `<div class="lens" aria-hidden="true">${img(menu[0], '', sizes)}</div><div>${list}</div>` : list;
  const diets = [...new Set(menu.flatMap(m => m.tags))].filter(x => x !== 'n');
  const filter = s.menu.length > 2 || diets.length ? `<div class="filter" role="group" aria-label="Filter the menu"><button type="button" data-sec="" aria-pressed="true">${t('Everything', 'Todo')}</button>${s.menu.map(([sec]) => `<button type="button" data-sec="${e(sec)}" aria-pressed="false">${t(sec, SECTION_ES[sec])}</button>`).join('')}${diets.map(x => `<button type="button" class="diet" data-diet="${x}" aria-pressed="false">${TAG[x]}</button>`).join('')}</div>` : '';
  const arrows = ['carousel', 'flow'].includes(d.menu) ? '<div class="arrows"><button type="button" data-move="-1" aria-label="Previous">←</button><button type="button" data-move="1" aria-label="Next">→</button></div>' : '';

  /* The parts of the page */
  const main = Array.isArray(s.order) ? s.order : s.order ? [s.order, 'Order online', 'Pedir en línea'] : phone ? [tel(phone), 'Call us', 'Llámanos'] : s.address ? ['#visit', 'Find us', 'Encuéntranos'] : ['#contact', 'Get in touch', 'Contáctanos'];
  // On phones, a site with its own ordering offers a call next to it rather than a second way to order.
  const quick = d.cart && Array.isArray(s.order) && phone ? [tel(phone), 'Call us', 'Llámanos'] : main;
  const shots = d.shots.map(([name, alt]) => img(pic(name), alt, '(max-width:820px) 92vw, 640px', {eager: true})).join('');
  const hero = `<section class="hero"><div class="tx"><h1>${d.h1 ? d.h1.map(x => `<span>${e(x)}</span>`).join(' ') : e(s.name)}</h1><p class="lead">${t(s.tag, s.es?.tag)}</p>${times ? '<p class="open" hidden></p>' : ''}<div class="btns"><a class="btn" href="${e(main[0])}">${t(main[1], main[2])}</a><a class="btn alt" href="#menu">${s.service ? 'See services' : t('See the menu', 'Ver el menú')}</a></div></div><div class="art">${shots}${a.art ?? ''}</div>${a.scene ?? ''}</section>`;

  const words = menu.map(m => e(m.name)).join('<i>✦</i>') + '<i>✦</i>';
  const facts = [
    s.address && ['Find us', s.address.length > 1 ? s.address.map(x => x[0]).join(', ') : s.address[0][1].split(',')[0]],
    s.hours && ['Hours', s.hours[0]], phone && ['Call', phone], !s.hours && s.area && ['Neighborhood', s.area]
  ].filter(Boolean).slice(0, 3);
  // Longer menus get more time, so every ticker moves at a readable speed.
  const pace = `style="--pace:${Math.max(40, menu.length * 6)}s"`;
  const band = {
    run: `<div class="band run" aria-hidden="true" ${pace}><div>${words}${words}</div></div>`,
    duo: `<div class="band duo" aria-hidden="true" ${pace}><div>${words}${words}</div><div>${words}${words}</div></div>`,
    tilt: `<div class="band tilt" aria-hidden="true" ${pace}><div>${words}${words}</div></div>`,
    facts: `<div class="band facts">${facts.map(([k, v]) => `<p><span>${k}</span> <b>${e(v)}</b></p>`).join('')}</div>`,
    torn: `<div class="band torn">${facts.map(([k, v]) => `<p><span>${k}</span> <b>${e(v)}</b></p>`).join('')}</div>`,
    awning: '<div class="band awning" aria-hidden="true"></div>',
    none: ''
  }[d.band];

  const parts = {
    menu: `<section class="menu m-${d.menu}" id="menu">${edge}<div class="hd"><h2>${t(...word)}</h2>${arrows}</div>${s.note ? `<p class="note">${e(s.note)}</p>` : ''}${filter}
<div class="list">
${shown}
</div><p class="nohit" hidden>${t('Nothing matches. Try another filter.', 'No hay resultados. Prueba otro filtro.')}</p>${s.tagNote ? `<p class="tagnote">${e(s.tagNote)}</p>` : ''}</section>`,
    try: `<section class="try" id="try"><div class="try-t"><h2>${t(...d.title)}</h2><p>${t(...d.lead)}</p></div><div class="wid f-${d.feature}" id="feature"></div></section>`,
    about: `<section class="about ab-${d.about}" id="about"><div class="ab-t"><h2>${s.who ?? (s.service ? t('Who we are', 'Quiénes somos') : t('Our story', 'Nuestra historia'))}</h2><p>${t(s.about, s.es?.about)}</p>${s.story ? `<ol class="story">${s.story.map(([y, x]) => `<li><b>${e(y)}</b><span>${e(x)}</span></li>`).join('')}</ol>` : ''}</div><div class="ab-p">${d.pics.map(([name, alt]) => img(pic(name), alt, '(max-width:820px) 92vw, 600px')).join('')}</div></section>`,
    visit: visit()
  };

  function visit() {
    const where = x => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name}, ${x}`)}`;
    const place = ([label, line], i) => {
      const own = s.phone?.find(p => p[0] && p[0] === label);
      return `<div class="place">${label ? `<h3>${e(label)}</h3>` : ''}<p><a href="${e(where(line))}">${e(line)}</a></p>${own ? `<p><a href="${tel(own[1])}">${e(own[1])}</a></p>` : ''}<button class="mapbtn" type="button" data-map="${e(`${s.name}, ${line}`)}">${t('Show map', 'Ver mapa')}</button></div>`;
    };
    const shown = new Set((s.address ?? []).map(x => x[0]).filter(Boolean));
    const phones = (s.phone ?? []).filter(p => !shown.has(p[0]));
    const row = (h, body) => `<div class="row-i"><h3>${h}</h3>${body}</div>`;
    const info = [
      s.address && `<div class="places">${s.address.map(place).join('')}</div>`,
      phones.length && row(t('Phone', 'Teléfono'), phones.map(([l, p]) => `<p>${l ? `${e(l)}: ` : ''}<a href="${tel(p)}">${e(p)}</a></p>`).join('')),
      s.email && row(t('Email', 'Correo'), `<p><a href="mailto:${e(s.email)}">${e(s.email)}</a></p>`),
      row(t('Hours', 'Horario'), s.hours ? `<p>${s.hours.map(e).join('<br>')}</p>` : `<p>${t('Contact us for current hours.', 'Contáctanos para saber el horario.')}</p>`),
      s.social && row(t('Follow', 'Síguenos'), `<p>${[].concat(s.social).map(u => `<a href="${e(u)}">${['Instagram', 'TikTok', 'Facebook'].find(n => u.includes(n.toLowerCase()))}</a>`).join(', ')}</p>`)
    ].filter(Boolean).join('');
    const field = (label, es, name, attrs = '', tag = 'input') => `<label><span>${t(label, es)}</span>${tag === 'input' ? `<input name="${name}" ${attrs}>` : `<textarea name="${name}" ${attrs}></textarea>`}</label>`;
    const who = field('Name', 'Nombre', 'name', 'autocomplete="name" required') + field('Email', 'Correo electrónico', 'email', 'type="email" autocomplete="email" required');
    const extra = {
      table: `<div class="pair">${field('Date', 'Fecha', 'date', 'type="date"')}${field('Guests', 'Personas', 'guests', 'type="number" min="1" max="60" inputmode="numeric"')}</div>`,
      cater: `<div class="pair">${field('Event date', 'Fecha del evento', 'date', 'type="date"')}${field('How many people?', '¿Cuántas personas?', 'guests', 'type="number" min="1" max="500" inputmode="numeric"')}</div>`,
      quote: field('Phone', 'Teléfono', 'phone', 'type="tel" autocomplete="tel"') + `<label><span>What do you need?</span><select name="service">${menu.map(m => `<option>${e(m.name)}</option>`).join('')}</select></label>`,
      basic: ''
    }[d.form];
    const title = {table: ['Plan a visit', 'Planea tu visita'], cater: ['Feeding a group?', '¿Comida para un grupo?'], quote: ['Get a quote', 'Pide una cotización'], basic: ['Say hello', 'Escríbenos']}[d.form];
    return `<section class="visit v-${d.visit}" id="visit">${d.visitPic ? img(pic(d.visitPic[0]), d.visitPic[1], '100vw') : ''}${s.entry ? `<div class="entry">${a.entry ?? ''}<h2>${e(s.entry[0])}</h2><ol>${s.entry.slice(1).map(([h, x]) => `<li><b>${e(h)}</b> <span>${e(x)}</span></li>`).join('')}</ol></div>` : ''}${d.visit === 'big' ? `<p class="huge"><a href="${phone ? tel(phone) : `mailto:${e(s.email)}`}">${e(phone ?? s.email)}</a></p>` : ''}<div class="info"><h2>${t(s.address ? 'Find us' : 'Reach us', s.address ? 'Encuéntranos' : 'Contáctanos')}</h2>${info}</div>
<div class="talk" id="contact"><form id="msg"><h2>${t(...title)}</h2>${who}${extra}${field('Message', 'Mensaje', 'message', 'required', 'textarea')}<button class="btn">${t('Send message', 'Enviar mensaje')}</button><p class="say" role="status"></p></form></div></section>`;
  }

  /* Frame */
  const links = [`<a href="#menu">${t(...word)}</a>`, d.cart === 'inline' ? '' : `<a href="#try">${t(...d.link)}</a>`, `<a href="#visit">${t('Visit', 'Visítanos')}</a>`];
  const tools = `${d.cart ? '<button class="cartbtn" type="button" data-cart>Order</button>' : ''}${two ? '<button class="lang" type="button">Español</button>' : ''}`;
  const logo = `<a class="logo" href="#top">${e(s.name)}</a>`;
  const header = d.head === 'mid'
    ? `<header class="head h-mid"><nav>${links.slice(0, 2).join('')}</nav>${logo}<nav>${links[2]}${tools}</nav></header>`
    : `<header class="head h-${d.head}">${logo}<nav>${links.join('')}${tools}</nav></header>`;

  const everyPhoto = [...d.shots, ...d.pics, ...(d.visitPic ? [d.visitPic] : [])].map(([n]) => pic(n)).concat(menu);
  const credit = [
    everyPhoto.some(p => !p.stock) && s.drawn && 'Style drawings by JC Vantage X.',
    everyPhoto.some(p => !p.stock) && !s.drawn && `Photos of ${e(s.name)} come from <a href="${e(s.site ?? '#')}">its own website</a>.`,
    everyPhoto.some(p => p.stock) && `Some ${s.service ? '' : 'dish '}photos are illustrative. <a href="/credits/">Photo credits</a>.`
  ].filter(Boolean).join(' ');
  const seal = `<svg class="seal" viewBox="0 0 200 200" aria-hidden="true"><path id="ring" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" fill="none"/><text><textPath href="#ring" textLength="470">${e(`${s.name} ✦ Austin, Texas ✦ `.repeat(s.name.length < 8 ? 2 : 1))}</textPath></text>${a.seal ?? '<circle cx="100" cy="100" r="34"/>'}</svg>`;
  const footer = `<footer class="foot ft-${d.foot}">${d.foot === 'seal' ? seal : ''}<b class="mark">${e(s.name)}</b><p>Austin, Texas. ${credit}</p></footer>`;

  // Hanging edges are drawn in the color of whatever comes before the menu.
  const before = {hero: 'var(--bg)', band: {facts: 'var(--b)', torn: 'var(--c)', awning: 'var(--bg)'}[d.band] ?? 'var(--a)', try: 'var(--bg)', about: 'var(--c)'};
  const under = d.flow.indexOf('menu') ? d.flow[d.flow.indexOf('menu') - 1] : d.band === 'none' ? 'hero' : 'band';
  // A border under the menu hangs over the next section instead.
  const next = d.flow[d.flow.indexOf('menu') + 1];
  if (dir === 'under') parts[next] = parts[next].replace('<section class', `<section style="padding-top:calc(${eh}px + clamp(50px,7vw,110px))" class`);
  if (dir === 'up' && parts[under]) parts[under] = parts[under].replace('<section class', `<section style="padding-bottom:calc(${eh}px + clamp(36px,5vw,72px))" class`);
  const room = dir === 'down' ? `--prev:${before[under]};padding-top:calc(${eh}px + clamp(40px,6vw,80px))` : dir === 'under' ? 'z-index:1' : `--prev:${before[under]}`;
  parts.menu = parts.menu.replace('<section class', `<section style="${room}" class`);
  const flow = d.flow.map(part => parts[part]).join('\n');
  // A border that stands up over the band needs somewhere to stand.
  const banded = under === 'band' && dir === 'up' ? band.replace(/^<div class="band ([a-z]+)"([^>]*?)(?: style="([^"]*)")?>/, (_, kind, rest, style) => `<div class="band ${kind}"${rest} style="${style ? style + ';' : ''}padding-bottom:${eh + 16}px">`) : band;

  const data = JSON.stringify({slug: s.slug, feature: d.feature, cart: d.cart, times, menu: menu.map(({name, desc, price, src, small, stock: st, tags, zh, es}) => ({name, desc, price, src, small, stock: st || undefined, tags, zh, es}))}).replace(/</g, '\\u003c');
  const fam = f => f.replace(/ /g, '+');
  const fonts = `https://fonts.googleapis.com/css2?family=${fam(head)}${d.weight ? `:wght@${d.weight}` : ''}${head === body ? '' : `&family=${fam(body)}:wght@400;700`}${menu.some(m => m.zh) ? '&family=Noto+Serif+SC:wght@600' : ''}&display=swap`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${bg}">
<title>${e(s.name)} | Demo by JC Vantage X</title>
<meta name="description" content="${e(s.about)}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${e(fonts)}">
<link rel="stylesheet" href="/site.css">
<style>:root{--bg:${bg};--ink:${ink};--a:${A};--ona:${onA};--b:${B};--onb:${onB};--c:${C};--onc:${onC};--head:"${head}",Georgia,serif;--body:"${body}",system-ui,sans-serif;--hw:${d.weight ? 700 : 400}}</style>
<link rel="stylesheet" href="/looks/${s.slug}.css">
</head>
<body>
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
${header}
<main id="top">
${hero}
${banded}
${flow}
</main>
${footer}
<div class="bar"><a href="${e(quick[0])}">${t(quick[1], quick[2])}</a>${d.cart ? '<button type="button" data-cart>Order</button>' : `<a href="#menu">${t(...word)}</a>`}</div>
<dialog id="dish" aria-label="Dish"><img src="data:," alt=""><div><span class="zh" lang="zh"></span><h3></h3><p class="about-dish"></p><ul class="tags"></ul><div class="buy"></div><small></small><div class="dn"><button type="button" data-step="-1" aria-label="Previous">←</button><button type="button" data-step="1" aria-label="Next">→</button><button type="button" data-close>${t('Close', 'Cerrar')}</button></div></div></dialog>
<script type="application/json" id="data">${data}</script>
<script type="module" src="/app.js"></script>
</body>
</html>
`;
}

/* ---- What a link looks like when someone texts it, and what a site looks like on a phone's home screen ----
   A site's picture is photos/share/<site>.jpg, or its card photo if it hasn't got one. photos/share/<site>-<page>.jpg is for a single page. */
const LIVE = 'https://jc-vantage-x-demo-websites.vercel.app';
// Which part of the home page a demo belongs to. An online shop isn't in any of them.
const cityOf = s => s.shop ? '' : s.estate ? 'Real estate' : /aspen/i.test(s.area ?? '') ? 'Aspen' : 'Austin';
const share = (html, s, folder = '') => {
  const pick = [folder && `photos/share/${s.slug}-${folder}.jpg`, `photos/share/${s.slug}.jpg`].find(f => f && existsSync(f)), d = design[s.slug], pic = pick ? '/' + pick : photo(s.slug, d.card ?? d.shots[0][0]).src;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1].replace(/"/g, '&quot;') ?? e(s.name), about = html.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '', icon = `photos/share/${s.slug}-icon.png`;
  // “All demos” leads back to the list the demo is on
  return html.replace('<a href="/">All demos</a>', `<a href="/${cityOf(s) ? cityOf(s).toLowerCase().replace(' ', '-') + '/' : ''}">All demos</a>`).replace('</head>', `<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${LIVE}/sites/${s.slug}/${folder ? folder + '/' : ''}">
<meta property="og:image" content="${LIVE}${pic}">${pick ? '\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">' : ''}
<meta name="twitter:card" content="summary_large_image">${existsSync(icon) ? `\n<link rel="apple-touch-icon" href="/${icon}">` : ''}
</head>`);
};
// Sites with several pages fetch the next one while you're still reaching for the link. Leave to animate the change
// is given in the page itself, because a stylesheet that's slow to arrive gives it too late.
// Browsers ignore clicks while a page change plays. So the first touch ends it, and the click goes to whatever is under it.
const HURRY = `<script>addEventListener('pagereveal',e=>{const v=e.viewTransition;if(!v)return;const skip=()=>v.skipTransition(),pass=c=>{if(c.isTrusted&&c.target===document.documentElement)document.elementFromPoint(c.clientX,c.clientY)?.closest('a,button,label,input,summary')?.click()};addEventListener('pointerdown',skip,true);addEventListener('click',pass,true);v.ready.catch(()=>{});v.finished.catch(()=>{}).then(()=>setTimeout(()=>{removeEventListener('pointerdown',skip,true);removeEventListener('click',pass,true)},500))})</script>`;
const eager = (html, slug) => ((html.includes('@view-transition') ? html : html.replace('<link rel="stylesheet"', '<style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>\n<link rel="stylesheet"')).replace('<link rel="stylesheet"', HURRY + '\n<link rel="stylesheet"')).replace('</body>', `<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/sites/${slug}/*"},"eagerness":"moderate"}]}</script>\n</body>`);

/* ---- Write everything ---- */
// Every site needs its own feature and its own page structure.
const seen = {};
for (const s of sites.filter(s => !custom[s.slug])) {
  const d = design[s.slug];
  for (const [what, value] of [['feature', d.feature], ['structure', [d.head, d.band, d.menu, d.about, d.visit, d.form, d.foot, d.flow].join()]]) {
    if (seen[what + value]) throw Error(`${s.slug} and ${seen[what + value]} have the same ${what}`);
    seen[what + value] = s.slug;
  }
}
rmSync('sites', {recursive: true, force: true});
// Files a site needs outside its own pages, like the menu its server reads
for (const [path, text] of Object.entries(extra)) writeFileSync(path, text);
for (const s of sites) {
  if (custom[s.slug]) {
    // One page comes back as text. Several come back as {folder: text}, with '' for the front page.
    const out = custom[s.slug](s, {e, money, tel, times: openTimes(s.hours), photo: name => photo(s.slug, name)}), pages = typeof out === 'string' ? {'': out} : out;
    for (const [folder, html] of Object.entries(pages)) { mkdirSync(`sites/${s.slug}/${folder}`, {recursive: true}); writeFileSync(`sites/${s.slug}/${folder ? folder + '/' : ''}index.html`, share(Object.keys(pages).length > 1 ? eager(html, s.slug) : html, s, folder)); }
    continue;
  }
  if (!existsSync(`looks/${s.slug}.css`)) throw Error(`missing looks/${s.slug}.css`);
  if (!existsSync(`features/${design[s.slug].feature}.js`)) throw Error(`missing features/${design[s.slug].feature}.js`);
  mkdirSync(`sites/${s.slug}`, {recursive: true});
  writeFileSync(`sites/${s.slug}/index.html`, share(page(s), s));
}

// A card's label, in the site's own two colors unless they're hard to read at this size. Then the text turns dark or white, and the color behind it gets a little deeper if that isn't enough.
const light = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0), contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const deeper = h => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * .97).toString(16).padStart(2, '0')).join(''), label = (back, on) => { const ok = [on, '#17122b'].find(c => contrast(c, back) >= 4.5); if (ok) return {accent: back, on: ok}; while (contrast('#ffffff', back) < 4.5) back = deeper(back); return {accent: back, on: '#ffffff'}; };
const list = inOrder(sites.map(s => {
  const d = design[s.slug], card = photo(s.slug, d.card ?? d.shots[0][0]);
  return {name: s.name, city: cityOf(s), cuisine: s.cuisine, neighborhood: s.area ?? '', type: s.type, service: s.service || undefined, shop: s.shop || undefined, items: s.menu.flatMap(([, i]) => i.map(x => x[0])).join(' '), url: `/sites/${s.slug}/`, img: card.small, feature: d.title[0], bg: d.pal[0], ink: d.pal[1], ...label(d.pal[2], d.pal[3])};
}));
writeFileSync('restaurants.json', JSON.stringify(list, null, 1) + '\n');
// The home page, and a page for each city
for (const [folder, html] of Object.entries(home(list, {e, live: LIVE, hurry: HURRY, sites, times: openTimes}))) { if (folder) mkdirSync(folder, {recursive: true}); writeFileSync(`${folder ? folder + '/' : ''}index.html`, html); }

mkdirSync('credits', {recursive: true});
const credits = [...usedStock].sort().map(k => stock[k]);
writeFileSync('credits/index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Photo credits | JC Vantage X</title>
<style>body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#fff;color:#17122b}main{max-width:900px;margin:auto;padding:48px 20px}h1{font-size:2.4rem;line-height:1.1}li{margin-bottom:10px;overflow-wrap:anywhere}a{color:#5b2be0}</style>
</head>
<body><main><p><a href="/">All demos</a></p><h1>Photo credits</h1>
<p>These illustrative photos come from Wikimedia Commons and Flickr. They were resized, and pages crop them to fit. Some were also retouched to suit the page: colors and light were changed, dishes were cut out of their backgrounds, and a printed name was taken off the place card. All other photos come from each business’s own website and belong to that business.</p>
<ul>
${credits.map(p => `<li><a href="${e(p.page)}">${e(p.title)}</a> by ${e(p.by || 'an unnamed author')}, ${p.lu ? `<a href="${e(p.lu)}">${e(p.lic)}</a>` : e(p.lic)}</li>`).join('\n')}
</ul></main></body></html>
`);
const unused = Object.keys(stock).filter(k => !usedStock.has(k));
console.log(`${sites.length} sites built, ${usedStock.size} stock photos credited${unused.length ? `, ${unused.length} stock photos unused: ${unused.join(' ')}` : ''}`);
