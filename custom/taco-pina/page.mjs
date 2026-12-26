// Writes the Taco Piña page. Facts and menu: data/added/taco-pina.mjs. Looks: style.css. Behavior: main.js and pineapple.js.
import {readFileSync} from 'node:fs';
const P = '/photos/taco-pina/';
// Width and height of a webp, so the page saves room for each photo before it loads
const dims = name => { const b = readFileSync(`photos/taco-pina/${name}.webp`), kind = b.toString('latin1', 12, 16); if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 16383) + 1, (n >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };
const box = name => { const [w, h] = dims(name); return `width="${w}" height="${h}"`; };
const rnd = i => { const x = Math.sin(i * 127.1 + 11.3) * 43758.5453; return x - Math.floor(x); };

/* ---- Drawings ---- */
// Every diamond in a pineapple shape: [x, y, row]. Used by the logo and by the review sign.
export const diamonds = (cx, cy, rx, ry, w, h, round = 2.4) => {
  const out = [];
  for (let r = -20; r <= 20; r++) for (let c = -10; c <= 10; c++) {
    const x = cx + (c + (r % 2 ? .5 : 0)) * w, y = cy + r * h / 2, u = (x - cx) / rx, v = (y - cy) / ry;
    if (Math.abs(u) ** round + Math.abs(v) ** round <= 1) out.push([x, y, r]);
  }
  return out;
};
const LEAF = [[0, 74, 10], [-24, 62, 9], [24, 62, 9], [-47, 56, 8.5], [47, 56, 8.5], [-69, 48, 7.5], [69, 48, 7.5], [-88, 36, 6], [88, 36, 6]];
const leaves = (x, y, k) => LEAF.map(([a, l, w]) => `<path d="M0 0C${-w * 1.3} ${-l * .3} ${-w} ${-l * .7} 0 ${-l} ${w} ${-l * .7} ${w * 1.3} ${-l * .3} 0 0z" transform="translate(${x} ${y}) rotate(${a}) scale(${k})"/>`);
const mark = `<symbol id="pina" viewBox="0 0 100 190" fill="currentColor">${leaves(50, 78, 1).join('')}${diamonds(50, 132, 42, 55, 15.5, 19).map(([x, y]) => `<path d="M${x} ${y - 8}L${x + 6.3} ${y} ${x} ${y + 8} ${x - 6.3} ${y}z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`).join('')}</symbol>`;

