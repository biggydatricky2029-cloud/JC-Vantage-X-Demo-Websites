// The Daily pitches tab: a day's stops in route order, on a map of the streets around them. home.mjs writes it to daily-pitches/index.html.
// To plan another day, change pitch-map.mjs. A stop whose demo doesn't exist is left out.
import {MILES, ROUTE, STOPS, STREETS} from './pitch-map.mjs';
const KIND = {'Food truck': 'Food truck', 'Taco stand': 'Taco stand'};

export default (list, sites, {e, live, times, tabs, hurry}) => {
  const stops = Object.entries(STOPS).map(([slug, p]) => ({...p, slug, r: list.find(r => r.url === `/sites/${slug}/`), s: sites.find(s => s.slug === slug)})).filter(x => x.r && x.s), trucks = stops.filter(x => KIND[x.s.type]).length, first = stops[0], where = s => Array.isArray(s.address[0]) ? s.address[0][1] : s.address[0];
  const maps = `https://www.google.com/maps/dir/?api=1&amp;origin=${encodeURIComponent(where(first.s))}&amp;destination=${encodeURIComponent(where(stops.at(-1).s))}&amp;waypoints=${encodeURIComponent(stops.slice(1, -1).map(x => where(x.s)).join('|'))}`, about = `${stops.length} stops on the East Side of Austin, ${trucks} of them food trucks, on one ${MILES}-mile loop.`;
  const line = P => P.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(''), big = {'E Cesar Chavez St': 1, 'E 7th St': 1, 'N Pleasant Valley Rd': 2, 'S Pleasant Valley Rd': 2, 'E 12th St': 2, 'E 11th St': 2, 'Springdale Rd': 2, 'Chicon St': 2};
  const stop = (x, i) => { const {r, s, slug, walk} = x, a = where(s), tel = s.phone?.[0]?.[1]; return `<li class="stop" id="${slug}" data-i="${i}" style="--bg:${r.bg};--ink:${r.ink};--accent:${r.accent};--on:${r.on}"><button class="face" type="button" aria-label="${i + 1}. Show ${e(r.name)} on the map"><img src="${e(r.img)}" alt="" loading="lazy" decoding="async"><b>${i + 1}</b></button><div class="what"><h2>${e(r.name)}</h2><p>${[r.cuisine, KIND[s.type] ?? 'Restaurant'].map(e).join('. ')}.</p><p class="hrs"></p><p class="addr">${e(a.replace(/, Austin.*/, ''))}${i ? `, ${walk} miles from ${e(first.r.name)}` : ', where the loop starts'}</p></div>
<div class="acts"><a class="main" href="${r.url}">Open the site</a><button type="button" data-qr="${live}${r.url}">QR code</button><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(`${r.name}, ${a}`)}">Directions</a>${tel ? `<a href="tel:+1${tel.replace(/\D/g, '')}">Call</a>` : ''}</div>
<fieldset class="log"><legend>How did it go?</legend>${['Not yet', 'Pitched', 'Go back', 'Yes!'].map((t, k) => `<label><input type="radio" name="g-${slug}" value="${k}"${k ? '' : ' checked'}><span>${t}</span></label>`).join('')}<label class="note"><span class="vh">Notes about ${e(r.name)}</span><input type="text" maxlength="240" placeholder="Notes, a name, a time to come back"></label></fieldset></li>`; };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#221a52">
<title>Daily pitches | JC Vantage X</title>
<meta name="description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:title" content="Daily pitches | JC Vantage X">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${live}/daily-pitches/">
<meta property="og:image" content="${live}/photos/share/daily-pitches.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@800&family=Onest:wght@400;700&display=swap">
<style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>
${hurry}
<link rel="stylesheet" href="/home/home.css">
<link rel="stylesheet" href="/home/pitches.css">
</head>
<body class="pitches">
<main>
<section class="map" aria-label="Map of the route"><svg aria-hidden="true"><g id="world"><path class="lake" d="M-9800 1500C-8600 700-7600 700-6900 1000S-5600 2300-4500 2350-3000 1700-2300 1700-900 1950-300 1650 300 1350 460 1450L560 2100C900 2500 1500 2300 2100 2700S3200 4300 4200 4700L4200 9000H-9800z"/>${Object.entries(STREETS).map(([k, P]) => `<path class="st s${big[k] ?? 3}" d="${line(P)}"/>`).join('')}<path class="way" id="way" d="${line(ROUTE)}"/><path class="way run" d="${line(ROUTE)}"/></g></svg><div id="names" aria-hidden="true"></div><div id="pins">${stops.map((x, i) => `<button type="button" class="pin" data-i="${i}" aria-label="${i + 1}. ${e(x.r.name)}" style="--accent:${x.r.accent};--on:${x.r.on}"><img src="${e(x.r.img)}" alt=""><b>${i + 1}</b></button>`).join('')}</div><i id="van" aria-hidden="true"><svg viewBox="0 0 60 34"><path d="M2 6q0-4 4-4h30q3 0 3 3v21H2z" fill="#ff5d73"/><path d="M39 9h9q3 0 5 3l5 7q1 2 1 4v3H39z" fill="#ffc933"/><path d="M43 12h5l4 6h-9z" fill="#17122b"/><path d="M2 6h37v5H2z" fill="#fff"/><circle cx="13" cy="27" r="5.500" fill="#17122b"/><circle cx="47" cy="27" r="5.500" fill="#17122b"/><circle cx="13" cy="27" r="2" fill="#fff"/><circle cx="47" cy="27" r="2" fill="#fff"/></svg></i></section>
<section class="day"><nav aria-label="Lists">${tabs('Daily pitches')}</nav>
<h1>Daily pitches</h1><p class="sum">${stops.length} stops on the East Side, ${trucks} of them food trucks. One ${MILES}-mile loop.</p>
<div class="when"><div class="days" role="radiogroup" aria-label="Day">${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((d, i) => `<button type="button" role="radio" aria-checked="false" data-d="${i}" tabindex="-1" aria-label="${d}">${d.slice(0, 3)}</button>`).join('')}</div><input type="range" id="at" min="420" max="1425" step="15" value="840" aria-label="Time of day"><p id="now" role="status"></p><p class="key">On the map, green rings are open and gray ones are closed. Yellow means the hours aren’t listed.</p></div>
<div class="tools"><a class="main" href="${maps}">Start the route in Google Maps</a><p id="score" role="status"></p></div>
<ol id="stops">${stops.map(stop).join('')}</ol><p class="fine">Hours come from each demo, so call ahead. What you mark and write here is saved in this browser, and nobody else can see it. <button type="button" id="clear">Clear my notes</button></p></section>
</main>
<dialog id="qr" aria-labelledby="qr-n"><h2 id="qr-n"></h2><div id="qr-c"></div><p>Point your phone here to see it.</p><button type="button" data-close>Close</button></dialog>
<footer>Demo concepts by JC Vantage X, not official websites. <a href="/credits/">Photo credits</a></footer>
<script type="application/json" id="data">${JSON.stringify({route: ROUTE, stops: stops.map(x => ({slug: x.slug, name: x.r.name, at: x.at, on: x.on, times: times(x.s.hours)})), names: [['E Cesar Chavez', -2130, -560, 22], ['E 7th', -950, -2620, 10], ['Chicon', -2280, -1960, -67], ['Pleasant Valley', 930, -1190, -68], ['Lady Bird Lake', -4700, 2950, 0]]}).replace(/</g, '\\u003c')}</script>
<script type="module" src="/home/pitches.js"></script>
</body>
</html>
`;
};
