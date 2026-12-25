// Wrigleyville South: jersey pinstripes, a hand-set scoreboard and an ivy wall.
const G = '#0f4a34', DK = '#0a3626', K = '#fff6dc', R = '#c8102e', Y = '#ffc72c', B = '#12213f';
const tiles = (text, x, y, c = K) => [...text].map((ch, i) => ch === ' ' ? '' : `<rect x="${x + i * 29}" y="${y}" width="26" height="36" rx="3" fill="${DK}"/><text x="${x + 13 + i * 29}" y="${y + 27}" text-anchor="middle" fill="${c}">${ch}</text>`).join('');
const leaf = (x, y, s, a, c) => `<path d="M0 0C-9-3-17-14-12-21-7-20-6-24-2-31 0-36 0-36 2-31 6-24 7-20 12-21 17-14 9-3 0 0z" fill="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"/>`;
const ivy = (n, w, h, seed) => Array.from({length: n}, (_, i) => { const r = k => { const v = Math.sin((i + seed) * 91.7 + k * 37.3) * 9301; return v - Math.floor(v); }; return leaf((r(1) * w).toFixed(0), (24 + r(2) * r(3) * h).toFixed(0), (.8 + r(4) * .7).toFixed(2), (r(5) * 300 - 150).toFixed(0), ['#1f7a3f', '#2c9150', '#15602f', '#48ab5c'][i % 4]); }).join('');

export const site = {
  slug: 'wrigleyville-south', name: 'Wrigleyville South Dogs & Beef', cuisine: 'Chicago hot dogs, Italian beef', type: 'Food truck', area: 'South Lamar',
  tag: 'Chicago dogs and Italian beef, parked by the Saxon Pub.',
  about: 'Vienna Beef hot dogs, Italian beef with au jus, and Maxwell Street Polish with grilled onions and sport peppers. If you can’t pick between the beef and the sausage, the Combo is both. Look for the trailer in the Saxon Pub parking lot, open until 11 on Friday and Saturday nights.',
  address: [['', '1320 S Lamar Blvd, Austin, TX 78704']],
  phone: [['', '(512) 243-7050']],
  hours: ['Mon–Wed: 5 – 9 PM', 'Thu: 5 – 10 PM', 'Fri–Sat: 12 – 11 PM', 'Sun: 12 – 9 PM'],
  menu: [
    ['Hot dogs', [
      ['Chicago Dog', 'Vienna Beef', 7.45, '@wvdog'],
      ['Rodeo Dog', 'BBQ sauce, cheddar, grilled onions and sport peppers', 7.45, '@wvrod'],
      ['Chili Dog', '', 10, '@wvchili']]],
    ['Beef and sausage', [
      ['Italian Beef', 'Five ounces, with au jus', 14, '@wvbeef'],
      ['Italian Sausage', '', 12.5, '@wvsaus'],
      ['The Combo', 'Italian beef and sausage together', 17, '@wvcombo'],
      ['Maxwell Street Polish', 'Smoked Polish sausage, yellow mustard, grilled onions and sport peppers. Ask for the price', '', '@wvpolish']]],
    ['Fries and Frito pie', [
      ['Chili Fry', 'Crinkle fries and chili', 10, '@wvcf'],
      ['Frito Pie', '', [['Small', 6.5], ['Large', 9.5]], '@wvfrito']]]]
};
export const layout = {
  pal: ['#fdf8ea', B, R, '#ffffff', G, K, Y, B], font: 'Graduate|Overpass',
  head: 'tabs', band: 'none', menu: 'foil', about: 'wide', visit: 'photo', form: 'cater', foot: 'row', flow: ['menu', 'try', 'about', 'visit'],
  h1: ['Wrigleyville', 'South', 'Dogs & Beef'], shots: [['@wvdog', 'Chicago dogs with pickles, tomatoes and peppers']], pics: [['@wvpark', 'A ballpark seen from the top of the stands']], visitPic: ['@wvnight', 'A ballpark scoreboard under a blue sky'],
  feature: 'batting', title: ['Three pitches'], lead: ['Swing when the button lights up. We’ll tell you what to order.'], link: ['Batting cage']
};
export const drawing = {
  scene: `<svg class="wall" width="100%" height="190" aria-hidden="true"><defs><pattern id="brick" width="96" height="48" patternUnits="userSpaceOnUse"><path d="M0 0h96v48H0z" fill="#8e2f22"/><path d="M2 2h92v20H2zM-46 26h92v20h-92zM50 26h92v20H50z" fill="#b34632"/></pattern><pattern id="ivy" width="420" height="190" patternUnits="userSpaceOnUse">${ivy(170, 420, 190, 3)}</pattern></defs><rect y="26" width="100%" height="164" fill="url(#brick)"/><rect width="100%" height="190" fill="url(#ivy)"/></svg><b class="dist" aria-hidden="true">1320</b>`,
  art: `<svg class="score" viewBox="0 0 660 640" aria-hidden="true"><path d="M110 560h26v80h-26zM524 560h26v80h-26z" fill="${DK}"/><g class="flags"><path d="M60 20v92M600 20v92" stroke="${B}" stroke-width="7" stroke-linecap="round"/><path d="M60 22l62 18-62 18z" fill="${R}"/><path d="M600 22l-62 18 62 18z" fill="${Y}"/></g><path fill-rule="evenodd" d="M36 108h588q16 0 16 16v424q0 16-16 16H36q-16 0-16-16V124q0-16 16-16zM52 172h556q8 0 8 8v196q0 8-8 8H52q-8 0-8-8V180q0-8 8-8z" fill="${G}"/><path d="M30 118h600v436H30z" fill="none" stroke="${K}" stroke-width="4"/><g class="clock"><circle cx="330" cy="96" r="58" fill="${K}" stroke="${G}" stroke-width="12"/>${Array.from({length: 12}, (_, i) => `<path d="M330 50v9" stroke="${B}" stroke-width="5" transform="rotate(${i * 30} 330 96)"/>`).join('')}<path id="hh" d="M330 96V70" stroke="${B}" stroke-width="8" stroke-linecap="round"/><path id="mm" d="M330 96V58" stroke="${R}" stroke-width="5" stroke-linecap="round"/><circle cx="330" cy="96" r="6" fill="${B}"/></g><g style="font:400 25px var(--head)">${tiles('CHICAGO DOG', 48, 402)}${tiles('7.45', 494, 402, Y)}${tiles('ITALIAN BEEF', 48, 450)}${tiles('14.00', 465, 450, Y)}${tiles('CHILI FRY', 48, 498)}${tiles('10.00', 465, 498, Y)}</g></svg>`,
  // Opening Day bunting
  edge: ['down', 220, 118, `<path d="M0 0h220v14H0z" fill="var(--prev)"/><path d="M4 12h212q0 104-106 104T4 12z" fill="${R}"/><path d="M32 12h156q0 76-78 76T32 12z" fill="#fff"/><path d="M60 12h100q0 50-50 50T60 12z" fill="${B}"/><g fill="#fff"><circle cx="86" cy="26" r="4"/><circle cx="110" cy="26" r="4"/><circle cx="134" cy="26" r="4"/><circle cx="98" cy="42" r="4"/><circle cx="122" cy="42" r="4"/></g><path d="M110 12v104M110 12L42 88M110 12l68 76M110 12L10 52M110 12l100 40" stroke="#0002" stroke-width="4"/><path d="M0 8h220v8H0z" fill="${B}"/>`]
};