// The Maroon Bells, in two halves each so the sun can light one side at a time
const strata = (id, x0, x1, y0, n, lean) => `<g clip-path="url(#${id})" fill="none" stroke="var(--snow)" stroke-linecap="round">${Array.from({length: n}, (_, i) => { const y = y0 + i * 44 + rnd(i + x0) * 14; return `<path d="M${x0} ${y + lean}Q${(x0 + x1) / 2} ${y - 16} ${x1} ${y - lean}" stroke-width="${(3 + rnd(i) * 7).toFixed(1)}" stroke-dasharray="${40 + rnd(i + 4) * 90 | 0} ${14 + rnd(i + 7) * 30 | 0} ${90 + rnd(i + 5) * 120 | 0} ${18 + rnd(i + 8) * 26 | 0}" opacity="${(.5 + rnd(i + 2) * .45).toFixed(2)}"/>`; }).join('')}</g>`;
const tree = (x, y, h) => `M${x} ${(y - h).toFixed(0)}l${(h * .24).toFixed(1)} ${(h * .42).toFixed(0)}h-${(h * .1).toFixed(1)}l${(h * .19).toFixed(1)} ${(h * .58).toFixed(0)}h-${(h * .66).toFixed(1)}l${(h * .19).toFixed(1)}-${(h * .58).toFixed(0)}h-${(h * .1).toFixed(1)}z`;
const woods = (n, x0, x1, line, h0, h1, seed) => Array.from({length: n}, (_, i) => { const x = x0 + (x1 - x0) * (i + rnd(i + seed) * .9) / n; return tree(Math.round(x), line(x) + rnd(i + seed * 3) * 26, h0 + rnd(i + seed * 7) * (h1 - h0)); }).join('');
const range = `<svg class="range" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><clipPath id="bell1"><path d="M452 236L488 274 524 352 566 398 604 470 668 548 770 690H60L150 566 226 508 268 430 330 384 372 306 414 268z"/></clipPath><clipPath id="bell2"><path d="M1160 196L1204 246 1236 330 1290 392 1322 470 1396 540 1460 610 1560 700H830L912 566 960 500 1000 410 1056 356 1092 268 1128 236z"/></clipPath></defs>
<path fill="var(--far)" d="M0 560L90 470 150 510 240 400 300 450 380 380 470 470 560 410 660 500 760 420 850 480 960 390 1040 460 1130 400 1240 480 1330 400 1420 470 1510 380 1600 450V900H0z"/>
<path fill="var(--faceL)" d="M452 236L414 268 372 306 330 384 268 430 226 508 150 566 60 690H520L478 590 500 500 456 420 474 330z"/><path fill="var(--faceR)" d="M452 236L488 274 524 352 566 398 604 470 668 548 770 690H520L478 590 500 500 456 420 474 330z"/>${strata('bell1', 60, 770, 300, 9, 14)}
<path fill="var(--faceL)" d="M1160 196L1128 236 1092 268 1056 356 1000 410 960 500 912 566 830 700H1210L1180 610 1206 520 1160 430 1184 320z"/><path fill="var(--faceR)" d="M1160 196L1204 246 1236 330 1290 392 1322 470 1396 540 1460 610 1560 700H1210L1180 610 1206 520 1160 430 1184 320z"/>${strata('bell2', 830, 1560, 270, 10, -12)}
<path fill="var(--hill)" d="M0 640Q180 560 400 640T820 690 1180 610 1600 560V900H0z"/><path fill="var(--snow)" opacity=".85" d="M1230 604q36 80-20 150t10 146h70q-46-76 16-150t-10-160zM1400 584q50 90 6 160t30 156h64q-70-70-20-160t-30-164z"/>
<path fill="var(--tree)" d="${woods(46, -10, 560, x => 676 + 34 * Math.sin(x / 90), 40, 92, 3)}${woods(16, 990, 1210, x => 690 - (x - 990) * .1, 34, 70, 8)}${woods(10, 1300, 1390, x => 670, 34, 66, 12)}${woods(10, 1490, 1620, x => 640, 36, 74, 17)}"/>
<g class="lift"><path id="line" d="M1640 330L930 760" fill="none" stroke="var(--tree)" stroke-width="3"/>${[0, 1, 2].map(i => `<g class="cab" style="--at:${i / 3}"><path d="M0-17v10" stroke="var(--tree)" stroke-width="3"/><rect x="-15" y="-8" width="30" height="27" rx="8" fill="#ffcd3c"/><path d="M-10-2h20v9h-20z" fill="#1f2d6e"/></g>`).join('')}</g></svg>`;
const slope = x => 208 + 15 * Math.sin(x / 165);
const front = `<svg class="front" viewBox="0 0 1600 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="var(--tree)" d="M0 110Q220 40 470 120T980 130 1600 70V340H0z"/><path fill="var(--bank)" d="M476 262Q632 58 806 58T1210 262V340H476z"/><path fill="var(--bankshade)" d="M612 132Q700 88 800 88T992 134Q900 112 800 116T612 132zM1010 160q70 40 108 92h-60q-14-50-48-92z"/><path fill="var(--dusk)" d="M0 340${Array.from({length: 41}, (_, i) => `L${i * 40} ${slope(i * 40).toFixed(0)}`).join('')}V340z"/><path fill="var(--dusk)" d="${woods(15, -10, 560, x => slope(x) - 6, 46, 112, 23)}${woods(6, 600, 1010, x => slope(x) - 6, 30, 62, 29)}${woods(16, 1040, 1610, x => slope(x) - 6, 46, 118, 33)}"/></svg>`;

const person = i => `<svg class="rider" viewBox="0 0 60 70" style="--i:${i}" aria-hidden="true"><path d="M6 70c0-22 10-30 24-30s24 8 24 30z" fill="${['#d81f69', '#1f2d6e', '#0f6b3c', '#e2551b', '#78c3de', '#7a3fb0', '#d81f69', '#1f2d6e'][i]}"/><circle cx="30" cy="28" r="17" fill="${['#e9b48c', '#9a623c', '#c98a5c', '#f0c8a4', '#7a4a2c', '#dba377', '#b9774a', '#efc19a'][i]}"/><path d="M12 24c0-24 36-24 36 0z" fill="${['#ffcd3c', '#d81f69', '#fff', '#78c3de', '#ffcd3c', '#e2551b', '#0f6b3c', '#fff'][i]}"/><circle cx="30" cy="5" r="5.5" fill="#fff"/></svg>`;

