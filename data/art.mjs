// Hand-drawn artwork for each site.
//
// edge:  the illustrated border on top of the menu, as [direction, width, height, drawing]. The drawing repeats sideways.
//        'up' stands on the menu's top edge. 'down' hangs from it, and uses var(--prev) for the color of the section above.
// art:   extra drawing placed with the opening photos
// scene: extra drawing across the whole opening section
// seal:  the middle of the round footer stamp

const ring = (name, sep) => `<svg class="ringtext" viewBox="0 0 200 200" aria-hidden="true"><path id="orbit" d="M100 100m-88 0a88 88 0 1 1 176 0a88 88 0 1 1-176 0" fill="none"/><text textLength="545"><textPath href="#orbit">${`${name} ${sep} `.repeat(3)}</textPath></text></svg>`;
const repeat = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');

export const art = {
'cafe-americano': {
  edge: ['up', 92, 38, '<path d="M0 38a46 36 0 0 1 92 0z" fill="var(--b)"/><g transform="translate(46 23) rotate(-32)"><ellipse rx="11" ry="7.5" fill="var(--c)"/><path d="M-10 0q5-5 10 0t10 0" fill="none" stroke="var(--b)" stroke-width="2.4"/></g>']
},
'taqueria-el-buen-sazon': {
  // Papel picado strung across the top, and cactus paddles along the menu
  scene: `<svg class="picado" viewBox="0 0 1440 130" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 10q360 26 720 0t720 0" fill="none" stroke="var(--ink)" stroke-width="3"/>${repeat(12, i => { const x = i * 120 + 6, y = [14, 19, 21, 19, 14, 9, 7, 8, 11, 13, 13, 11][i], cut = ['M54 26l11 13-11 13-11-13zM24 30l7 8-7 8-7-8zM84 30l7 8-7 8-7-8z', 'M54 24a15 15 0 1 0 .1 0zM22 32a8 8 0 1 0 .1 0zM86 32a8 8 0 1 0 .1 0z', 'M54 22l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1zM22 36h10v10H22zM76 36h10v10H76z'][i % 3]; return `<g transform="translate(${x} ${y})"><path class="flag" style="--d:${-i * .4}s" fill-rule="evenodd" fill="${['var(--a)', 'var(--b)', '#ffffff', '#6c2a9e'][i % 4]}" d="M0 0h108v82l-13.5 13L81 82 67.500 95 54 82 40.500 95 27 82 13.500 95 0 82z${cut}M14 64h12v8H14zM38 64h12v8H38zM60 64h12v8H60zM84 64h12v8H84z"/></g>`; })}</svg>`,
  edge: ['up', 190, 76, '<path d="M30 76V44q0-20 15-20t15 20v32M60 60q18 0 18-18 0-9 8-9t8 9q0 32-34 32M130 76V52q0-16 13-16t13 16v24M130 64q-14 0-14-14 0-7 6-7t6 7" fill="var(--b)" stroke="var(--b)" stroke-width="2"/><g fill="var(--a)"><circle cx="45" cy="20" r="6"/><circle cx="86" cy="30" r="5"/><circle cx="143" cy="32" r="5"/></g><path d="M45 36v30M143 46v20" stroke="var(--bg)" stroke-width="2.5" stroke-dasharray="3 7"/><path d="M0 72h190v4H0z" fill="var(--b)"/>']
},
'taqueria-premium-atx': {
  // Serape points under the menu
  edge: ['under', 160, 84, '<path d="M0 0l40 56L80 0l40 56L160 0z" fill="var(--b)"/><path d="M20 0l20 28L60 0zM100 0l20 28L140 0z" fill="var(--a)"/><path d="M30 0l10 14L50 0zM110 0l10 14L130 0z" fill="var(--b)"/><path d="M80 30l11 15-11 15-11-15zM0 30l11 15L0 60l-11-15zM160 30l11 15-11 15-11-15z" fill="var(--c)"/><path d="M40 64l6 9-6 9-6-9zM120 64l6 9-6 9-6-9z" fill="var(--a)"/>']
},
'lady-bird-kitchen-bar': {
  scene: '<svg class="flight" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 520q220 90 420-40t330-60 240 90 260-60" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><svg class="bug" viewBox="0 0 70 60" aria-hidden="true"><path d="M52 18q14 2 16 14-4 10-16 10" fill="#1b1f5e"/><path d="M4 32a26 22 0 0 1 52 0 26 22 0 0 1-52 0" fill="var(--a)"/><path d="M4 32h52" stroke="#1b1f5e" stroke-width="3"/><g fill="#1b1f5e"><circle cx="18" cy="22" r="4.500"/><circle cx="34" cy="19" r="4.500"/><circle cx="18" cy="42" r="4.500"/><circle cx="34" cy="45" r="4.500"/><circle cx="46" cy="26" r="3.500"/><circle cx="46" cy="38" r="3.500"/></g><path d="M64 20l4-8M66 42l4 8" stroke="#1b1f5e" stroke-width="2.500" stroke-linecap="round"/></svg>',
  // Bluebonnets
  edge: ['up', 150, 96, `${[[24, 74], [62, 52], [104, 84], [134, 60]].map(([x, h]) => `<path d="M${x} 96V${96 - h}" stroke="#2f7d4a" stroke-width="4"/><path d="M${x} 90q-20-4-24-18 20 0 24 14M${x} 86q18-4 22-18-18 0-22 14" fill="#2f7d4a"/>${repeat(4, k => `<ellipse cx="${x - 7 + k}" cy="${96 - h + 30 - k * 9}" rx="${8 - k}" ry="6.500" fill="#3f51c8"/><ellipse cx="${x + 7 - k}" cy="${96 - h + 30 - k * 9}" rx="${8 - k}" ry="6.500" fill="#5567dd"/>`)}<ellipse cx="${x}" cy="${96 - h - 2}" rx="5" ry="6" fill="#fff"/>`).join('')}<path d="M0 90h150v6H0z" fill="var(--b)"/>`],
  seal: '<g><path d="M70 100a30 27 0 0 1 60 0 30 27 0 0 1-60 0"/><path d="M70 100h60" stroke="var(--b)" stroke-width="4"/></g><g style="fill:var(--b)"><circle cx="86" cy="88" r="5" style="fill:var(--b)"/><circle cx="106" cy="86" r="5" style="fill:var(--b)"/><circle cx="86" cy="112" r="5" style="fill:var(--b)"/><circle cx="106" cy="114" r="5" style="fill:var(--b)"/></g>'
},
'sandys': {
  // A striped awning
  edge: ['down', 104, 62, '<path d="M0 0h52v38a26 20 0 0 1-52 0z" fill="var(--a)"/><path d="M52 0h52v38a26 20 0 0 1-52 0z" fill="#fff"/><path d="M0 0h104v10H0z" fill="#0002"/>']
},
'besame': {
  // Dripping ice cream
  edge: ['down', 240, 66, '<path d="M0 0H240V12H226V30a10 10 0 0 1-20 0V16a8 8 0 0 0-16 0V50a11 11 0 0 1-22 0V14a8 8 0 0 0-16 0V26a9 9 0 0 1-18 0V14a9 9 0 0 0-18 0V42a11 11 0 0 1-22 0V16a8 8 0 0 0-16 0V24a10 10 0 0 1-20 0V13a9 9 0 0 0-18 0V34a10 10 0 0 1-20 0V12H0z" fill="var(--prev)"/><path d="M173 18v26M99 20v16M25 16v14" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>'],
  art: '<svg class="kiss" viewBox="0 0 120 70" aria-hidden="true"><path d="M4 34Q24 4 44 6q10 0 16 8 6-8 16-8 20-2 40 28-28 32-56 32T4 34z" fill="var(--c)"/><path d="M4 34q30-8 56-2 26-6 56 2-28 6-56 4-28 2-56-4z" fill="var(--b)"/></svg>'
},
'mian-and-bao': {
  art: ring('Mian &amp; Bao', '面和包'),
  scene: '<p class="hanzi" lang="zh" aria-hidden="true">面和包</p>',
  // A row of dumplings
  edge: ['up', 132, 64, '<path d="M4 64q0-32 50-44 4-12 12-16 8 4 12 16 50 12 50 44z" fill="#fff1da"/><path d="M66 18q-30 14-36 44M66 18q-14 18-14 44M66 18q14 18 14 44M66 18q30 14 36 44" fill="none" stroke="#e2bb8e" stroke-width="3" stroke-linecap="round"/><path d="M0 60h132v4H0z" fill="var(--b)"/>'],
  seal: '<g><path d="M62 118q0-28 32-36 2-9 6-12 4 3 6 12 32 8 32 36z"/></g>'
},
'jeffreys': {
  // Art deco fans
  edge: ['up', 128, 64, `<path d="M0 64a64 64 0 0 1 128 0z" fill="var(--b)"/><g fill="none" stroke="var(--a)" stroke-width="2">${[63, 48, 33, 18].map(r => `<path d="M${64 - r} 64a${r} ${r} 0 0 1 ${2 * r} 0"/>`).join('')}<path d="M64 64V1M64 64L19 19M64 64l45-45M64 64L6 38M64 64l58-26M64 64L40 6M64 64L88 6"/></g><circle cx="64" cy="64" r="10" fill="var(--a)"/>`]
},
'marathon-lawn': {
  // A picket fence with grass growing in front
  edge: ['up', 72, 90, '<path d="M8 90V28L20 12l12 16v62zM44 90V28l12-16 12 16v62z" fill="#fff"/><path d="M0 40h72v9H0zM0 62h72v9H0z" fill="#dfe8cf"/><path d="M0 90l3-16 5 14 5-26 6 26 4-14 6 14 5-22 6 22 5-18 6 18 5-28 6 28 5-14 5 14v2z" fill="var(--b)"/>']
},
'zeds': {
  edge: ['up', 260, 86, '<path d="M0 34q65-44 130 0t130 0v52H0z" fill="var(--c)"/><path d="M0 54q65-44 130 0t130 0v32H0z" fill="var(--a)"/><path d="M0 74q65-40 130 0t130 0v12H0z" fill="var(--b)"/><g fill="#d91f4c"><path d="M58 20q8-6 14 0 4 10-7 20-11-10-7-20z"/></g><path d="M58 19l7-7 7 7-7 3z" fill="#3f9a4a"/><circle cx="196" cy="42" r="8" fill="#4d5bb8"/><circle cx="210" cy="36" r="8" fill="#6573d6"/>']
},
'home-slice-pizza': {
  // A sprig of basil on the middle of the pizza
  art: '<svg class="basil" viewBox="0 0 100 80" aria-hidden="true"><path d="M50 44Q20 50 6 22 34 6 52 40z" fill="#3f9a45"/><path d="M50 42Q58 8 92 10 92 42 54 46z" fill="#4fae52"/><path d="M48 42Q40 70 62 78 78 60 54 42z" fill="#2f8038"/><path d="M50 42L18 24M52 42L82 18M52 44l10 26" stroke="#bfe3a4" stroke-width="2.500" stroke-linecap="round" fill="none"/></svg>',
  // Crust, sauce and dripping cheese
  edge: ['down', 260, 78, '<path d="M0 0h260v20H0z" fill="#c9832f"/><path d="M0 14h260v10H0z" fill="#d8402a"/><path d="M0 20H260V30H246V48a10 10 0 0 1-20 0V38a9 9 0 0 0-18 0V60a11 11 0 0 1-22 0V38a9 9 0 0 0-18 0v6a9 9 0 0 1-18 0V36a9 9 0 0 0-18 0V54a11 11 0 0 1-22 0V38a9 9 0 0 0-18 0v4a10 10 0 0 1-20 0V34a9 9 0 0 0-18 0V50a7 7 0 0 1-14 0V30z" fill="#ffd469"/><g fill="#b3281b"><circle cx="70" cy="22" r="13"/><circle cx="168" cy="20" r="13"/><circle cx="222" cy="24" r="11"/></g><g fill="#d9553d"><circle cx="66" cy="18" r="3"/><circle cx="173" cy="24" r="3"/><circle cx="220" cy="20" r="2.500"/></g><path d="M112 14q10-6 16 4-10 6-16-4" fill="#3a8a3d"/>'],
  seal: '<g><path d="M100 134L68 76q32-18 64 0z"/></g><g><circle cx="92" cy="88" r="6" style="fill:var(--b)"/><circle cx="110" cy="92" r="6" style="fill:var(--b)"/><circle cx="100" cy="110" r="6" style="fill:var(--b)"/></g>'
},
'raw-republic': {
  edge: ['up', 210, 86, '<path d="M8 86Q-6 28 46 6q30 44-14 80z" fill="#4c9a3f"/><path d="M22 86Q16 48 42 16" stroke="#c9f09a" stroke-width="3" fill="none"/><path d="M96 86Q70 40 112 20q34 30 12 66z" fill="var(--c)"/><path d="M110 86Q98 56 111 30" stroke="#fff" stroke-width="3" fill="none"/><path d="M152 86q-10-56 40-72 26 44-10 72z" fill="var(--a)"/><path d="M168 86q-4-34 22-62" stroke="#ffd9cc" stroke-width="3" fill="none"/><path d="M52 86q0-26 22-34 14 18 4 34z" fill="#8ccf5a"/><path d="M0 80h210v6H0z" fill="var(--b)"/>']
},
'cipollina': {
  // Cipollina means little onion
  edge: ['up', 116, 78, '<path d="M58 4q2 16 22 24 24 12 18 32-10 16-40 16T18 60Q12 40 36 28 56 20 58 4z" fill="var(--a)"/><path d="M58 20q-26 22-18 54M58 20q26 22 18 54M58 20v56" fill="none" stroke="#e3b7dc" stroke-width="2.500"/><path d="M58 6q-6-4-10-4M58 6q6-5 12-4" stroke="#6b8f2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M0 72h116v6H0z" fill="var(--b)"/>']
},
'lin-asian-bar': {
  // Paper lanterns
  edge: ['down', 210, 150, '<path d="M52 0v34M157 0v14" stroke="var(--c)" stroke-width="3"/><g><rect x="40" y="34" width="24" height="8" rx="3" fill="var(--c)"/><path d="M16 66q0-26 36-26t36 26-36 26-36-26" fill="#e23b36"/><path d="M52 40v52M34 43q-14 23 0 46M70 43q14 23 0 46" fill="none" stroke="#ff8a7a" stroke-width="2.500"/><rect x="40" y="90" width="24" height="7" rx="3" fill="var(--c)"/><path d="M46 97v26M52 97v32M58 97v26" stroke="#e23b36" stroke-width="3"/></g><g><rect x="147" y="14" width="20" height="7" rx="3" fill="var(--c)"/><path d="M127 40q0-21 30-21t30 21-30 21-30-21" fill="#ff7566"/><path d="M157 19v42M142 22q-11 18 0 36M172 22q11 18 0 36" fill="none" stroke="#ffc1b8" stroke-width="2.500"/><rect x="147" y="59" width="20" height="6" rx="3" fill="var(--c)"/><path d="M152 65v20M157 65v26M162 65v20" stroke="#ff7566" stroke-width="3"/></g>']
},
'suerte': {
  // Agave
  edge: ['up', 230, 104, '<g fill="#0f6f63"><path d="M110 104L20 58l74 28L44 20l62 60L92 0l26 78 42-66-30 72 72-44-58 56 66-14-84 22z"/></g><g fill="#2a9485"><path d="M110 104L62 44l50 44 2-66 12 64 36-40-26 50 44-18-50 26z"/></g><path d="M0 100h230v4H0z" fill="var(--b)"/><path d="M196 104q-2-20 10-20t10 20z" fill="var(--c)"/>']
},
'craft-nori': {
  // Seigaiha, the wave pattern
  edge: ['up', 96, 72, repeat(2, r => repeat(3, c => { const x = c * 96 - (r ? 0 : 48), y = 48 + r * 24; return [48, 36, 24, 12].map((q, i) => `<circle cx="${x}" cy="${y + 24}" r="${q}" fill="${i % 2 ? 'var(--bg)' : r ? 'var(--b)' : 'var(--c)'}"/>`).join(''); }))]
},
'tintaraa': {
  // Domes and archways
  edge: ['up', 150, 92, '<path d="M0 92V74q0-16 16-18 12-2 14-14 2-10 18-16 18-8 27-26 9 18 27 26 16 6 18 16 2 12 14 14 16 2 16 18v18z" fill="var(--b)"/><path d="M53 92V74q0-20 22-34 22 14 22 34v18z" fill="var(--a)"/><path d="M63 92V76q0-13 12-22 12 9 12 22v16z" fill="var(--bg)"/><circle cx="75" cy="5" r="4" fill="var(--c)"/><path d="M8 92V80q0-7 7-12 7 5 7 12v12zM128 92V80q0-7 7-12 7 5 7 12v12z" fill="var(--c)"/>'],
  seal: '<g><path d="M68 128V104q0-22 32-40 32 18 32 40v24z"/></g><g style="fill:var(--b)"><path d="M84 128v-20q0-14 16-24 16 10 16 24v20z" style="fill:var(--b)"/></g>'
},
'moontower-bakery': {
  // Hills, a moonlight tower and Austin's lights
  scene: `<svg class="hills" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 240V150q180-70 380-20t420-30 360 40 280-30v130z" fill="#2c2f7a"/><g><path d="M236 206L252 26h6l16 180z" fill="none" stroke="#0e1038" stroke-width="4"/><path d="M240 170h30M243 134h24M246 98h18M249 62h12M240 170l27-36M270 170l-27-36M243 134l21-36M267 134l-21-36M246 98l15-36M264 98l-15-36" stroke="#0e1038" stroke-width="3"/><ellipse class="glow" cx="255" cy="20" rx="70" ry="44" fill="#ffe27a" opacity=".22"/><path d="M226 22h58" stroke="#0e1038" stroke-width="5"/>${[230, 242, 255, 268, 280].map(x => `<circle cx="${x}" cy="17" r="6" fill="#ffe27a"/>`).join('')}</g><path d="M0 240v-34q240-60 520-18t500-20 420 24v48z" fill="#0f1138"/><g fill="#ffd36b">${repeat(46, i => `<circle cx="${(i * 263) % 1440}" cy="${212 + (i * 37) % 24}" r="${1.4 + i % 3 * .6}"/>`)}</g></svg>`,
  art: repeat(5, () => '<i class="star"></i>'),
  // Loaves on the shelf
  edge: ['up', 150, 62, '<path d="M6 60Q8 8 75 8t69 52z" fill="#c98a45"/><path d="M14 60Q18 20 75 18t61 42z" fill="#dda35d"/><path d="M44 24l14 22M68 20l12 24M94 22l10 22" stroke="#8d5423" stroke-width="5" stroke-linecap="round"/><path d="M0 56h150v6H0z" fill="var(--b)"/>']
},
'odd-duck': {
  // Pond water with a duck passing by
  edge: ['up', 380, 92, '<path d="M0 62q24-18 47.500 0t47.500 0 47.500 0 47.500 0 47.500 0 47.500 0 47.500 0 47.500 0v30H0z" fill="#9fd4cf"/><path d="M168 66q-26-4-28-24 12 8 26 6 22-2 28-16-2-22 18-24 18 0 18 18-2 14-10 20 6 20-18 22z" fill="#fff"/><path d="M228 22l18 6-17 7z" fill="var(--b)"/><circle cx="219" cy="21" r="2.800" fill="#1d3321"/><path d="M162 50q14 12 32 0" fill="none" stroke="#1d3321" stroke-width="2.500" stroke-linecap="round"/><path d="M0 78q24-18 47.500 0t47.500 0 47.500 0 47.500 0 47.500 0 47.500 0 47.500 0 47.500 0v14H0z" fill="var(--b)"/>']
},
'el-sazon-catracho': {
  // Banana leaves hanging from the top of the menu
  edge: ['down', 260, 134, '<path d="M0 0h260v12H0z" fill="var(--prev)"/><path d="M10 0h96q22 66-34 126Q-6 74 10 0z" fill="#1c8a55"/><path d="M58 4q14 60 12 118M60 24L22 34M62 46L20 62M66 70L34 90M62 24l40-6M66 46l42-10M68 70l30-8" stroke="#8fd9a3" stroke-width="3" fill="none"/><path d="M124 0h92q30 48-14 100-78-26-78-100z" fill="#0f6b41"/><path d="M168 2q26 40 32 94M176 20l-42 16M186 42l-40 22M194 64l-26 20M176 20l38-10M186 42l38-8" stroke="#5fb981" stroke-width="3" fill="none"/><path d="M214 0h46q-2 40-36 58-18-30-10-58z" fill="#2fa368"/>']
},
'el-rinconcito-salvadoreno': {
  // El Salvador is the land of volcanoes, so a pupusa comes up behind one
  scene: `<svg class="volcano" viewBox="0 0 1440 390" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M-60 390L150 196q22-16 46 0l270 194zM1000 390l244-222q24-18 50 0l240 222z" fill="#12398c"/><path d="M150 196q22-16 46 0l40 30-22 12-20-16-22 20-22-18-24 14-20-6zM1244 168q24-18 50 0l44 40-26 12-20-18-24 22-24-20-26 16-24-6z" fill="var(--a)"/><path d="M300 390C470 306 560 156 618 70q14-14 30-6t36 8 36-6 36 6 34-8 32 6C880 156 970 306 1140 390z" fill="#0d2f73"/><path d="M618 70q14-14 30-6t36 8 36-6 36 6 34-8 32 6l54 76-34 22-30-34-30 46-34-40-32 54-34-52-30 38-28-42-34 30-32-24z" fill="var(--c)"/><path d="M0 390V322q200-48 400-14t420 8 340-18 280 22v70z" fill="#1c8a55"/><path d="M0 390v-34q240-34 520-8t480-6 440 6v42z" fill="#0f6b41"/>${[[438, '#ffd23e'], [506, '#ff7a66'], [574, '#ffffff'], [812, '#5fd0c4'], [880, '#ffd23e'], [948, '#ff9ecb'], [214, '#ffffff'], [1190, '#ff7a66']].map(([x, c], i) => { const y = 318 + i % 3 * 6; return `<path d="M${x} ${y}h50v36h-50z" fill="${c}"/><path d="M${x - 7} ${y + 2}l12-18h40l12 18z" fill="#b8432f"/><path d="M${x + 9} ${y + 14}h12v22h-12z" fill="#7a3b24"/><path d="M${x + 30} ${y + 13}h11v10h-11z" fill="#10244f"/>`; }).join('')}</svg>`,
  edge: ['up', 330, 96, '<path d="M0 96L78 30q12-10 26 0l78 66z" fill="var(--c)"/><path d="M66 40q24-22 50 0l-8 14-12-8-10 14-10-12z" fill="#fff"/><path d="M150 96l72-52q10-8 22 0l86 52z" fill="var(--a)"/><path d="M212 51q20-16 42 0l-8 11-10-7-9 11-8-9z" fill="#fff"/><path d="M0 90h330v6H0z" fill="var(--b)"/>'],
  seal: '<g><path d="M56 124l32-46q12-10 24 0l32 46z"/></g>'
},
'mamas-momos': {
  scene: `<svg class="bunting" viewBox="0 0 1440 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M-10 6Q360 92 730 26T1450 16" fill="none" stroke="var(--ink)" stroke-width="3"/>${repeat(20, i => { const t = (i + .5) / 20, x = -10 + t * 1460, y = t < .507 ? 6 * (1 - t / .507) ** 2 + 184 * (t / .507) * (1 - t / .507) + 26 * (t / .507) ** 2 : 26 - 20 * ((t - .507) / .493) + Math.sin((t - .507) / .493 * Math.PI) * -22 + 10 * ((t - .507) / .493); return `<path class="flag" style="--d:${-i * .3}s" d="M${x - 22} ${y}h44v40q-22-9-44 0z" fill="${['#3f7fd6', '#ffffff', '#e0353f', '#38a35c', '#ffc44d'][i % 5]}"/>`; })}</svg>`,
  // The Himalaya
  edge: ['up', 340, 110, '<path d="M0 110L88 18l62 60 52-46 88 78z" fill="#8d63cf"/><path d="M62 45L88 18l28 27-14 8-12-10-12 14z" fill="#fff"/><path d="M178 53l24-21 24 21-12 7-10-7-10 10z" fill="#fff"/><path d="M130 110l84-62 40 28 30-24 56 58z" fill="var(--c)"/><path d="M194 63l20-15 20 14-10 7-9-6-9 8z" fill="#fff"/><path d="M0 104h340v6H0z" fill="var(--b)"/>']
},
'mousam-spice-house': {
  // Mausam means weather: sun, clouds and warm rain
  art: `<svg class="sunray" viewBox="0 0 400 400" aria-hidden="true">${repeat(24, i => `<path d="M200 28l${i % 2 ? 9 : 5} ${i % 2 ? 44 : 30}h-${i % 2 ? 18 : 10}z" fill="var(--c)" transform="rotate(${i * 15} 200 200)"/>`)}<circle cx="200" cy="200" r="112" fill="var(--a)"/><circle cx="200" cy="200" r="92" fill="var(--c)"/></svg>`,
  edge: ['up', 280, 100, '<circle cx="196" cy="58" r="34" fill="var(--c)"/><path d="M0 100V70a30 30 0 0 1 50-22 38 38 0 0 1 70-6 32 32 0 0 1 56 18 28 28 0 0 1 52 8 26 26 0 0 1 52 10v22z" fill="var(--b)"/><path d="M20 20l-5 14M66 6l-5 14M116 12l-5 14M150 22l-5 14M262 28l-5 14" stroke="var(--a)" stroke-width="5" stroke-linecap="round"/>']
},
'figure-8-coffee': {
  // Bauhaus blocks
  edge: ['up', 384, 64, '<path d="M0 0h64v64H0z" fill="var(--a)"/><path d="M0 64A64 64 0 0 1 64 0v64z" fill="var(--c)"/><path d="M64 0h64v64H64z" fill="#111"/><circle cx="96" cy="32" r="22" fill="#fff"/><path d="M128 0h64v64h-64z" fill="var(--c)"/><path d="M128 0a32 32 0 0 0 64 0zM128 64a32 32 0 0 1 64 0z" fill="var(--b)"/><path d="M192 0h64v64h-64z" fill="#fff"/><path d="M192 8h64M192 24h64M192 40h64M192 56h64" stroke="#111" stroke-width="8"/><path d="M256 0h64v64h-64z" fill="var(--b)"/><path d="M256 0a64 64 0 0 0 64 64V0z" fill="var(--a)"/><path d="M320 0h64v64h-64z" fill="#111"/><circle cx="352" cy="19" r="12" fill="var(--c)"/><circle cx="352" cy="45" r="16" fill="var(--c)"/>']
},
'wu-chow': {
  // A meander border, the pattern along old bronze and roof tiles
  edge: ['up', 72, 48, '<path d="M0 0h72v48H0z" fill="var(--b)"/><path d="M0 3h72M0 45h72" stroke="var(--a)" stroke-width="3"/><path d="M6 38V11h54v26H18V20h30v9H28" fill="none" stroke="var(--a)" stroke-width="3.500"/>']
},
'sammies-italian': {
  scene: '<svg class="canopy" height="112" aria-hidden="true"><defs><pattern id="canopy" width="128" height="112" patternUnits="userSpaceOnUse"><path d="M0 0h64v80a32 28 0 0 1-64 0z" fill="#d3122e"/><path d="M64 0h64v80a32 28 0 0 1-64 0z" fill="#fff4ec"/></pattern></defs><rect width="100%" height="112" fill="url(#canopy)"/><rect width="100%" height="12" fill="#0003"/></svg>',
  // Marquee bulbs
  edge: ['up', 54, 46, '<path d="M0 0h54v46H0z" fill="#d3122e"/><circle cx="27" cy="23" r="17" fill="#ffd98a" opacity=".35"/><circle cx="27" cy="23" r="10.500" fill="#fff3c9"/>']
},
'24-diner': {
  art: `<svg class="ticks" viewBox="0 0 400 400" aria-hidden="true">${repeat(12, i => `<path d="M200 14v${i % 3 ? 16 : 30}" stroke="#fff" stroke-width="${i % 3 ? 6 : 10}" stroke-linecap="round" transform="rotate(${i * 30} 200 200)"/>`)}<g class="hands" stroke-linecap="round"><path class="hh" d="M200 200v-84" stroke="#fff" stroke-width="13"/><path class="mm" d="M200 200v-128" stroke="#fff" stroke-width="8"/><path class="ss" d="M200 216v-160" stroke="var(--c)" stroke-width="4"/></g><circle cx="200" cy="200" r="12" fill="var(--a)"/></svg>`,
  edge: ['up', 56, 56, '<path d="M0 0h56v56H0z" fill="#fff"/><path d="M0 0h28v28H0zM28 28h28v28H28z" fill="var(--a)"/>']
},
'shoal-creek-saloon': {
  // Strings of Mardi Gras beads, looped along the top
  scene: `<svg class="beads" height="150" aria-hidden="true"><defs><pattern id="beads" width="320" height="150" patternUnits="userSpaceOnUse">${[[118, 22, 9.5], [66, 20, 8]].map(([sag, n, r], row) => repeat(n, i => { const f = (i + .5) / n, x = f * 320, y = 4 * sag * f * (1 - f) + 4, c = ['var(--a)', '#2fae6c', '#b98af5'][(i + row) % 3]; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - 3}" cy="${y - 3}" r="2.6" fill="#fff" opacity=".85"/>`; })).join('')}</pattern></defs><rect width="100%" height="150" fill="url(#beads)"/></svg>`,
  // Fleurs-de-lis
  edge: ['up', 118, 92, '<g fill="var(--bg)"><path d="M59 4q19 22 10 45-4 9-10 14-6-5-10-14-9-23 10-45z"/><path d="M51 64Q22 70 14 50 8 28 28 24q15-1 15 13 0 9-9 9-5 0-6-4-2 12 8 13 11 0 15 9zM67 64q29 6 37-14 6-22-14-26-15-1-15 13 0 9 9 9 5 0 6-4 2 12-8 13-11 0-15 9z"/><path d="M36 62h46v9H36z"/><path d="M59 70q7 8 5 16H54q-2-8 5-16zM48 70q-2 10-12 13 2-8 4-13zM70 70q2 10 12 13-2-8-4-13z"/></g><path d="M0 86h118v6H0z" fill="var(--b)"/>'],
  seal: '<g transform="translate(41 52)"><path d="M59 4q19 22 10 45-4 9-10 14-6-5-10-14-9-23 10-45z"/><path d="M51 64Q22 70 14 50 8 28 28 24q15-1 15 13 0 9-9 9-5 0-6-4-2 12 8 13 11 0 15 9zM67 64q29 6 37-14 6-22-14-26-15-1-15 13 0 9 9 9 5 0 6-4 2 12-8 13-11 0-15 9z"/><path d="M36 62h46v9H36z"/><path d="M59 70q7 8 5 16H54q-2-8 5-16zM48 70q-2 10-12 13 2-8 4-13zM70 70q2 10 12 13-2-8-4-13z"/></g>'
},
'bread-boat': {
  scene: `<svg class="water" viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true"><g class="back"><path d="M0 44${repeat(16, i => `q60 ${i % 2 ? 34 : -34} 120 0`)}V170H0z" fill="#8fd2cd"/></g><g class="front"><path d="M0 92${repeat(16, i => `q60 ${i % 2 ? 30 : -30} 120 0`)}V170H0z" fill="#4fa7a4"/></g></svg>`,
  // Bread boats on the water
  edge: ['up', 340, 96, '<path d="M0 56q21-16 42.500 0t42.500 0 42.500 0 42.500 0 42.500 0 42.500 0 42.500 0 42.500 0v40H0z" fill="#5fb3b0"/><path d="M96 54q26 4 44-14 30-6 60 0 18 18 44 14-18 30-44 32h-60q-26-2-44-32z" fill="#c9792c"/><path d="M122 56q14-12 48-12t48 12q-14 14-48 14t-48-14z" fill="#fff3cd"/><circle cx="170" cy="55" r="9" fill="#ff9d1c"/><path d="M0 76q21-16 42.500 0t42.500 0 42.500 0 42.500 0 42.500 0 42.500 0 42.500 0 42.500 0v20H0z" fill="var(--b)"/>']
},
'wilson-plumbing': {
  art: '<svg class="pipes" viewBox="0 0 400 400" aria-hidden="true"><path d="M-60 60H250a40 40 0 0 1 40 40v90a40 40 0 0 0 40 40h1200" fill="none" stroke="#0a2b63" stroke-width="44" stroke-linecap="round" transform="translate(0 7)"/><path d="M-60 60H250a40 40 0 0 1 40 40v90a40 40 0 0 0 40 40h1200" fill="none" stroke="var(--c)" stroke-width="40" stroke-linecap="round"/><path class="water" d="M-60 60H250a40 40 0 0 1 40 40v90a40 40 0 0 0 40 40h1200" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="26 36"/><path d="M-60 34v-22M-84 8h48" stroke="#ff9d3b" stroke-width="10" stroke-linecap="round"/><g fill="#1a86a3"><rect x="-76" y="30" width="32" height="60" rx="8"/><rect x="120" y="32" width="26" height="56" rx="7"/><rect x="262" y="128" width="56" height="26" rx="7"/></g></svg>',
  // A run of pipe with couplings and a valve
  edge: ['up', 260, 74, '<path d="M0 26h260v34H0z" fill="var(--a)"/><path d="M0 31h260v7H0z" fill="#ffc98c"/><path d="M0 52h260v8H0z" fill="#d97817"/><g fill="#5b7696"><rect x="28" y="18" width="24" height="50" rx="6"/><rect x="158" y="18" width="24" height="50" rx="6"/></g><path d="M105 26V12M84 8h42" stroke="#c8372d" stroke-width="9" stroke-linecap="round"/><path d="M0 68h260v6H0z" fill="var(--b)"/>']
}
};
