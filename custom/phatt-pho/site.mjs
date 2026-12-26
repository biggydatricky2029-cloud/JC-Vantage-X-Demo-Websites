// Writes the Phatt Pho pages. Facts and menu: data/added/phatt-pho.mjs. The broth: broth.js. Cookie: cookie.js. Boba: tea.js. Looks: style.css. Each page has its own script.
import {readFileSync} from 'node:fs';
import {desk, id as key, plain} from '../desk/desk.mjs';
const P = '/photos/phatt-pho/', B = '/sites/phatt-pho/', dims = n => { const b = readFileSync(`photos/phatt-pho/${n}.webp`), k = b.toString('latin1', 12, 16); if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 16383) + 1, (v >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };
const svg = (box, body, more = '') => `<svg viewBox="${box}" aria-hidden="true"${more}>${body}</svg>`;
// Little drawings of what goes in the bowl
const DRESS = {
  basil: ['Basil', '<path d="M7 41C5 20 20 6 42 6c1 22-13 36-35 35z" fill="#2f8a3c"/><path d="M9 39C18 28 26 20 37 11M20 27l-1-11M27 20l10 1" fill="none" stroke="#bfe8a5" stroke-width="2.6" stroke-linecap="round"/>'],
  lime: ['Lime', '<circle cx="24" cy="24" r="20" fill="#5da832"/><circle cx="24" cy="24" r="16.500" fill="#f2fbd0"/><circle cx="24" cy="24" r="14" fill="#b9e24d"/><path d="M24 9v30M9 24h30M13.500 13.500l21 21M34.500 13.500l-21 21" stroke="#f2fbd0" stroke-width="2.6"/>'],
  jalapeno: ['Jalapeño', '<circle cx="24" cy="24" r="19" fill="#2f7d26"/><circle cx="24" cy="24" r="14" fill="#cbe998"/><path d="M24 24V12M24 24l10 7M24 24l-10 7" stroke="#f3fadb" stroke-width="4" stroke-linecap="round"/><g fill="#fffbe2" stroke="#c9d98f"><circle cx="18" cy="19" r="2.600"/><circle cx="30" cy="19" r="2.600"/><circle cx="24" cy="32" r="2.600"/></g>'],
  sprout: ['Bean sprouts', '<g fill="none" stroke-linecap="round"><g stroke="#cdb868" stroke-width="7.6"><path d="M8 36C16 40 26 34 28 20"/><path d="M20 42c12 0 20-8 19-22"/><path d="M6 24c8 2 14-4 14-13"/></g><g stroke="#fffbea" stroke-width="4.4"><path d="M8 36C16 40 26 34 28 20"/><path d="M20 42c12 0 20-8 19-22"/><path d="M6 24c8 2 14-4 14-13"/></g></g><g fill="#f2cc2e"><ellipse cx="28" cy="16" rx="5" ry="4"/><ellipse cx="39" cy="16" rx="5" ry="4"/><ellipse cx="20" cy="8" rx="5" ry="4"/></g>'],
  cilantro: ['Cilantro', '<path d="M24 46V26" stroke="#7cc05a" stroke-width="3.500" stroke-linecap="round"/><path d="M24 30c-9 6-19 1-18-8 1-4 5-5 7-4-3-8 5-14 11-10 6-4 14 2 11 10 2-1 6 0 7 4 1 9-9 14-18 8z" fill="#3d9a3a"/><path d="M24 28V15M24 26l-9-5M24 26l9-5" stroke="#a7dc86" stroke-width="2.400" stroke-linecap="round"/>'],
  hoisin: ['Hoisin', '<path d="M20 9h8v6c6 3 8 8 8 13v14a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V28c0-5 2-10 8-13z" fill="#4a1d0e"/><path d="M19 3h10v7H19z" fill="#ffad2b"/><path d="M12 28h24v11H12z" fill="#ffe9b0"/><path d="M17 33.500h14" stroke="#4a1d0e" stroke-width="3" stroke-linecap="round"/>'],
  sriracha: ['Sriracha', '<path d="M20 12h8v4c6 3 8 7 8 12v14a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V28c0-5 2-9 8-12z" fill="#e0291b"/><path d="M22 1h4l3 11H19z" fill="#4fae3c"/><path d="M12 28h24v11H12z" fill="#fff"/><path d="M17 33.500h14" stroke="#e0291b" stroke-width="3" stroke-linecap="round"/>']
};
// Every page: [folder, name, a few words for the phone menu]
const PAGES = [['', 'Home', 'Stir the soup'], ['menu', 'Menu', 'Here come the bowls'], ['build', 'Build a bowl', 'Dress your own pho'], ['cookies', 'Cookies', 'They’re huge'], ['boba', 'Boba', 'Get every pearl'], ['mail', 'Soup mail', 'Write it in noodles'], ['reviews', 'Reviews', 'How phatt was it?'], ['visit', 'Say hi', 'Hours, map, big orders']];
// The menu's four tabs: [the group's name in the data, a short word for the tab, how many sit in a row]
const TABS = [['Pho', 'pho', 5], ['Bun bowls', 'bun', 4], ['Before the noodles', 'before', 5], ['After the noodles', 'after', 6]];

