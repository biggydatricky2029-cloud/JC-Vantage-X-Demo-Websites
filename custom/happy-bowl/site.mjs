// Writes the Bangkok Happy Bowl pages. Facts and menu: data/added/bangkok-happy-bowl.mjs. The bowl: host.js, bowl.js and recipes.js. Paintings: art.mjs. Looks: style.css. Each page has its own script.
import {existsSync, readFileSync} from 'node:fs';
import {desk, id as key} from '../desk/desk.mjs';
import {bank, boatSvg, fisher, lotus, market, north, south} from './art.mjs';
const P = '/photos/bangkok-happy-bowl/', B = '/sites/bangkok-happy-bowl/', dims = n => { const b = readFileSync(`photos/bangkok-happy-bowl/${n}.webp`), k = b.toString('latin1', 12, 16); if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 16383) + 1, (v >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };
// Every page: [folder, name, a few words for the phone menu]
const PAGES = [['', 'Home', 'Start here'], ['menu', 'Menu', 'The whole floating market'], ['hot', 'How hot?', 'Find your level'], ['sweets', 'Sweets', 'A bake, a scoop, a boba'], ['story', 'Our story', 'Two dining rooms, one chef'], ['wishes', 'Reviews', 'Send up a lantern'], ['visit', 'Visit', 'Hours and directions'], ['book', 'Book a table', 'Fill your boat']];
// The rim of a blue-and-white bowl seen from above, and the boat that carries it
const petals = Array.from({length: 26}, (_, i) => `<path d="M100 8.500Q107 16 100 24.500 93 16 100 8.500z" transform="rotate(${(i * 360 / 26).toFixed(2)} 100 100)"/>`).join('');
const SHAPES = `<svg width="0" height="0" class="defs" aria-hidden="true"><symbol id="rim" viewBox="0 0 200 200"><circle cx="100" cy="100" r="97" fill="#f7faff" stroke="#16318f" stroke-width="4"/><g fill="#3f66dc">${petals}</g><g fill="#7f9df3">${Array.from({length: 26}, (_, i) => `<circle cx="100" cy="16.500" r="2.200" transform="rotate(${((i + .5) * 360 / 26).toFixed(2)} 100 100)"/>`).join('')}</g><circle cx="100" cy="100" r="72" fill="none" stroke="#16318f" stroke-width="3.500"/></symbol>
<symbol id="skiff" viewBox="0 0 200 76" preserveAspectRatio="none"><path style="fill:var(--hull,#f7faff)" stroke="#16318f" stroke-width="4.500" stroke-linejoin="round" vector-effect="non-scaling-stroke" d="M3 5Q12 42 42 67 47 72 56 72H144Q153 72 158 67 188 42 197 2 180 24 150 27H50Q18 25 3 5z"/><path style="stroke:var(--line,#7f9df3)" fill="none" stroke-width="2.500" stroke-linecap="round" vector-effect="non-scaling-stroke" d="M17 24Q34 35 52 36H148Q166 34 183 22"/></symbol></svg>`;

