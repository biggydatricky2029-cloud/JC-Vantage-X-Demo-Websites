// The home page, split in three, a page for each part, and the Daily pitches tab. build.mjs writes them to index.html, austin/, aspen/, real-estate/ and daily-pitches/.
import {austin, aspen, estate} from './scenes.mjs';
import {card, groups} from './card.mjs';
import pitches from './pitches.mjs';

// These come first in their city's list, in this order. Austin's first ten drive across the bridge, and everything in Aspen has a cabin on the gondola.
const FIRST = [
  'Saffron South', 'Ben & Lynn’s', 'Taqueria Johnny Tacos', 'Juan in a Million', 'Bread Boat', 'Ray’s Street Bites', 'Oye Taquito', 'Las Trancas', 'Angie’s', 'El Rinconcito Salvadoreño',
  'Taqueria Premium ATX', 'Togi’s Tiny Trucks', 'La Sanguchería', 'Tan My', 'Ceviche Love', 'El Buen Sazón Nica', 'Shahi Cafe', 'African Market / Nigerian Restaurant', 'Taqueria Morales',
  'Abo Youssef Mediterranean Food', 'Lily’s Sandwich', 'ZZIM Korean Grill', 'Arepera Tu Rincón Venezolano', 'Sabor Cubano El Habanero', 'El Borrego de Oro', 'El Pachango', 'AustinMed Break', 'Oragon ATX',
  'Rosita’s Al Pastor', 'Mawa’s Kitchen', 'Aspen Public House', 'The Big Wrap', 'Silvers', 'Taco Piña', 'Bangkok Happy Bowl', 'Phatt Pho n’ Sushi'
];
export const inOrder = list => { const place = r => FIRST.indexOf(r.name) + 1 || 999; return [...list].sort((a, b) => place(a) - place(b)); };