// The house snowboard, lying down and standing up, and the stickers that came with it: [photo, width, height, along, across, turn, size, what it is]
const OWN = '/photos/phatt-pho/';
const DECALS = [['redvelvet', 328, 309, .075, .42, -8, 62, 'Red velvet cookie'], ['ga', 349, 350, .925, .56, 9, 66, 'Pho ga'], ['lamp', 266, 339, .745, .36, 7, 50, 'Boba tea'], ['monster', 302, 267, .27, .80, -5, 46, 'Monster cookie'], ['banhmi', 381, 301, .47, .22, 4, 58, 'Bánh mì'], ['walnut', 311, 315, .585, .84, 12, 42, 'Walnut chocolate cookie']];
const plank = way => { const V = way === 'v', L = V ? 1000 : 1400, edge = `M190 14Q${L / 2} 58 ${L - 190} 14C${L - 82} 4 ${L - 12} 70 ${L - 12} 150C${L - 12} 230 ${L - 82} 296 ${L - 190} 286Q${L / 2} 242 190 286C82 296 12 230 12 150C12 70 82 4 190 14Z`, wave = y => `M-20 ${y}${Array.from({length: 12}, (_, i) => `q60 ${i % 2 ? 26 : -26} 120 0`).join('')}`, bolts = [L * .3, L * .7].flatMap(x => [-60, -20, 20, 60].flatMap(d => [130, 170].map(y => `<circle cx="${x + d}" cy="${y}" r="5"/>`))).join(''); return `<svg class="plank ${way}" viewBox="${V ? `0 0 300 ${L}` : `0 0 ${L} 300`}" aria-hidden="true"><defs><clipPath id="deck-${way}"><path d="${edge}"/></clipPath></defs><g${V ? ' transform="matrix(0 1 -1 0 300 0)"' : ''}><path d="${edge}" fill="#2a1038" stroke="#fff" stroke-width="7"/><g clip-path="url(#deck-${way})"><g fill="none" stroke="#fff3d2" stroke-width="9" opacity=".2">${[62, 84, 106, 194, 216, 238].map(y => `<path d="${wave(y)}"/>`).join('')}</g><text x="${L / 2}" y="238" text-anchor="middle" textLength="${L - 240}" lengthAdjust="spacingAndGlyphs" font-size="230" fill="#ff5fa8">phatt pho</text></g><g fill="#0d0414" stroke="#b9b4c7" stroke-width="2">${bolts}</g></g></svg>`; };

