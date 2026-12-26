// Writes the Taco Piña pages. Facts and menu: data/added/taco-pina.mjs. Drawings: art.mjs. Looks: style.css. Behavior: one script per page, and main.js on all of them.
import {desk, id as key, plain} from '../desk/desk.mjs';
import {P, box, mark, range, front, person, FILLS, picado, thirst, ground, ridge, diamonds, leaves, woods} from './art.mjs';

const B = '/sites/taco-pina/', TOPS = ['Onion', 'Cilantro', 'Pickled onion', 'Queso fresco', 'Guacamole', 'Salsa', 'Pineapple'];
// Every page, in the order the gondola visits them: [folder, name, a few words for the phone menu]
const STOPS = [['', 'Home', 'Start here'], ['menu', 'Menu', 'Slice the piña'], ['margaritas', 'Margaritas', 'Stir one first'], ['tacos', 'Build a taco', 'Nine fillings, seven toppings'], ['table', 'Feed the table', 'Dinner for a crowd'], ['pinata', 'Piñata', 'For the undecided'], ['reserve', 'Reserve', 'Take the gondola'], ['reviews', 'Reviews', 'Light the sign'], ['visit', 'Visit', 'Hours, map, big groups']];
// The menu, from the crown of the pineapple down: [section, color, what's in it]
const SLICES = {breakfast: 'dawn', starters: 'yellow', 'soups-salads': 'pink', 'tostadas-tacos': 'blue', 'quesadillas-burritos': 'navy', plates: 'cream', sandwiches: 'orange', margaritas: 'night', 'sweets-kids': 'green'};