// Build a taco: every filling they list, with something to say about it
const FILLS = [['birria', 'Birria'], ['barbacoa', 'Barbacoa'], ['carnitas', 'Carnitas'], ['pastor', 'Pastor'], ['steak', 'Steak'], ['chicken', 'Chicken'], ['ground beef', 'Ground beef'], ['mushroom + veggie', 'Mushroom + veggie'], ['shrimp', 'Shrimp']], TOPS = ['Onion', 'Cilantro', 'Pickled onion', 'Queso fresco', 'Guacamole', 'Salsa', 'Pineapple'];
// Cut-paper banners. Each flag gets a pineapple, a star or a taco punched out of it.
const flag = (x, y, c, k) => { const cut = [`<path d="M0-22C-17-22-19 18 0 22 19 18 17-22 0-22zM0-24l-11-15 7 4 4-11 4 11 7-4z"/>`, Array.from({length: 8}, (_, i) => `<path d="M0-6l6-20 -6-10 -6 10z" transform="rotate(${i * 45})"/>`).join('') + '<circle r="5"/>', `<path d="M-30 14a30 30 0 0 1 60 0c0 5-3 6-6 6h-48c-3 0-6-1-6-6zM-20-10q4-12 10-4 4-12 10-3 5-10 10 1 8-7 10 6"/>`][k]; const holes = [-38, -19, 0, 19, 38].map(a => `<circle cx="${a}" cy="-46" r="4"/><circle cx="${a}" cy="44" r="4"/>`).join('') + [-44, 44].map(a => [-26, -8, 10, 28].map(b => `<path d="M${a} ${b - 6}l5 6-5 6-5-6z"/>`).join('')).join(''); return `<g class="flag" transform="translate(${x} ${y})"><g style="--w:${(x * .013).toFixed(2)}"><path fill="${c}" d="M-54-56H54V56q-9 14-18 0-9 14-18 0-9 14-18 0-9 14-18 0-9 14-18 0-9 14-18 0z"/><g fill="#3b1050">${cut}${holes}</g></g></g>`; };
const picado = n => { const C = ['#ffcd3c', '#d81f69', '#2bb3c9', '#e2551b', '#3ddc6e', '#fff8ea'], sag = x => 40 + n * 118 + 74 * (1 - ((x - 800) / 800) ** 2); return `<svg class="banner b${n}" viewBox="0 0 1600 330" preserveAspectRatio="xMidYMin slice"><path d="M-10 ${sag(-10)}Q800 ${40 + n * 118 + 148} 1610 ${sag(1610)}" fill="none" stroke="#fff8ea" stroke-width="3"/>${Array.from({length: 13}, (_, i) => { const x = 60 + i * 124 - n * 62; return flag(x, sag(x) + 56, C[(i * 5 + n * 2) % 6], (i + n) % 3); }).join('')}</svg>`; };
// A glass, a liter and a gallon, drawn to the same scale. The liquid rises with the slider.
const vessel = (i, x, w, h, path, inner, more = '') => `<g class="v v${i}" transform="translate(${x} 0)"><clipPath id="in${i}"><path d="${inner}"/></clipPath><g clip-path="url(#in${i})"><g class="liq"><path class="wave" d="M-400 0q25-9 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V460H-400z" transform="translate(0 ${400 - h})"/>${Array.from({length: 3 + i * 3}, (_, k) => `<rect class="ice" x="${(rnd(k + i * 9) - .5) * w * .62 - 13}" y="${400 - h + 8 + rnd(k * 3 + i) * h * .22}" width="26" height="26" rx="6" transform="rotate(${k * 37})" style="transform-box:fill-box;transform-origin:center"/>`).join('')}</g></g><path class="glass-l" d="${path}"/>${more}</g>`;
const thirst = `<div class="thirst" id="thirst"><div class="thirst-t"><h4>how thirsty are you?</h4><p class="said-size" role="status"><b>A glass</b> <span class="cost">$12</span><small>Sensible.</small></p><input type="range" min="0" max="2" step="0.01" value="0" aria-label="Margarita size"><p class="marks" aria-hidden="true"><span>Glass</span><span>Liter</span><span>Gallon</span></p></div><svg viewBox="0 0 900 440" aria-hidden="true">
${vessel(0, 130, 130, 92, 'M-66 292q4 62 66 66 62-4 66-66zM0 358v36M-36 398h72', 'M-62 292q4 58 62 62 58-4 62-62z', '<circle class="slice" cx="62" cy="288" r="24"/><path class="slice-l" d="M62 266v44M43 277l38 22M43 299l38-22"/>')}
${vessel(1, 380, 128, 230, 'M-34 150v44q0 14-14 30-20 22-20 58v92q0 24 24 24h88q24 0 24-24v-92q0-36-20-58-14-16-14-30v-44zM-42 150h84', 'M-30 154v44q0 14-14 30-20 22-20 58v90q0 20 20 20h88q20 0 20-20v-90q0-36-20-58-14-16-14-30v-44z')}
${vessel(2, 690, 230, 350, 'M-40 26v44q0 16-22 26-54 24-54 84v182q0 36 36 36h160q36 0 36-36V180q0-60-54-84-22-10-22-26V26zM-50 26H50', 'M-36 30v42q0 18-24 28-52 24-52 82v178q0 34 34 34h156q34 0 34-34V182q0-58-52-82-24-10-24-28V30z', '<path class="glass-l" d="M64 112q66-10 66 52t-34 60"/>')}
</svg></div>`;

