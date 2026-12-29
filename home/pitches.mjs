// The Daily pitches tab: every Austin restaurant, split into work days. home.mjs writes the overview to daily-pitches/ and each day to daily-pitches/<number>/.
// To change a day, edit days.mjs. A stop whose demo doesn't exist is left out.
import {CALL, DAYS, FULL, HEARD, NONE} from './days.mjs';
import {CITY, MAPS} from './maps.mjs';
import {goodDays, schedule} from './schedule.js';
const KIND = {'Food truck': 'Food truck', 'Taco stand': 'Taco stand'}, WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], HUE = ['#ffc933', '#ff8a6b', '#7de0c6', '#c9a6ff', '#ffe08a', '#8fd0ff'];

// Opening hours for each weekday. A night that goes past midnight belongs to the day it started.
export const week = T => T && Array.from({length: 7}, (_, d) => T.filter(([x, a, b]) => x === d && !(a === 0 && b <= 300 && T.some(y => y[0] === (d + 6) % 7 && y[2] === 1440))).map(([, a, b]) => { const over = b === 1440 && T.find(([x, s, e]) => x === (d + 1) % 7 && s === 0 && e <= 300); return [a, over ? 1440 + over[2] : b]; }).sort((p, q) => p[0] - q[0]));
const clock = m => `${(Math.floor(m / 60) + 11) % 12 + 1}${Math.round(m) % 60 ? ':' + String(Math.round(m) % 60).padStart(2, '0') : ''} ${m % 1440 < 720 ? 'AM' : 'PM'}`;
export const where = s => Array.isArray(s.address?.[0]) ? s.address[0][1] : s.address?.[0];

// Everything about the days that the pages need. The Austin page uses it too.
export const workDays = (list, sites, times) => DAYS.map((d, n) => {
  const look = slug => ({slug, r: list.find(r => r.url === `/sites/${slug}/`), s: sites.find(s => s.slug === slug)}), kept = []; let mi = 0, min = 0;
  for (const [i, slug] of d.stops.entries()) { const x = look(slug); if (i) { mi += d.legs[i - 1][0]; min += d.legs[i - 1][1]; } if (!x.r || !x.s) continue; const lines = FULL[slug] ?? x.s.hours ?? HEARD[slug]; kept.push({...x, open: week(lines ? times(lines) : null), heard: !x.s.hours && !!HEARD[slug], call: CALL.includes(slug), mi: kept.length ? mi : 0, drive: kept.length ? min : 0}); mi = min = 0; }
  const good = goodDays(kept), on = good.days.includes(d.on) ? d.on : good.best ?? d.on;
  return {n: n + 1, name: d.name, on, days: good.days, stops: kept, also: d.also.map(look).filter(x => x.r && x.s), miles: kept.reduce((a, x) => a + x.mi, 0), plan: schedule(kept, on), map: MAPS[n], hue: HUE[n % HUE.length]};
});

