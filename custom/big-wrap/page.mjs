// Writes the Big Wrap's page. Facts and menu: data/added/big-wrap.mjs. Looks: style.css. Behavior: main.js and the files it loads.
import {readFileSync} from 'node:fs';
import {LOGO} from './logo.mjs';
const P = '/photos/big-wrap/';
// Every wrap keeps a lettering style of its own, the way the printed menu does it
export const FACE = {hail: 'Ultra', doc: 'Rammetto One', babs: 'Bowlby One', thai: 'Kanit', kick: 'Londrina Solid', rock: 'Bungee Inline', pesto: 'Knewave', potato: 'Gravitas One', chow: 'Bangers', zilla: 'Dela Gothic One', eden: 'Chicle', mexican: 'Sancreek'};
const dims = n => { const b = readFileSync(`photos/big-wrap/${n}.webp`), k = b.toString('latin1', 12, 16); if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 16383) + 1, (v >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };

export default (s, {e, tel}) => {
  const phone = s.phone[0][1], call = tel(phone), addr = s.address[0][1], maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Big Wrap, ${addr}`)}`, cost = n => `$${n % 1 ? n.toFixed(2) : n}`;
  const pic = (n, alt, sizes, more = 'loading="lazy"') => { const [w, h] = dims(n), [sw] = dims(n + '-s'); return `<img src="${P}${n}.webp" srcset="${P}${n}-s.webp ${sw}w, ${P}${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${e(alt)}" decoding="async" ${more}>`; };
  const p = (d, more = '') => `<path d="${d}"${more}/>`, letter = ([white, ...ink]) => p(white, ' fill="#fff"') + ink.map(d => p(d)).join('');
  const logo = (cls, sun = true) => `<svg class="${cls}" viewBox="0 0 144 144" role="img" aria-label="The Big Wrap"><g class="rays">${LOGO.rays.map(d => p(d)).join('')}</g>${sun ? p(LOGO.swirl, ' class="swirl"') : ''}<g class="the">${p(LOGO.the)}</g><g class="b">${letter(LOGO.b)}</g><g class="i">${letter(LOGO.i)}</g><g class="g">${letter(LOGO.g)}</g><g class="w">${p(LOGO.wrap)}</g></svg>`;
  const faces = Object.values(FACE).filter(f => f !== 'Bowlby One').map(f => `family=${f.replace(/ /g, '+')}${f === 'Kanit' || f === 'Londrina Solid' ? ':wght@900' : ''}`).join('&amp;'), letters = encodeURIComponent([...new Set(s.wraps.map(w => w[1]).join(''))].join(''));
  const add = (id, name, price, text = 'Add') => `<button class="add" type="button" data-add="${id}" data-name="${e(name)}" data-price="${price}">${text}<span class="hid"> ${e(name)}</span></button>`;
  const wrap = ([id, name, about, , , , notes], i) => `<li class="wrap" data-id="${id}" data-notes="${notes.join(' ')}"><button type="button" aria-label="${e(name)}: look inside"><canvas class="coil" data-i="${i}" aria-hidden="true"></canvas><h3 style="font-family:'${FACE[id]}','Bowlby One'">${e(name)}</h3></button><p>${e(about)}</p>${notes.length ? `<p class="notes">${notes.map(n => n === 'peanuts' ? 'Has peanuts' : i === 1 || i === 7 ? 'Meatless' : 'Can be meatless').join('. ')}.</p>` : ''}</li>`;
  const line = ([n, d, price], id) => `<li><div><b>${e(n)}</b>${d ? `<p>${e(d)}</p>` : ''}</div><span>${cost(price)}</span>${add(id, n, price)}</li>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#e51b27">
<title>The Big Wrap, Aspen | Demo by JC Vantage X</title>
<meta name="description" content="${e(s.about)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="58 6 40 40"><rect x="58" y="6" width="40" height="40" fill="#e51b27"/><path d="${LOGO.swirl}"/></svg>`)}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..900&amp;family=Bowlby+One&amp;display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${faces}&amp;text=${letters}&amp;display=swap">
<link rel="stylesheet" href="/custom/big-wrap/style.css">
</head>
<body>
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header class="bar"><a class="mark" href="#top">${logo('mini')}</a><nav aria-label="Main"><a href="#wraps">Wraps</a><a href="#roll">Roll your own</a><a href="#more">Tacos &amp; salads</a><a href="#blend">Smoothies</a><a href="#down">Find us</a></nav><a class="phone" href="${call}">${phone}</a><button class="bag" type="button" data-ticket>Order <b>0</b></button></header>
<main id="top">

