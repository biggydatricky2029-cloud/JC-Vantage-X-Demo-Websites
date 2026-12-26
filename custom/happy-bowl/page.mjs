// Writes the Bangkok Happy Bowl page. Facts and menu: data/added/bangkok-happy-bowl.mjs. The bowl: bowl.js and recipes.js. Paintings: art.mjs.
import {existsSync, readFileSync} from 'node:fs';
import {bank, boatSvg, fisher, lotus, market, north, rnd, south} from './art.mjs';
const P = '/photos/bangkok-happy-bowl/', dims = n => { const b = readFileSync(`photos/bangkok-happy-bowl/${n}.webp`), k = b.toString('latin1', 12, 16); if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 16383) + 1, (v >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };

export default (s, {e, money, tel, times}) => {
  const phone = s.phone[0][1], call = tel(phone), addr = s.address[0][1], id = x => x.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''), cost = p => typeof p === 'number' ? `$${p.toFixed(2)}` : `from ${p.replace('+', '')}`;
  const pic = (n, alt, sizes = '260px') => { const [w, h] = dims(n); return `<img src="${P}${n}.webp" srcset="${P}${n}-s.webp 360w, ${P}${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${e(alt)}" loading="lazy" decoding="async">`; };
  const face = '<svg class="face" viewBox="0 0 64 46" aria-hidden="true"><path d="M3 5h58q1 34-29 38Q2 39 3 5z" fill="#fff" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M5 11h54" stroke="currentColor" stroke-width="3"/><circle cx="23" cy="21" r="3.500" fill="currentColor"/><circle cx="41" cy="21" r="3.500" fill="currentColor"/><path d="M24 29q8 8 16 0" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg>';
  const chili = '<svg class="chili" viewBox="0 0 24 24" role="img" aria-label="Spicy"><path d="M5 5c1 9 6 14 15 14-3 3-10 3-14-1S2 9 5 5z" fill="#e5341f"/><path d="M4 6q0-3 3-4" fill="none" stroke="#2f8a3c" stroke-width="2.500" stroke-linecap="round"/></svg>';
  const tags = t => t.map(x => x === 'hot' ? chili : `<small>${x[0].toUpperCase() + x.slice(1)}</small>`).join('');
  const item = ([n, d, p, t]) => `<li><button type="button" data-dish="${e(n)}" data-hot="${t.includes('hot') ? 1 : 0}"><b>${e(n)}</b><span class="cost">${cost(p)}</span><span class="d">${e(d)}</span>${t.length ? `<span class="tags">${tags(t)}</span>` : ''}</button></li>`;
  const person = i => `<svg viewBox="0 0 60 84" aria-hidden="true"><path d="M8 84c0-26 8-34 22-34s22 8 22 34z" fill="${['#ff9ebb', '#e5341f', '#7f9df3', '#ffc84a', '#4fb06a', '#ff9ebb', '#e5341f', '#7f9df3'][i]}" stroke="#16318f" stroke-width="3"/><circle cx="30" cy="38" r="14" fill="${['#f1c7a0', '#a9704a', '#e3ae82', '#7c4d30', '#f5d3b3', '#c98e62', '#e9bb92', '#8f5b3a'][i]}" stroke="#16318f" stroke-width="3"/><g transform="translate(30 27) scale(.8)" stroke="#16318f" stroke-width="3">${i % 2 ? '<path fill="#f7faff" d="M-31 4Q-24-19-13-24H13Q24-19 31 4 0 12-31 4z"/>' : `<path fill="${['#16318f', '#5b2f1c', '#c98a2e', '#16318f'][i >> 1]}" d="M-19 10Q-24-18 0-20 24-18 19 10 12-4 0-4-12-4-19 10z"/>`}</g></svg>`;
  const long = `<svg class="hull" viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true"><path fill="#f7faff" stroke="#16318f" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linejoin="round" d="M4 6Q60 96 160 118H840Q950 96 996-2 960 42 850 46H150Q50 44 4 6z"/><path fill="none" stroke="#3f66dc" stroke-width="4" vector-effect="non-scaling-stroke" d="M40 50Q90 78 170 80H840Q920 74 962 40"/><path fill="none" stroke="#7f9df3" stroke-width="9" stroke-dasharray="1 24" stroke-linecap="round" d="M130 101H880"/></svg>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#dbe6ff">
<title>Bangkok Happy Bowl, Aspen | Demo by JC Vantage X</title>
<meta name="description" content="${e(s.about)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#16318f"/><path d="M9 20h46q1 30-23 33Q8 50 9 20z" fill="#fff"/><circle cx="25" cy="33" r="3.500" fill="#16318f"/><circle cx="39" cy="33" r="3.500" fill="#16318f"/><path d="M26 40q6 6 12 0" fill="none" stroke="#16318f" stroke-width="3" stroke-linecap="round"/></svg>')}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anuphan:wght@400..700&amp;family=Pattaya&amp;display=swap">
<link rel="stylesheet" href="/custom/happy-bowl/style.css">
</head>
<body>
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header class="bar"><a class="logo" href="#top">${face}<span>happy bowl</span></a><nav aria-label="Main"><a href="#menu">Menu</a><a href="#lunch">Lunch</a><a href="#story">Our story</a><a href="#table">Book a table</a><a href="#wishes">Reviews</a></nav><a class="btn" href="${s.order[0]}">${s.order[1]}</a></header>
<canvas class="bowl3d" aria-hidden="true"></canvas>
<main id="top">

<section class="hero" id="hero"><div class="sky"></div>${bank}<canvas class="water" aria-hidden="true"></canvas>
${boatSvg(fisher, 'boat far', '-10 -235 460 300')}${boatSvg(market, 'boat near', '-10 -135 330 190')}
<h1><small>Bangkok</small><span>happy</span> <span>bowl</span></h1>
<button class="nest n-hero" data-k="hero" type="button" aria-label="Poke the bowl"></button>
<p class="hey" aria-hidden="true"><b lang="th">สวัสดี</b><span>That’s hello.</span></p>
<div class="hero-t"><p class="tag">${e(s.tag)}</p><p class="open" hidden></p><div class="btns"><a class="btn" href="#menu">See the menu</a><a class="btn line" href="#table">Book a table</a></div></div>
</section>

<section class="market" id="menu"><div class="stage"><div class="pond" aria-hidden="true"><i></i><i></i><i></i></div>
<button class="nest n-menu" data-k="menu" type="button" aria-label="Poke the bowl"></button>
<div class="plate" aria-live="polite"><h3></h3><p></p></div>
<nav class="boats" aria-label="Menu sections">${s.menu.map(([g], i) => `<a href="#m-${id(g)}"${i ? '' : ' class="on"'}>${e(g)}</a>`).join('')}</nav></div>
<div class="list"><h2>one bowl, the whole menu</h2><p class="lead">Scroll, and the bowl fills with whatever you’re reading about.</p>
${s.menu.map(([g, items]) => `<section id="m-${id(g)}" data-g="${id(g)}"><h3>${e(g.toLowerCase())}</h3>${s.notes[g] ? `<p class="note">${e(s.notes[g])}</p>` : ''}<ul>${items.map(item).join('')}</ul></section>`).join('')}
<section class="small" data-g="end"><div><h3>for kids</h3><ul>${s.kids.map(([n, p]) => `<li><b>${e(n)}</b><span class="cost">${cost(p)}</span></li>`).join('')}</ul></div><div><h3>on the side</h3><ul>${s.sides.map(([n, p]) => `<li><b>${e(n)}</b><span class="cost">${cost(p)}</span></li>`).join('')}</ul></div></section></div></section>

<section class="spice" id="spice"><div class="pin"><button class="nest n-spice" data-k="spice" type="button" aria-label="Poke the bowl"></button><div class="in"><h2>how hot?</h2><div class="spice-t"><p class="lvl" role="status"><b>Mild</b><span>All of the flavor, none of the tears.</span></p>
<label class="dial"><span class="vh">Spice level</span><input type="range" min="0" max="100" value="0" aria-valuetext="Mild"></label><p class="ends" aria-hidden="true"><span>Mild</span><span>Spicy</span><span>Paula hot</span></p><p class="fine">Any dish, any level. Just tell us when you order.</p></div></div></div></section>

<section class="lunch" id="lunch"><div class="in"><div class="lunch-t"><h2>lunch, 11 to 3</h2><p class="now" role="status"></p><p class="lead">Smaller price, same kitchen. Every day except holidays.</p></div>
<div class="arc"><svg viewBox="0 0 700 330" aria-hidden="true"><path d="M50 300A300 270 0 0 1 650 300" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round"/><g class="sun"><circle r="40" fill="#ff9ebb"/><path d="M-15-3q4-6 8 0M7-3q4-6 8 0M-9 9q9 9 18 0" fill="none" stroke="#16318f" stroke-width="4" stroke-linecap="round"/></g></svg><p class="t0">11 AM</p><p class="t1">3 PM</p><b class="deal">$16.95</b></div>
<ul class="lunch-l">${s.lunch.map(([n, p]) => `<li><b>${e(n)}</b><span class="cost">${cost(p)}</span></li>`).join('')}</ul></div></section>

<section class="sweet" id="sweets"><div class="in"><div class="sweet-t"><h2>a bake and a scoop</h2><p class="lead">Pick one of each. They’re $25 together, and nobody has to share.</p></div>
<div class="sweet-b"><button class="nest n-sweet" data-k="sweet" type="button" aria-label="Poke the bowl"></button></div>
<form class="combo"><fieldset><legend>The bake</legend><div class="bakes">${s.bakes.map(([n, p], i) => `<label><input type="radio" name="bake" value="${e(n)}"${i ? '' : ' checked'}><span>${pic(p, '', '150px')}</span><b>${e(n)}</b></label>`).join('')}</div></fieldset>
<fieldset><legend>The scoop</legend><div class="scoops">${s.scoops.map((n, i) => `<label><input type="radio" name="scoop" value="${e(n)}"${i ? '' : ' checked'}><span>${e(n.replace(' Ice Cream', ''))}</span></label>`).join('')}</div></fieldset><p class="sum" role="status"></p></form></div>
<div class="sips"><div class="cups">${[['thai-tea', 'Thai iced tea next to a smiling boba lamp'], ['strawberry-boba', 'Strawberry boba'], ['butterfly-pea', 'Matcha with butterfly pea, blue on top and green below'], ['lychee-tea', 'Lychee green tea']].map(([n, a]) => pic(n, a, '(max-width:820px) 60vw, 300px')).join('')}</div>
<div class="in sips-l">${s.drinks.map(([g, p, l]) => `<div><h3>${e(g)} <span>${p}</span></h3><p>${l.map(e).join(', ')}</p></div>`).join('')}</div></div></section>

<section class="story" id="story"><div class="in"><h2>we repainted. the food stayed.</h2><p class="lead">For years our dining room looked like the mountains of northern Thailand. Now it’s the southern coast, with fishermen on one wall and a canal market on another. Drag the brush to see both.</p></div>
<div class="walls"><div class="wall old">${north}<b>Before</b></div><div class="wall new">${south}<b>Now</b></div><label class="brush"><span class="vh">Old paint or new paint</span><input type="range" min="0" max="100" value="58"></label><i class="edge" aria-hidden="true"></i></div>
<div class="in story-b"><figure><blockquote>“I do a lot of restaurants in a lot of communities, but this is always in our heart.”</blockquote><figcaption>Chef Paula Rungsawang Coult</figcaption></figure><figure><blockquote>“Fine cuisine, reasonably priced, affordable and accessible. That’s what we love to bring to Aspen.”</blockquote><figcaption>Kirk Coult</figcaption></figure>
<p>Paula is from Thailand, and she spent about twenty years cooking Thai food in Australia. She and Kirk opened here in 2012. There are Happy Bowls in Breckenridge, Hawaii and Florida now, but this is the first one.</p><p class="fine">Quotes from <a href="https://www.aspenpublicradio.org/arts-culture/2024-01-03/bangkok-happy-bowl-celebrates-a-new-look-and-13-years-in-business-at-its-flagship-aspen-location">Aspen Public Radio</a>, January 2024.</p></div></section>

<section class="table" id="table"><div class="in"><div class="table-t"><h2>who’s in your boat?</h2><p class="lead">Fill the seats, pick a time, and we’ll push off.</p></div>
<div class="crew"><div class="folk" aria-hidden="true">${Array.from({length: 8}, (_, i) => `<i style="--i:${i}">${person(i)}</i>`).join('')}</div>${long}</div>
<form id="book" novalidate><fieldset class="f-n"><legend>How many?</legend><div class="seats">${Array.from({length: 8}, (_, i) => `<label><input type="radio" name="size" value="${i + 1}"${i === 1 ? ' checked' : ''}><span>${i + 1}</span></label>`).join('')}</div></fieldset>
<fieldset class="f-d"><legend>What day?</legend><div class="days" id="days"></div></fieldset><label class="f"><span>What time?</span><select name="time"></select></label><label class="f"><span>Name</span><input name="name" autocomplete="name" required></label><label class="f"><span>Phone or email</span><input name="reach" autocomplete="tel" required></label><label class="f f-w"><span>Anything we should know? <small>Optional</small></span><input name="note" placeholder="Allergies, birthdays, how hot you like it"></label>
<div class="f-w go"><button class="btn">Push off</button><p class="oops" role="alert"></p></div></form><div class="float" id="float" tabindex="-1" hidden></div></div></section>

<section class="night" id="wishes"><canvas class="lamps" aria-hidden="true"></canvas><div class="in"><div class="night-t"><h2>let it fly</h2><p class="lead">In northern Thailand, people send up paper lanterns with a wish. Ours carry reviews.</p>
<form id="rate" novalidate><fieldset class="stars"><legend>How was it?</legend><div>${['Not our day', 'It was okay', 'Good', 'Really good', 'Paula good'].map((x, i) => `<label title="${x}"><input type="radio" name="stars" value="${i + 1}">${face}<span class="vh">${i + 1} out of 5, ${x}</span></label>`).join('')}<output></output></div></fieldset><label class="f"><span>Your review</span><textarea name="text" rows="3" maxlength="300" required></textarea></label><label class="f"><span>Your name</span><input name="name" autocomplete="given-name" maxlength="40" required></label><div class="go"><button class="btn">Light it</button><p class="oops" role="alert"></p></div></form></div><div class="read" role="status"><p>Tap a lantern to read it.</p></div></div></section>

<section class="visit" id="visit"><div class="in"><div><h2>come find us</h2><p class="lead">Next to Clark’s Market, a few minutes from the slopes.</p></div><dl><div><dt>Address</dt><dd><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Bangkok Happy Bowl, ${addr}`)}">${e(addr)}</a> <button class="textlink" id="map" type="button">Show map</button></dd></div><div><dt>Hours</dt><dd>Every day, 11 AM to 9 PM. Takeout until 8:30.</dd></div><div><dt>Call</dt><dd><a href="${call}">${phone}</a></dd></div><div><dt>Takeout</dt><dd><a href="${s.order[0]}">Order online</a></dd></div><div><dt>Next door</dt><dd>Our other place, ${existsSync('data/added/phatt-pho.mjs') ? '<a href="/sites/phatt-pho/">Phatt Pho</a>' : 'Phatt Pho'}. Come for the noodles, leave with a giant cookie.</dd></div></dl></div><div class="mapbox" id="mapbox" hidden></div>
<div class="bye"><button class="nest n-bye" data-k="bye" type="button" aria-label="Poke the bowl"></button><p><b lang="th">ขอบคุณ</b><span>Thank you. All gone.</span></p></div></section>
</main>
<footer class="foot"><p>Bangkok Happy Bowl, Aspen, Colorado. The 3D dishes are illustrations made for this demo, based on the restaurant’s menu. Dessert and drink photos come from its online ordering page. Bookings and reviews here are a demo, so nothing is sent.</p></footer>
<div class="dock"><a href="#menu">Menu</a><a href="${s.order[0]}">Order takeout</a></div>
<script type="application/json" id="data">${JSON.stringify({times, menu: s.menu.flatMap(([g, l]) => l.map(([n, d, p, t]) => ({n, d, p: cost(p), hot: t.includes('hot'), g: id(g)}))), photos: P}).replace(/</g, '\\u003c')}</script>
<script type="module" src="/custom/happy-bowl/main.js"></script>
</body>
</html>
`;
};