/* ---- Page ---- */
export default (s, {e, money, tel, times}) => {
  const id = x => x.toLowerCase().normalize('NFD').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''), phone = s.phone[0][1], call = tel(phone);
  const cost = p => typeof p === 'number' ? money(p) : Array.isArray(p) ? p.map(([l, n]) => `<span>${l} ${money(n)}</span>`).join(' ') : e(p);
  const pic = (name, alt, sizes, eager) => `<img src="${P}${name}.webp" srcset="${P}${name}-s.webp 520w, ${P}${name}.webp 1000w" sizes="${sizes}" ${box(name)} alt="${e(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  const all = [], sec = {}; s.menu.forEach(([name, items]) => { sec[id(name)] = {name, items: items.map(([n, desc, price, photo, more = {}]) => { const m = {name: n, desc, price, photo, ...more, sec: id(name)}; if (photo) { m.i = all.length; all.push(m); } return m; })}; });
  // A dish with a photo. The cut-out is a button that opens the whole picture.
  const want = m => `<button class="want" type="button" aria-pressed="false" data-want="${e(m.name)}"><i></i><span>I want this</span></button>`;
  const dish = (m, cls = '', sizes = '(max-width:820px) 86vw, 520px') => `<article class="dish d-${id(m.name)} ${cls}"><button class="look" type="button" data-look="${m.i}" aria-label="See ${e(m.name)} up close">${pic(m.cut ?? m.photo, '', sizes)}</button><div class="say-it"><h4>${e(m.name)}</h4><p>${e(m.desc)}</p><p class="cost">${cost(m.price)}</p>${want(m)}</div></article>`;
  const rest = (k, title) => `<ul class="rest"${title ? ` aria-label="${title}"` : ''}>${sec[k].items.filter(m => !m.photo && !m.skip).map(m => `<li><b>${e(m.name)}</b><span class="cost">${cost(m.price)}</span>${m.desc ? `<p>${e(m.desc)}</p>` : ''}</li>`).join('')}</ul>`;
  const [st, so, tt, qb, pl, sa, ma, mo] = Object.keys(sec), pick = (k, n) => sec[k].items.find(m => m.name.startsWith(n)), tacos = pick(tt, 'Tacos'), fajitas = pick(pl, 'Piña Fajitas'); tacos.skip = fajitas.skip = true;
  const slab = (k, cls, html) => `<section class="slab ${cls}" id="${k}"><div class="in">${html}</div></section>`;
  // Slices from the crown down: [section, what's in it]
  const SLICE = [[st, 'Guacamole, street corn, queso fundido'], [so, 'Pozole, birriamen, menudo'], [tt, 'Ceviche, tuna, nine kinds of taco'], [qb, 'Quesabirrias, chimichangas'], [pl, 'Camarones, piña fajitas'], [sa, 'Crispy cheese birria'], [ma, 'Frozen, rocks, by the gallon']];
  const sign = diamonds(200, 334, 146, 180, 56, 68, 3.2);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#1f2d6e">
<title>Taco Piña, Aspen | Demo by JC Vantage X</title>
<meta name="description" content="${e(s.about)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1f2d6e"/><path d="M32 4l6 14 10-6-4 12H20l-4-12 10 6z" fill="#3ddc6e"/><ellipse cx="32" cy="42" rx="15" ry="19" fill="#ffcd3c"/></svg>')}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..800&amp;family=Rosarivo:ital@0;1&amp;display=swap">
<link rel="stylesheet" href="/custom/taco-pina/style.css">
</head>
<body>
<svg width="0" height="0" class="defs" aria-hidden="true">${mark}</svg>
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header class="bar" id="bar"><div class="cable" aria-hidden="true"><i class="car"></i></div><div class="board"><a class="logo" href="#top"><svg aria-hidden="true"><use href="#pina"/></svg>taco piña</a><nav><a href="#menu">Menu</a><a href="#reserve">Reserve<b class="count" hidden></b></a><a href="#reviews">Reviews</a><a href="#visit">Visit</a></nav><div class="tools"><button class="lang" type="button" lang="es">Español</button><button class="snd" type="button" aria-pressed="false" aria-label="Sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/><path class="w" d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg></button></div></div></header>
<main id="top">

<section class="top" id="hero"><div class="stage">
<div class="sky"></div><div class="stars"></div><div class="sun"></div>${range}<div class="haze"></div>
<h1><span class="w1">taco</span> <span class="w2">piña</span><span class="vh">, Mexican food in Aspen, Colorado</span></h1>
<canvas class="fruit" aria-hidden="true"></canvas><svg class="flat" aria-hidden="true" hidden><use href="#pina"/></svg>
${front}<canvas class="flakes" aria-hidden="true"></canvas>
<div class="hello"><p class="tag">${e(s.tag)}</p><p class="open" hidden></p><div class="btns"><a class="btn" href="#reserve">Reserve a table</a><a class="btn line" href="#menu">See the menu</a></div></div>
<p class="now" id="now" hidden><b></b> <span></span> <a href="#soups-salads"></a> <button class="textlink" type="button" aria-pressed="false">Show me outside</button></p>
<div class="knob" role="slider" tabindex="0" aria-label="Time of day" aria-valuemin="0" aria-valuemax="100" aria-valuenow="70" aria-valuetext="Golden hour"><span>Drag the sun</span></div>
<div class="slices" id="slices"><div class="slices-t"><h2>pick a slice</h2><p>Or don’t. It’s a very decisive fruit.</p><button class="btn" type="button" id="decide">Let the piña decide</button></div>
<ol>${SLICE.map(([k, x], i) => `<li style="--i:${i}"><a href="#${k}"><b>${e(sec[k].name.toLowerCase())}</b><span>${e(x)}</span></a></li>`).join('')}</ol>
<div class="verdict" role="status" hidden></div></div>
</div></section>

<div class="menu" id="menu">
<h2 class="vh">Menu</h2>
<nav class="tabs" aria-label="Menu sections"><div>${Object.entries(sec).map(([k, v]) => `<a href="#${k}">${e(v.name)}</a>`).join('')}</div></nav>
${slab(st, 'yellow', `<h3>starters</h3>${dish(pick(st, 'Chips + G'), 'big', '(max-width:820px) 94vw, 760px')}<div class="arches">${dish(pick(st, 'Street'), 'arch')}${dish(pick(st, 'Chips + S'), 'arch')}</div>${rest(st)}`)}
${slab(so, 'pink', `<h3>soups <span class="nb"><i>&amp;</i> salads</span></h3><div class="bowls">${dish(pick(so, 'Pozole'), 'roll')}${dish(pick(so, 'Birriamen'), 'roll mid')}${dish(pick(so, 'Menudo'), 'round')}</div>${rest(so)}`)}
${slab(tt, 'blue', `<h3>tostadas <span class="nb"><i>&amp;</i> tacos</span></h3><div class="towers">${dish(pick(tt, 'Tostada de'), 'low')}${dish(pick(tt, 'Tuna'), 'tall', '(max-width:820px) 92vw, 620px')}</div><div class="maker" id="maker"><div class="maker-h"><h4>build a taco</h4><p class="cost">${e(tacos.price)}</p></div>
<div class="maker-c"><div class="taco3d"><i class="shade"></i><canvas aria-hidden="true"></canvas></div><p class="named" role="status"><b></b><span></span></p></div>
<form class="maker-f"><fieldset><legend>Filling</legend><div class="chips">${FILLS.map(([k, n], i) => `<label><input type="radio" name="fill" value="${k}"${i ? '' : ' checked'}><span>${n}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>On top</legend><div class="chips tops">${TOPS.map(k => `<label><input type="checkbox" name="top" value="${k.toLowerCase()}"${['Onion', 'Cilantro'].includes(k) ? ' checked' : ''}><span>${k}</span></label>`).join('')}</div></fieldset>
<div class="btns"><button class="btn small" type="button" id="shuffle">Surprise me</button>${want({name: 'Birria taco'})}</div></form></div>
<aside class="tuesday" id="tuesday"><div class="tue-t"><h4>Taco Tuesday</h4><p>Two tacos, rice and beans. All day, every Tuesday.</p></div><b class="tue-p">$14</b><div class="tue-n"><p role="status"></p><button class="btn small" type="button">Save me a seat</button></div></aside>${rest(tt)}`)}
${slab(qb, 'navy', `<h3>quesadillas <span class="nb"><i>&amp;</i> burritos</span></h3>${dish(pick(qb, 'Crispy'), 'roll plate', '(max-width:820px) 110vw, 760px')}${dish(pick(qb, 'Chimi'), 'chimi', '(max-width:820px) 96vw, 700px')}${rest(qb)}`)}
${slab(pl, 'cream', `<h3>plates</h3>${dish(pick(pl, 'Camarones'), 'roll cama')}<div class="half"><svg viewBox="0 0 520 250" aria-hidden="true"><g fill="#0f6b3c">${[-34, -16, 0, 16, 34].map(a => `<path d="M0 0C-16-34-14-96 0-140 14-96 16-34 0 0z" transform="translate(410 124) rotate(${90 + a}) scale(${1.05 - Math.abs(a) / 90})"/>`).join('')}</g><path d="M30 96q0 130 190 130t196-100l-6-30z" fill="#c98a1c"/><path d="M60 118l40 52 40-52 40 52 40-52 40 52 40-52 40 52 40-52M80 186l20-16 40 40 40-40 40 40 40-40 40 40 40-40" fill="none" stroke="#8a5a10" stroke-width="5"/><ellipse cx="222" cy="96" rx="196" ry="46" fill="#ffcd3c" stroke="#a8700f" stroke-width="8"/><ellipse cx="222" cy="92" rx="160" ry="31" fill="#e9a51c"/>${Array.from({length: 26}, (_, i) => { const a = i * 2.4, r = Math.sqrt(i / 26); return `<rect x="-17" y="-6" width="34" height="12" rx="6" fill="${['#8a3d1c', '#d81f69', '#e2551b', '#1f8a4c', '#ffe08a', '#c25a2a'][i % 6]}" transform="translate(${(222 + Math.cos(a) * r * 134).toFixed(0)} ${(84 + Math.sin(a) * r * 24).toFixed(0)}) rotate(${(i * 47) % 180})"/>`; }).join('')}</svg><div class="say-it"><h4>${e(fajitas.name)}</h4><p>${e(fajitas.desc)}</p><p class="cost">${cost(fajitas.price)}</p>${want(fajitas)}</div></div>${rest(pl)}`)}
${slab(sa, 'orange', `<h3>sandwiches</h3>${dish(pick(sa, 'Crispy'), 'sand', '(max-width:820px) 94vw, 720px')}${rest(sa)}`)}
${slab(ma, 'night', `<h3>margaritas</h3><article class="dish stir"><div class="glass">${pic('frozen', 'A frozen margarita from above, half red and half white, with a salted rim', '(max-width:820px) 94vw, 640px')}<canvas width="560" height="560" aria-hidden="true"></canvas><img class="lime" src="${P}lime.webp" ${box('lime')} alt="" loading="lazy" decoding="async"></div><div class="say-it"><h4>Frozen Margarita</h4><p>${e(pick(ma, 'Frozen').desc)}</p><p class="cost">$12</p><p class="mood" role="status"></p><div class="btns"><button class="btn small" type="button" id="stir">Stir it</button><button class="textlink" type="button" id="unstir" hidden>Fresh one</button>${want(pick(ma, 'Frozen'))}</div></div></article>${dish(pick(ma, 'House'), 'rocks', '(max-width:820px) 60vw, 380px')}${dish(pick(ma, 'Chile-Rim'), 'chile')}${thirst}${rest(ma)}`)}
${slab(mo, 'green', `<h3>mornings <span class="nb"><i>&amp;</i> sweets</span></h3><p class="aside">Breakfast runs until noon on weekdays. Dessert runs until you’re done.</p>${rest(mo)}<p class="fine">These prices are from our spring 2025 menu, and a few have probably crept up since. Ask us for today’s. Tuesdays are Taco Tuesday, all day: two tacos with rice and beans for $14.</p>`)}
</div>
<section class="slab fiesta" id="pinata"><div class="picado" aria-hidden="true">${picado(0)}${picado(1)}</div><div class="in"><div class="fiesta-t"><h2>still can’t decide?</h2><p class="lead">Whack the piñata. Dinner’s in there somewhere.</p><p class="hits" role="status">Five good hits should do it.</p><button class="btn" type="button" id="whack">Whack it</button></div></div>
<svg class="rope" aria-hidden="true"><path/></svg><canvas class="pin3d" aria-hidden="true"></canvas><div class="loot" aria-hidden="true"></div><div class="prize" role="status" hidden></div><svg class="stick" viewBox="0 0 60 420" aria-hidden="true"><defs><pattern id="wrap" width="60" height="46" patternUnits="userSpaceOnUse" patternTransform="skewY(-24)"><rect width="60" height="46" fill="#fff8ea"/><rect width="60" height="23" fill="#d81f69"/></pattern></defs><rect x="21" y="6" width="18" height="400" rx="9" fill="url(#wrap)"/><rect x="21" y="6" width="6" height="400" rx="3" fill="#fff" opacity=".25"/><path d="M21 330h18M21 342h18" stroke="#ffcd3c" stroke-width="7"/></svg></section>