<section class="hero"><h1>${logo('sign', false)}</h1>
<div class="food">${pic('basket', 'A wrap cut in half, packed with chicken, corn, black beans, rice and pesto, with tortilla chips on chili-print paper', '(max-width:820px) 96vw, 60vw', 'fetchpriority="high"')}</div>
<div class="say"><p>${e(s.tag)} <span class="nowrap">Downstairs in Aspen</span> since 1996.</p><div class="btns"><a class="btn y" href="#roll">Roll your own</a><a class="btn w" href="#wraps">See the wraps</a></div><p class="open" role="status"></p></div>
<canvas class="sun" aria-hidden="true"></canvas></section>

<section class="wall" id="wraps"><div class="in"><div class="wall-h"><h2>Twelve wraps.<br>Twelve dollars each.</h2><div><p>Tap one to unroll it and see what’s inside. Any of them can go naked: the same fillings in a bowl, no tortilla.</p><div class="sift" role="group" aria-label="Show"><button type="button" data-sift="meatless" aria-pressed="false">Meatless</button><button type="button" data-sift="nopeanuts" aria-pressed="false">No peanuts</button><span role="status"></span></div></div></div>
<ul class="wraps">${s.wraps.map(wrap).join('')}</ul></div></section>

<section class="roll" id="roll"><div class="in"><div class="lamps" aria-hidden="true"><i></i><i></i><i></i></div><div class="roll-t"><h2>Lots of decisions</h2><p>That’s how the menu describes the Mexican: a flour tortilla, Spanish rice, lettuce, and the rest is up to you.</p></div>
<div class="desk"><canvas aria-hidden="true"></canvas><p class="cue" role="status"></p></div>
<form class="picks">${s.build.map(([q, many, opts], g) => `<fieldset data-many="${many}"><legend>${q}</legend>${opts.map(([n, , plus], i) => `<label><input type="${many > 1 || opts.length < 2 ? 'checkbox' : 'radio'}" name="g${g}" value="${i}"><span>${e(n)}${plus ? ` +$${plus}` : ''}</span></label>`).join('')}</fieldset>`).join('')}<fieldset><legend>Tortilla</legend><label><input type="checkbox" name="naked"><span>Go naked</span></label></fieldset></form>
<div class="roll-b"><button class="btn y" type="button" id="rollit">Roll it</button><p class="sum"><b>$12</b><span></span></p><button class="btn w" type="button" id="keep">Add to order</button><button class="plain" type="button" id="again">Start over</button></div></div></section>

<section class="more" id="more"><div class="in">
<article class="cut tacos"><h2>Tacos</h2><p>${e(s.tacos.about)}</p><div class="taco-n" role="group" aria-label="How many">${[1, 2, 3].map(n => `<button type="button" data-n="${n}" aria-pressed="${n === 2}"><b>${n}</b><span>${n === 1 ? 'taco' : 'tacos'}</span></button>`).join('')}</div><label class="tick"><input type="checkbox" id="guac"><span>With guacamole</span></label><div class="line"><output id="taco-sum">$8</output><button class="btn k" type="button" id="taco-add">Add tacos</button></div></article>
<article class="cut kids"><h2>Little Wrapscals</h2><p>For smaller mountaineers. ${cost(s.kids.price)} each.</p><ul class="list">${s.kids.list.map(([n, d], i) => line([n, d, s.kids.price], 'kid' + i)).join('')}</ul></article>
<article class="cut salads"><div><h2>Salads</h2><p>${e(s.salads.about)}</p><div class="plus" role="group" aria-label="Salad with">${['Plain', 'Chicken', 'Turkey', 'Tofu'].map((n, i) => `<button type="button" data-plus="${n}" aria-pressed="${!i}">${n}</button>`).join('')}</div><p class="big" id="salad-sum">${cost(s.salads.plain)}</p></div>${pic('salad', 'A salad with carrots, mandarin oranges and crispy noodles, packed to go', '(max-width:820px) 90vw, 30vw')}<ul class="list">${s.salads.list.map(([n, d], i) => `<li><div><b>${e(n)}</b><p>${e(d)}</p></div>${add('salad' + i, n + ' salad', s.salads.plain)}</li>`).join('')}</ul></article>
<article class="cut sides"><h2>Chips, soup, breakfast</h2><ul class="list">${s.more.map((m, i) => line(m, 'side' + i)).join('')}</ul></article>
<figure class="cut chips">${pic('chips', 'Paper bags filled with fresh corn chips', '(max-width:820px) 90vw, 34vw')}<figcaption>A bag of chips is still a dollar.</figcaption></figure></div></section>

