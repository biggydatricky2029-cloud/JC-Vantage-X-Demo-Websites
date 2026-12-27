// Writes the Taco Piña pages. Facts and menu: data/added/taco-pina.mjs. Drawings: art.mjs. Looks: style.css. Behavior: one script per page, and main.js on all of them.
import {desk, id as key, plain} from '../desk/desk.mjs';
import {P, box, mark, leaves, diamonds} from './art.mjs';

const B = '/sites/taco-pina/', to = k => B + (k ? k + '/' : '');
// Every page: [folder, name, a few words for the phone menu, in the top bar or not]
const PAGES = [['', 'Home', 'Start here'], ['menu', 'Menu', 'Breakfast to dessert', 1], ['tacos', 'Build a taco', 'Nine fillings, seven toppings', 1], ['table', 'For a group', 'We’ll set the table', 1], ['catering', 'Catering', 'Taco bars and private events', 1], ['margaritas', 'The bar', 'Margaritas, tequila, beer', 1], ['place', 'Our place', 'How it came together', 1], ['visit', 'Visit', 'Hours, map, phone', 1], ['reviews', 'Leave a review', 'Tell us how it was']];
// The menu, from the crown of the pineapple down
const SLICES = ['breakfast', 'starters', 'soups-salads', 'tostadas-tacos', 'quesadillas-burritos', 'plates', 'sandwiches', 'margaritas', 'sweets-kids'];
const WHEN = {breakfast: 'Monday to Friday, 9 AM to noon', margaritas: 'At the bar and at your table'};