<section class="ride" id="reserve" style="--alt:0">
<div class="world" aria-hidden="true"><div class="far"></div><svg class="hills" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice"><path fill="#cfe9f7" d="M0 420L160 250 250 320 420 120 560 300 660 240 820 400 980 210 1120 330 1300 90 1450 290 1600 200V700H0z"/><path fill="#fff" d="M420 120L350 202l40-10 24 34 30-40 46 22zM1300 90l-76 92 44-12 34 40 28-46 52 20zM980 210l-52 60 34-6 24 24 22-30 38 12z"/><path fill="#8cc3dd" d="M0 560Q300 400 640 520T1200 470 1600 420V700H0z"/></svg>
<svg class="slope" viewBox="0 0 1600 1500" preserveAspectRatio="xMidYMax slice"><path fill="#fff" d="M0 760Q340 620 760 780T1600 640V1500H0z"/><path fill="#e3f2fa" d="M0 900Q420 780 800 920T1600 820V1500H0z"/><path fill="#1c6b4c" d="${woods(30, -10, 620, x => 850 + 40 * Math.sin(x / 120), 60, 130, 31)}${woods(26, 1010, 1610, x => 830 - (x - 1010) * .1, 60, 130, 37)}"/><path fill="#124f3a" d="${woods(40, -20, 1620, x => 1180 + 60 * Math.sin(x / 200), 90, 210, 41)}"/><path fill="#0c3b2d" d="M0 1300Q400 1220 800 1310T1600 1260V1500H0z"/><path fill="#0c3b2d" d="${woods(34, -20, 1620, x => 1330, 130, 280, 47)}"/></svg>
<i class="tower"></i><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><div class="summit"><svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMin slice"><path fill="#fff" d="M0 140Q260 60 560 130T1100 90 1600 150V300H0z"/><path fill="#dcebf6" d="M0 210Q400 130 820 200T1600 190V300H0z"/></svg></div><i class="wire"></i></div>
<div class="ride-t"><h2>your table’s at the top</h2><div class="post"><p class="feet"><b id="feet">7,908</b> feet</p><p class="where" id="where">Aspen, at the bottom of the hill</p></div><p class="or">Prefer to talk to a person? <a href="${call}">${phone}</a></p></div>
<div class="cabin" id="cabin"><i class="arm"></i><div class="shell"><div class="window" aria-hidden="true">${Array.from({length: 8}, (_, i) => person(i)).join('')}</div>
<form id="book" novalidate>
<ol class="prog" aria-label="Steps">${['Riders', 'When', 'Where', 'Who'].map((x, i) => `<li${i ? '' : ' aria-current="step"'}><button type="button" data-to="${i}"${i ? ' disabled' : ''}>${x}</button></li>`).join('')}</ol>
<fieldset data-step="0"><legend>How many are riding?</legend><div class="seats">${Array.from({length: 8}, (_, i) => `<label><input type="radio" name="size" value="${i + 1}"${i === 1 ? ' checked' : ''}><span>${i + 1}</span></label>`).join('')}</div><p class="hint">Nine or more? There’s a private room. <a href="${call}">Give us a call.</a></p></fieldset>
<fieldset data-step="1" hidden><legend>What day?</legend><div class="days" id="days"></div><h3 id="t-h">What time?</h3><div class="slots" id="slots" role="radiogroup" aria-labelledby="t-h"></div></fieldset>
<fieldset data-step="2" hidden><legend>Where do you want to sit?</legend><div class="spots">${[['Dining room', 'Near the pineapple', '<path d="M8 44h48M14 44v14M50 44v14M22 44V30h20v14M32 30V18" /><circle cx="32" cy="12" r="6"/>'], ['High-top at the bar', 'Near the margaritas', '<path d="M12 26h40M20 26l-4 34M44 26l4 34M18 44h28M26 26V12h12v14"/>'], ['Patio', 'If the weather’s behaving', '<path d="M32 8C16 8 8 18 8 26h48C56 18 48 8 32 8zM32 8v50M20 58h24"/>']].map(([a, b, d], i) => `<label><input type="radio" name="seat" value="${a}"${i ? '' : ' checked'}><span><svg viewBox="0 0 64 64" aria-hidden="true">${d}</svg><b>${a}</b><small>${b}</small></span></label>`).join('')}</div></fieldset>
<fieldset data-step="3" hidden><legend>Who should we look for?</legend><label class="f"><span>Name</span><input name="name" autocomplete="name" required></label><label class="f"><span>Phone or email</span><input name="reach" autocomplete="tel" required></label><label class="f"><span>Anything we should know? <small>Optional</small></span><textarea name="note" rows="2" placeholder="Allergies, birthdays, strong opinions"></textarea></label><div class="hungry" hidden><b>You said you want</b><ul></ul></div></fieldset>
<p class="oops" role="alert"></p>
<div class="go"><button type="button" class="textlink" id="back" hidden>Back down</button><button class="btn" id="next">Next stop</button></div>
</form>
<div class="ticket" id="ticket" tabindex="-1" hidden></div></div><i class="skirt"></i></div>
</section>