export default (s, {e, money, tel, times, photo}) => {
  const phone = s.phone[0][1], call = tel(phone), addr = s.address[0][1], id = x => x.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''), cost = p => typeof p === 'number' ? `$${p.toFixed(2)}` : `from ${p.replace('+', '')}`, to = k => B + (k ? k + '/' : ''), maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Bangkok Happy Bowl, ${addr}`)}`;
  const pic = (n, alt, sizes = '260px') => { const [w, h] = dims(n); return `<img src="${P}${n}.webp" srcset="${P}${n}-s.webp 360w, ${P}${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${e(alt)}" loading="lazy" decoding="async">`; };
  const face = '<svg class="face" viewBox="0 0 64 46" aria-hidden="true"><path d="M3 5h58q1 34-29 38Q2 39 3 5z" fill="#fff" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M5 11h54" stroke="currentColor" stroke-width="3"/><circle cx="23" cy="21" r="3.500" fill="currentColor"/><circle cx="41" cy="21" r="3.500" fill="currentColor"/><path d="M24 29q8 8 16 0" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg>';
  const shot = n => { const k = s.photos[n]; if (k[0] !== '@') return `${P}${k}-s.webp`; const q = photo(k); return q.small ?? q.src; }, china = (n, eager) => `<span class="china"><img src="${shot(n)}" width="260" height="260" alt=""${eager ? '' : ' loading="lazy"'} decoding="async"><svg aria-hidden="true"><use href="#rim"/></svg></span>`, hull = '<svg class="hull1" aria-hidden="true"><use href="#skiff"/></svg>';
  const person = i => `<svg viewBox="0 0 60 84" aria-hidden="true"><path d="M8 84c0-26 8-34 22-34s22 8 22 34z" fill="${['#ff9ebb', '#e5341f', '#7f9df3', '#ffc84a', '#4fb06a', '#ff9ebb', '#e5341f', '#7f9df3'][i]}" stroke="#16318f" stroke-width="3"/><circle cx="30" cy="38" r="14" fill="${['#f1c7a0', '#a9704a', '#e3ae82', '#7c4d30', '#f5d3b3', '#c98e62', '#e9bb92', '#8f5b3a'][i]}" stroke="#16318f" stroke-width="3"/><g transform="translate(30 27) scale(.8)" stroke="#16318f" stroke-width="3">${i % 2 ? '<path fill="#f7faff" d="M-31 4Q-24-19-13-24H13Q24-19 31 4 0 12-31 4z"/>' : `<path fill="${['#16318f', '#5b2f1c', '#c98a2e', '#16318f'][i >> 1]}" d="M-19 10Q-24-18 0-20 24-18 19 10 12-4 0-4-12-4-19 10z"/>`}</g></svg>`;
  const long = `<svg class="hull" viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true"><path fill="#f7faff" stroke="#16318f" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linejoin="round" d="M4 6Q60 96 160 118H840Q950 96 996-2 960 42 850 46H150Q50 44 4 6z"/><path fill="none" stroke="#3f66dc" stroke-width="4" vector-effect="non-scaling-stroke" d="M40 50Q90 78 170 80H840Q920 74 962 40"/><path fill="none" stroke="#7f9df3" stroke-width="9" stroke-dasharray="1 24" stroke-linecap="round" d="M130 101H880"/></svg>`;
  const nest = cls => `<div class="nest ${cls}"><canvas class="bowl3d" aria-hidden="true"></canvas><button class="poke" type="button" aria-label="Poke the bowl"></button></div>`;

  /* ---- The floating market: every category is a boat ---- */
  const all = {}; s.menu.forEach(([g, l]) => l.forEach(([n, d, p, t]) => { all[n] = {n, d, p: cost(p), t, g: id(g)}; }));
  const LUNCH = {'Thai Laksa': 'Thai Laksa Bowl', 'Cashew Nut': 'Pad Cashew Nut', 'Veggie Delight': 'Vegan Veggie Delight'}, KID = {'Thai Fried Rice with Chicken': 'Thai Fried Rice'};
  const dish = (n, price = all[n].p, name = n, when = '') => `<li><button type="button" class="dish" data-dish="${e(n)}" data-desk-id="${key(when + name)}" data-name="${e(name)}" data-cost="${price}" data-tags="${all[n].t.join(',')}">${china(n)}<b>${e(name)}</b><span class="cost" data-price>${price}</span></button></li>`;
  const GROUPS = [{k: 'lunch', n: 'Lunch', h: 'lunch, 11 to 3', cover: 'Pad See Ew', note: '<span class="noon" role="status"></span> Smaller price, same kitchen. Every day except holidays.', items: s.lunch.map(([n, p]) => dish(LUNCH[n] ?? n, cost(p), n, 'Lunch '))}, ...s.menu.map(([g, l]) => ({k: id(g), n: g, h: g.toLowerCase(), cover: {'Appetizers': 'Crab Rangoon', 'Soup': 'Tom Kha', 'Curry bowls': 'Yellow Curry', 'Salads': 'Papaya Salad', 'Noodles & rice': 'Pad Thai', 'Specialties': 'Hawaiian Fried Rice', 'Stir-fried': 'Orange Chicken', 'Vegan corner': 'Pad Ginger Tofu'}[g], note: s.notes[g] ? e(s.notes[g]) : '', items: l.map(([n]) => dish(n))})), {k: 'kids-sides', n: 'Kids & sides', h: 'kids & sides', cover: 'Thai Fried Rice', note: 'Small bowls for small people, and a few things for the table.', items: s.kids.map(([n, p]) => dish(KID[n] ?? n, cost(p), n, 'Kids ')), more: `<ul class="sides">${s.sides.map(([n, p]) => `<li><b>${e(n)}</b> <span class="cost">${cost(p)}</span></li>`).join('')}</ul>`}];
  const TRIES = [['Massaman Curry', 'Pad See Ew', 'Thai Fried Rice'], ['Green Curry', 'Pad Kee Moa', 'Tom Yum'], ['Papaya Salad', 'Larb Gai', 'Pad Ka-Pow']];

  /* ---- Around every page ---- */
  const icon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#16318f"/><path d="M9 20h46q1 30-23 33Q8 50 9 20z" fill="#fff"/><circle cx="25" cy="33" r="3.500" fill="#16318f"/><circle cx="39" cy="33" r="3.500" fill="#16318f"/><path d="M26 40q6 6 12 0" fill="none" stroke="#16318f" stroke-width="3" stroke-linecap="round"/></svg>')}`;
  const page = (k, title, about, main, data = {}) => `<!DOCTYPE html>
<html lang="en" data-desk="bangkok-happy-bowl" data-desk-note=".demo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#dbe6ff">
<title>${title} | Demo by JC Vantage X</title>
<meta name="description" content="${e(about)}">
<link rel="icon" href="${icon}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anuphan:wght@400..700&amp;family=Pattaya&amp;display=swap">
<link rel="stylesheet" href="/custom/desk/desk.css">
<link rel="stylesheet" href="/custom/happy-bowl/style.css">
</head>
<body class="p-${k || 'home'}">
${SHAPES}
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header class="bar"><a class="logo" href="${B}"${k ? '' : ' aria-current="page"'}>${face}<span>happy bowl</span></a><nav aria-label="Pages">${PAGES.slice(1, 7).map(([n, t]) => `<a href="${to(n)}"${n === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><a class="btn" href="${to('book')}"${k === 'book' ? ' aria-current="page"' : ''}>Book a table</a><button class="more" type="button" aria-expanded="false" aria-controls="pages" aria-label="All pages"><i></i><i></i><i></i></button></header>
${main}
<footer class="foot"><p><a href="${maps}">${e(addr)}</a> <a href="${call}">${phone}</a> <a href="${s.order[0]}">${s.order[1]}</a> <a href="/credits/">Photo credits</a> <a href="${to('desk')}">Owner’s desk</a></p><p class="tiny">The 3D dishes are illustrations made for this demo, based on the restaurant’s menu. Dessert and drink photos, the crab rangoon and the orange chicken come from its online ordering page. The other dish photos are credited stand-ins. Bookings and reviews here are a demo, so nothing is sent.</p></footer>
<div class="dock"><a href="${to('menu')}"${k === 'menu' ? ' aria-current="page"' : ''}>Menu</a><a href="${to('book')}"${k === 'book' ? ' aria-current="page"' : ''}>Book a table</a></div>
<dialog id="pages" aria-label="All pages"><ul>${PAGES.map(([n, t, x]) => `<li><a href="${to(n)}"${n === k ? ' aria-current="page"' : ''}><b>${t}</b><span>${x}</span></a></li>`).join('')}</ul><button class="btn line" type="button" data-shut>Close</button></dialog>
<script type="application/json" id="data">${JSON.stringify({times, photos: P, ...data}).replace(/</g, '\\u003c')}</script>
<script type="module" src="/custom/desk/apply.js"></script>
<script type="module" src="/custom/happy-bowl/main.js"></script>
<script type="module" src="/custom/${k === 'desk' ? 'desk' : 'happy-bowl'}/${k || 'home'}.js"></script>
</body>
</html>
`;
  const ferry = (k, inside, title, text, i) => `<li style="--i:${i}"><a class="ferry" href="${to(k)}">${inside}${hull}<b>${title}</b></a><p>${text}</p></li>`;

  const num = p => typeof p === 'number' ? p.toFixed(2) : (m => m?.length === 1 ? m[0] : null)(String(p).match(/\d[\d.,]*/g)); // “from $15” can be changed, too
  const owner = desk({e, title: 'the kitchen', line: 'Paula’s side of the pass. Change something, and the phone changes with it.', notes: ['Closed tonight for a private party. See you tomorrow.', 'Lunch is on until three.', 'The kitchen closes at eight tonight.'], hint: ['Soft-shell crab curry', 'yellow curry, egg, celery', '29.00'],
    menus: [...s.menu.map(([g, l]) => [g, l.map(([n, , p]) => [n, num(p), 1])]), ['Lunch, 11 to 3', s.lunch.map(([n, p]) => ['Lunch ' + n, num(p), 1])], ['Kids', s.kids.map(([n, p]) => ['Kids ' + n, num(p), 1])]], views: [[B, 'Home'], [to('menu'), 'Menu']]});

  return {
    desk: page('desk', 'Owner’s desk | Bangkok Happy Bowl, Aspen', 'Where the owner changes prices, notes and specials.', `<main class="office">${owner}</main>`),
    '': page('', 'Bangkok Happy Bowl, Aspen', s.about, `<main>
<section class="hero" id="hero"><div class="sky"></div>${bank}<canvas class="water" aria-hidden="true"></canvas>
${boatSvg(fisher, 'boat far', '-10 -235 460 300')}${boatSvg(market, 'boat near', '-10 -135 330 190')}
<h1><small>Bangkok</small><span>happy</span> <span>bowl</span></h1>
${nest('n-hero')}
<p class="hey" aria-hidden="true"><b lang="th">สวัสดี</b><span>That’s hello.</span></p>
<div class="hero-t"><p class="tag">${e(s.tag)}</p><p class="open" hidden></p><div class="btns"><a class="btn" href="${to('menu')}">See the menu</a><a class="btn line" href="${to('book')}">Book a table</a></div></div>
</section>
<section class="canal"><aside class="tonight" data-special hidden><span data-frame><img data-s="photo" width="560" height="560" alt=""></span><div><i>Only today</i><h3 data-s="name"></h3><p data-s="about"></p></div><b data-s="price" data-sign="$"></b></aside><h2>hop on</h2><canvas class="water" aria-hidden="true"></canvas><ul>${ferry('menu', china('Pad Thai'), 'menu', 'Forty dishes, ten boats. Everything’s got a picture.', 0)}${ferry('hot', china('Green Curry'), 'how hot?', 'Turn it up and we’ll tell you what to order.', 1)}${ferry('sweets', `<span class="china"><img src="${P}thai-tea-cake-s.webp" width="260" height="260" alt="" loading="lazy" decoding="async"><svg aria-hidden="true"><use href="#rim"/></svg></span>`, 'sweets', 'A cake, a scoop, and a boba for the road.', 2)}${ferry('book', `<span class="two">${person(0)}${person(3)}</span>`, 'book', 'Fill the seats and we’ll push off.', 3)}</ul></section>
</main>`),

    menu: page('menu', 'Menu | Bangkok Happy Bowl, Aspen', 'Curries, noodles, soups and stir-fries at Bangkok Happy Bowl in Aspen, with a photo of every dish. Lunch specials from 11 to 3.', `<main class="market"><h1 class="vh">Menu</h1>
<div class="fleet"><canvas class="water" aria-hidden="true"></canvas><div class="boats" role="tablist" aria-label="Menu">${GROUPS.map((g, i) => `<button type="button" role="tab" class="skiff" id="t-${g.k}" aria-controls="${g.k}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''} style="--i:${i}" aria-label="${e(g.n)}">${china(g.cover, true)}${hull}<b>${e(g.n.split(' ')[0])}</b></button>`).join('')}</div></div>
<div class="stage"><div class="pond" aria-hidden="true"><i></i><i></i><i></i></div>${nest('n-menu')}<div class="plate" aria-live="polite"><h2></h2><p class="d"></p><p class="tags"></p><p class="thai"><b lang="th"></b><button class="textlink" type="button" id="say" hidden>Hear it in Thai</button></p></div></div>
<div class="deck"><div class="fits" role="group" aria-label="Only show">${[['vegan', 'Vegan'], ['gluten free', 'Gluten free'], ['mild', 'Not spicy']].map(([k, n]) => `<button type="button" aria-pressed="false" data-fit="${k}">${n}</button>`).join('')}<output></output></div>
${GROUPS.map((g, i) => `<section role="tabpanel" id="${g.k}" aria-labelledby="t-${g.k}"${i ? ' hidden' : ''}><h2>${e(g.h)}</h2>${g.note ? `<p class="note">${g.note}</p>` : ''}<ul class="bowls${g.items.length < 5 ? ' few' : ''}">${g.items.join('')}</ul>${g.more ?? ''}</section>`).join('\n')}</div>
</main>`, {dishes: Object.fromEntries(Object.values(all).map(({n, d, t}) => [n, {d, t, th: s.thai[n]}]))}),

    hot: page('hot', 'How hot? | Bangkok Happy Bowl, Aspen', 'Mild, spicy or Paula hot. Turn the dial and Bangkok Happy Bowl in Aspen tells you where to start.', `<main class="spice" id="spice"><h1>how hot?</h1>
<div class="heatbox">${nest('n-spice')}</div>
<div class="spice-t"><p class="lvl" role="status"><b>Mild</b><span>All of the flavor, none of the tears.</span></p><label class="dial"><span class="vh">Spice level</span><input type="range" min="0" max="100" value="0" aria-valuetext="Mild"></label><p class="ends" aria-hidden="true"><span>Mild</span><span>Spicy</span><span>Paula hot</span></p><p class="fine">Any dish, any level. Just tell us when you order.</p></div>
<div class="tries"><h2>start here</h2>${TRIES.map((l, i) => `<ul class="bowls"${i ? ' hidden' : ''}>${l.map(n => `<li><a class="dish" href="${to('menu')}?dish=${encodeURIComponent(n)}">${china(n, true)}<b>${e(n)}</b><span class="cost">${all[n].p}</span></a></li>`).join('')}</ul>`).join('')}</div></main>`),

    sweets: page('sweets', 'Sweets and drinks | Bangkok Happy Bowl, Aspen', 'Pick a cake and a scoop for $25, or a boba for the road, at Bangkok Happy Bowl in Aspen.', `<main class="sweet"><div class="in"><div class="sweet-t"><h1>a bake and a scoop</h1><p class="lead">Pick one of each. They’re $25 together, and nobody has to share.</p></div>
<div class="sweet-b">${nest('n-sweet')}</div>
<form class="combo"><fieldset><legend>The bake</legend><div class="bakes">${s.bakes.map(([n, p], i) => `<label><input type="radio" name="bake" value="${e(n)}"${i ? '' : ' checked'}><span>${pic(p, '', '150px')}</span><b>${e(n)}</b></label>`).join('')}</div></fieldset>
<fieldset><legend>The scoop</legend><div class="scoops">${s.scoops.map((n, i) => `<label><input type="radio" name="scoop" value="${e(n)}"${i ? '' : ' checked'}><span>${e(n.replace(' Ice Cream', ''))}</span></label>`).join('')}</div></fieldset><p class="sum" role="status"></p></form></div>
<section class="sips"><h2>and something cold</h2><ul>${s.drinks.map(([g, p, l], i) => `<li>${pic(['thai-tea', 'strawberry-boba', 'passionfruit-tea', 'butterfly-pea'][i], ['Thai iced tea next to a smiling boba lamp', 'Strawberry boba', 'Passionfruit tea', 'Matcha with butterfly pea, blue on top and green below'][i], '(max-width:820px) 40vw, 300px')}<div><h3>${e(g)} <span>${p}</span></h3><p>${l.map(e).join(', ')}</p></div></li>`).join('')}</ul></section></main>`),

    story: page('story', 'Our story | Bangkok Happy Bowl, Aspen', 'Chef Paula Rungsawang Coult and Kirk Coult opened Bangkok Happy Bowl in Aspen in 2012.', `<main class="story"><div class="in story-a"><div><h1>we repainted. the food stayed.</h1><p class="lead">For years our dining room looked like the mountains of northern Thailand. Now it’s the southern coast, with fishermen on one wall and a canal market on another. Drag the brush to see both.</p></div>
<div class="walls"><div class="wall old">${north}<b>Before</b></div><div class="wall new">${south}<b>Now</b></div><label class="brush"><span class="vh">Old paint or new paint</span><input type="range" min="0" max="100" value="58"></label><i class="edge" aria-hidden="true"></i></div></div>
<div class="in story-b"><div class="said"><figure><blockquote>“I do a lot of restaurants in a lot of communities, but this is always in our heart.”</blockquote><figcaption>Chef Paula Rungsawang Coult</figcaption></figure><figure><blockquote>“Fine cuisine, reasonably priced, affordable and accessible. That’s what we love to bring to Aspen.”</blockquote><figcaption>Kirk Coult</figcaption></figure></div>
<div class="story-c">${nest('n-story')}<p>Paula is from Thailand, and she spent about twenty years cooking Thai food in Australia. She and Kirk opened here in 2012. There are Happy Bowls in Breckenridge, Hawaii and Florida now, but this is the first one.</p><p class="fine">Quotes from <a href="https://www.aspenpublicradio.org/arts-culture/2024-01-03/bangkok-happy-bowl-celebrates-a-new-look-and-13-years-in-business-at-its-flagship-aspen-location">Aspen Public Radio</a>, January 2024.</p></div></div></main>`),

    book: page('book', 'Book a table | Bangkok Happy Bowl, Aspen', 'Fill your boat and pick a time at Bangkok Happy Bowl in Aspen.', `<main class="table"><div class="in"><div class="table-t"><h1>who’s in your boat?</h1><p class="lead">Fill the seats, pick a time, and we’ll push off.</p></div>
<div class="crew"><div class="folk" aria-hidden="true">${Array.from({length: 8}, (_, i) => `<i style="--i:${i}">${person(i)}</i>`).join('')}</div>${long}</div>
<form id="book" novalidate><fieldset class="f-n"><legend>How many?</legend><div class="seats">${Array.from({length: 8}, (_, i) => `<label><input type="radio" name="size" value="${i + 1}"${i === 1 ? ' checked' : ''}><span>${i + 1}</span></label>`).join('')}</div></fieldset>
<fieldset class="f-d"><legend>What day?</legend><div class="days" id="days"></div></fieldset><label class="f"><span>What time?</span><select name="time"></select></label><label class="f"><span>Name</span><input name="name" autocomplete="name" required></label><label class="f"><span>Phone or email</span><input name="reach" autocomplete="tel" required></label><label class="f f-w"><span>Anything we should know? <small>Optional</small></span><input name="note" placeholder="Allergies, birthdays, how hot you like it"></label>
<div class="f-w go"><button class="btn">Push off</button><p class="oops" role="alert"></p></div></form><div class="float" id="float" tabindex="-1" hidden></div></div></main>`),

    wishes: page('wishes', 'Reviews | Bangkok Happy Bowl, Aspen', 'Light a paper lantern and leave a review for Bangkok Happy Bowl in Aspen.', `<main class="night" id="wishes"><canvas class="lamps" aria-hidden="true"></canvas><div class="in"><div class="night-t"><h1>let it fly</h1><p class="lead">In northern Thailand, people send up paper lanterns with a wish. Ours carry reviews.</p>
<form id="rate" novalidate><fieldset class="stars"><legend>How was it?</legend><div>${['Not our day', 'It was okay', 'Good', 'Really good', 'Paula good'].map((x, i) => `<label title="${x}"><input type="radio" name="stars" value="${i + 1}">${face}<span class="vh">${i + 1} out of 5, ${x}</span></label>`).join('')}<output></output></div></fieldset><label class="f"><span>Your review</span><textarea name="text" rows="3" maxlength="300" required></textarea></label><label class="f"><span>Your name</span><input name="name" autocomplete="given-name" maxlength="40" required></label><div class="go"><button class="btn">Light it</button><p class="oops" role="alert"></p></div></form></div><div class="read" role="status"><p>Tap a lantern to read it.</p></div></div></main>`),

    visit: page('visit', 'Visit | Bangkok Happy Bowl, Aspen', `Find Bangkok Happy Bowl at ${addr}, next to Clark’s Market. Every day, 11 AM to 9 PM.`, `<main class="visit"><div class="in"><div><h1>come find us</h1><p class="lead">Next to Clark’s Market, a few minutes from the slopes.</p>${nest('n-bye')}<p class="bye"><b lang="th">ขอบคุณ</b><span>Thank you. All gone.</span></p></div><dl><div><dt>Address</dt><dd><a href="${maps}">${e(addr)}</a> <button class="textlink" id="map" type="button">Show map</button></dd></div><div><dt>Hours</dt><dd>Every day, 11 AM to 9 PM. Takeout until 8:30.</dd></div><div><dt>Call</dt><dd><a href="${call}">${phone}</a></dd></div><div><dt>Takeout</dt><dd><a href="${s.order[0]}">Order online</a></dd></div><div><dt>Next door</dt><dd>Our other place, ${existsSync('data/added/phatt-pho.mjs') ? '<a href="/sites/phatt-pho/">Phatt Pho</a>' : 'Phatt Pho'}. Come for the noodles, leave with a giant cookie.</dd></div></dl></div><div class="mapbox" id="mapbox" hidden></div></main>`)
  };
};