export default (list, {e, live, hurry, sites, times}) => {
  const of = city => list.filter(r => r.city === city), A = of('Austin'), P = of('Aspen'), E = of('Real estate'), shops = list.filter(r => r.shop), food = A.filter(r => !r.service).length;
  const SAY = {Austin: `${food} restaurants and food trucks, ${A.length - food} services`, Aspen: `${P.length} restaurants`, 'Real estate': 'Homes you can walk through in 3D'};
  // Every real estate demo, and the homes and places inside it that open on their own: a site's tours, in its data file
  const teams = E.map(r => ({r, s: sites.find(s => `/sites/${s.slug}/` === r.url)})), tours = teams.flatMap(({r, s}) => (s.tours ?? []).flatMap(([, l]) => l.map(t => ({...r, ...t})))), id = c => c.toLowerCase().replace(' ', '-');
  // Every truck and cabin is a real demo. They're extras for a mouse or a thumb: the lists have the same links.
  const paint = r => `--bg:${r.bg};--word:${r.ink};--accent:${r.accent}`, name = r => e((r.short ?? r.name).split(' / ')[0].replace(' Mediterranean Food', '')), photo = r => `<img src="${e(r.img)}" alt="" decoding="async">`;
  const SCENE = {
    Austin: () => { const l = A.slice(0, 10); return `<div class="scene" aria-hidden="true">${austin()}<canvas data-draw="bats"></canvas><div class="ride" style="--n:${l.length}">${l.map((r, i) => `<a class="truck" href="${r.url}" tabindex="-1" style="--i:${i};${paint(r)}"><span>${photo(r)}<b>${name(r)}</b></span><i></i><u></u><u></u></a>`).join('')}</div></div>`; },
    Aspen: () => `<div class="scene" aria-hidden="true">${aspen()}<canvas data-draw="snow"></canvas><div class="ride" style="--n:${P.length}"><i class="pole" style="--x:16"></i><i class="pole" style="--x:78"></i><svg class="cable" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-30,77.6L210,-47.2" vector-effect="non-scaling-stroke"/></svg>${P.map((r, i) => `<a class="cabin" href="${r.url}" tabindex="-1" style="--i:${i};${paint(r)}"><span>${photo(r)}<b>${name(r)}</b></span></a>`).join('')}</div></div>`,
    'Real estate': () => { const l = [...E, ...tours.filter(t => t.float)]; return `<div class="scene" aria-hidden="true">${estate()}<canvas data-draw="fireflies"></canvas><div class="ride" style="--n:${l.length}">${l.map((r, i) => `<a class="lifted" href="${r.url}" tabindex="-1" style="--i:${i};${paint(r)}"><svg viewBox="0 0 100 92"><path d="M50 92L18 34M50 92L34 20M50 92L50 14M50 92L66 20M50 92L82 34M50 92L40 44M50 92L62 44"/>${[[18, 28, 'a'], [82, 28, 'b'], [34, 15, 'c'], [66, 15, 'a'], [50, 11, 'b'], [40, 38, 'b'], [61, 38, 'c']].map(([x, y, k]) => `<ellipse class="${k}" cx="${x}" cy="${y}" rx="13" ry="15.500"/>`).join('')}</svg><i></i><span>${photo(r)}<b>${name(r)}</b></span></a>`).join('')}</div></div>`; }};
  const still = '<button class="still" type="button" aria-pressed="false" aria-label="Pause the moving pictures"><i></i></button>', find = (what, more = '') => `<div class="find"><input id="q" type="search" autocomplete="off" aria-label="${what}${more}" placeholder="${what}"></div>`;

  const page = (path, title, about, pic, city, main) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${{Aspen: '#5b2be0', 'Real estate': '#1cb987'}[city] ?? '#ff5d73'}">
<title>${title}</title>
<meta name="description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${live}/${path}">
<meta property="og:image" content="${live}/photos/share/${pic}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@800&family=Onest:wght@400;700&display=swap">
<style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>
${hurry}
<link rel="stylesheet" href="/home/home.css">
</head>
<body class="${city ? 'city' : 'home'}" data-city="${city}">
<main>
${main}
</main>
<footer>Demo concepts by JC Vantage X, not official websites. <a href="/credits/">Photo credits</a></footer>
<script type="module" src="/home/home.js"></script>
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":["/","/austin/","/aspen/","/real-estate/","/daily-pitches/"]},"eagerness":"moderate"}]}</script>
</body>
</html>
`;
  // The tabs, on every page that has them
  const tabs = here => `<a class="by" href="/">JC Vantage X</a>${[['Austin', 'austin'], ['Aspen', 'aspen'], ['Real estate', 'real-estate'], ['Daily pitches', 'daily-pitches']].map(([n, p]) => `<a href="/${p}/"${n === here ? ' aria-current="page"' : ''}>${n}</a>`).join('')}`;
  const half = (city, go = `See ${city}`) => `<section class="town ${id(city)}"><a class="go" href="/${id(city)}/"><h2>${city}</h2><p>${SAY[city]}</p><b class="btn">${go}</b></a>${SCENE[city]()}</section>`;
  const cityPage = (city, about) => page(`${city.toLowerCase()}/`, `${city} demo websites | JC Vantage X`, about, city.toLowerCase(), city, `<header class="banner ${city.toLowerCase()}"><nav aria-label="Lists">${tabs(city)}</nav><div class="say"><h1>${city}</h1><p>${SAY[city]}</p></div>${SCENE[city]()}${still}</header>
${find(`Search ${city} by name or food`, city === 'Austin' ? ', or by part of town' : '')}
<div class="chips" id="chips" role="group" aria-label="Show"></div>
<p id="msg" role="status"></p>
<div id="list">${groups(of(city), city)}</div>`);
  const total = list.length;

  return {
    '': page('', 'JC Vantage X | Demo Websites', `${total} website concepts for restaurants, local services and real estate, by JC Vantage X. Choose Austin, Aspen or real estate.`, 'home', '', `<div class="split"><p class="by">JC Vantage X</p><a class="pitch" href="/daily-pitches/">Daily pitches</a><h1 class="tag">Austin to Aspen, one site at a time</h1>${half('Austin')}${half('Aspen')}${half('Real estate', 'Walk in')}${still}</div>
${find(`Search all ${total} demos`, ' by name, food or area')}
<p id="msg" role="status"></p>
<div id="list"></div>
<section class="shops" aria-label="Online shops">${shops.map(r => `<a href="${r.url}" style="--accent:${r.accent};--on:${r.on}"><img src="${e(r.img)}" alt="" width="76" height="76" decoding="async"><strong>${e(r.name)}</strong><span>An online shop in ${e(r.neighborhood)}</span><b>${e(r.feature)}</b></a>`).join('')}</section>`),
    austin: cityPage('Austin', `Website concepts for ${food} restaurants and food trucks and ${A.length - food} local services in Austin, Texas, by JC Vantage X.`),
    aspen: cityPage('Aspen', `Website concepts for ${P.length} restaurants in Aspen, Colorado, by JC Vantage X.`),
    'real-estate': page('real-estate/', 'Real estate demo websites | JC Vantage X', 'Real estate website concepts by JC Vantage X, where every listing is a 3D home you can walk through, made from its photos.', 'real-estate', 'Real estate', `<header class="banner real-estate"><nav aria-label="Lists">${tabs('Real estate')}</nav><div class="say"><h1>Real estate</h1><p>${SAY['Real estate']}</p></div>${SCENE['Real estate']()}${still}</header>
<div class="estates"><div class="teams">${teams.map(({r, s}) => `<section class="team"><a class="team-p" href="${r.url}" style="background:${r.bg}" tabindex="-1" aria-hidden="true"><img src="${e(s.poster ?? r.img)}" alt="" width="1200" height="800" decoding="async"></a><div><h2>${e(r.name)}</h2><p>${e(s.about)}</p><p class="go2"><a class="btn" href="${r.url}">Open the website</a>${s.enter ? `<a class="btn two" href="${s.enter[1]}">${e(s.enter[0])}</a>` : ''}</p></div></section>`).join('')}</div>${[...new Set(teams.flatMap(({s}) => (s.tours ?? []).map(([h]) => h)))].map(h => `<h2>${e(h)}</h2><div class="cards four">${teams.flatMap(({r, s}) => (s.tours ?? []).filter(t => t[0] === h).flatMap(([, l]) => l.map(t => card({...r, ...t, neighborhood: ''}, 'Aspen')))).join('')}</div>`).join('')}</div>`),
    ...pitches(list, sites, {e, live, times, tabs, hurry})
  };
};