export default (s, {e, money, tel, times, photo}) => {
  const id = x => x.toLowerCase().normalize('NFD').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''), phone = s.phone[0][1], call = tel(phone), to = k => B + (k ? k + '/' : ''), maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Taco Piña, ${s.address[0][1]}`)}`;
  const cost = p => typeof p === 'number' ? money(p) : e(p), two = t => { const [a, b] = t.toLowerCase().split(' & '); return b ? `${e(a)} <span class="nb"><i>&amp;</i> ${e(b)}</span>` : e(a); };
  const pic = (name, alt, sizes, eager) => `<img src="${P}${name}.webp" srcset="${P}${name}-s.webp 520w, ${P}${name}.webp 1000w" sizes="${sizes}" ${box(name)} alt="${e(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  // Dishes with a photo of their own can be opened up close. The rest get a credited stand-in.
  const all = [], sec = {}; s.menu.forEach(([name, items]) => { sec[id(name)] = {name, items: items.map(([n, desc, price, pict, more = {}]) => { const m = {name: n, desc, price, photo: pict, own: pict && pict[0] !== '@', ...more, sec: id(name)}; if (m.own) { m.i = all.length; all.push(m); } return m; })}; });
  const find = (k, n) => sec[k].items.find(m => m.name.startsWith(n));
  const plus = n => `<button class="plus" type="button" aria-pressed="false" data-want="${e(n)}" aria-label="I want this: ${e(n)}"><i></i></button>`, want = n => `<button class="want" type="button" aria-pressed="false" data-want="${e(n)}"><i></i><span>I want this</span></button>`;
  const words = m => `<h3>${e(m.name)}</h3>${m.desc ? `<p>${e(m.desc)}</p>` : ''}<p class="cost" data-price>${cost(m.price)}</p>`, ring = m => { const q = photo(m.photo); return `<span class="ring"><img src="${q.small ?? q.src}" width="260" height="260" alt="" loading="lazy" decoding="async"></span>`; };
  const own = m => `<li class="dish own" data-dish="${key(m.name)}"><button class="look" type="button" data-look="${m.i}" aria-label="See ${e(m.name)} up close">${pic(m.cut ?? m.photo, '', '(max-width:820px) 60vw, 380px')}</button><div>${words(m)}</div>${plus(m.name)}</li>`;
  const small = m => `<li class="dish" data-dish="${key(m.name)}">${ring(m)}<div>${words(m)}</div>${plus(m.name)}</li>`;
  // Two breakfast dishes come with a choice
  const pickOne = (m, pickKey, ask, opts, name) => `<li class="dish pick1" data-key="${pickKey}" data-dish="${key(m.name)}">${ring(m)}<div><h3>${e(m.name)}</h3><form><fieldset><legend>${ask}</legend><div class="chips">${opts.map((n, i) => `<label><input type="radio" name="${pickKey}" value="${n.toLowerCase()}"${i ? '' : ' checked'}><span${pickKey === 'salsa' ? ' lang="es"' : ''}>${n}</span></label>`).join('')}</div></fieldset></form><p class="cost" data-price>${cost(m.price)}</p></div>${plus(name)}</li>`;
  const greens = photo('@egchila');

  /* ---- The menu, one slice at a time ---- */
  const EXTRA = {
    'tostadas-tacos': `<li class="dish nine" data-dish="tacos">${ring(find('tostadas-tacos', 'Tacos'))}<div><h3>Tacos</h3><p class="fills">${FILLS.map(f => `<span>${f[1]}</span>`).join(' ')}</p><p class="cost" data-price>${cost(find('tostadas-tacos', 'Tacos').price)}</p><a class="btn small" href="${to('tacos')}">Build one</a></div></li>`,
    margaritas: `<li class="note1"><p>By the liter, $48. By the gallon, $150. You know who you are.</p><a class="btn small" href="${to('margaritas')}">Stir one first</a></li>`
  };
  const panel = (k, i) => {
    const {name, items} = sec[k], mine = items.filter(m => m.own), others = items.filter(m => !m.own && !(k === 'tostadas-tacos' && m.name === 'Tacos') && !m.name.startsWith('A liter') && !m.name.startsWith('A gallon') && !(k === 'breakfast' && /^(\$12|Chila)/.test(m.name)));
    const top = k === 'breakfast' ? `<div class="scene">${ridge}<canvas aria-hidden="true"></canvas>${ground}</div><div class="dawn-t"><h2>breakfast</h2><p class="aside">Sunny side up, weekdays from 9 until noon. <b id="morning"></b></p><div class="btns"><a class="btn small" href="${to('reserve')}?for=breakfast">Save me a seat</a><button class="textlink" type="button" id="poke">Poke the yolk</button></div></div>` : `<h2>${two(name)}</h2>${k === 'sweets-kids' ? '<p class="aside">Dessert runs until you’re done.</p>' : ''}`;
    const picks = k === 'breakfast' ? `<ul class="picks">${pickOne(find(k, '$12'), 'meat', 'With what?', ['Bacon', 'Chorizo', 'Ham', 'Turkey franks'], 'Breakfast burrito with bacon')}${pickOne(find(k, 'Chila'), 'salsa', 'Red or green?', ['Rojos', 'Verdes'], 'Chilaquiles rojos')}</ul>` : '';
    return `<section class="panel ${SLICES[k]}${mine.length ? '' : ' plain'}" role="tabpanel" id="${k}" aria-labelledby="t-${k}" style="--n:${mine.length}"${i ? ' hidden' : ''}>${top}${mine.length ? `<ul class="house n${mine.length}">${mine.map(own).join('')}</ul>` : ''}${picks}<ul class="rest r${others.length}">${others.map(small).join('')}${EXTRA[k] ?? ''}</ul>${k === 'sweets-kids' ? '<p class="fine">Prices change now and then, so ask us if you want to be sure.</p>' : ''}</section>`;
  };
  const sign = diamonds(200, 334, 146, 180, 56, 68, 3.2);
  const ticket = `<aside class="tuesday" id="tuesday"><div class="tue-t"><h2>Taco Tuesday</h2><p>Two tacos, rice and beans. All day, every Tuesday.</p></div><b class="tue-p">$14</b><div class="tue-n"><p role="status"></p><a class="btn small" href="${to('reserve')}?for=tuesday">Save me a seat</a></div></aside>`;

  /* ---- Around every page ---- */
  const icon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1f2d6e"/><path d="M32 4l6 14 10-6-4 12H20l-4-12 10 6z" fill="#3ddc6e"/><ellipse cx="32" cy="42" rx="15" ry="19" fill="#ffcd3c"/></svg>')}`;
  const page = (k, title, about, main, {script = k || 'home', data = {}, more = ''} = {}) => {
    const at = STOPS.findIndex(x => x[0] === k), nav = STOPS.filter(x => x[0] && x[0] !== 'pinata'), here = nav.some(x => x[0] === k), car = '<i class="car" aria-hidden="true"></i>', count = '<b class="count" hidden></b>';
    return `<!DOCTYPE html>
<html lang="en" data-desk="taco-pina" data-desk-note=".demo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#1f2d6e">
<title>${title} | Demo by JC Vantage X</title>
<meta name="description" content="${e(about)}">
<link rel="icon" href="${icon}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..800&amp;family=Rosarivo:ital@0;1&amp;display=swap">
<link rel="stylesheet" href="/custom/desk/desk.css">
<link rel="stylesheet" href="/custom/taco-pina/style.css">
</head>
<body class="p-${k || 'home'}">
<svg width="0" height="0" class="defs" aria-hidden="true">${mark}</svg>
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header class="bar"><div class="cable" aria-hidden="true">${here || !k ? '' : car}<i class="car far" style="--at:${(Math.max(0, at) / (STOPS.length - 1)).toFixed(3)}"></i></div><div class="board"><a class="logo" href="${B}"${k ? '' : ' aria-current="page"'}>${k ? '' : car}<svg aria-hidden="true"><use href="#pina"/></svg>taco piña</a><nav aria-label="Pages">${nav.map(([n, t]) => `<a href="${to(n)}"${n === k ? ' aria-current="page"' : ''}>${n === k ? car : ''}<span>${t}</span>${n === 'reserve' ? count : ''}</a>`).join('')}</nav><div class="tools"><button class="lang" type="button" lang="es">Español</button><button class="snd" type="button" aria-pressed="false" aria-label="Sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/><path class="w" d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg></button><button class="more" type="button" aria-expanded="false" aria-controls="stops" aria-label="All pages"><i></i><i></i></button></div></div></header>
${main}
<footer class="foot"><svg aria-hidden="true"><use href="#pina"/></svg><div><b>taco piña</b><p><a href="${maps}">${e(s.address[0][1])}</a></p><p><a href="${call}">${phone}</a></p></div><ul><li><a href="${s.order[0]}">${s.order[1]}</a></li><li><a href="${to('pinata')}">Whack the piñata</a></li><li><a href="/credits/">Photo credits</a></li><li><a href="${to('desk')}">Owner’s desk</a></li></ul><p class="small">Photos of the ${all.length} dishes shown largest were supplied for this demo and belong to the restaurant and the people who took them. The other dish photos are credited stand-ins. Reservations and reviews here are a demo, so nothing is sent.</p></footer>
<div class="dock"><a href="${to('menu')}"${k === 'menu' ? ' aria-current="page"' : ''}>Menu</a><a href="${to('reserve')}"${k === 'reserve' ? ' aria-current="page"' : ''}>Reserve a table${count}</a></div>
<dialog id="stops" aria-label="All pages"><ol>${STOPS.map(([n, t, x]) => `<li><a href="${to(n)}"${n === k ? ' aria-current="page"' : ''}><b>${t}</b><span>${x}</span></a></li>`).join('')}</ol><button class="btn" type="button" data-shut>Close</button></dialog>
${more}<script type="application/json" id="data">${JSON.stringify({times, ...data}).replace(/</g, '\\u003c')}</script>
<script type="module" src="/custom/desk/apply.js"></script>
<script type="module" src="/custom/taco-pina/main.js"></script>
<script type="module" src="/custom/${script === 'desk' ? 'desk' : 'taco-pina'}/${script}.js"></script>
</body>
</html>
`;
  };
  const dishes = all.map(({name, desc, price, photo: f, cut, sec: k}) => ({name, desc, price: cost(price), photo: f, cut, sec: k})), names = Object.values(sec).map(v => `<optgroup label="${e(v.name)}">${v.items.map(m => `<option>${e(m.name)}</option>`).join('')}</optgroup>`).join('');
  const door = (k, cls, img, w, h, title, text) => `<li><a class="door ${cls}" href="${to(k)}"><img src="${P}${img}.webp" width="${w}" height="${h}" alt="" loading="lazy" decoding="async"><b>${title}</b><span>${text}</span></a></li>`, size = n => box(n).match(/\d+/g);

  const num = p => typeof p === 'number' ? p % 1 ? p.toFixed(2) : String(p) : (m => m?.length === 1 ? m[0] : null)(String(p).match(/\d[\d.,]*/g)); // “from $18” can be changed, too
  // What can land on a shared table: [name, price, what it's for, photo, cut out or not, no meat]. A plate of tacos is four of them.
  const every = Object.values(sec).flatMap(v => v.items), dishOf = n => every.find(m => m.name === n), shotOf = m => m.cut && m.cut !== 'sandwich' ? [`${P}${m.cut}-s.webp`, 1] : m.own ? [`${P}${m.photo}-s.webp`, 0] : (q => [q.small ?? q.src, 0])(photo(m.photo)), plateOf = (n, role, meatless = 0, price) => { const m = dishOf(n); return [n, price ?? m.price, role, ...shotOf(m), meatless]; };
  const feast = [...[['Chips + Guacamole', 1], ['Street Corn', 1], ['Chips + Salsa', 1], ['Queso Fundido'], ['Loaded Nachos'], ['Dip Trio', 1], ['Chile Relleno'], ['Classic Ceviche'], ['Tostada de Ceviche']].map(([n, v]) => plateOf(n, 'start', v)), ...[['Crispy Quesabirrias'], ['Camarones a la Diabla'], ['Piña Fajitas'], ['Fajitas'], ['Chimichanga'], ['Crispy Cheese Birria Sandwich'], ['Enchiladas'], ['Carne Asada'], ['Piña Burrito'], ['Birriamen'], ['Pozole Verde'], ['Mexican Torta'], ['Mushroom & Veggie Fajitas', 1]].map(([n, v]) => plateOf(n, 'main', v)), ['Four tacos', 32, 'main', shotOf(dishOf('Tacos'))[0], 0, 0, 'Tacos'], ['Quesadilla, no meat', 20, 'main', shotOf(dishOf('Classic Quesadilla'))[0], 0, 1, 'Classic Quesadilla'], ['Four veggie tacos', 32, 'main', photo('@btacos').small, 0, 1, 'Tacos'], plateOf('Churros', 'sweet', 1), plateOf('Homemade Cake', 'sweet', 1)];
  const sip = (n, cutout) => { const m = dishOf(n); return {name: n, price: m.price, role: cutout ? 'jug' : 'glass', src: cutout ? `${P}${cutout}-s.webp` : shotOf(m)[0], own: +!!cutout}; };
  const owner = desk({e, title: 'la cocina', line: 'You run the kitchen, and you run this, too. Change something and watch the phone.', notes: ['Closed tonight for a private party. See you mañana.', 'The patio is open.', 'The kitchen closes at eight tonight.'], hint: ['Elk barbacoa tacos', 'slow-cooked, with pickled onion', '24'],
    menus: Object.keys(SLICES).map(k => [sec[k].name, sec[k].items.map(m => [m.name, num(m.price), 1])]), views: [[B, 'Home'], [to('menu'), 'Menu'], [to('tacos'), 'Build a taco']], paper: {brand: 'taco piña', foot: `${s.address[0][1]}. ${phone}.`, sets: [['Lunch and dinner', Object.keys(SLICES).filter(k => k !== 'breakfast' && k !== 'margaritas')], ['Breakfast', ['breakfast'], 'Monday to Friday, 9 to noon'], ['Margaritas', ['margaritas']]].map(([name, l, note]) => ({name, note, groups: l.map(k => [l.length > 1 ? sec[k].name : '', sec[k].items.map(m => [m.name, m.desc, plain(m.price)])])})), card: ['../menu/', 'el menú', 'Point your phone here, then slice the piña.']}});

  return {
    desk: page('desk', 'Owner’s desk | Taco Piña, Aspen', 'Where the owner changes prices, notes and specials.', `<main class="office">${owner}</main>`),
    '': page('', 'Taco Piña, Aspen', s.about, `<main>
<section class="top" id="hero"><div class="stage">
<div class="sky"></div><div class="stars"></div><div class="sun"></div>${range}<div class="haze"></div>
<h1><span class="w1">taco</span> <span class="w2">piña</span><span class="vh">, Mexican food in Aspen, Colorado</span></h1>
<canvas class="fruit" aria-hidden="true"></canvas><svg class="flat" aria-hidden="true" hidden><use href="#pina"/></svg>
${front}<canvas class="flakes" aria-hidden="true"></canvas>
<div class="hello"><p class="tag">${e(s.tag)}</p><p class="open" hidden></p><div class="btns"><a class="btn" href="${to('reserve')}">Reserve a table</a><a class="btn line" href="${to('menu')}">See the menu</a></div></div>
<p class="now" id="now" hidden><b></b> <span></span> <a href="${to('menu')}"></a> <button class="textlink" type="button" aria-pressed="false">Show me outside</button></p>
<div class="knob" role="slider" tabindex="0" aria-label="Time of day" aria-valuemin="0" aria-valuemax="100" aria-valuenow="70" aria-valuetext="Golden hour"><span>Drag the sun</span></div>
</div></section>
<section class="slab yellow doors"><div class="in"><h2 class="vh">Where to?</h2>
<aside class="tonight" data-special hidden><span data-frame><img data-s="photo" width="560" height="560" alt=""></span><div><i>Today only</i><h3 data-s="name"></h3><p data-s="about"></p></div><b data-s="price" data-sign="$"></b></aside>
<ul>${door('menu', 'd1', 'quesabirrias', ...size('quesabirrias'), 'menu', 'It’s inside a pineapple. Pick a slice.')}${door('margaritas', 'd2', 'frozen', ...size('frozen'), 'margaritas', 'Give one a stir before you order it.')}${door('tacos', 'd3', 'taco', ...size('taco'), 'build a taco', 'We’ll rate it like a ski run.')}${door('table', 'd5', 'table', ...size('table'), 'feed the table', 'Say how many. We’ll fill it.')}${door('pinata', 'd4', 'pinata', ...size('pinata'), 'piñata', 'Can’t decide? Whack it. Dinner’s in there.')}</ul>
${ticket}</div></section>
</main>`),

    menu: page('menu', 'Menu | Taco Piña, Aspen', 'Breakfast, tacos, quesabirrias, plates and margaritas at Taco Piña in Aspen. Pick a slice of the pineapple.', `<main class="carta yellow" id="carta"><h1 class="vh">Menu</h1>
<div class="fruitbox"><canvas class="fruit" aria-hidden="true"></canvas><svg class="flat" aria-hidden="true" hidden><use href="#pina"/></svg>
<div class="tabs" role="tablist" aria-label="Menu" aria-orientation="vertical">${Object.keys(SLICES).map((k, i) => `<button type="button" role="tab" id="t-${k}" aria-controls="${k}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${e(sec[k].name.toLowerCase())}</button>`).join('')}</div></div>
<div class="panels">${Object.keys(SLICES).map(panel).join('\n')}</div>
<div class="nudge"><p class="said" role="status"></p><button class="btn small" type="button" id="decide">Let the piña decide</button><a class="tray" href="${to('reserve')}" hidden><b class="count" hidden></b> <span>on your list. Take it to your table</span></a></div>
</main>`, {data: {dishes, greens: greens.small ?? greens.src}, more: `<dialog id="look" aria-labelledby="look-h"><img src="data:," alt=""><div><h3 id="look-h"></h3><p></p><p class="cost"></p><div class="btns"><button class="want" type="button" aria-pressed="false"><i></i><span>I want this</span></button><button class="textlink" type="button" data-close>Close</button></div></div></dialog>\n`}),

    margaritas: page('margaritas', 'Margaritas | Taco Piña, Aspen', 'Frozen, on the rocks, or by the gallon. Margaritas at Taco Piña in Aspen.', `<main class="bar2 night"><div class="stir"><div class="glass">${pic('frozen', 'A frozen margarita from above, half red and half white, with a salted rim', '(max-width:820px) 94vw, 640px', true)}<canvas width="560" height="560" aria-hidden="true"></canvas><img class="lime" src="${P}lime.webp" ${box('lime')} alt="" decoding="async"></div>
<div class="pour"><h1>margaritas</h1><p class="lead">${e(find('margaritas', 'Frozen').desc)}</p><p class="mood" role="status"></p><div class="btns"><button class="btn small" type="button" id="stir">Stir it</button><button class="textlink" type="button" id="unstir" hidden>Fresh one</button>${want('Frozen Margarita')}</div>${thirst.replace(/<h4>/, '<h2>').replace('</h4>', '</h2>')}<a class="btn line" href="${to('menu')}#margaritas">See every drink</a></div></div></main>`),

    tacos: page('tacos', 'Build a taco | Taco Piña, Aspen', 'Nine fillings and seven toppings. Build your taco at Taco Piña in Aspen, and we’ll rate it like a ski run.', `<main class="build blue"><div class="maker" id="maker">
<div class="maker-h" data-dish="tacos"><h1>build a taco</h1><p class="cost" data-price>${cost(find('tostadas-tacos', 'Tacos').price)}</p></div>
<div class="maker-c"><div class="taco3d"><i class="shade"></i><canvas aria-hidden="true"></canvas></div><p class="named" role="status"><b></b><span></span></p></div>
<form class="maker-f">
<fieldset><legend>Filling</legend><div class="chips">${FILLS.map(([k, n], i) => `<label><input type="radio" name="fill" value="${k}"${i ? '' : ' checked'}><span>${n}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>On top</legend><div class="chips tops">${TOPS.map(k => `<label><input type="checkbox" name="top" value="${k.toLowerCase()}"${['Onion', 'Cilantro'].includes(k) ? ' checked' : ''}><span>${k}</span></label>`).join('')}</div></fieldset>
<p class="run" role="status"><i aria-hidden="true"></i><b></b><span></span></p>
<div class="btns"><button class="btn small" type="button" id="shuffle">Surprise me</button>${want('Birria taco')}<button class="textlink" type="button" id="snap">Save a picture</button></div></form></div></main>`),

    table: page('table', 'Feed the table | Taco Piña, Aspen', 'Say how many of you there are, and we’ll fill the table. Dinner for a crowd at Taco Piña in Aspen.', `<main class="feast"><div class="feast-in"><div class="spread"><div class="chairs" aria-hidden="true"></div><div class="slice"><i class="flesh" aria-hidden="true"></i></div></div>
<form id="feed" novalidate><h1>feed the table</h1><p class="lead">Say how many, and we’ll fill it. Tap a plate to swap it.</p><label class="many"><span>How many of you?</span><output>4</output><input type="range" name="many" min="1" max="12" value="4"></label>
<fieldset><legend>How hungry?</legend><div class="chips">${[['Snacky', 0], ['Hungry', 1], ['Starving', 2]].map(([t, v]) => `<label><input type="radio" name="how" value="${v}"${v === 1 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset><div class="chips also"><label><input type="checkbox" name="veg"><span>Somebody’s vegetarian</span></label><label><input type="checkbox" name="sips" checked><span>Margaritas, obviously</span></label></div>
<p class="swapped" role="status"></p><div class="order"><ul></ul><p class="all"><b></b> <span></span></p></div><div class="btns"><button class="btn small" type="button" id="take">Take it to our table</button><button class="textlink" type="button" id="again">Deal again</button><button class="textlink" type="button" id="jot">Copy the order</button></div></form></div></main>`, {data: {pool: feast, sips: {glass: sip('House Margarita, Rocks'), liter: sip('A liter of margarita', 'frozen'), gallon: sip('A gallon of margarita', 'frozen')}}}),

    pinata: page('pinata', 'The piñata | Taco Piña, Aspen', 'Can’t decide what to eat? Whack the piñata. Dinner’s in there somewhere.', `<main><section class="fiesta" id="pinata"><div class="picado" aria-hidden="true">${picado(0)}${picado(1)}</div><div class="in"><div class="fiesta-t"><h1>still can’t decide?</h1><p class="lead">Whack the piñata. Dinner’s in there somewhere.</p><p class="hits" role="status">Five good hits should do it.</p><button class="btn" type="button" id="whack">Whack it</button></div></div>
<svg class="rope" aria-hidden="true"><path/></svg><canvas class="pin3d" aria-hidden="true"></canvas><div class="loot" aria-hidden="true"></div><div class="prize" role="status" hidden></div><svg class="stick" viewBox="0 0 60 420" aria-hidden="true"><defs><pattern id="wrap" width="60" height="46" patternUnits="userSpaceOnUse" patternTransform="skewY(-24)"><rect width="60" height="46" fill="#fff8ea"/><rect width="60" height="23" fill="#d81f69"/></pattern></defs><rect x="21" y="6" width="18" height="400" rx="9" fill="url(#wrap)"/><rect x="21" y="6" width="6" height="400" rx="3" fill="#fff" opacity=".25"/><path d="M21 330h18M21 342h18" stroke="#ffcd3c" stroke-width="7"/></svg></section></main>`, {data: {dishes}}),
    reserve: page('reserve', 'Reserve a table | Taco Piña, Aspen', 'Ride the gondola up to your table at Taco Piña in Aspen.', `<main><section class="ride" id="reserve" style="--alt:0">
<div class="world" aria-hidden="true"><div class="far"></div><svg class="hills" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice"><path fill="#cfe9f7" d="M0 420L160 250 250 320 420 120 560 300 660 240 820 400 980 210 1120 330 1300 90 1450 290 1600 200V700H0z"/><path fill="#fff" d="M420 120L350 202l40-10 24 34 30-40 46 22zM1300 90l-76 92 44-12 34 40 28-46 52 20zM980 210l-52 60 34-6 24 24 22-30 38 12z"/><path fill="#8cc3dd" d="M0 560Q300 400 640 520T1200 470 1600 420V700H0z"/></svg>
<svg class="slope" viewBox="0 0 1600 1500" preserveAspectRatio="xMidYMax slice"><path fill="#fff" d="M0 760Q340 620 760 780T1600 640V1500H0z"/><path fill="#e3f2fa" d="M0 900Q420 780 800 920T1600 820V1500H0z"/><path fill="#1c6b4c" d="${woods(30, -10, 620, x => 850 + 40 * Math.sin(x / 120), 60, 130, 31)}${woods(26, 1010, 1610, x => 830 - (x - 1010) * .1, 60, 130, 37)}"/><path fill="#124f3a" d="${woods(40, -20, 1620, x => 1180 + 60 * Math.sin(x / 200), 90, 210, 41)}"/><path fill="#0c3b2d" d="M0 1300Q400 1220 800 1310T1600 1260V1500H0z"/><path fill="#0c3b2d" d="${woods(34, -20, 1620, x => 1330, 130, 280, 47)}"/></svg>
<i class="tower"></i><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><div class="summit"><svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMin slice"><path fill="#fff" d="M0 140Q260 60 560 130T1100 90 1600 150V300H0z"/><path fill="#dcebf6" d="M0 210Q400 130 820 200T1600 190V300H0z"/></svg></div><i class="wire"></i></div>
<div class="ride-t"><h1>your table’s at the top</h1><div class="post"><p class="feet"><b id="feet">7,908</b> feet</p><p class="where" id="where">Aspen, at the bottom of the hill</p></div><p class="or">Ordering for a crowd? <a href="${to('table')}">Feed the table</a>.</p><p class="or">Prefer to talk to a person? <a href="${call}">${phone}</a></p></div>
<div class="cabin" id="cabin"><i class="arm"></i><div class="shell"><div class="window" aria-hidden="true">${Array.from({length: 8}, (_, i) => person(i)).join('')}</div>
<form id="book" novalidate>
<ol class="prog" aria-label="Steps">${['Riders', 'When', 'Where', 'Who'].map((x, i) => `<li${i ? '' : ' aria-current="step"'}><button type="button" data-to="${i}"${i ? ' disabled' : ''}>${x}</button></li>`).join('')}</ol>
<fieldset data-step="0"><legend>How many are riding?</legend><p class="for" hidden></p><div class="seats">${Array.from({length: 8}, (_, i) => `<label><input type="radio" name="size" value="${i + 1}"${i === 1 ? ' checked' : ''}><span>${i + 1}</span></label>`).join('')}</div><p class="hint">Nine or more? There’s a private room. <a href="${call}">Give us a call.</a></p></fieldset>
<fieldset data-step="1" hidden><legend>What day?</legend><div class="days" id="days"></div><h3 id="t-h">What time?</h3><div class="slots" id="slots" role="radiogroup" aria-labelledby="t-h"></div></fieldset>
<fieldset data-step="2" hidden><legend>Where do you want to sit?</legend><div class="spots">${[['Dining room', 'Near the pineapple', '<path d="M8 44h48M14 44v14M50 44v14M22 44V30h20v14M32 30V18" /><circle cx="32" cy="12" r="6"/>'], ['High-top at the bar', 'Near the margaritas', '<path d="M12 26h40M20 26l-4 34M44 26l4 34M18 44h28M26 26V12h12v14"/>'], ['Patio', 'If the weather’s behaving', '<path d="M32 8C16 8 8 18 8 26h48C56 18 48 8 32 8zM32 8v50M20 58h24"/>']].map(([a, b, d], i) => `<label><input type="radio" name="seat" value="${a}"${i ? '' : ' checked'}><span><svg viewBox="0 0 64 64" aria-hidden="true">${d}</svg><b>${a}</b><small>${b}</small></span></label>`).join('')}</div></fieldset>
<fieldset data-step="3" hidden><legend>Who should we look for?</legend><label class="f"><span>Name</span><input name="name" autocomplete="name" required></label><label class="f"><span>Phone or email</span><input name="reach" autocomplete="tel" required></label><label class="f"><span>Anything we should know? <small>Optional</small></span><textarea name="note" rows="2" placeholder="Allergies, birthdays, strong opinions"></textarea></label><div class="hungry" hidden><b>You said you want</b><ul></ul></div></fieldset>
<p class="oops" role="alert"></p>
<div class="go"><button type="button" class="textlink" id="back" hidden>Back down</button><button class="btn" id="next">Next stop</button></div>
</form>
<div class="ticket" id="ticket" tabindex="-1" hidden></div></div><i class="skirt"></i></div>
</section></main>`),
    reviews: page('reviews', 'Reviews | Taco Piña, Aspen', 'Leave Taco Piña a review and light up a piece of the neon pineapple.', `<main><section class="wall" id="reviews">
<div class="slats" aria-hidden="true"></div>
<div class="neon"><svg viewBox="0 0 400 540" role="group" aria-label="Neon pineapple. Each lit piece is a review."><g class="crown" fill="none">${leaves(200, 166, 1.950).join('')}</g><path class="straw" d="M286 200L346 112"/><g class="eyes">${sign.map(([x, y], i) => `<g class="eye" data-eye="${i}" style="--h:${((x - 60) / 280 * .5 + (y - 150) / 360 * .5).toFixed(2)}"><path d="M${x} ${y - 27}L${x + 22} ${y} ${x} ${y + 27} ${x - 22} ${y}z"/></g>`).join('')}</g></svg><p class="lit" role="status"></p></div>
<div class="pen"><h1>leave a review, light the sign</h1><p class="lead">We turned on the leaves. The rest is up to you: every review lights one more piece.</p>
<form id="rate" novalidate><fieldset class="stars5"><legend>How was it?</legend><div>${['Not our day', 'It was okay', 'Good', 'Really good', 'I live here now'].map((x, i) => `<label title="${x}"><input type="radio" name="stars" value="${i + 1}"><svg aria-hidden="true"><use href="#pina"/></svg><span class="vh">${i + 1} out of 5, ${x}</span></label>`).join('')}<output></output></div></fieldset>
<label class="f"><span>What did you have? <small>Optional</small></span><select name="dish"><option value="">Pick something</option>${names}</select></label>
<label class="f"><span>Your review</span><textarea name="text" rows="4" maxlength="400" required placeholder="The more you write, the brighter it gets"></textarea></label>
<div class="pair"><label class="f"><span>Name</span><input name="name" autocomplete="given-name" maxlength="40" required></label><label class="f file"><span>Photo <small>Optional</small></span><input type="file" name="pic" accept="image/*"><em>Add a photo</em></label></div>
<p class="oops" role="alert"></p><button class="btn">Light it up</button></form></div>
<div class="notes" id="notes" aria-live="polite"></div>
</section></main>`),

    visit: page('visit', 'Visit | Taco Piña, Aspen', `Find Taco Piña at ${s.address[0][1]}. Hours, map, takeout and big groups.`, `<main class="visit">
<div class="visit-t"><div><div class="signpic">${pic('sign', 'The Taco Piña sign, white letters and a pineapple on dark blue, over the door', '(max-width:820px) 100vw, 600px', true)}</div><h1>look for the pineapple</h1><p class="about">${e(s.about)}</p></div>
<dl><div><dt>Find us</dt><dd><a href="${maps}">${e(s.address[0][1])}</a><button class="textlink" type="button" id="map">Show map</button></dd></div><div><dt>Hours</dt><dd class="hrs"><p data-d="1 2 3 4 5"><span>Monday to Friday</span> <b>9 AM to 9 PM</b></p><p data-d="6 0"><span>Saturday and Sunday</span> <b>Noon to 9 PM</b></p></dd></div><div><dt>Call</dt><dd><a href="${call}">${phone}</a></dd></div><div><dt>Can’t make it up here?</dt><dd><a href="${s.order[0]}">${s.order[1]}</a></dd></div></dl></div>
<div class="mapbox" id="mapbox" hidden></div>
<section class="crowd"><div><h2>got a crowd?</h2><p class="lead">There’s a private room, and we cater. Tell us what you’re planning and we’ll figure it out.</p><div class="heads" aria-hidden="true">${Array.from({length: 40}, (_, i) => `<i style="--c:${['#d81f69', '#1f2d6e', '#e2551b', '#0f6b3c', '#78c3de'][i * 7 % 5]}"></i>`).join('')}</div></div>
<form id="party" novalidate><fieldset><legend class="vh">Where</legend><div class="chips"><label><input type="radio" name="where" value="the private room" checked><span>Your private room</span></label><label><input type="radio" name="where" value="catering"><span>Bring it to us</span></label></div></fieldset><label class="f"><span>How many people? <output>20</output></span><input type="range" name="size" min="9" max="80" value="20"></label><label class="f"><span>What’s the occasion?</span><input name="what" maxlength="80" placeholder="Birthday, wedding, very good Tuesday"></label><div class="pair"><label class="f"><span>Name</span><input name="name" autocomplete="name"></label><label class="f"><span>Phone or email</span><input name="reach" autocomplete="tel"></label></div><p class="oops" role="alert"></p><button class="btn">Ask about it</button></form><p class="thanks" id="thanks" role="status" tabindex="-1" hidden></p></section>
</main>`)
  };
};