export default (s, {e, money, tel, times, photo}) => {
  const id = x => x.toLowerCase().normalize('NFD').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''), phone = s.phone[0][1], call = tel(phone), addr = s.address[0][1], maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Taco Piña, ${addr}`)}`, mail = `mailto:${s.email}`;
  const cost = p => typeof p === 'number' ? money(p) : e(p);
  // A photo of their own. The small one is for phones and little frames.
  const pic = (name, alt, sizes, more = 'loading="lazy"') => { const [w, h] = box(name).match(/\d+/g), [sw] = box(name + '-s').match(/\d+/g); return `<img src="${P}${name}.webp" srcset="${P}${name}-s.webp ${sw}w, ${P}${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${e(alt)}" decoding="async" ${more}>`; };
  const sec = {}; s.menu.forEach(([name, items]) => { sec[id(name)] = {name, items: items.map(([n, about, price, pict, more = {}]) => ({name: n, key: key(n), about, price, photo: pict, own: !!pict && pict[0] !== '@', sec: id(name), ...more}))}; });
  const every = Object.values(sec).flatMap(v => v.items), dish = n => every.find(m => m.name === n), src = (m, big) => { const q = photo(m.photo); return big ? q.src : q.small ?? q.src; };
  const words = m => `<h3>${e(m.name)}</h3>${m.about ? `<p>${e(m.about)}</p>` : ''}`, price = m => `<p class="cost"><span data-price>${cost(m.price)}</span>${m.or ? `<small>${e(m.or)}</small>` : ''}</p>`;
  // Ordering and paying happen on the restaurant's own Toast page. Every order link opens in the same tab, so a guest's cart there keeps filling up.
  const shop = s.order[0], toast = k => s.links[k] ? `${shop}/${s.links[k]}` : shop, TAB = 'target="toast"', NEW = '<span class="vh">, in a new tab</span>';
  // Drinks have no button. A dish without a known price gets one once Toast says it can be ordered.
  const add = m => m.sec === 'margaritas' ? '' : m.fillings ? `<a class="add" href="${to('tacos')}">Build one</a>` : `<a class="add" href="${toast(m.key)}" ${TAB}${typeof m.price === 'number' ? '' : ' hidden'}>Order<span class="vh"> ${e(m.name)} online, in a new tab</span></a>`;
  const own = m => `<li class="dish own" data-dish="${m.key}"><button class="look" type="button" data-open="${m.key}" aria-label="See ${e(m.name)} up close">${pic(m.photo, '', '(max-width:820px) 92vw, 320px', `loading="lazy"${m.at ? ` style="object-position:${m.at}"` : ''}`)}</button><div class="t">${words(m)}</div><div class="b">${price(m)}${add(m)}</div></li>`;
  const small = m => `<li class="dish" data-dish="${m.key}"><img class="thumb" src="${src(m)}" width="96" height="96" alt="" loading="lazy" decoding="async"><div class="t">${words(m)}</div><div class="b">${price(m)}${add(m)}</div></li>`;
  const panel = (k, i) => {
    const {name, items} = sec[k], list = items.filter(m => m.photo), mine = list.filter(m => m.own), others = list.filter(m => !m.own), jugs = items.filter(m => !m.photo);
    return `<section class="panel" role="tabpanel" id="${k}" aria-labelledby="t-${k}"${i ? ' hidden' : ''}><header><h2>${e(name)}</h2>${WHEN[k] ? `<p>${WHEN[k]}</p>` : ''}</header>${mine.length ? `<ul class="house n${mine.length}">${mine.map(own).join('')}</ul>` : ''}<ul class="rest">${others.map(small).join('')}</ul>${jugs.length ? `<ul class="plain">${jugs.map(m => `<li data-dish="${m.key}"><b>${e(m.name)}</b> <span>${e(m.about)}</span> <i data-price>${cost(m.price)}</i></li>`).join('')}</ul>` : ''}</section>`;
  };

  /* ---- Around every page ---- */
  const icon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#16244f"/><g fill="#fff"><path d="M32 5l5 13 9-6-4 12H22l-4-12 9 6z"/><path d="M32 25c9 0 14 7 14 17s-6 17-14 17-14-7-14-17 5-17 14-17z"/></g><path d="M20 34l24 18M20 46l18 12M26 27l20 15M44 34L20 52M44 46L26 58M38 27L18 42" stroke="#16244f" stroke-width="2.4"/></svg>')}`;
  const page = (k, title, about, main, {script = k || 'home', data = {}, more = ''} = {}) => `<!DOCTYPE html>
<html lang="en" data-desk="taco-pina" data-desk-note=".demo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#16244f">
<title>${title} | Preview by JC Vantage X</title>
<meta name="description" content="${e(about)}">
<link rel="icon" href="${icon}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..750&amp;family=Rosarivo:ital@0;1&amp;display=swap">
<link rel="stylesheet" href="/custom/desk/desk.css">
<link rel="stylesheet" href="/custom/taco-pina/style.css">
</head>
<body class="p-${k || 'home'}">
<svg width="0" height="0" class="defs" aria-hidden="true">${mark}</svg>
<div class="demo">Preview by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header class="bar"><a class="logo" href="${B}"${k ? '' : ' aria-current="page"'}><svg aria-hidden="true"><use href="#pina"/></svg><span>taco piña</span></a><nav aria-label="Pages">${PAGES.filter(x => x[3]).map(([n, t]) => `<a href="${to(n)}"${n === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><div class="tools"><button class="lang" type="button" lang="es">Español</button><a class="get" href="${shop}" ${TAB}>Order<span class="vh"> online, in a new tab</span></a><button class="more" type="button" aria-expanded="false" aria-controls="pages" aria-label="All pages"><i></i><i></i></button></div></header>
${main}
<footer class="foot"><div class="tile" aria-hidden="true"></div><div class="foot-in"><a class="logo" href="${B}"><svg aria-hidden="true"><use href="#pina"/></svg><span>taco piña</span></a>
<div><h2>Find us</h2><p><a href="${maps}">${e(addr)}</a></p></div>
<div><h2>Hours</h2><p>Monday to Friday, 9 AM to 9 PM</p><p>Saturday and Sunday, noon to 9 PM</p></div>
<div><h2>Talk to us</h2><p><a href="${call}">${phone}</a></p><p><a href="${mail}">${s.email}</a></p></div>
<ul><li><a href="${to('reviews')}">Leave a review</a></li><li><a href="/credits/">Photo credits</a></li><li><a href="${to('desk')}">Owner’s desk</a></li></ul></div>
<p class="small">Photos of the restaurant and its largest dishes belong to Taco Piña and the people who took them. The smaller dish photos are credited stand-ins until the kitchen photographs its own.</p></footer>
<dialog id="pages" aria-label="All pages"><ol>${PAGES.map(([n, t, x]) => `<li><a href="${to(n)}"${n === k ? ' aria-current="page"' : ''}><b>${t}</b><span>${x}</span></a></li>`).join('')}<li><a href="${shop}" ${TAB}><b>Order online</b><span>For pickup</span></a></li></ol><button class="btn line" type="button" data-shut>Close</button></dialog>
${more}<script type="application/json" id="data">${JSON.stringify({times, ...data}).replace(/</g, '\\u003c')}</script>
<script type="module" src="/custom/desk/apply.js"></script>
<script type="module" src="/custom/taco-pina/main.js"></script>
<script type="module" src="/custom/${script === 'desk' ? 'desk' : 'taco-pina'}/${script}.js"></script>
</body>
</html>
`;
  const closer = `<dialog id="closer" aria-labelledby="closer-h"><button class="x" type="button" data-close aria-label="Close"></button><img src="data:," alt=""><div><h2 id="closer-h"></h2><p class="lead"></p><p class="cost"></p><a class="btn" href="${shop}" ${TAB}>Order online${NEW}</a></div></dialog>\n`;

  /* ---- Setting the table for a group. [name, price, what it's for, photo, cut out or not, no meat, its dish, how many of it, its filling] ---- */
  const plate = (n, role, veg = 0) => { const m = dish(n), whole = m.cut && !['sandwich', 'chimichanga'].includes(m.cut); return [n, m.price, role, whole ? `${P}${m.cut}-s.webp` : src(m), +!!whole, veg, m.key, 1]; }, taco = (n, f, img) => [n, dish('Tacos').price * 4, 'main', img, 0, +(f === 'Mushroom + veggie'), 'tacos', 4, f];
  const feast = [...[['Chips + Guacamole', 1], ['Street Corn', 1], ['Chips + Salsa', 1], ['Queso Fundido'], ['Loaded Nachos'], ['Dip Trio', 1], ['Chile Relleno', 1], ['Classic Ceviche'], ['Tostada de Ceviche']].map(([n, v]) => plate(n, 'start', v)), ...[['Crispy Quesabirrias'], ['Camarones a la Diabla'], ['Piña Fajitas'], ['Fajitas'], ['Chimichanga'], ['Crispy Cheese Birria Sandwich'], ['Enchiladas'], ['Carne Asada'], ['Piña Burrito'], ['Birriamen'], ['Pozole Verde'], ['Piña Burger'], ['Mushroom & Veggie Fajitas', 1]].map(([n, v]) => plate(n, 'main', v)), taco('Four birria tacos', 'Birria', src(dish('Tacos'))), taco('Four steak tacos', 'Steak', src(dish('Tacos'))), taco('Four veggie tacos', 'Mushroom + veggie', photo('@btacos').small), plate('Churros', 'sweet', 1), plate('Homemade Cake', 'sweet', 1)];

  const num = p => typeof p === 'number' ? p % 1 ? p.toFixed(2) : String(p) : null;
  const owner = desk({e, title: 'Owner’s desk', line: 'Change something here and watch it happen on the phone.', notes: ['Closed tonight for a private party. See you tomorrow.', 'The patio is open.', 'The kitchen closes at eight tonight.'], hint: ['Elk barbacoa tacos', 'slow-cooked, with pickled onion', '24'],
    menus: SLICES.map(k => [sec[k].name, sec[k].items.map(m => [m.name, num(m.price), 1])]), views: [[B, 'Home'], [to('menu'), 'Menu'], [to('tacos'), 'Build a taco']], paper: {brand: 'taco piña', foot: `${addr}. ${phone}.`, sets: [['Lunch and dinner', SLICES.filter(k => k !== 'breakfast' && k !== 'margaritas')], ['Breakfast', ['breakfast'], WHEN.breakfast], ['The bar', ['margaritas']]].map(([name, l, note]) => ({name, note, groups: l.map(k => [l.length > 1 ? sec[k].name : '', sec[k].items.map(m => [m.name, [m.about, m.or].filter(Boolean).join('. '), plain(m.price)])])})), card: ['../menu/', 'Our menu', 'Point your phone’s camera here.']}});
  const neon = diamonds(200, 334, 146, 180, 56, 68, 3.2), hours = `<dl class="hrs"><div data-d="1 2 3 4 5"><dt>Monday to Friday</dt><dd>9 AM to 9 PM<small>Breakfast until noon, all-day menu from 11</small></dd></div><div data-d="6 0"><dt>Saturday and Sunday</dt><dd>Noon to 9 PM<small>All-day menu</small></dd></div></dl>`;
  const tile = (n, alt, big) => { const m = dish(n); return `<li${big ? ' class="big"' : ''} data-dish="${m.key}"><a href="${to('menu')}#${m.sec}">${pic(m.photo, alt, big ? '(max-width:820px) 92vw, 620px' : '(max-width:820px) 46vw, 310px')}<b>${e(m.name)}</b><span data-price>${cost(m.price)}</span></a></li>`; };
  const card = (k, img, alt, title, text) => `<li><a href="${to(k)}">${pic(img, alt, '(max-width:820px) 92vw, 400px')}<b>${title}</b><span>${text}</span></a></li>`;

  return {
    desk: page('desk', 'Owner’s desk | Taco Piña, Aspen', 'Where the owner changes prices, notes and specials, and checks the connection to Toast.', `<main class="office">${owner}<section class="link-up" id="toast"><h2>Toast</h2><p class="up-s" role="status">Checking the connection…</p><ul class="up-l" hidden></ul></section></main>`, {data: {names: every.map(m => [m.key, m.name])}, more: '<script type="module" src="/custom/taco-pina/check.js"></script>\n'}),

    '': page('', 'Taco Piña, Mexican restaurant in Aspen', s.about, `<main class="home">
<section class="hero" id="hero"><div class="room" aria-hidden="true"><i class="brick"></i><i class="sun"></i><i class="night"></i><i class="glow"></i></div>
<h1><span aria-hidden="true">taco piña</span><span class="vh">Taco Piña, Mexican restaurant in Aspen, Colorado</span></h1>
<div class="room" aria-hidden="true"><i class="relief"></i><i class="slab"></i><i class="front"></i><i class="cast"></i><i class="dusk"></i></div>
<div class="stand"><canvas class="fruit" aria-hidden="true"></canvas><svg class="flat" aria-hidden="true" hidden><use href="#pina"/></svg></div>
<div class="hello"><p class="tag">${e(s.tag)}</p><div class="btns"><a class="btn gold" href="${to('menu')}">See the menu</a><a class="btn" href="${to('tacos')}">Build a taco</a></div><p class="open" hidden></p></div>
<label class="dimmer"><span>Lights</span><input type="range" min="0" max="100" value="100" aria-label="Lights in the room"></label></section>
<section class="kitchen in"><aside class="tonight" data-special hidden><span data-frame><img data-s="photo" width="560" height="560" alt=""></span><div><i>Today only</i><h3 data-s="name"></h3><p data-s="about"></p></div><b data-s="price" data-sign="$"></b></aside>
<header class="head"><h2>From the kitchen</h2><a class="link" href="${to('menu')}">See the whole menu</a></header>
<ul class="tiles">${tile('Crispy Quesabirrias', 'Crispy quesabirria tacos on a blue plate with consommé and a margarita', true)}${tile('Piña Fajitas', 'Steak, chicken, shrimp and peppers served in half a pineapple')}${tile('Classic Ceviche', 'Shrimp ceviche under a fan of avocado')}${tile('Birriamen', 'Birria ramen with shredded beef and radish')}${tile('Pozole Verde', 'Green pozole in a clay pot, topped with lettuce and radish')}</ul></section>
<section class="duo in"><a class="duo-t" href="${to('tacos')}"><img src="${P}taco.webp" ${box('taco')} alt="" loading="lazy" decoding="async"><div><h2>Build a taco</h2><p>Nine fillings, seven toppings. Watch it come together, then order it.</p><span class="btn line">Build yours</span></div></a>
<div class="tuesday" id="tuesday"><h2>Taco Tuesday</h2><p class="tue-p">$14</p><p>Two tacos, rice and beans. All day, every Tuesday.</p><p class="tue-n" role="status"></p></div></section>
<section class="in"><ul class="cards">${card('table', 'spread', 'Breakfast dishes and sweet bread on a wooden board', 'Ordering for a group?', 'Tell us how many, and we’ll set the table.')}${card('catering', 'tray', 'A catering tray of tacos with radish and pickled onion', 'Catering', 'Taco bars, private dinners and whole-restaurant events.')}${card('place', 'neon-art', 'A painting of a pineapple with glowing neon leaves on a wood wall', 'Our place', 'From an empty room to a full house.')}</ul></section></main>`),

    menu: page('menu', 'Menu | Taco Piña, Aspen', 'Breakfast, tacos, quesabirrias, plates and margaritas at Taco Piña in Aspen. Order for pickup.', `<main class="carta" id="carta"><h1 class="vh">Menu</h1>
<div class="plate"><canvas class="fruit" aria-hidden="true"></canvas><svg class="flat" aria-hidden="true" hidden><use href="#pina"/></svg>
<div class="tabs" role="tablist" aria-label="Menu" aria-orientation="vertical">${SLICES.map((k, i) => `<button type="button" role="tab" id="t-${k}" aria-controls="${k}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${e(sec[k].name)}</button>`).join('')}</div>
<div class="nudge"><button class="link" type="button" id="decide">Choose for me</button><p class="said" role="status"></p></div></div>
<div class="panels">${SLICES.map(panel).join('\n')}<p class="fine">Prices and dishes change with the season. Please tell us about any allergies before you order.</p></div>
</main>`, {more: closer}),

    tacos: page('tacos', 'Build a taco | Taco Piña, Aspen', 'Nine fillings and seven toppings. Build your taco at Taco Piña in Aspen, then order it.', `<main class="build"><div class="maker in" id="maker">
<div class="maker-c"><div class="taco3d"><i class="shade"></i><canvas aria-hidden="true"></canvas></div><p class="named" role="status"><b></b><span></span></p></div>
<form class="maker-f" novalidate><div class="maker-h" data-dish="tacos"><h1>Build a taco</h1><p class="cost"><span data-price>$8</span><small>shrimp $9</small></p></div>
<fieldset><legend>Filling</legend><div class="chips">${dish('Tacos').fillings.map(([n], i) => `<label><input type="radio" name="fill" value="${e(n)}"${i ? '' : ' checked'}><span>${e(n)}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>On top</legend><div class="chips tops">${dish('Tacos').tops.map(n => `<label><input type="checkbox" name="top" value="${n}"${['Onion', 'Cilantro'].includes(n) ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>
<p class="run" role="status"><i aria-hidden="true"></i><b></b><span></span></p>
<div class="buy"><a class="btn" id="get-taco" href="${toast('Birria')}" ${TAB}><span>Order this taco</span> <b>${cost(dish('Tacos').price)}</b>${NEW}</a></div><p class="fine">Our ordering page opens in a new tab. Check your toppings there before you pay.</p>
<p class="also"><button class="link" type="button" id="shuffle">Surprise me</button><button class="link" type="button" id="snap">Save a picture</button></p></form></div></main>`, {data: {shop, tacos: Object.fromEntries(dish('Tacos').fillings.map(([n, , p]) => [n, {price: p ?? dish('Tacos').price, link: toast(n)}]))}}),

    table: page('table', 'For a group | Taco Piña, Aspen', 'Say how many of you there are, and we’ll set the table. Group orders at Taco Piña in Aspen.', `<main class="feast"><div class="in feast-in"><div class="spread"><div class="seats" aria-hidden="true"></div><div class="top"></div></div>
<form id="feed" novalidate><h1>Set the table</h1><p class="lead">Tell us how many, and we’ll suggest a spread. Tap a plate to swap it.</p><label class="many"><span>How many of you?</span><output>4</output><input type="range" name="many" min="2" max="12" value="4"></label>
<fieldset><legend>How hungry?</legend><div class="chips">${[['A few bites', 0], ['Dinner', 1], ['A feast', 2]].map(([t, v]) => `<label><input type="radio" name="how" value="${v}"${v === 1 ? ' checked' : ''}><span>${t}</span></label>`).join('')}<label><input type="checkbox" name="veg"><span>Someone’s vegetarian</span></label></div></fieldset>
<p class="swapped" role="status"></p><div class="slip"><ul></ul><p class="all"><b></b> <span></span></p></div><div class="btns"><a class="btn" id="next" href="${shop}" ${TAB}><span>Order it online</span> <b></b>${NEW}</a><button class="link" type="button" id="copy">Copy the list</button><button class="link" type="button" id="again">Start over</button></div><p class="fine" id="steps">One dish at a time. We’ll tick each one off here, so you won’t lose your place.</p></form></div></main>`, {data: {shop, pool: feast.map(p => [...p.slice(0, 7), p[7], toast(p[8] ?? p[6]), p[8] ?? ''])}}),

    catering: page('catering', 'Catering and private events | Taco Piña, Aspen', 'Taco bars, a private dining room and whole-restaurant events. Catering in Aspen by Taco Piña.', `<main class="cater"><div class="in cater-in"><div class="cater-l"><h1>Catering and private events</h1><p class="lead">Taco bars for the office, private dinners in our own room, or the whole restaurant. Tell us about your event, and we’ll build a menu around your group and your budget.</p>
<div class="four">${pic('tray', 'A tray of tacos with radish, lime and pickled onion', '(max-width:820px) 46vw, 300px')}${pic('buffet', 'A taco bar: salsas in baskets, cheese, lettuce and cilantro on a plaid cloth', '(max-width:820px) 46vw, 300px')}${pic('platter', 'A platter of tacos topped with cilantro, radish and crema', '(max-width:820px) 46vw, 300px')}${pic('cups', 'Small bowls of chilaquiles beside cups of a red drink with dried citrus', '(max-width:820px) 46vw, 300px')}</div></div>
<form id="event" novalidate><fieldset><legend>Where?</legend><div class="chips">${['Your place', 'Our private room', 'The whole restaurant'].map((t, i) => `<label><input type="radio" name="where" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Which taco bar?</legend><div class="bars">${s.catering.map(([n, a, l], i) => `<label><input type="radio" name="bar" value="${n}"${i === 1 ? ' checked' : ''}><span><b>${n}</b><i>${a}</i>${l.map(x => `<small>${x}</small>`).join('')}</span></label>`).join('')}<label class="own-m"><input type="radio" name="bar" value="Something else"><span><b>Something else</b><i>Tacos, salads and soups for an office lunch, or a menu of your own</i></span></label></div></fieldset>
<div class="pair"><label class="f"><span>How many guests?</span><input name="guests" type="number" inputmode="numeric" min="1" max="999" placeholder="40"></label><label class="f"><span>What day?</span><input name="date" type="date"></label></div>
<div class="pair"><label class="f"><span>Your name</span><input name="name" autocomplete="name" maxlength="60"></label><label class="f"><span>Phone or email</span><input name="reach" autocomplete="email" maxlength="80"></label></div>
<label class="f"><span>Anything else? <small>Optional</small></span><textarea name="more" rows="2" maxlength="600"></textarea></label>
<p class="oops" role="alert"></p><div class="btns"><button class="btn gold">Write the email</button><a class="btn line" href="${call}">Call ${phone}</a></div><p class="fine">Pricing depends on your menu, so we’ll send you a quote.</p></form>
<div class="wrote" id="wrote" tabindex="-1" hidden><h2>Ready to send</h2><p>Your email app should have opened with this in it. If it didn’t, copy the message and send it to <a href="${mail}">${s.email}</a>.</p><pre></pre><div class="btns"><button class="btn" type="button" id="copy">Copy the message</button><button class="link" type="button" id="edit">Change something</button></div></div></div></main>`, {data: {email: s.email}}),

    margaritas: page('margaritas', 'The bar | Taco Piña, Aspen', 'Frozen margaritas, tequila, palomas and beer at Taco Piña in Aspen.', `<main class="barp"><div class="in barp-in"><div class="stir"><div class="glass">${pic('frozen', 'A frozen margarita from above, half red and half white, with a salted rim', '(max-width:820px) 94vw, 620px', 'fetchpriority="high"')}<canvas width="560" height="560" aria-hidden="true"></canvas><img class="lime" src="${P}lime.webp" ${box('lime')} alt="" decoding="async"></div><div class="btns"><button class="btn line" type="button" id="stir">Stir it</button><button class="link" type="button" id="unstir" hidden>Pour a fresh one</button></div></div>
<div class="pour"><div class="pour-h"><div><h1>The bar</h1><p class="lead">Margaritas by the glass, the liter or the gallon. The frozen one comes in two colors, so go ahead and give it a stir.</p></div>${pic('shots', 'Shots in blue-rimmed glasses with lime wedges dusted in chile', '220px')}</div>
<ul class="sizes">${[['A glass', 'House Margarita, Rocks'], ['A liter', 'A liter of margarita'], ['A gallon', 'A gallon of margarita']].map(([t, n]) => `<li data-dish="${dish(n).key}"><span>${t}</span><b data-price>${cost(dish(n).price)}</b></li>`).join('')}</ul>
<ul class="drinks">${sec.margaritas.items.filter(m => m.photo && m.name !== 'House Margarita, Rocks').map(m => `<li data-dish="${m.key}"><img src="${src(m)}" width="64" height="64" alt="" loading="lazy" decoding="async"><div><b>${e(m.name)}</b>${m.about ? `<span>${e(m.about)}</span>` : ''}</div><i data-price>${cost(m.price)}</i></li>`).join('')}</ul></div></div></main>`),

    place: page('place', 'Our place | Taco Piña, Aspen', 'How Taco Piña in Aspen came together, from the floor plan to the neon pineapple.', `<main class="place"><div class="in place-h"><h1>From an empty room to a full house</h1><p class="lead">${e(s.about)}</p></div>
<ol class="reel" aria-label="How the restaurant came together">${[['plan', 'The floor plan, with the bar and tables drawn in', 'The plan', 'Tables by the windows, a long bar, and an open kitchen behind it.'], ['empty', 'The empty room, with a pile of broken glass on the floor', 'The empty room', 'High ceilings and good light. The rest came later.'], ['building', 'The half-built bar with its patterned tile and a new brick floor', 'The bar', 'Brick on the floor, and star-patterned tile on the bar.'], ['window', 'High-top tables and green stools by the windows', 'The dining room', 'Green steel stools, high-tops and big windows.'], ['neon-art', 'A painting of a pineapple with glowing neon leaves', 'The pineapple', 'Neon leaves on a wall of reclaimed wood.']].map(([n, alt, t, x], i) => `<li${i === 4 ? ' class="on"' : ''}><button type="button" aria-expanded="${i === 4}">${pic(n, alt, '(max-width:820px) 92vw, 620px')}<b><i>${i + 1}</i>${t}</b><span>${x}</span></button></li>`).join('')}</ol>
<div class="in walls"><figure>${pic('posters', 'Framed posters from classic Mexican films, high on a white wall', '(max-width:820px) 92vw, 720px')}<figcaption>Classic Mexican film posters watch over the dining room.</figcaption></figure><figure>${pic('yucca', 'A yucca in a steel planter by the front windows', '(max-width:820px) 92vw, 340px')}<figcaption>The yuccas get the best seat.</figcaption></figure></div></main>`),

    visit: page('visit', 'Visit | Taco Piña, Aspen', `Find Taco Piña at ${addr}. Hours, map and phone.`, `<main class="visit"><div class="in visit-in"><div class="visit-t"><h1>Look for the pineapple</h1>
<dl class="facts"><div><dt>Address</dt><dd><a href="${maps}">${e(addr)}</a></dd></div><div><dt>Phone</dt><dd><a href="${call}">${phone}</a></dd></div><div><dt>Email</dt><dd><a href="${mail}">${s.email}</a></dd></div></dl>
<h2>Hours</h2>${hours}<div class="btns"><a class="btn gold" href="${shop}" ${TAB}>Order online${NEW}</a><a class="btn line" href="${maps}">Get directions</a></div></div>
<div class="visit-p"><div class="signpic">${pic('sign', 'The Taco Piña sign, white letters and a pineapple on dark blue', '(max-width:820px) 92vw, 620px', 'fetchpriority="high"')}</div>${pic('storefront', 'The front of the building under a blue winter sky', '(max-width:820px) 92vw, 620px')}</div></div>
<div class="in mapwrap"><button class="btn line" type="button" id="map" aria-expanded="false">Show the map</button><div class="mapbox" id="mapbox" hidden></div></div></main>`),

    reviews: page('reviews', 'Leave a review | Taco Piña, Aspen', 'Tell Taco Piña in Aspen how it was. Write your review here, then post it on Google.', `<main class="saloon" id="wall"><div class="planks" aria-hidden="true"></div><div class="in wall-in"><div class="neon" aria-hidden="true"><svg viewBox="0 0 400 540"><g class="crown" fill="none">${leaves(200, 166, 1.950).join('')}</g><g class="eyes">${neon.map(([x, y]) => `<path d="M${x} ${y - 27}L${x + 22} ${y} ${x} ${y + 27} ${x - 22} ${y}z" data-d="${Math.hypot(x - 200, (y - 334) * .8).toFixed(0)}"/>`).join('')}</g></svg></div>
<form id="rate" novalidate><h1>How was it?</h1><p class="lead">Write it here, then post it on Google, where the next guest will see it.</p><label class="f"><span>Your review</span><textarea name="text" rows="6" maxlength="1200" placeholder="What did you order? How was it?"></textarea></label><p class="oops" role="alert"></p><div class="btns"><button class="btn gold">Copy it and open Google</button><a class="link" href="${mail}?subject=${encodeURIComponent('A note about my visit')}">Tell us privately instead</a></div><p class="fine" role="status"></p></form></div></main>`, {data: {google: maps.replace(/&amp;/g, '&')}})
  };
};