export default (s, {e, tel, times, photo}) => {
  const phone = s.phone[0][1], call = tel(phone), addr = s.address[0][1], to = k => B + (k ? k + '/' : ''), cost = p => typeof p === 'number' ? `$${p}` : `from ${p.replace('+', '')}`, maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Phatt Pho n' Sushi, ${addr}`)}`;
  const pic = (n, alt, sizes = '260px', more = '') => { const [w, h] = dims(n); return `<img src="${P}${n}.webp" srcset="${P}${n}-s.webp 400w, ${P}${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${e(alt)}" loading="lazy" decoding="async"${more}>`; };
  const tag = t => t.length ? ` <small>${t.map(x => x[0].toUpperCase() + x.slice(1)).join(', ')}</small>` : '';
  // Cut-outs roll as they are. Everything else gets a white bowl to roll in.
  const shot = n => { const k = s.photos[n]; if (k[0] === '@') { const q = photo(k); return `<span class="dishy"><img src="${q.small ?? q.src}" width="300" height="300" alt="" decoding="async"></span>`; } if (k.startsWith('hb/')) return `<span class="dishy"><img src="/photos/bangkok-happy-bowl/${k.slice(3)}-s.webp" width="300" height="300" alt="" decoding="async"></span>`; const [w, h] = dims(k); return `<img class="cut" src="${P}${k}-s.webp" width="${w}" height="${h}" alt="" decoding="async">`; };
  const strand = (y, c, w) => `<path d="M-240 ${y}${Array.from({length: 18}, (_, i) => `q60 ${i % 2 ? 26 : -26} 120 0`).join('')}" fill="none" stroke="${c}" stroke-width="${w}"/>`, noodles = [18, 46, 74].map((y, i) => strand(y, '#2a1038', 27) + strand(y, ['#fff3d2', '#ffe6b0', '#fff3d2'][i], 20)).join(''), road = `<div class="road" aria-hidden="true">${svg('0 0 1680 92', noodles, ' preserveAspectRatio="none"').repeat(2)}</div>`;
  const plate = ([n, d, p, t], i) => `<li style="--i:${i}" data-dish="${key(n)}"><div class="wheel">${shot(n)}</div><div class="words"><h3>${e(n)}</h3><b class="price" data-price>${cost(p)}</b><p>${e(d)}${tag(t)}</p></div></li>`;
  const icon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="#c8f135"/><circle cx="32" cy="32" r="23" fill="#fff"/><circle cx="32" cy="32" r="19" fill="#a4581a"/><circle cx="32" cy="32" r="9.500" fill="none" stroke="#fff3d2" stroke-width="7"/></svg>')}`;

  const page = (k, title, about, main, data = {}) => `<!DOCTYPE html>
<html lang="en" data-desk="phatt-pho" data-desk-note=".demo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#c8f135">
<title>${title} | Demo by JC Vantage X</title>
<meta name="description" content="${e(about)}">
<link rel="icon" href="${icon}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&amp;family=Climate+Crisis:YEAR@1979..2050&amp;display=swap">
<link rel="stylesheet" href="/custom/desk/desk.css">
<link rel="stylesheet" href="/custom/phatt-pho/style.css">
</head>
<body class="p-${k || 'home'}">
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<nav class="dock" aria-label="Pages"><a class="logo" href="${B}"${k ? '' : ' aria-current="page"'}>phatt pho</a>${PAGES.slice(1).map(([n, t]) => `<a href="${to(n)}" class="to-${n}"${n === k ? ' aria-current="page"' : ''}>${n === 'build' ? 'Build<span> a bowl</span>' : t}</a>`).join('')}<button class="more" type="button" aria-expanded="false" aria-controls="pages">More</button><a class="go" href="${s.order[0]}">Order<span> online</span></a></nav>
${main}
<footer class="foot"><p><a href="${maps}">${e(addr)}</a> <a href="${call}">${phone}</a> <a href="/credits/">Photo credits</a> <a href="${to('desk')}">Owner’s desk</a></p><p>Pho, bun with tofu, summer roll, banh mi, dessert, cookie and boba photos come from the restaurant’s online ordering pages. The rest are credited stand-ins. Forms and reviews here are a demo, so nothing is sent.</p></footer>
<dialog id="pages" aria-label="All pages"><ul>${PAGES.map(([n, t, x]) => `<li><a href="${to(n)}"${n === k ? ' aria-current="page"' : ''}><b>${t.toLowerCase()}</b><span>${x}</span></a></li>`).join('')}</ul><button class="btn" type="button" data-shut>Close</button></dialog>
<script type="application/json" id="data">${JSON.stringify({times, photos: P, ...data}).replace(/</g, '\\u003c')}</script>
<script type="module" src="/custom/desk/apply.js"></script>
<script type="module" src="/custom/phatt-pho/main.js"></script>
<script type="module" src="/custom/${k === 'desk' ? 'desk' : 'phatt-pho'}/${k || 'home'}.js"></script>
</body>
</html>
`;
  const door = (k, img, title, text, i) => `<li style="--i:${i}"><a href="${to(k)}"><div class="wheel">${pic(img, '', '(max-width:820px) 44vw, 300px')}</div><b>${title}</b><span>${text}</span></a></li>`;

  const num = p => typeof p === 'number' ? p % 1 ? p.toFixed(2) : String(p) : (m => m?.length === 1 ? m[0] : null)(String(p).match(/\d[\d.,]*/g)); // “from $18” can be changed, too
  const owner = desk({e, title: 'boss mode', line: 'Fatten a price, thin out the menu, or shout something at everyone. It lands on the phone right away.', notes: ['Closed tonight. The broth needs a rest, and so do we.', 'Sushi’s on tonight.', 'The kitchen closes at eight tonight.'], hint: ['Oxtail pho', 'falls off the bone', '25'],
    menus: s.menu.filter(([g]) => TABS.some(t => t[0] === g)).map(([g, l]) => [g, l.map(([n, , p]) => [n, num(p), 1])]), views: [[B, 'Home'], [to('menu'), 'Menu'], [to('build'), 'Build']], paper: {brand: 'phatt pho', foot: `${addr}. ${phone}.`, sets: [{name: '', groups: s.menu.filter(([g]) => TABS.some(t => t[0] === g)).map(([g, l]) => [g, l.map(([n, d, p, m]) => [n, d, plain(p), , m])])}], card: ['../menu/', 'phone, meet pho', 'Point it here, and the menu rolls in.']}});

  return {
    desk: page('desk', 'Owner’s desk | Phatt Pho n’ Sushi, Aspen', 'Where the owner changes prices, notes and specials.', `<main class="office">${owner}</main>`),
    '': page('', 'Phatt Pho n’ Sushi, Aspen', s.about, `<main>
<section class="hero" id="hero"><h1 class="vh">Phatt Pho n’ Sushi</h1>
<div class="bowl big"><canvas aria-hidden="true"></canvas><svg class="rim" aria-hidden="true"><path id="rimpath" fill="none"/><text><textPath href="#rimpath"></textPath></text></svg></div>
<div class="hero-t"><p class="tag">${e(s.tag)}</p><p class="open" hidden></p><a class="textlink" href="${to('mail')}">Write something in it</a></div><p class="hint" aria-hidden="true">Go on, stir it.</p></section>
<section class="doors"><aside class="tonight" data-special hidden><span data-frame><img data-s="photo" width="560" height="560" alt=""></span><div><i>Today only</i><h3 data-s="name"></h3><p data-s="about"></p></div><b data-s="price" data-sign="$"></b></aside><h2>roll on in</h2><ul>${door('menu', 'combo', 'menu', 'Every dish, with a picture.', 0)}${door('build', 'chay', 'build', 'Dress your own bowl.', 1)}${door('cookies', 'monster', 'cookies', 'Take a bite. It’s fine.', 2)}${door('boba', 'cup', 'boba', 'Chase the last pearl.', 3)}</ul>${road}</section>
</main>`),

    menu: page('menu', 'Menu | Phatt Pho n’ Sushi, Aspen', 'Pho, bun bowls, summer rolls, banh mi and very large desserts at Phatt Pho n’ Sushi in Aspen, with a photo of every dish.', `<main class="menu"><h1 class="vh">Menu</h1>
<div class="tabs" role="tablist" aria-label="Menu">${TABS.map(([g, n], i) => `<button type="button" role="tab" id="t-${n}" aria-controls="${n}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''} aria-label="${e(g)}">${n}</button>`).join('')}</div>
${TABS.map(([g, n, cols], i) => { const l = s.menu.find(m => m[0] === g)[1], rows = Array.from({length: Math.ceil(l.length / cols)}, (_, r) => l.slice(r * cols, r * cols + cols)); return `<section role="tabpanel" id="${n}" aria-labelledby="t-${n}" style="--cols:${cols}"${i ? ' hidden' : ''} class="rows${rows.length}${l.length % 2 ? ' odd' : ''}"><p class="note">${s.notes[g] ? e(s.notes[g]) : n === 'before' ? 'Before the noodles: rolls, crunchy things and soup.' : 'After the noodles: save room. For cookies, go <a href="' + to('cookies') + '">here</a>.'}</p>${rows.map((r, q) => `<div class="row">${road}<ul>${r.map((d, k) => plate(d, q * cols + k)).join('')}</ul></div>`).join('')}</section>`; }).join('\n')}
<p class="sushi"><b>Here for the sushi?</b> It isn’t on our online menu right now. Call <a href="${call}">${phone}</a> and we’ll tell you what’s rolling.</p></main>`),

    build: page('build', 'Build a bowl | Phatt Pho n’ Sushi, Aspen', 'Pick your pho, dress it, and stir it. Eight-hour broth at Phatt Pho n’ Sushi in Aspen.', `<main class="dress"><div class="in"><div class="dress-t"><h1>build a bowl</h1>
<fieldset class="bases"><legend>First, what’s in it?</legend>${s.bases.map(([n, short], i) => `<label><input type="radio" name="base" value="${e(n)}"${i ? '' : ' checked'}><span>${e(short)}</span></label>`).join('')}</fieldset>
<fieldset><legend>Now dress it</legend><div class="picks">${Object.entries(DRESS).map(([k, [n, d]]) => `<button type="button" data-k="${k}"><span>${svg('0 0 48 48', d)}</span>${n}<i hidden></i></button>`).join('')}</div></fieldset>
<div class="ticket"><p class="said" role="status"></p><div class="line"><button class="btn" id="copy" type="button">Copy my order</button><button class="textlink" id="fresh" type="button" hidden>Start with a fresh bowl</button></div></div></div>
<div class="bowl-side"><div class="bowl mine"><canvas aria-hidden="true"></canvas></div>
<label class="simmer"><span class="big8"><b class="num">8</b> <span class="hrs">hours</span></span><input type="range" min="0" max="8" step="0.1" value="8" aria-label="How long the broth has simmered, in hours"><span class="why" role="status">That’s how long our broth simmers. Drag it back and see why.</span></label></div></div></main>`, {names: Object.fromEntries(Object.entries(DRESS).map(([k, [n]]) => [k, n])), bases: Object.fromEntries(s.bases.map(([n, short, bits]) => [n, {short, bits, cost: cost(s.menu[0][1].find(d => d[0] === n)[2]), about: s.menu[0][1].find(d => d[0] === n)[1]}]))}),

    cookies: page('cookies', 'Giant cookies | Phatt Pho n’ Sushi, Aspen', `Ten kinds of giant cookie, $${s.cookie} each, at Phatt Pho n’ Sushi in Aspen.`, `<main class="cookies"><div class="in"><div class="cookies-t"><h1>giant cookies</h1><p class="lead">Crisp outside, gooey in the middle, $${s.cookie} each. Take a bite.</p></div>
<div class="plate"><button class="bite" type="button" aria-label="Take a bite"><canvas></canvas></button><div class="now" role="status"><h2></h2><p></p></div></div>
<div class="shelf"><div class="flavors" role="group" aria-label="Flavors">${s.cookies.map(([n, , p], i) => `<button type="button" data-i="${i}" aria-pressed="${i ? 'false' : 'true'}">${pic(p, '', '110px')}<span>${e(n)}</span></button>`).join('')}</div>
<div class="boxed"><div class="box" role="group" aria-label="Your cookie box"></div><div class="box-t"><p class="sum" role="status"></p><button class="btn" id="boxit" type="button">Box this one</button></div></div></div></div></main>`, {cookies: s.cookies, cookie: s.cookie}),

    boba: page('boba', 'Boba | Phatt Pho n’ Sushi, Aspen', 'Milk tea boba, fruit tea and matcha at Phatt Pho n’ Sushi in Aspen. Hold to sip, and get every pearl.', `<main class="boba" id="boba"><div class="in"><div class="boba-t"><h1>get every pearl</h1><p class="lead">Press and hold the cup to sip. Slide side to side to chase the last ones.</p><p class="count" role="status"></p>
<h2>Milk tea boba <span>24 oz, $9</span></h2><div class="pills" role="group" aria-label="Boba flavors">${s.boba.map(([n, c], i) => `<button type="button" data-i="${i}" aria-pressed="${i === 4 ? 'true' : 'false'}" style="--c:${c[1]}">${e(n)}</button>`).join('')}</div>
<div class="sips">${s.sips.slice(1).map(([g, z, p, l]) => `<div><h2>${e(g)} <span>${z}, $${p}</span></h2><p>${l.map(e).join(', ')}.</p></div>`).join('')}</div></div>
<div class="cup"><canvas aria-hidden="true"></canvas><button class="btn" id="sip" type="button">Hold to sip</button></div>
<button class="lamp" type="button" aria-pressed="false" aria-label="Psst. Hit the lights. Turns on the boba lamp">${pic('lamp', '', '220px')}<span>Psst. Hit the lights.</span></button></div></main>`, {boba: s.boba}),

    mail: page('mail', 'Soup mail | Phatt Pho n’ Sushi, Aspen', 'Type a message, and it floats in the pho as fat rice noodles. Then send it to someone.', `<main class="mail"><div class="in"><h1>soup mail</h1><p class="lead">Type something. We’ll put it in the pho.</p>
<div class="bowl post"><canvas aria-hidden="true"></canvas></div><p class="vh" id="spells" role="status"></p>
<form id="write" novalidate><div class="typer"><label><span class="vh">Your message</span><input name="say" maxlength="26" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done"></label><button class="btn" type="button" id="send">Send it</button></div><div class="says" role="group" aria-label="Or borrow one">${['feed me', 'so hungry', 'happy birthday', 'i’m sorry', 'wanna eat?', 'love you'].map(t => `<button type="button" data-say="${e(t)}">${e(t)}</button>`).join('')}</div></form>
<div class="line"><button class="btn" type="button" id="reply" hidden>Write one back</button><button class="textlink" type="button" id="slurp">Slurp it</button><button class="textlink" type="button" id="snap">Save a picture</button></div><p class="told" role="status"></p></div></main>`),
    reviews: page('reviews', 'Reviews | Phatt Pho n’ Sushi, Aspen', 'How phatt was it? Leave Phatt Pho n’ Sushi in Aspen a review.', `<svg width="0" height="0" aria-hidden="true" style="position:absolute"><filter id="puffy" x="-25%" y="-45%" width="150%" height="190%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="far"/><feComponentTransfer in="far" result="cut"><feFuncA type="linear" slope="30" intercept="-1.5"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="cut" operator="in" result="vinyl"/><feGaussianBlur in="SourceAlpha" stdDeviation="2.8" result="soft"/><feDiffuseLighting in="soft" surfaceScale="5" diffuseConstant="1.12" lighting-color="#fff" result="shade"><feDistantLight azimuth="238" elevation="62"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="shade" operator="arithmetic" k1="1.02" k2="0.04" result="round"/><feComposite in="round" in2="SourceAlpha" operator="in" result="body"/><feSpecularLighting in="soft" surfaceScale="6" specularConstant="1.05" specularExponent="30" lighting-color="#fff" result="shine"><feDistantLight azimuth="236" elevation="50"/></feSpecularLighting><feComposite in="shine" in2="SourceAlpha" operator="in" result="gleam"/><feMerge><feMergeNode in="vinyl"/><feMergeNode in="body"/><feMergeNode in="gleam"/></feMerge></filter></svg>
<main class="say"><div class="in rate-w"><h1>how <span id="phattly">phatt</span> was it?</h1>
<form id="rate" novalidate><label class="slide"><span class="vh">Rating</span><input type="range" name="score" min="1" max="5" step="1" value="5"></label><p class="ends" aria-hidden="true"><span>Skinny</span><span>Phatt</span></p>
<div class="pair"><label class="f"><span>Your review <small>Keep it short. It has to fit on a snowboard.</small></span><input name="text" maxlength="60" autocomplete="off" required></label><label class="f"><span>Your name</span><input name="name" autocomplete="given-name" maxlength="24" required></label></div><div class="line"><button class="btn">Slap it on</button><p class="oops" role="alert"></p><p class="told" role="status"></p></div></form><div class="peel" aria-hidden="true"></div></div>
<section class="board" aria-label="The house snowboard, covered in stickers. Drag them around.">${plank('h')}${plank('v')}${DECALS.map(([n, w, h, u, v, r, k, alt]) => `<div class="house" tabindex="0" role="img" aria-label="${alt} sticker. Arrow keys move it." data-u="${u}" data-w="${v}" style="--r:${r}deg;--k:${k}"><img src="${OWN}stick-${n}.webp" alt="" width="${w}" height="${h}" draggable="false"></div>`).join('')}</section></main>`),

    visit: page('visit', 'Say hi | Phatt Pho n’ Sushi, Aspen', `Find Phatt Pho n’ Sushi at ${addr}, next to Clark’s Market. Every day, 11 AM to 9 PM.`, `<main class="hi" id="hi"><div class="in"><div class="hi-t"><h1>come on in</h1><dl><div><dt>Find us</dt><dd><a href="${maps}">${e(addr)}</a><br>Next to Clark’s Market. <button class="textlink" id="map" type="button">Show map</button></dd></div><div><dt>Hours</dt><dd>Every day, 11 AM to 9 PM</dd></div><div><dt>Call</dt><dd><a href="${call}">${phone}</a></dd></div><div><dt>Next door</dt><dd><a href="/sites/bangkok-happy-bowl/">Bangkok Happy Bowl</a>, our Thai place</dd></div></dl><div id="mapbox" hidden></div></div>
<form id="ask" novalidate><fieldset><legend>What do you need?</legend><div class="needs">${['A table', 'A big order', 'Something else'].map((x, i) => `<label><input type="radio" name="need" value="${x}"${i ? '' : ' checked'}><span>${x}</span></label>`).join('')}</div></fieldset>
<label class="f"><span>Name</span><input name="name" autocomplete="name" required></label><label class="f"><span>Phone or email</span><input name="reach" autocomplete="tel" required></label><label class="f wide"><span id="what">When, and how many of you?</span><textarea name="text" rows="3" required></textarea></label><div class="line wide"><button class="btn">Send it</button><p class="oops" role="alert"></p></div></form><div class="sent" id="sent" tabindex="-1" hidden></div></div>
<p class="huge" aria-hidden="true"><span>phatt</span><span>pho</span></p></main>`)
  };
};
