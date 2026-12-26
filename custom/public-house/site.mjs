// Writes Aspen Public House's five pages. Facts and menu: data/added/public-house.mjs. Looks: style.css. Behavior: main.js.
// Photographs only: no drawings, no moving pictures.
import {readFileSync} from 'node:fs';
const BASE = '/sites/public-house/', P = '/photos/public-house/';
const dims = n => { const b = readFileSync(`photos/public-house/${n}.webp`), k = b.toString('latin1', 12, 16); if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 16383) + 1, (v >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };
// The pictures on the gallery wall: [photo, caption]
const WALL = [['bar', 'The bar, on a good night'], ['coupe', 'One coupe, nearly finished'], ['citrus', 'Citrus on the copper'], ['board', 'The charcuterie board, with company'], ['backbar', 'The top shelf'], ['room', 'Under the orb chandeliers'], ['pour', 'Strained twice'], ['salmon', 'Pan-roasted salmon, caper puttanesca'], ['pass', 'On the pass'], ['cheese', 'Blue cheese and sourdough'], ['patio', 'The patio, in July']];

export default (s, {e, tel}) => {
  const phone = s.phone[0][1], call = tel(phone), addr = s.address[0][1], mail = s.email[0][1], maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Aspen Public House, ${addr}`)}`;
  const pic = (n, alt, sizes = '100vw', more = 'loading="lazy"') => { const [w, h] = dims(n); return `<img src="${P}${n}-m.webp" srcset="${P}${n}-s.webp 700w, ${P}${n}-m.webp 1300w, ${P}${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${e(alt)}" decoding="async" ${more}>`; };
  const cost = p => typeof p === 'number' ? (p % 1 ? p.toFixed(2) : String(p)) : p, find = (l, n) => s[l].flatMap(([, d]) => d).find(d => d[0].startsWith(n));
  const link = (to, text, on, more = '') => `<a href="${BASE}${to}"${on === to ? ' aria-current="page"' : ''}${more}>${text}</a>`;
  const dish = ([n, d, p]) => `<li><h4>${e(n.replace('*', ''))}${n.endsWith('*') ? '<sup>*</sup>' : ''}</h4><b>${cost(p)}</b><p>${e(d)}</p></li>`;
  const part = ([g, l]) => `<div class="part"><h3>${e(g)}</h3><ul>${l.map(dish).join('')}</ul>${g === 'Salads' ? `<p class="add">${e(s.addons).replace('*', '<sup>*</sup>')}</p>` : ''}</div>`;
  const card = (id, title, when, sections) => `<section class="bill" id="${id}" aria-labelledby="${id}-h"><header><h2 id="${id}-h">${title}</h2><p>${when}</p></header><div class="parts"><div>${sections.slice(0, 2).map(part).join('')}</div><div>${sections.slice(2).map(part).join('')}</div></div></section>`;

  const shell = (path, title, desc, body, dark = true) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#1a1e14">
<style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>
<title>${title} | Demo by JC Vantage X</title>
<meta name="description" content="${e(desc)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#262b1d"/><rect x="5" y="5" width="54" height="54" fill="none" stroke="#c8a566" stroke-width="2"/><path d="M22 48V16h12a9 9 0 0 1 0 18H22" fill="none" stroke="#c8a566" stroke-width="5"/></svg>')}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&amp;family=UnifrakturMaguntia&amp;display=swap">
<link rel="stylesheet" href="/custom/public-house/style.css">
</head>
<body class="${path ? path.replace('/', '') : 'home'}">
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header class="bar"><nav aria-label="Main">${link('menu/', 'Menu', path)}${link('house/', 'The house', path)}</nav><a class="mark" href="${BASE}"><span>Aspen</span>Public House</a><nav aria-label="More">${link('parties/', 'Private parties', path)}${link('visit/', 'Visit', path)}</nav><button class="more" type="button" aria-expanded="false" aria-controls="panel">Menu</button></header>
<div class="panel" id="panel" hidden><nav aria-label="All pages">${[['', 'Home'], ['menu/', 'The menu'], ['house/', 'The house'], ['parties/', 'Parties'], ['visit/', 'Visit']].map(([t, n]) => link(t, n, path)).join('')}</nav><p><a href="${call}">${phone}</a><br>Every day from noon</p></div>
<main id="top">
${body}
</main>
<footer class="foot"><div class="in"><a class="mark" href="${BASE}"><span>Aspen</span>Public House</a>
<i class="crest" role="img" aria-label="The Public House crest: a stag, two arrows and a fox"></i>
<div class="foot-c"><p>${e(addr.split(', ')[0])}<br>Aspen, Colorado 81611<br><a href="${maps}">Directions</a></p><p>Every day from noon until late<br>Lunch 12 to 4, dinner 4 to 10<br>Walk-ins only</p><p><a href="${call}">${phone}</a><br><a href="mailto:${mail}">${mail}</a><br><a href="https://www.instagram.com/publichouseaspen/">Instagram</a></p></div>
<p class="fine">Photographs belong to the restaurant and come from its own website. Some have been color corrected. Forms on this demo send nothing.</p></div></footer>
<script type="module" src="/custom/public-house/main.js"></script>
</body>
</html>
`;

  const frames = `<div class="wall">${WALL.map(([n, c], i) => `<button class="frame f${i + 1}" type="button" data-i="${i}" aria-label="Look closer: ${e(c)}"><span>${pic(n, '', '(max-width:820px) 46vw, 26vw')}</span></button>`).join('')}</div><dialog class="closer" aria-label="Photograph"><figure><img alt=""><figcaption></figcaption></figure><div><button type="button" data-go="-1">Previous</button><button type="button" data-close>Close</button><button type="button" data-go="1">Next</button></div></dialog><script type="application/json" id="wall">${JSON.stringify(WALL.map(([n, c]) => ({src: `${P}${n}.webp`, c})))}</script>`;

  const home = `<section class="hero">${pic('gallery', 'The dining room wall: gilt-framed photographs of old Aspen on dark olive plaster above an oxblood leather banquette', '(max-aspect-ratio:1/1) 130vh, 100vw', 'fetchpriority="high"')}
<div class="sign"><h1><span>Aspen</span>Public House</h1><p>${e(s.tag)}</p><div class="btns"><a class="btn" href="${BASE}menu/">See the menu</a><a class="quiet" href="#invite">Invite someone</a></div></div>
<p class="gatsby">A little bit Victorian, a little bit Colonial, with a splash of Great Gatsby.</p></section>

<section class="now in"><p class="status" role="status"></p><div class="times"><a href="${BASE}menu/#lunch"><h2>Lunch</h2><p>Noon to four</p></a><a href="${BASE}menu/#dinner"><h2>Dinner</h2><p>Four to ten</p></a><a href="${BASE}house/"><h2>The bar</h2><p>Noon until late</p></a></div></section>

<section class="tale"><div class="in"><figure class="wide">${pic('room', 'The dining room in the evening, with orb chandeliers and gilded columns', '(max-width:820px) 100vw, 64vw')}</figure><div class="tale-t"><h2>The opera house opened in 1889 with a bank on the ground floor.</h2><p>We think it makes a better bar. There’s copper where the cash used to be, and the kitchen does the serious business: a modern gastropub menu from chef Douglas Lopez, built with local farmers whenever he can.</p><a class="quiet" href="${BASE}house/">More about the house</a></div></div></section>

<section class="copper"><figure>${pic('backbar', 'Two shelves of bourbon and rye, lit from behind against the original brick', '100vw')}</figure><div class="in"><h2>A full bar, and it stays up late</h2><p>Local beer, craft cocktails, a very good wine list, and a top shelf worth looking up at. Most evenings end here. A few start here, too.</p></div></section>

<section class="plates in"><div class="plates-t"><h2>From the kitchen</h2><ul class="short">${[['dinner', 'Braised Short'], ['dinner', 'Pan-Roasted'], ['dinner', '8oz Hanger'], ['dinner', 'Charcuterie'], ['dinner', 'Truffle']].map(([l, n]) => dish(find(l, n))).join('')}</ul><a class="quiet" href="${BASE}menu/">The full menu</a></div>
<figure class="p1">${pic('salmon', 'Pan-roasted salmon with caper puttanesca, asparagus and grilled lemon', '(max-width:820px) 62vw, 30vw')}</figure><figure class="p2">${pic('board', 'A charcuterie board with two glasses of red wine', '(max-width:820px) 44vw, 22vw')}</figure></section>

<section class="salon"><div class="in"><h2>There’s always room for one more frame</h2></div>${frames}</section>

<section class="invite" id="invite"><div class="in"><div class="invite-t"><h2>We don’t take reservations. We do send invitations.</h2><p>Tables are first come, first served. So pick an hour, put a name on the card, and make it feel like an occasion.</p>
<form id="card" novalidate><label class="f"><span>Who are you inviting?</span><input name="to" maxlength="26" autocomplete="off"></label><label class="f"><span>From</span><input name="from" maxlength="26" autocomplete="given-name"></label><label class="f"><span>Day</span><select name="day"></select></label><label class="f"><span>Hour</span><select name="time"></select></label><div class="btns"><button class="btn" id="send" type="button">Send it</button><button class="quiet" id="save" type="button">Save the card</button><button class="quiet" id="ics" type="button">Add to calendar</button></div><p class="told" role="status"></p></form></div>
<div class="stock"><canvas width="1000" height="1400" role="img" aria-label="Your invitation"></canvas></div></div></section>`;

  const menu = `<section class="head">${pic('citrus', 'Oranges, bitters and a cocktail shaker on the copper bar', '100vw', 'fetchpriority="high"')}<h1>The menu</h1></section>
<div class="paper"><div class="pick" role="group" aria-label="Which menu"><button type="button" data-bill="lunch" aria-pressed="false">Lunch</button><button type="button" data-bill="dinner" aria-pressed="true">Dinner</button></div>
${card('lunch', 'Lunch', 'Every day, noon to four', s.lunch)}
${card('dinner', 'Dinner', 'Every day, four to ten', s.dinner)}
<p class="raw"><sup>*</sup>Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness. The menu follows the season, so a dish or two may have changed by the time you sit down.</p></div>`;

  const house = `<section class="head tall">${pic('bar', 'The long copper bar, full, with gilded columns and an antler chandelier', '100vw', 'fetchpriority="high"')}<h1>The house</h1></section>
<section class="story in"><p class="big">The Wheeler Opera House opened in April 1889, when Aspen ran on silver. Jerome B. Wheeler built the theater upstairs and put his bank down here.</p>
<div class="cols"><p>The silver went. The building stayed. Today the Wheeler still raises its curtain upstairs, and the ground floor is a lively, all-day gathering place for the town of Aspen.</p><p>The room is a little bit Victorian and a little bit Colonial, with a splash of Great Gatsby. You’ll find gilded columns, a copper bar, oxblood leather, and a wall of photographs from the Aspen that was here before us.</p><p>It’s independently owned and operated. It’s also family friendly, and the patio is one of the best seats in the middle of town.</p></div></section>
<section class="duo in"><figure>${pic('pour', 'A bartender straining a cocktail over ice at the copper bar', '(max-width:820px) 100vw, 56vw')}</figure><div><h2>Behind the bar</h2><p>Local beer on tap, craft cocktails, and an outstanding selection of wines. If you can’t decide, sit down first. The bar has opinions.</p></div></section>
<section class="duo flip in"><figure>${pic('pass', 'A cook sets a finished plate on the pass', '(max-width:820px) 100vw, 56vw')}</figure><div><h2>Behind the pass</h2><p>Executive chef Douglas Lopez comes from fine dining. He works with local farmers whenever he can, and cooks a gastropub menu you’ll only find here.</p><a class="quiet" href="${BASE}menu/">Read the menu</a></div></section>
<section class="press in"><h2>In the papers</h2><ul>${s.press.map(([p, t, u]) => `<li><a href="${e(u)}"><b>${e(p)}</b><span>${e(t)}</span></a></li>`).join('')}</ul></section>`;

  const parties = `<section class="head tall">${pic('room', 'The dining room full of guests under orb chandeliers', '100vw', 'fetchpriority="high"')}<h1>Private parties</h1></section>
<section class="ask in"><div class="ask-t"><p class="big">Rehearsal dinners, company evenings, a birthday with a zero in it. The house is a very good place to be the host.</p><p>Tell us what you’re planning and the events team will write back with the options. Prefer to write it yourself? It’s <a href="mailto:${s.events}">${s.events}</a>.</p><figure>${pic('board', 'A charcuterie board with two glasses of red wine', '(max-width:820px) 90vw, 34vw')}</figure></div>
<form id="party" novalidate><label class="f w"><span>What’s the occasion?</span><input name="what" required></label><label class="f"><span>How many guests?</span><input name="size" type="number" min="1" max="400" inputmode="numeric" required></label><label class="f"><span>What date?</span><input name="date" type="date" required></label><label class="f"><span>Your name</span><input name="name" autocomplete="name" required></label><label class="f"><span>Email or phone</span><input name="reach" autocomplete="email" required></label><label class="f w"><span>Anything else we should know?</span><textarea name="note" rows="4"></textarea></label><div class="w btns"><button class="btn">Send the inquiry</button><p class="oops" role="alert"></p></div></form><div class="thanks" id="thanks" tabindex="-1" hidden></div></section>`;

  const visit = `<section class="head tall">${pic('patio', 'Friends raising a glass on the patio beside the Wheeler’s red sandstone wall', '100vw', 'fetchpriority="high"')}<h1>Visit</h1></section>
<section class="find in"><div><h2>Find us</h2><p class="big">${e(addr.split(', ')[0])}<br>Aspen, Colorado</p><p>On the ground floor of the Wheeler Opera House, in the middle of downtown.</p><div class="btns"><a class="btn" href="${maps}">Get directions</a><button class="quiet" id="map" type="button">Show the map</button></div></div>
<div><h2>Hours</h2><dl><div><dt>Lunch</dt><dd>Every day, noon to four</dd></div><div><dt>Dinner</dt><dd>Every day, four to ten</dd></div><div><dt>The bar</dt><dd>Every day, noon until late</dd></div></dl><p class="status" role="status"></p></div>
<div><h2>Talk to us</h2><p class="big"><a href="${call}">${phone}</a></p><p><a href="mailto:${mail}">${mail}</a><br>For private parties, <a href="${BASE}parties/">start here</a>.</p></div></section><div id="mapbox" class="in" hidden></div>
<section class="qa in"><h2>Good to know</h2><dl><div><dt>Do you take reservations?</dt><dd>No. We seat walk-ins, first come, first served. For a large group or a private event, write to <a href="mailto:${s.events}">${s.events}</a>.</dd></div><div><dt>Can we bring the children?</dt><dd>Please do. We’re family friendly.</dd></div><div><dt>Is there a patio?</dt><dd>Yes, right in the middle of downtown, and one of the best in Aspen when the weather allows.</dd></div><div><dt>Are you open in the off-season?</dt><dd>Yes. We’re open all year.</dd></div></dl></section>`;

  const t = 'Aspen Public House';
  return {'': shell('', t, s.about, home), menu: shell('menu/', `Menu, ${t}`, 'Lunch from noon to four and dinner from four to ten, every day.', menu), house: shell('house/', `The house, ${t}`, 'A bar and dining room on the ground floor of the 1889 Wheeler Opera House.', house), parties: shell('parties/', `Private parties, ${t}`, 'Host a dinner or a party in the Wheeler Opera House building.', parties), visit: shell('visit/', `Visit, ${t}`, 'Hours, directions and answers. Every day from noon, walk-ins only.', visit)};
};
