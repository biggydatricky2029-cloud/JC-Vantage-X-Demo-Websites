// All City Sewing Machine: denim, orange thread and a leather patch. The services sit in jean pockets.
const O = '#f0a23a', D = '#2f4b80', L = '#c98a4b', K = '#1f2c47';
const spool = (x, c, h) => `<g transform="translate(${x} 0)"><rect x="-44" y="${470 - h}" width="88" height="16" rx="7" fill="${L}"/><rect x="-34" y="${486 - h}" width="68" height="${h - 34}" rx="8" fill="${c}"/>${Array.from({length: Math.floor((h - 40) / 9)}, (_, i) => `<path d="M-34 ${492 - h + i * 9}q34 7 68 0" stroke="#0003" stroke-width="2.500" fill="none"/>`).join('')}<path d="M-24 ${490 - h}v${h - 44}" stroke="#fff5" stroke-width="7" stroke-linecap="round"/><rect x="-44" y="450" width="88" height="18" rx="7" fill="${L}"/></g>`;

export const site = {
  slug: 'all-city-sewing-machine', name: 'All City Sewing Machine', cuisine: 'Sewing machine repair and service', type: 'Sewing machine repair', area: 'South Austin', service: true,
  tag: 'Sewing machine repair in Austin for 49 years.',
  about: 'This is a one-owner shop with 49 years behind it. New machines, old Singers, industrial ones: if it’s supposed to sew, we’ll get it sewing. Call first and tell us what it’s doing. Sometimes we can sort it out over the phone. And if a machine isn’t worth fixing, we’ll tell you that too.',
  phone: [['', '(512) 444-8929']],
  hours: ['Mon–Sat: 8 AM – 5 PM', 'Sun: Closed'],
  menu: [
    ['Repairs', [
      ['Sewing machine repair', '', '', '@swrep'],
      ['Cleaning and service', '', '', '@swclean'],
      ['Tension and bobbins', 'Threading trouble, too', '', '@swten']]],
    ['Machines', [
      ['Home machines', '', '', '@swhome'],
      ['Vintage machines', 'Old Singers welcome', '', '@swvint'],
      ['Industrial machines', '', '', '@swind']]],
    ['Advice', [
      ['Help by phone', 'Tell us what it’s doing', '', '@swphone'],
      ['Is it worth fixing?', 'You’ll get an honest answer', '', '@swold']]]]
};
export const layout = {
  pal: [D, '#fff6e6', O, '#1c1206', '#20355c', '#fff6e6', '#ecdcb9', K], font: 'Rokkitt|Karla', weight: 900,
  head: 'bar', band: 'none', menu: 'stickers', about: 'split', visit: 'big', form: 'quote', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['All City', 'Sewing Machine'], shots: [['@swhero', 'An old black Singer sewing machine']], pics: [['@swflor', 'Flowered fabric on a cutting mat']],
  feature: 'stitch', title: ['Sew your name'], lead: ['Type something, then hold down the pedal.'], link: ['Sew something']
};
export const drawing = {
  art: `<svg class="hoop" viewBox="0 0 600 640" aria-hidden="true"><circle cx="300" cy="286" r="252" fill="none" stroke="#8a5423" stroke-width="42"/><circle cx="300" cy="286" r="262" fill="none" stroke="${L}" stroke-width="22"/><circle cx="300" cy="286" r="237" fill="none" stroke="#e0ab6d" stroke-width="5"/><rect x="262" y="2" width="76" height="46" rx="10" fill="#d8a43a"/><rect x="336" y="13" width="46" height="24" rx="6" fill="#b8842a"/><path d="M270 14h60M270 25h60M270 36h60" stroke="#8f6112" stroke-width="3"/>${spool(96, '#d6336c', 200)}${spool(196, '#ffd24a', 150)}${spool(490, '#2fa58f', 176)}<g transform="translate(0 170)"><path d="M196 330C300 250 360 470 452 372S560 120 470 60" fill="none" stroke="#ffd24a" stroke-width="7" stroke-linecap="round"/><path d="M470 60L340-116q-9-12-20-4t-2 20z" fill="#e8edf2"/><path d="M456 38l-20-28" stroke="#6f7c8c" stroke-width="5" stroke-linecap="round"/></g></svg>`,
  // Two rows of topstitching along a hem
  edge: ['up', 64, 40, `<path d="M0 0h64v40H0z" fill="#20355c"/><path d="M0 0h64v3H0z" fill="#16264a"/><path d="M8 15h48M8 28h48" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`]
};
