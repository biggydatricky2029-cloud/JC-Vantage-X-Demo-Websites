// Writes Aspen Public House's eleven pages. Facts and menu: data/added/public-house.mjs. Looks: style.css.
// Every page is the restaurant's own green wall, and the frames are cut from a photograph of the frames that hang on it.
import {readFileSync} from 'node:fs';
import {desk, id as key} from '../desk/desk.mjs';
const BASE = '/sites/public-house/', OWN = '/photos/public-house/';
const dims = src => { const b = readFileSync('.' + src), k = b.toString('latin1', 12, 16); if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 16383) + 1, (v >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };
// The rooms on the front wall: [folder, name, photo, what's in it]
const ROOMS = [['menu', 'The menu', 'salmon', 'Pan-roasted salmon with caper puttanesca'], ['bar', 'The bar', 'backbar', 'Two shelves of whiskey lit against the old brick'], ['show', 'Before the show', '@ph-wheeler', 'The Wheeler Opera House from the street'], ['house', 'The house', '@ph-bank', 'The bank that used to be in this room'], ['wall', 'Your picture', 'coupe', 'A bartender finishing a drink in a coupe glass'], ['parties', 'Parties', 'room', 'The dining room full of guests'], ['visit', 'Visit', 'patio', 'Friends raising a glass on the patio']];
// The pictures on the gallery page: [photo, caption]
const WALL = [['bar', 'The bar, on a good night'], ['citrus', 'Citrus on the copper'], ['board', 'The charcuterie board, with company'], ['room', 'Under the orb chandeliers'], ['pour', 'Strained twice'], ['cheese', 'Blue cheese and sourdough'], ['pass', 'On the pass'], ['patio', 'The patio, in July']];

