// Terry's: fried fish comes on newsprint, so the whole page is a front page. Watch the grease spots.
const K = '#17140f', R = '#c21f1a', Y = '#ffd23f';
const fish = (x, y, s, f = K) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M0 60Q50 0 140 4 214 8 262 60 214 112 140 116 50 120 0 60z"/><path d="M262 60Q292 30 326 14 312 40 312 60 312 80 326 106 292 90 262 60z"/><path d="M64 26Q88 60 64 94M112 8q30-20 74-6M126 116q24 20 58 4"/><circle cx="38" cy="48" r="6" fill="${f}"/><path d="M8 66q14 8 28 6M4 54Q-26 40-52 46M4 66Q-24 74-46 92"/>${[0, 1, 2, 3].map(i => `<path d="M${100 + i * 34} 38q12 11 0 22M${100 + i * 34} 62q12 11 0 22"/>`).join('')}</g>`;

export const site = {
  slug: 'terrys-seafood-and-chicken', name: 'Terry’s Seafood and Chicken', cuisine: 'Fried seafood and chicken', type: 'Take-out', area: 'Airport Boulevard',
  tag: 'Catfish, cod and chicken, fried on Airport Boulevard until late.',
  about: 'Order at the counter and leave with a hot box. Fish dinners come with fries, coleslaw, hushpuppies, a roll and tartar sauce, and you pick catfish or cod. The No. 8 is bone-in catfish, for people who know what they’re doing. We fry chicken, gizzards and livers, too. In 1993 the Austin Chronicle’s critics gave us Best Fried Fish. We’re still frying.',
  address: [['', '1805 Airport Blvd, Austin, TX 78702']],
  phone: [['', '(512) 477-3237']],
  hours: ['Mon–Thu: 10:30 AM – 10 PM', 'Fri–Sat: 10:30 AM – 11 PM', 'Sun: 10:30 AM – 10 PM'],
  order: ['https://www.doordash.com/en/store/terrys-seafood-and-chicken-austin-311940/', 'Order on DoorDash'],
  menu: [
    ['Seafood dinners', [
      ['Fish Dinner', 'Catfish or cod, with fries, coleslaw, hushpuppies, a roll and tartar sauce', [['2 pieces', 15.59], ['3 pieces', 16.89], ['4 pieces', 18.19]], '@tsfd'],
      ['No. 8 Catfish Dinner', 'Bone-in, with the same sides', 18.19, '@tscat'],
      ['Seafood Platter', 'Fish, shrimp, oysters and a stuffed crab', 22.09, '@tspl']]],
    ['Chicken', [
      ['Wings and Rolls', 'Five pieces', 11.69, '@tswr'],
      ['Wings, Rolls and Fries', 'Three pieces', 11.69, '@tswf'],
      ['Chicken by the Piece', '', [['3 pieces', 9.09], ['8 pieces', 16.89]], '@tsch'],
      ['Gizzards', '', [['Regular', 9.09], ['Large', 11.17]], '@tsgz'],
      ['Livers', '', [['Regular', 9.09], ['Large', 11.17]], '@tslv'],
      ['Family Pack', '', [['8 pieces', 32.49], ['15 pieces', 45.49]], '@tsfam']]],
    ['Sides and drinks', [
      ['Okra', '', [['Regular', 4.54], ['Family', 8.44]], '@lhbhin'],
      ['Fries', '', 3.89, '@tsfr'],
      ['Coleslaw', '', 2.59, '@tssl'],
      ['Hushpuppies', 'Five pieces', 1.95, '@tshh'],
      ['Fountain Drink', '32 ounces', 3.63, '@tsdr']]]]
};
export const layout = {
  pal: ['#f0e9d8', K, R, '#ffffff', K, '#f0e9d8', Y, K], font: 'League Gothic|Old Standard TT',
  head: 'mid', band: 'none', menu: 'paper', about: 'overlap', visit: 'split', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Terry’s', 'Seafood and Chicken'], shots: [['@tshero', 'Fried fish and fries on newsprint']], pics: [['@tsab', 'Fried fish and chips with dipping sauce']],
  feature: 'fry', title: ['Golden, not burnt'], lead: ['Three baskets, three timers, one of you. Pull each one when it turns gold.'], link: ['Work the fryer']
};
export const drawing = {
  scene: `<i class="grease spot1" aria-hidden="true"></i><i class="grease spot2" aria-hidden="true"></i><i class="grease spot3" aria-hidden="true"></i>`,
  art: `<p class="cut2" aria-hidden="true"><b>Best Fried Fish</b><span>Austin Chronicle critics’ picks, 1993</span></p><svg class="ink" viewBox="-70 -20 420 160" aria-hidden="true">${fish(0, 0, 1)}</svg><svg class="lemon" viewBox="-70 -70 140 140" aria-hidden="true"><circle r="64" fill="${Y}"/><circle r="55" fill="#fff6c4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M0-7L-17-46Q0-54 17-46z" fill="${Y}" transform="rotate(${i * 45})"/>`).join('')}</svg>`,
  edge: ['up', 340, 58, `<path d="M0 58V22l22-10 26 14 30-18 34 16 24-12 32 12 28-14 30 18 26-12 34 12 28-16 26 10v36z" fill="${K}"/>`]
};
