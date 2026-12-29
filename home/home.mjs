// The home page, split between two cities, a page for each city, and the Daily pitches tab. build.mjs writes them to index.html, austin/, aspen/ and daily-pitches/.
import {austin, aspen} from './scenes.mjs';
import {groups} from './card.mjs';
import pitches from './pitches.mjs';

// These come first in their city's list, in this order. Austin's first ten drive across the bridge, and everything in Aspen has a cabin on the gondola.
const FIRST = ['saffron-south', 
  'Ben & Lynn’s', 'Taqueria Johnny Tacos', 'Juan in a Million', 'Bread Boat', 'Ray’s Street Bites', 'Oye Taquito', 'Las Trancas', 'Angie’s', 'El Rinconcito Salvadoreño',
  'Taqueria Premium ATX', 'Togi’s Tiny Trucks', 'La Sanguchería', 'Tan My', 'Ceviche Love', 'El Buen Sazón Nica', 'Shahi Cafe', 'African Market / Nigerian Restaurant', 'Taqueria Morales',
  'Abo Youssef Mediterranean Food', 'Lily’s Sandwich', 'ZZIM Korean Grill', 'Arepera Tu Rincón Venezolano', 'Sabor Cubano El Habanero', 'El Borrego de Oro', 'El Pachango', 'AustinMed Break', 'Oragon ATX',
  'Rosita’s Al Pastor', 'Mawa’s Kitchen', 'Aspen Public House', 'The Big Wrap', 'Silvers', 'Taco Piña', 'Bangkok Happy Bowl', 'Phatt Pho n’ Sushi'
];
export const inOrder = list => { const place = r => FIRST.indexOf(r.name) + 1 || 999; return [...list].sort((a, b) => place(a) - place(b)); };

export default (list, {e, live, hurry, sites, times}) => {
  const of = city => list.filter(r => r.city === city), A = of('Austin'), P = of('Aspen'), shops = list.filter(r => r.shop), food = A.filter(r => !r.service).length;
  const SAY = {Austin: `${food} restaurants and food trucks, ${A.length - food} services`, Aspen: `${P.length} restaurants`};
  // Every truck and cabin is a real demo. They're extras for a mouse or a thumb: the lists have the same links.
  const paint = r => `--bg:${r.bg};--word:${r.ink};--accent:${r.accent}`, name = r => e(r.name.split(' / ')[0].replace(' Mediterranean Food', '')), photo = r => `<img src="${e(r.img)}" alt="" decoding="async">`;
  const SCENE = {
    Austin: () => { const l = A.slice(0, 10); return `<div class="scene" aria-hidden="true">${austin()}<canvas data-draw="bats"></canvas><div class="ride" style="--n:${l.length}">${l.map((r, i) => `<a class="truck" href="${r.url}" tabindex="-1" style="--i:${i};${paint(r)}"><span>${photo(r)}<b>${name(r)}</b></span><i></i><u></u><u></u></a>`).join('')}</div></div>`; },
    Aspen: () => `<div class="scene" aria-hidden="true">${aspen()}<canvas data-draw="snow"></canvas><div class="ride" style="--n:${P.length}"><i class="pole" style="--x:16"></i><i class="pole" style="--x:78"></i><svg class="cable" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-30,77.6L210,-47.2" vector-effect="non-scaling-stroke"/></svg>${P.map((r, i) => `<a class="cabin" href="${r.url}" tabindex="-1" style="--i:${i};${paint(r)}"><span>${photo(r)}<b>${name(r)}</b></span></a>`).join('')}</div></div>`};
  const still = '<button class="still" type="button" aria-pressed="false" aria-label="Pause the moving pictures"><i></i></button>', find = (what, more = '') => `<div class="find"><input id="q" type="search" autocomplete="off" aria-label="${what}${more}" placeholder="${what}"></div>`;

  const page = (path, title, about, pic, city, main) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${city === 'Aspen' ? '#5b2be0' : '#ff5d73'}">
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
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":["/","/austin/","/aspen/","/daily-pitches/"]},"eagerness":"moderate"}]}</script>
</body>
</html>
`;
  // The tabs, on every page that has them
  const tabs = here => `<a class="by" href="/">JC Vantage X</a>${[['Austin', 'austin'], ['Aspen', 'aspen'], ['Daily pitches', 'daily-pitches']].map(([n, p]) => `<a href="/${p}/"${n === here ? ' aria-current="page"' : ''}>${n}</a>`).join('')}`;
  const half = city => `<section class="town ${city.toLowerCase()}"><a class="go" href="/${city.toLowerCase()}/"><h2>${city}</h2><p>${SAY[city]}</p><b class="btn">See ${city}</b></a>${SCENE[city]()}</section>`;
  const cityPage = (city, about) => page(`${city.toLowerCase()}/`, `${city} demo websites | JC Vantage X`, about, city.toLowerCase(), city, `<header class="banner ${city.toLowerCase()}"><nav aria-label="Lists">${tabs(city)}</nav><div class="say"><h1>${city}</h1><p>${SAY[city]}</p></div>${SCENE[city]()}${still}</header>
${find(`Search ${city} by name or food`, city === 'Austin' ? ', or by part of town' : '')}
<div class="chips" id="chips" role="group" aria-label="Show"></div>
<p id="msg" role="status"></p>
<div id="list">${groups(of(city), city)}</div>`);
  const total = list.length;

  return {
    '': page('', 'JC Vantage X | Demo Websites', `${total} website concepts for restaurants and local services, by JC Vantage X. Choose Austin or Aspen.`, 'home', '', `<div class="split"><p class="by">JC Vantage X</p><a class="pitch" href="/daily-pitches/">Daily pitches</a><h1 class="tag">Austin to Aspen, one site at a time</h1>${half('Austin')}${half('Aspen')}${still}</div>
${find(`Search all ${total} demos`, ' by name, food or area')}
<p id="msg" role="status"></p>
<div id="list"></div>
<section class="shops" aria-label="Online shops">${shops.map(r => `<a href="${r.url}" style="--accent:${r.accent};--on:${r.on}"><img src="${e(r.img)}" alt="" width="76" height="76" decoding="async"><strong>${e(r.name)}</strong><span>An online shop in ${e(r.neighborhood)}</span><b>${e(r.feature)}</b></a>`).join('')}</section>`),
    austin: cityPage('Austin', `Website concepts for ${food} restaurants and food trucks and ${A.length - food} local services in Austin, Texas, by JC Vantage X.`),
    aspen: cityPage('Aspen', `Website concepts for ${P.length} restaurants in Aspen, Colorado, by JC Vantage X.`),
    'daily-pitches': pitches(list, sites, {e, live, times, tabs, hurry})
  };
};
