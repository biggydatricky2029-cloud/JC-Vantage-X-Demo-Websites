// Chat Patta: a spiral notebook at 1 AM. Dishes are sticky notes on the chalkboard, and there's a test.
const I = '#1d2f86', R = '#d42a1c', Y = '#ffe04a', G = '#1d4a39';
const samosa = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0-40Q8-44 14-34L46 26Q50 38 36 39-2 46-38 38-50 36-44 24L-10-36Q-6-42 0-40z"/><path d="M-30 26q30 8 62 0M-14-10l10 6M4-2l10 5M-20 8l8 5M14 14l8-4"/></g>`;
const chai = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30-22h60l-7 56q-2 8-10 8h-26q-8 0-10-8zM-28-6q28 8 56 0M-12-34q-8-10 0-20t0-20M10-34q-8-10 0-20t0-20"/></g>`;
const chili = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-6-34C22-26 30 14-24 44-8 16-26-12-20-28-16-38-10-36-6-34zM-12-36q0-12 12-16"/></g>`;
const star = (x, y, s) => `<path d="M${x} ${y - 14 * s}l${4 * s} ${10 * s} ${10 * s} ${1 * s}-${8 * s} ${7 * s} ${2 * s} ${11 * s}-${8 * s}-${6 * s}-${9 * s} ${6 * s} ${3 * s}-${11 * s}-${8 * s}-${7 * s} ${10 * s}-${1 * s}z"/>`;

export const site = {
  slug: 'chat-patta-austin', name: 'Chat Patta Austin', cuisine: 'Indian street food', type: 'Food truck', area: 'West Campus',
  tag: 'Samosas, curries and paratha tacos in West Campus. Open past 1 AM.',
  about: 'We’re the truck on Rio Grande with the lights still on. Come by for samosa chaat, butter chicken or a paratha taco with chicken or lamb. Entrees come with rice, paratha, naan or garlic naan, whichever you want. The lamb burrito is wrapped in naan, because it’s late and nobody’s checking.',
  address: [['', '2512 Rio Grande St, Austin, TX 78705']],
  phone: [['', '(512) 721-6923']],
  hours: ['Mon–Thu: 5 PM – 2 AM', 'Fri–Sat: 5 PM – 3 AM', 'Sun: 5 PM – 2 AM'],
  order: ['https://order.online/store/chat-patta-austin-rio-grande-st-24686635', 'Order online'],
  menu: [
    ['Snacks', [
      ['Samosa', '', 5.23, '@lhsam'],
      ['Samosa Chaat', '', 8.38, '@cpsam'],
      ['Chana Chaat', '', 8.38, '@kpchana'],
      ['Chicken 65', '', 12.58, '@c65'],
      ['Paratha Taco, Chicken', '', 12.58, '@kppar'],
      ['Paratha Taco, Lamb', '', 13.65, '@kati'],
      ['Tikka Roll, Chicken', '', 12.58, '@kati2'],
      ['Tikka Roll, Lamb', '', 13.63, '@tiroll']]],
    ['Entrees', [
      ['Butter Chicken', 'With rice, paratha, naan or garlic naan', 13.63, '@butterch2'],
      ['Chicken Tikka Masala', 'With rice, paratha, naan or garlic naan', 13.63, '@tibut'],
      ['Lamb Curry', 'With rice, paratha, naan or garlic naan', 15.73, '@kplamb'],
      ['Butter Lamb', 'Boneless, in creamy tomato sauce', 15.73, '@kpbutl'],
      ['Lahori Chana Masala', '', 12.58, '@kpchole'],
      ['Veggie Biryani', '', 13.63, '@tiveg'],
      ['Lamb Biryani', '', 15.73, '@tibir'],
      ['Chicken Tikka Burrito', '', 13.63, '@hhb2'],
      ['Lamb Burrito', 'Ground lamb, wrapped in naan', 15.73, '@blkong']]],
    ['Sweets', [
      ['Gulab Jamun', '', 5.23, '@kpgul'],
      ['Ras Malai', '', 5.23, '@kpras'],
      ['Gajar Ka Halwa', 'Carrot pudding', 6.23, '@kpgaj']]],
    ['Drinks and extras', [
      ['Chai', '', 2.08, '@kpchai'],
      ['Mango Lassi', '', 6.28, '@lassi'],
      ['Plain Lassi', '', 6.28, '@ffpina'],
      ['Raita', '', 1.03, '@tiraita'],
      ['Extra Paratha', '', 1.05, '@kpparat'],
      ['Extra Rice', '', 3.13, '@vegrice']]]]
};
export const layout = {
  pal: ['#fffdf0', I, R, '#ffffff', G, '#fdfbe6', Y, I], font: 'Permanent Marker|Kalam',
  head: 'tabs', band: 'none', menu: 'stickers', about: 'split', visit: 'board', form: 'basic', foot: 'row', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Chat', 'Patta'], shots: [['@butterch2', 'Butter chicken with naan']], pics: [['@kpdesk', 'Homework and a pencil under a desk lamp']],
  feature: 'exam', title: ['The 1 AM final'], lead: ['Five questions. Open book, open mouth.'], link: ['Take the test']
};
export const drawing = {
  scene: `<svg class="doods" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${samosa(640, 130, 1, -14)}${chai(700, 640, 1.200)}${chili(1330, 120, 1, 20)}${samosa(1350, 690, 1.200, 22)}${star(560, 700, 1.200)}${star(790, 90, 1)}${star(1390, 420, 1.300)}${chili(480, 90, .8, -30)}<path d="M1210 60a34 34 0 1 0 28 54 40 40 0 0 1-28-54z"/></svg>`,
  art: `<i class="tape t1"></i><i class="tape t2"></i><div class="stick"><b>Open late!</b> 2 AM most nights, 3 AM on Friday and Saturday</div><svg class="circ" viewBox="0 0 400 340" aria-hidden="true"><path d="M60 60C160 6 340 20 372 130s-90 190-210 186S10 220 30 120 130 20 260 30" fill="none" stroke="${R}" stroke-width="9" stroke-linecap="round"/></svg>`,
  // Chalk tray and chalk
  edge: ['up', 420, 46, `<path d="M0 22h420v24H0z" fill="#8a5a2c"/><path d="M0 22h420v7H0z" fill="#b27a42"/><rect x="40" y="8" width="62" height="15" rx="5" fill="#fff"/><rect x="120" y="9" width="44" height="14" rx="5" fill="#ffd9e6"/><rect x="250" y="2" width="98" height="21" rx="4" fill="#4a3a2c"/><rect x="250" y="14" width="98" height="9" fill="#d9d2c4"/>`]
};