export default (s, {e, tel, photo}) => {
  const phone = s.phone[0][1], call = tel(phone), addr = s.address[0][1], mail = s.email[0][1], maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Aspen Public House, ${addr}`)}`;
  // A photo by name: the restaurant's own come in three sizes, stand-ins and historic ones in two
  const of = n => n[0] === '@' ? (p => ({src: p.src, set: [[p.small, 420], [p.src, dims(p.src)[0]]], small: p.small}))(photo(n)) : {src: `${OWN}${n}.webp`, set: [[`${OWN}${n}-s.webp`, 700], [`${OWN}${n}-m.webp`, 1300], [`${OWN}${n}.webp`, dims(`${OWN}${n}.webp`)[0]]], small: `${OWN}${n}-s.webp`};
  const pic = (n, alt, sizes = '100vw', more = 'loading="lazy"') => { const p = of(n), [w, h] = dims(p.src); return `<img src="${p.set.at(-2)[0]}" srcset="${p.set.map(([u, v]) => `${u} ${v}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${e(alt)}" decoding="async" ${more}>`; };
  const cost = p => typeof p === 'number' ? (p % 1 ? p.toFixed(2) : String(p)) : p, star = n => `${e(n.replace('*', ''))}${n.endsWith('*') ? '<sup>*</sup>' : ''}`;
  const link = (to, text, on, more = '') => `<a href="${BASE}${to}"${on === to ? ' aria-current="page"' : ''}${more}>${text}</a>`;
  const gilt = (inner, cls = '', tag = 'figure') => `<${tag} class="gilt ${cls}">${inner}</${tag}>`;
  const json = (id, data) => `<script type="application/json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

  const shell = (path, title, desc, body, script, fonts = '') => `<!DOCTYPE html>
<html lang="en" data-desk="public-house">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#181b11">
<style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>
<title>${title} | Demo by JC Vantage X</title>
<meta name="description" content="${e(desc)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#262b1d"/><rect x="5" y="5" width="54" height="54" fill="none" stroke="#c8a566" stroke-width="2"/><path d="M22 48V16h12a9 9 0 0 1 0 18H22" fill="none" stroke="#c8a566" stroke-width="5"/></svg>')}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&amp;family=UnifrakturMaguntia${fonts}&amp;display=swap">
<link rel="stylesheet" href="/custom/desk/desk.css">
<link rel="stylesheet" href="/custom/public-house/style.css">
</head>
<body class="p-${path ? path.replace('/', '') : 'home'}">
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header class="top"><nav aria-label="Main">${link('menu/', 'Menu', path)}${link('bar/', 'The bar', path)}${link('show/', 'Before the show', path)}${link('invite/', 'Invite', path)}</nav><a class="mark" href="${BASE}"><span>Aspen</span>Public House</a><nav aria-label="More">${link('house/', 'The house', path)}${link('teller/', 'The teller', path)}${link('parties/', 'Parties', path)}${link('visit/', 'Visit', path)}</nav><button class="more" type="button" aria-expanded="false" aria-controls="panel">Rooms</button></header>
<div class="panel" id="panel" hidden><nav aria-label="All pages">${[['', 'The wall'], ['menu/', 'The menu'], ['bar/', 'The bar'], ['show/', 'Before the show'], ['house/', 'The house'], ['invite/', 'Invitations'], ['teller/', 'The teller'], ['wall/', 'Your picture'], ['parties/', 'Parties'], ['visit/', 'Visit']].map(([t, n]) => link(t, n, path)).join('')}</nav><p><a href="${call}">${phone}</a><br>Every day from noon</p></div>
<main id="top">
${body}
</main>
<footer class="foot"><p>${e(addr.split(', ')[0])}, Aspen, Colorado. <a href="${maps}">Directions</a></p><p>Every day from noon until late. Walk-ins only.</p><p><a href="${call}">${phone}</a> &nbsp; <a href="mailto:${mail}">${mail}</a> &nbsp; <a href="https://www.instagram.com/publichouseaspen/">Instagram</a></p>
<p class="fine">Photographs of the room, the bar, the salmon and the charcuterie come from the restaurant’s own website. The other plates and drinks are stand-ins until the house takes its own, and the history is from public archives. <a href="/credits/">Photo credits</a>. Forms on this demo send nothing. <a href="${BASE}desk/">Owner’s desk</a></p></footer>
<script type="module" src="/custom/desk/apply.js"></script>
<script type="module" src="/custom/public-house/main.js"></script>${script ? `\n<script type="module" src="/custom/${script === 'desk' ? 'desk' : 'public-house'}/${script}.js"></script>` : ''}
</body>
</html>
`;

  /* The front wall. The frames are the site's navigation, and the light follows whoever is looking. */
  const home = `<section class="salon"><div class="sign"><h1><span>Aspen</span>Public House</h1><p>${e(s.tag)}</p><p class="status" role="status"></p><p class="tonight" data-special hidden>Tonight only: <b data-s="name"></b> <span data-s="price" data-sign="$"></span></p><div class="btns"><a class="btn" href="${BASE}menu/">See the menu</a><a class="quiet" href="${BASE}invite/">Invite someone</a></div></div>
<nav class="hang" aria-label="Rooms">${ROOMS.map(([to, name, n, alt], i) => `<a class="pic k-${to}" href="${BASE}${to}/"><span class="gilt">${pic(n, alt, '(max-width:900px) 46vw, 28vw', i < 3 ? 'fetchpriority="high"' : '')}<i class="lit" style="background-image:url(${of(n).set.at(-2)[0]})"></i></span><b class="plate">${name}</b></a>`).join('')}</nav>
<div class="dusk" aria-hidden="true"></div><div class="glow" aria-hidden="true"></div></section>`;

  /* The menu: one card, one frame. Point at a dish and it's in the picture. */
  let id = 0; const dishes = [];
  const row = d => { const [n, all, p, ph, short] = d, i = id++, q = of(ph); dishes.push({n: n.replace('*', ''), all, p: cost(p), src: q.set.at(-1)[0]}); return `<li><button type="button" data-i="${i}" data-dish="${key(n)}"><img src="${q.small}" alt="" loading="lazy" decoding="async" width="84" height="84"><span class="n">${star(n)}</span><b data-price>${cost(p)}</b><span class="s">${e(short)}</span><span class="all">${e(all)}</span></button></li>`; };
  const part = ([g, l]) => `<div class="part" data-g="${e(g)}"><h3>${e(g)}</h3><ul>${l.map(row).join('')}</ul>${g === 'Salads' ? `<p class="add">${e(s.addons).replace('*', '<sup>*</sup>')}</p>` : ''}</div>`;
  const bill = (key, title, when, l) => `<section class="bill" id="${key}" aria-labelledby="${key}-h"><header><h2 id="${key}-h">${title}</h2><p>${when}</p></header><div class="chips" role="group" aria-label="${title} sections">${l.map(([g], i) => `<button type="button" data-g="${e(g)}" aria-pressed="${!i}">${e(g)}</button>`).join('')}</div><div class="parts"><div>${l.slice(0, 2).map(part).join('')}</div><div>${l.slice(2).map(part).join('')}</div></div></section>`;
  const cards = bill('lunch', 'Lunch', 'noon to four', s.lunch) + bill('dinner', 'Dinner', 'four to ten', s.dinner);
  const menu = `<h1 class="sr">The menu</h1><div class="read"><aside class="look" aria-live="polite">${gilt('<img class="a" alt=""><img class="b" alt="">', 'main')}<h2></h2><p></p></aside>
<div class="paper"><div class="pick" role="group" aria-label="Which menu"><button type="button" data-bill="lunch" aria-pressed="false">Lunch</button><button type="button" data-bill="dinner" aria-pressed="true">Dinner</button></div>
<div class="tonight" data-special hidden><img data-s="photo" width="560" height="560" alt=""><div><i>Tonight only</i><h3 data-s="name"></h3><p data-s="about"></p></div><b data-s="price"></b></div>
${cards}
<p class="raw">In 1889 the programmes here were satin and smelled of rose water. This one’s only paper, but it comes with short ribs. <sup>*</sup>Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness.</p></div></div>${json('dishes', dishes)}`;

  /* The bar: the building's history, and something to drink at every stop */
  const bar = `<section class="years"><h1 class="sr">The bar</h1><div class="past">${gilt('<img class="a" alt=""><img class="b" alt="">', 'main')}<p class="cap"></p></div>
<div class="tell" aria-live="polite"><p class="yr"></p><p class="fact"></p><p class="ask">Ask the bar for</p><h2></h2><p class="why"></p></div>
<div class="pour">${gilt('<img class="a" alt=""><img class="b" alt="">')}</div>
<div class="rule"><input type="range" min="0" max="${s.years.length - 1}" step="1" value="0" aria-label="Move through the years"><ol>${s.years.map(([y], i) => `<li><button type="button" data-i="${i}">${y}</button></li>`).join('')}</ol></div></section>
<section class="shelf"><div class="glassy">${pic('backbar', 'Two shelves of bourbon and rye, lit from behind against the original brick', '100vw')}<div class="loupe" hidden><i></i></div></div><div class="shelf-t"><h2>The top shelf</h2><p>Take the glass and read the labels.</p></div></section>${json('years', s.years.map(([y, a, cap, fact, ask, b, why]) => ({y, a: of(a).set.at(-1)[0], cap, fact, ask, b: of(b).set.at(-1)[0], why})))}`;

  /* Before the show: pick a night upstairs, and the evening is worked out backwards from the curtain */
  const show = `<section class="stage"><div class="stage-t"><h1>Before the show</h1><p class="big">The theater is right upstairs. Pick a night and we’ll work back from the curtain.</p></div>
<div class="stubs" role="group" aria-label="Shows at the Wheeler Opera House"></div><div class="turn"><button type="button" class="quiet" data-turn="-1">Earlier shows</button><button type="button" class="quiet" data-turn="1">Later shows</button></div>
<div class="eve"><div class="eve-l">${gilt(pic('@ph-wheeler', 'The Wheeler Opera House, red sandstone against a blue sky', '(max-width:900px) 90vw, 36vw', 'fetchpriority="high"'), 'main')}</div>
<div class="eve-r"><h2 class="who"></h2><p class="when"></p><div class="chips on" role="group" aria-label="What kind of evening"><button type="button" data-kind="dinner" aria-pressed="true">Dinner first</button><button type="button" data-kind="drink" aria-pressed="false">Just a drink</button></div><ol class="clockwork" aria-live="polite"></ol><div class="btns"><button class="btn" type="button" id="tell">Send the plan</button><button class="quiet" type="button" id="cal">Add to calendar</button></div><p class="told" role="status"></p></div></div>
<p class="fine">Shows and times come from the Wheeler’s own calendar, checked December 26, 2026. Go by the time on your ticket. <a href="https://wheeleroperahouse.com/calendar/">The full calendar</a></p></section>${json('shows', s.shows)}`;

  /* The house: the bank and the bar in one picture, then a map to get lost in */
  const house = `<section class="twice"><div class="twice-t"><h1>The house</h1><p class="big">The Wheeler Opera House opened in April 1889 with a theater upstairs and Jerome Wheeler’s bank on the ground floor. The bank didn’t last. The counter did very well.</p></div>
${gilt(`<div class="wipe">${pic('bar', 'The bar today, with whiskey along the back wall', '100vw', 'class="now" fetchpriority="high"')}<div class="then">${pic('@ph-bank', 'The same room about 1890, with a row of teller windows', '100vw', 'fetchpriority="high"')}</div><i class="seam" aria-hidden="true"></i><input type="range" min="8" max="73" value="50" step=".5" aria-label="Slide between 1890 and tonight"></div>`, 'main wide')}
<div class="labels"><p>The Wheeler Bank, about 1890</p><p>The same room, tonight</p></div></section>
<section class="hunt"><div class="hunt-t"><h2>Find us in 1893</h2><p>Somebody drew every roof in Aspen the year silver crashed. The Wheeler is number 54. Take the glass and go looking.</p><p class="found" role="status"></p><button class="quiet" type="button" id="showme">Show me where</button></div>
${gilt(`<div class="chart"><img src="${photo('@ph-map').src}" alt="A bird’s-eye view of Aspen in 1893, with the mountains behind and every building drawn in" width="1500" height="1035" loading="lazy" decoding="async"><div class="loupe" hidden><i></i></div></div>`)}</section>
<section class="more-t"><div><h2>Over the corner door, the stone still says Bank</h2><p>Go and look. Then come inside. There are gilded columns, a copper bar, oxblood leather, and a wall of photographs from the Aspen that was here before us. Chef Douglas Lopez cooks a gastropub menu you’ll only find here, with local farmers whenever he can.</p></div><ul class="press">${s.press.map(([p, t, u]) => `<li><a href="${e(u)}"><b>${e(p)}</b><span>${e(t)}</span></a></li>`).join('')}</ul></section>`;

  /* Your picture: a photo of your own, framed and hung with the rest. It never leaves the visitor's device. */
  const wall = `<section class="yours"><div class="yours-t"><h1>There’s always room for one more frame</h1><p class="big">Put a picture of your night on our wall. Nothing is uploaded. It stays on your phone until you send it to someone.</p>
<form id="hangit" novalidate><label class="btn file">Choose a photo<input type="file" accept="image/*"></label><label class="f"><span>What should the plate say?</span><input name="plate" maxlength="34" autocomplete="off" placeholder="A very good table, 2026"></label><div class="chips on" role="group" aria-label="How it’s printed"><button type="button" data-tone="old" aria-pressed="true">Printed in 1889</button><button type="button" data-tone="silver" aria-pressed="false">Silver</button><button type="button" data-tone="color" aria-pressed="false">In color</button></div><div class="btns"><button class="btn" type="button" id="keep">Save it</button><button class="quiet" type="button" id="share">Send it</button></div><p class="told" role="status"></p></form></div>
<div class="yours-w">${gilt('<canvas width="1200" height="900" role="img" aria-label="Your photo, framed"></canvas>', 'main')}<b class="plate"><span>A very good table, 2026</span></b></div></section>
<section class="hung"><div class="wall">${WALL.map(([n, c], i) => `<button class="gilt g${i + 1}" type="button" data-i="${i}" aria-label="Look closer: ${e(c)}">${pic(n, '', '(max-width:820px) 46vw, 24vw')}</button>`).join('')}</div></section><dialog class="closer" aria-label="Photograph"><figure><span class="gilt"><img alt=""></span><figcaption></figcaption></figure><div><button type="button" data-go="-1">Previous</button><button type="button" data-close>Close</button><button type="button" data-go="1">Next</button></div></dialog>${json('wall', WALL.map(([n, c]) => ({src: `${OWN}${n}.webp`, c})))}`;

  const invite = `<section class="invite"><div class="invite-t"><h1>We don’t take reservations. We do send invitations.</h1><p>Tables are first come, first served. So pick an hour, put a name on the card, and make it feel like an occasion.</p>
<form id="card" novalidate><label class="f"><span>Who are you inviting?</span><input name="to" maxlength="26" autocomplete="off"></label><label class="f"><span>From</span><input name="from" maxlength="26" autocomplete="given-name"></label><label class="f"><span>Day</span><select name="day"></select></label><label class="f"><span>Hour</span><select name="time"></select></label><div class="btns"><button class="btn" id="send" type="button">Send it</button><button class="quiet" id="save" type="button">Save the card</button><button class="quiet" id="ics" type="button">Add to calendar</button></div><p class="told" role="status"></p></form></div>
<div class="stock"><canvas width="1000" height="1400" role="img" aria-label="Your invitation"></canvas></div></section>`;

  /* The teller: this room was a bank, so it splits the bill and writes the cheques */
  const till = k => s[k].map(([g, l]) => [g, l.filter(d => typeof d[2] === 'number').map(([n, , p, ph]) => [n.replace('*', ''), p, of(ph).small])]);
  const teller = `<section class="till"><div class="till-t"><h1>The teller</h1><p class="big">This room was a bank before it was a bar. We’re happy to split the bill.</p></div>
<div class="book"><div class="leaf"><div class="pick" role="group" aria-label="Which menu"><button type="button" data-bill="lunch" aria-pressed="false">Lunch</button><button type="button" data-bill="dinner" aria-pressed="true">Dinner</button></div><div class="kinds" role="group" aria-label="Part of the menu"></div><ul class="plates"></ul><form id="else" novalidate><label><span class="sr">Something else</span><input name="what" maxlength="26" placeholder="A round of drinks" autocomplete="off"></label><label><span class="sr">What it cost</span><input name="cost" inputmode="decimal" maxlength="8" placeholder="48" autocomplete="off"></label><button>Add</button></form></div>
<div class="leaf"><div class="names" role="group" aria-label="Whose account?"></div><label class="whose"><span class="sr">Name</span><input name="guest" maxlength="18" autocomplete="off"></label><p class="shared" hidden>Everyone shares these</p><ul class="entries" aria-live="polite"></ul><p class="tot"><span></span><b></b></p><button class="strike" type="button" id="leave">Close this account</button></div></div>
<div class="pay"><canvas id="cheque" width="1600" height="620" role="img" aria-label="The cheque for this guest’s share"></canvas><div class="two"><label class="f"><span>Who’s putting down the card?</span><input name="payee" maxlength="26" placeholder="Aspen Public House" autocomplete="off"></label><label class="f"><span>Tax and tip together: <output id="tip-n">30%</output></span><input type="range" id="tip" min="10" max="45" value="30"></label></div><dl class="owed"></dl><div class="btns"><button class="btn" type="button" id="send">Send the cheque</button><button class="quiet" type="button" id="keep">Save it</button><button class="quiet" type="button" id="wipe">New table</button></div><p class="told" role="status"></p></div></section>${json('menus', {lunch: till('lunch'), dinner: till('dinner')})}`;

  /* The owner's desk */
  const priced = l => l.map(([g, d]) => [g, d.map(([n, , p]) => [n, typeof p === 'number' ? cost(p) : null, 1])]), owner = desk({e, title: 'The ledger', line: 'Prices, specials, what’s run out and what everyone should know. Write it here, and it’s on the wall.', notes: ['Closed tonight for a private party. Back tomorrow at noon.', 'The patio is open.', 'The kitchen closes at eight tonight. The bar doesn’t.'], hint: ['Elk chop', 'juniper, roasted squash, red wine jus', '44'], menus: [...priced(s.dinner), ...priced(s.lunch)], views: [['../', 'The wall'], ['../menu/', 'The menu'], ['../teller/', 'The teller']], specialAt: 1});

  const parties = `<section class="host"><div class="host-l">${gilt(pic('room', 'The dining room full of guests under orb chandeliers', '(max-width:900px) 90vw, 44vw', 'fetchpriority="high"'), 'main')}</div>
<div class="host-r"><h1>Private parties</h1><p class="big">Rehearsal dinners, company evenings, a birthday with a zero in it.</p>
<form id="party" novalidate><label class="f w"><span>What’s the occasion?</span><input name="what" required></label><label class="f"><span>How many guests?</span><input name="size" type="number" min="1" max="400" inputmode="numeric" required></label><label class="f"><span>What date?</span><input name="date" type="date" required></label><label class="f"><span>Your name</span><input name="name" autocomplete="name" required></label><label class="f"><span>Email or phone</span><input name="reach" autocomplete="email" required></label><div class="w btns"><button class="btn">Send the inquiry</button><p class="oops" role="alert"></p></div><p class="w small">Or write to <a href="mailto:${s.events}">${s.events}</a>.</p></form><div class="thanks" id="thanks" tabindex="-1" hidden></div></div></section>`;

  const visit = `<section class="find"><div class="find-l">${gilt(`<div class="view">${pic('@ph-wheeler', 'The Wheeler Opera House, red sandstone against a blue sky', '(max-width:900px) 90vw, 44vw', 'fetchpriority="high"')}</div>`, 'main')}<div class="btns"><a class="btn" href="${maps}">Get directions</a><button class="quiet" id="map" type="button">Hang the map instead</button></div></div>
<div class="find-r"><h1>Visit</h1><p class="big">${e(addr.split(', ')[0])}<br>Aspen, Colorado</p><p>On the ground floor of the Wheeler Opera House, in the middle of downtown.</p><dl><div><dt>Lunch</dt><dd>noon to four</dd></div><div><dt>Dinner</dt><dd>four to ten</dd></div><div><dt>The bar</dt><dd>noon until late</dd></div></dl><p class="status" role="status"></p><p class="big"><a href="${call}">${phone}</a></p><p><a href="mailto:${mail}">${mail}</a></p></div>
<dl class="qa"><div><dt>Reservations?</dt><dd>No. Tables are first come, first served, so <a href="${BASE}invite/">send an invitation</a> instead.</dd></div><div><dt>Children?</dt><dd>Please bring them. We’re family friendly.</dd></div><div><dt>A patio?</dt><dd>Yes, right in the middle of town, when the weather allows.</dd></div><div><dt>Off-season?</dt><dd>We’re open all year.</dd></div></dl></section>`;

  const t = 'Aspen Public House';
  return {'': shell('', t, s.about, home), menu: shell('menu/', `Menu, ${t}`, 'Lunch from noon to four and dinner from four to ten, every day.', menu, 'menu'), bar: shell('bar/', `The bar, ${t}`, 'The house since 1889, with something to drink at every stop.', bar, 'bar'), show: shell('show/', `Before the show, ${t}`, 'Dinner downstairs from the Wheeler Opera House, timed to the curtain.', show, 'show'), house: shell('house/', `The house, ${t}`, 'A bar and dining room in the old bank of the 1889 Wheeler Opera House.', house, 'house'), wall: shell('wall/', `Your picture, ${t}`, 'Frame a photo of your night and hang it with ours.', wall, 'wall'), invite: shell('invite/', `Invitations, ${t}`, 'No reservations, so send an invitation.', invite, 'invite'), teller: shell('teller/', `The teller, ${t}`, 'Split the bill in the old Wheeler Bank, and get a cheque for every share.', teller, 'teller', '&amp;family=Herr+Von+Muellerhoff&amp;family=Italianno'), parties: shell('parties/', `Private parties, ${t}`, 'Host a dinner or a party in the Wheeler Opera House building.', parties, 'forms'), visit: shell('visit/', `Visit, ${t}`, 'Hours, directions and answers. Every day from noon, walk-ins only.', visit, 'forms'), desk: shell('desk/', `Owner’s desk, ${t}`, 'Where the owner changes prices, notes and specials.', owner, 'desk')};
};