export default (list, sites, {e, live, times, tabs, hurry}) => {
  const all = workDays(list, sites, times), total = all.reduce((a, d) => a + d.stops.length, 0), out = {}, json = x => JSON.stringify(x).replace(/</g, '\\u003c');
  const roads = m => `${m.water ? `<path class="lake" d="${m.water}"/>` : ''}${m.roads.map((d, i) => d && `<path class="st s${i + 1}" d="${d}"/>`).reverse().join('')}`;
  const page = (path, title, about, css, main, data, script) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#221a52">
<title>${title} | JC Vantage X</title>
<meta name="description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title} | JC Vantage X">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${live}/${path}/">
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
<body class="pitches ${css}">
<main>
${main}
</main>
<dialog id="qr" aria-labelledby="qr-n"><h2 id="qr-n"></h2><div id="qr-c"></div><p>Point your phone here to see it.</p><button type="button" data-close>Close</button></dialog>
<footer>Demo concepts by JC Vantage X, not official websites. Maps use streets from the U.S. Census Bureau and routes from OpenStreetMap. <a href="/credits/">Photo credits</a></footer>
<script type="application/json" id="data">${json(data)}</script>
<script type="module" src="/home/${script}.js"></script>
</body>
</html>
`;
  const seven = (label, more = '') => `<div class="days" role="radiogroup" aria-label="${label}">${WEEK.map((d, i) => `<button type="button" role="radio" aria-checked="false" data-d="${i}" tabindex="-1" aria-label="${d}">${d.slice(0, 3)}</button>`).join('')}</div>${more}`;

  /* ---- One day ---- */
  for (const d of all) {
    const prev = all[d.n - 2], next = all[d.n], path = `daily-pitches/${d.n}`, trucks = d.stops.filter(x => KIND[x.s.type]).length, miles = d.miles.toFixed(1), about = `Work day ${d.n}: ${d.stops.length} Austin restaurants around ${d.name}, on one ${miles}-mile route.`;
    const stop = (x, i) => { const {r, s, slug} = x, a = where(s), tel = s.phone?.[0]?.[1]; return `<li class="stop" id="${slug}" data-i="${i}" style="--bg:${r.bg};--ink:${r.ink};--accent:${r.accent};--on:${r.on}">${i ? `<p class="hop">${x.mi < .05 ? 'Same spot, just walk over' : `${Math.max(1, Math.round(x.drive))} min drive, ${x.mi.toFixed(1)} mi`}</p>` : ''}<button class="face" type="button" aria-label="${i + 1}. Show ${e(r.name)} on the map"><img src="${e(r.img)}" alt="" loading="lazy" decoding="async"><b>${i + 1}</b></button><div class="what"><p class="eta"></p><h2>${e(r.name)}</h2><p>${[r.cuisine, KIND[s.type] ?? 'Restaurant'].map(e).join('. ')}.</p><p class="hrs"></p><p class="addr">${e(a.replace(/, (Austin|West Lake Hills).*/, ''))}</p></div>
<div class="acts"><a class="main" href="${r.url}">Open the site</a><button type="button" data-qr="${live}${r.url}">QR code</button><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(`${r.name}, ${a}`)}">Directions</a>${tel ? `<a href="tel:+1${tel.replace(/\D/g, '')}">Call</a>` : ''}</div>
<fieldset class="log"><legend>How did it go?</legend>${['Not yet', 'Pitched', 'Go back', 'Yes!'].map((t, k) => `<label><input type="radio" name="g-${slug}" value="${k}"${k ? '' : ' checked'}><span>${t}</span></label>`).join('')}<label class="note"><span class="vh">Notes about ${e(r.name)}</span><input type="text" maxlength="240" placeholder="Notes, a name, a time to come back"></label></fieldset></li>`; };
    // Where each stop falls along the drawn route, from the real distances
    const R = d.map.route, far = [0]; for (let i = 1; i < R.length; i++) far.push(far[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1])); const len = far.at(-1); let gone = 0, back = 0; const spot = d.stops.map(x => { gone += x.mi; const want = len * gone / (d.miles || 1), p = d.map.on[x.slug]; let best = [1e9, want]; for (let k = 0; k < R.length; k++) if (far[k] >= back && Math.abs(far[k] - want) < len * .05 + 6) { const c = Math.hypot(R[k][0] - p[0], R[k][1] - p[1]); if (c < best[0] - .5) best = [c, far[k]]; } back = Math.max(back, best[1]); return Math.round(back); });
    out[path] = page(path, `Work day ${d.n}, ${e(d.name)}`, e(about), 'one', `<section class="map" aria-label="Map of the route"><svg aria-hidden="true"><g id="world">${roads(d.map)}<path class="way" d="M${R.map(p => p.join(' ')).join('L')}"/><path class="way run" d="M${R.map(p => p.join(' ')).join('L')}"/></g></svg><div id="names" aria-hidden="true"></div><div id="pins">${d.stops.map((x, i) => `<button type="button" class="pin" data-i="${i}" aria-label="${i + 1}. ${e(x.r.name)}" style="--accent:${x.r.accent};--on:${x.r.on}"><img src="${e(x.r.img)}" alt=""><b>${i + 1}</b></button>`).join('')}</div><i id="van" aria-hidden="true"><svg viewBox="0 0 60 34"><path d="M2 6q0-4 4-4h30q3 0 3 3v21H2z" fill="#ff5d73"/><path d="M39 9h9q3 0 5 3l5 7q1 2 1 4v3H39z" fill="#ffc933"/><path d="M43 12h5l4 6h-9z" fill="#17122b"/><path d="M2 6h37v5H2z" fill="#fff"/><circle cx="13" cy="27" r="5.500" fill="#17122b"/><circle cx="47" cy="27" r="5.500" fill="#17122b"/><circle cx="13" cy="27" r="2" fill="#fff"/><circle cx="47" cy="27" r="2" fill="#fff"/></svg></i></section>