<section class="wall" id="reviews">
<div class="slats" aria-hidden="true"></div>
<div class="neon"><svg viewBox="0 0 400 540" role="group" aria-label="Neon pineapple. Each lit piece is a review."><g class="crown" fill="none">${leaves(200, 166, 1.950).join('')}</g><path class="straw" d="M286 200L346 112"/><g class="eyes">${sign.map(([x, y], i) => `<g class="eye" data-eye="${i}" style="--h:${((x - 60) / 280 * .5 + (y - 150) / 360 * .5).toFixed(2)}"><path d="M${x} ${y - 27}L${x + 22} ${y} ${x} ${y + 27} ${x - 22} ${y}z"/></g>`).join('')}</g></svg><p class="lit" role="status"></p></div>
<div class="pen"><h2>leave a review, light the sign</h2><p class="lead">We turned on the leaves. The rest is up to you: every review lights one more piece.</p>
<form id="rate" novalidate><fieldset class="stars5"><legend>How was it?</legend><div>${['Not our day', 'It was okay', 'Good', 'Really good', 'I live here now'].map((x, i) => `<label title="${x}"><input type="radio" name="stars" value="${i + 1}"><svg aria-hidden="true"><use href="#pina"/></svg><span class="vh">${i + 1} out of 5, ${x}</span></label>`).join('')}<output></output></div></fieldset>
<label class="f"><span>What did you have? <small>Optional</small></span><select name="dish"><option value="">Pick something</option>${Object.values(sec).map(v => `<optgroup label="${e(v.name)}">${v.items.map(m => `<option>${e(m.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
<label class="f"><span>Your review</span><textarea name="text" rows="4" maxlength="400" required placeholder="The more you write, the brighter it gets"></textarea></label>
<div class="pair"><label class="f"><span>Name</span><input name="name" autocomplete="given-name" maxlength="40" required></label><label class="f file"><span>Photo <small>Optional</small></span><input type="file" name="pic" accept="image/*"><em>Add a photo</em></label></div>
<p class="oops" role="alert"></p><button class="btn">Light it up</button></form></div>
<div class="notes" id="notes" aria-live="polite"></div>
</section>

<section class="visit" id="visit">
<div class="signpic">${pic('sign', 'The Taco Piña sign, white letters and a pineapple on dark blue, over the door', '(max-width:820px) 100vw, 900px')}</div>
<div class="visit-t"><h2>look for the pineapple</h2><p class="about">${e(s.about)}</p>
<dl><div><dt>Find us</dt><dd><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`Taco Piña, ${s.address[0][1]}`)}">${e(s.address[0][1])}</a><button class="textlink" type="button" id="map">Show map</button></dd></div><div><dt>Hours</dt><dd class="hrs"><p data-d="1 2 3 4 5"><span>Monday to Friday</span> <b>9 AM to 9 PM</b></p><p data-d="6 0"><span>Saturday and Sunday</span> <b>Noon to 9 PM</b></p></dd></div><div><dt>Call</dt><dd><a href="${call}">${phone}</a></dd></div><div><dt>Can’t make it up here?</dt><dd><a href="${s.order[0]}">${s.order[1]}</a></dd></div><div><dt>Got a crowd?</dt><dd>There’s a private room, and we cater. <a href="${call}">Call us</a> and we’ll figure it out.</dd></div></dl></div>
<div class="mapbox" id="mapbox" hidden></div>
</section>
</main>
<footer class="foot"><svg aria-hidden="true"><use href="#pina"/></svg><b>taco piña</b><p>Aspen, Colorado. Photos were supplied for this demo and belong to the restaurant and the people who took them. Reservations and reviews here are a demo, so nothing is sent.</p></footer>
<div class="dock"><a href="#menu">Menu</a><a href="#reserve">Reserve a table<b class="count" hidden></b></a></div>
<dialog id="look" aria-labelledby="look-h"><img src="data:," alt=""><div><h3 id="look-h"></h3><p></p><p class="cost"></p><div class="btns"><button class="want" type="button" aria-pressed="false"><i></i><span>I want this</span></button><button class="textlink" type="button" data-close>Close</button></div></div></dialog>
<script type="application/json" id="data">${JSON.stringify({times, dishes: all.map(({name, desc, price, photo, cut, sec: k}) => ({name, desc, price: cost(price), photo, cut, sec: k}))}).replace(/</g, '\\u003c')}</script>
<script type="module" src="/custom/taco-pina/main.js"></script>
</body>
</html>
`;
};