<section class="blend" id="blend"><div class="in"><div class="blend-t"><h2>Hold to blend</h2><p>Eight smoothies at ${cost(s.smoothies.price)}, each with one booster. Add acai for $${s.smoothies.acai}.</p><ul class="flavors">${s.smoothies.list.map(([n], i) => `<li><button type="button" data-f="${i}" aria-pressed="${!i}">${e(n)}</button></li>`).join('')}</ul></div>
<div class="jar"><canvas aria-hidden="true"></canvas><button class="btn k" type="button" id="whirl">Hold to blend</button></div>
<div class="pour"><h3></h3><p></p><label class="tick"><input type="checkbox" id="acai"><span>Add acai</span></label><div class="line"><output id="smooth-sum">$7</output><button class="btn w" type="button" id="smooth-add">Add smoothie</button></div>${pic('smoothies', 'Two thick pink smoothies in foam cups against the stone wall', '(max-width:820px) 80vw, 26vw')}</div>
<p class="thirsty"><b>Thirsty?</b> ${s.thirsty.map(e).join(', ')}.</p></div></section>

<section class="babs" id="babs"><div class="in"><figure>${pic('counter', 'The red counter, chalkboard menus and yellow work lamps, with people waiting to order', '(max-width:820px) 80vw, 34vw')}</figure><div><h2><span class="years">30</span> years of Babs</h2><p class="big">Babs Menendez opened the Big Wrap on December 17, 1996.</p><p>She came to Aspen from Newport, Rhode Island in 1991 and worked at the sandwich shop that used to be in this very spot. Then she filled it with wraps, and gave every one a name you’d have to say out loud.</p><p>It has won the Aspen Times award for Best Cheap Eats more than once. In this town, that’s a serious trophy.</p></div></div></section>

<section class="down" id="down"><ol class="steps"><li><b>Find the red sign</b><span>520 East Durant Avenue</span></li><li><b>Go down the stairs</b><span>Suite 101</span></li><li><b>Order at the counter</b><span>Take it out, or grab a stool</span></li></ol>
<div class="in"><figure>${pic('sign', 'The Big Wrap’s red sign on a brick wall', '(max-width:820px) 90vw, 36vw')}</figure><div class="facts"><h2>Find us</h2><p class="neon" role="status"></p><dl><div><dt>Hours</dt><dd>Monday to Saturday, 10 to 6. Between seasons, Monday to Friday. Closed Sundays.</dd></div><div><dt>Call</dt><dd><a href="${call}">${phone}</a></dd></div><div><dt>Pay</dt><dd>Cash, credit cards and Apple Pay</dd></div><div><dt>Sit</dt><dd>A few bar-style seats inside. Most people take it with them.</dd></div></dl><div class="btns"><a class="btn y" href="${maps}">Get directions</a><button class="btn w" type="button" id="map">Show the map</button></div><div id="mapbox" hidden></div></div>
<form id="note" novalidate><h3>Drop us a line</h3><label><span>Name</span><input name="name" autocomplete="name"></label><label><span>Email or phone</span><input name="reach" autocomplete="email"></label><label><span>What’s up, doc?</span><textarea name="note" rows="4"></textarea></label><button class="btn y">Send it</button><p class="oops" role="alert"></p></form></div></section>
</main>

<footer class="foot"><div class="in">${logo('big')}<div><p>${e(addr.split(', Aspen')[0])}<br>Aspen, Colorado 81611</p><p><a href="${call}">${phone}</a></p></div><p class="fine">Menu and prices from the restaurant’s Summer 2025 menu, so ask about anything new. Photos belong to the Big Wrap and eatAspen.com, and some were touched up. Orders and messages on this demo go nowhere.</p></div></footer>
<a class="float" href="#roll" hidden>Roll your own</a>

<dialog class="open-wrap" id="look" aria-labelledby="look-h"><button class="x" type="button" data-close>Close</button><h2 id="look-h"></h2><div class="strip"><canvas aria-hidden="true"></canvas></div><p class="look-p"></p><ul class="legend"></ul><div class="asks"></div><div class="look-b"><p class="price">$12</p><button class="btn y" type="button" id="look-add">Add to order</button></div></dialog>
<dialog class="ticket" id="ticket" aria-labelledby="ticket-h"><button class="x" type="button" data-close>Close</button><h2 id="ticket-h">Call it in</h2><ul class="items"></ul><p class="total"></p><div class="script"><h3>Read this to us</h3><p></p></div><div class="btns"><a class="btn r" href="${call}">Call ${phone}</a><button class="btn k" type="button" id="share">Copy the order</button></div><p class="told" role="status"></p><p class="small">This demo doesn’t send orders. Prices are before tax.</p></dialog>
<script type="application/json" id="data">${JSON.stringify({wraps: s.wraps.map(([id, n, about, kind, list, asks]) => ({id, name: n, about, kind, list, asks, face: FACE[id]})), build: s.build, tacos: s.tacos, salads: {plain: s.salads.plain, plus: s.salads.plus}, smoothies: s.smoothies, opened: s.opened, phone}).replace(/</g, '\\u003c')}</script>
<script type="module" src="/custom/big-wrap/main.js"></script>
</body>
</html>
`;
};