<section class="day"><nav aria-label="Lists">${tabs('Daily pitches')}</nav>
<p class="turn"><a href="/daily-pitches/">All ${all.length} days</a>${prev ? `<a href="/daily-pitches/${prev.n}/" aria-label="Day ${prev.n}, ${e(prev.name)}">Day ${prev.n}</a>` : ''}${next ? `<a href="/daily-pitches/${next.n}/" aria-label="Day ${next.n}, ${e(next.name)}">Day ${next.n}</a>` : ''}</p>
<h1><small>Work day ${d.n}</small> ${e(d.name)}</h1><p class="sum">${d.stops.length} stops${trucks ? `, ${trucks} of them food truck${trucks > 1 ? 's' : ''}` : ''}. One ${miles}-mile route, planned for a ${WEEK[d.on]}.</p>
<div class="when">${seven('Day of the week')}<div class="set"><label><span>Start</span><select id="start"><option value="">Best time</option><option value="now">Now</option>${Array.from({length: 53}, (_, i) => 420 + i * 15).map(m => `<option value="${m}">${clock(m)}</option>`).join('')}</select></label><label><span>Minutes at each stop</span><input type="range" id="stay" min="10" max="45" step="5" value="20"><output id="stay-n">20</output></label></div><p id="now" role="status"></p></div>
<div class="tools"><a class="main" id="maps" href="#">Start the route in Google Maps</a><p id="score" role="status"></p></div>
<ol id="stops">${d.stops.map(stop).join('')}</ol>
${d.also.length ? `<aside class="also"><h2>Shops near this route</h2><ul>${d.also.map(({r, s}) => `<li><a href="${r.url}"><img src="${e(r.img)}" alt="" loading="lazy" decoding="async"><span><strong>${e(r.name)}</strong>${e(where(s).replace(/, Austin.*/, ''))}. ${s.hours ? e(s.hours.join('. ')) + '.' : 'Hours aren’t listed.'}</span></a></li>`).join('')}</ul></aside>` : ''}<p class="fine">Hours come from each demo, so call ahead, and expect holiday changes. What you mark and write here is saved in this browser, and nobody else can see it. <button type="button" id="clear">Clear my notes for this day</button></p></section>`,
    {n: d.n, on: d.on, good: d.days, route: R, spot, names: d.map.names, stops: d.stops.map(x => ({slug: x.slug, name: x.r.name, to: `${x.r.name}, ${where(x.s)}`, at: d.map.at[x.slug], open: x.open, drive: +x.drive.toFixed(1), ...x.heard && {heard: 1}, ...x.call && {call: 1}}))}, 'pitches');
  }

  /* ---- All of them ---- */
  const none = NONE.map(slug => ({r: list.find(r => r.url === `/sites/${slug}/`), s: sites.find(s => s.slug === slug)})).filter(x => x.r && x.s), about = `${total} Austin restaurants and food trucks in ${all.length} work days, grouped by how close they are.`;
  out['daily-pitches'] = page('daily-pitches', 'Daily pitches', about, 'every', `<section class="map" aria-label="Map of every route"><svg aria-hidden="true"><g id="world">${roads(CITY)}${all.map((d, i) => `<path class="run-all" data-n="${d.n}" style="--hue:${d.hue}" d="${CITY.routes[i]}"/>`).join('')}</g></svg><div id="names" aria-hidden="true"></div><div id="pins">${all.map(d => `<a class="num" href="/daily-pitches/${d.n}/" data-n="${d.n}" style="--hue:${d.hue}" aria-label="Day ${d.n}, ${e(d.name)}">${d.n}</a>`).join('')}</div></section>
<section class="day"><nav aria-label="Lists">${tabs('Daily pitches')}</nav>
<h1>Daily pitches</h1><p class="sum">${total} Austin restaurants in ${all.length} work days. Each day is one short route, from the first place to open to the last.</p>
<div class="when">${seven('When are you going?')}<a id="best" href="/daily-pitches/1/"></a><p id="now" role="status"></p></div>
<ol id="list-days">${all.map(d => `<li data-n="${d.n}" style="--hue:${d.hue}"><a href="/daily-pitches/${d.n}/"><b class="big">${d.n}</b><span class="t"><strong>${e(d.name)}</strong><span class="s">${d.stops.length} stops, ${d.miles.toFixed(1)} miles</span><span class="w"></span></span><span class="faces" aria-hidden="true">${d.stops.slice(0, 5).map(x => `<img src="${e(x.r.img)}" alt="" loading="lazy" decoding="async">`).join('')}</span></a></li>`).join('')}</ol>
${none.length ? `<aside class="also none"><h2>Call these instead</h2><p>They don’t list a street address, or they’re too far from every route.</p><ul>${none.map(({r, s}) => { const tel = s.phone?.[0]?.[1], mail = s.email?.[0]; return `<li><a href="${r.url}"><strong>${e(r.name)}</strong></a>${tel ? `<a class="do" href="tel:+1${tel.replace(/\D/g, '')}">${e(tel)}</a>` : mail && /@/.test(mail) ? `<a class="do" href="mailto:${e(mail)}">Email</a>` : ''}</li>`; }).join('')}</ul></aside>` : ''}<p class="fine">Hours come from each demo, so call ahead, and expect holiday changes. Your progress is saved in this browser.</p></section>`,
  {names: CITY.names, days: all.map((d, i) => ({n: d.n, name: d.name, on: d.on, good: d.days, spots: CITY.stops[i], slugs: d.stops.map(x => x.slug), stops: d.stops.map(x => ({open: x.open, drive: +x.drive.toFixed(1), name: x.r.name}))}))}, 'days');
  return out;
};
