// Sems Turkish Cafe: Iznik tiles, ogee arches and a coffee cup that tells your fortune.
const N = '#10245a', B = '#1d52b8', T = '#18a3ad', R = '#d12c33', W = '#fbfdff';
const tulip = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C-19-8-18-34-9-48-7-36-3-32 0-52 3-32 7-36 9-48 18-34 19-8 0 0z" fill="${R}"/><path d="M0 0C-6-14-5-28 0-40 5-28 6-14 0 0z" fill="#f27a5c"/></g>`;
const leaf = (x, y, a, s = 1, c = T) => `<path d="M0 0C-16-10-18-34 0-56 18-34 16-10 0 0z" fill="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"/>`;
const rose = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length: 8}, (_, i) => `<path d="M0 0C-13-10-13-26 0-34 13-26 13-10 0 0z" fill="${i % 2 ? T : B}" transform="rotate(${i * 45})"/>`).join('')}<circle r="10" fill="${W}"/><circle r="6" fill="${R}"/></g>`;
const tile = `<path d="M0 0h200v200H0z" fill="${W}"/>${rose(100, 100, 1.150)}${[0, 90, 180, 270].map(a => `<g transform="rotate(${a} 100 100)">${tulip(100, 48, 0, .74)}${leaf(100, 100, 45, .001)}<path d="M66 66Q40 60 24 24" fill="none" stroke="${B}" stroke-width="4"/>${leaf(58, 58, -78, .62)}${leaf(58, 58, -12, .62)}${tulip(34, 34, -45, .5)}</g>`).join('')}${[[0, 0], [200, 0], [0, 200], [200, 200]].map(([x, y]) => rose(x, y, .62)).join('')}`;
const nazar = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" style="fill:${B}"/><circle r="${r * .66}" style="fill:#fff"/><circle r="${r * .46}" style="fill:#5cc6ea"/><circle r="${r * .22}" style="fill:${N}"/><path d="M${-r * .6}-${r * .52}q${r * .3}-${r * .34} ${r * .7}-${r * .34}" style="fill:none;stroke:#fff;stroke-opacity:.7;stroke-width:${r * .1}" stroke-linecap="round"/></g>`;

export const site = {
  slug: 'sems-turkish-cafe', name: 'Sems Turkish Cafe', cuisine: 'Turkish street food', type: 'Food truck', area: 'Easton Park',
  tag: 'Kumru, shawarma and strong coffee out by Easton Park.',
  about: 'We’re a family-owned truck at The Tree House Park, and we cook Turkish street food. Come for the kumru, a sandwich with sausage, soujouk, salami and melted cheddar. Or sit down to a full Turkish breakfast, with menemen, olives, white cheese, honey and yes, French fries. Dogs are welcome. We cater, and we deliver around Easton Park.',
  address: [['', '7701 Colton-Bluff Springs Rd, Austin, TX 78744']],
  phone: [['', '(253) 273-2747']],
  hours: ['Fri: 5:30 – 8:30 PM', 'Sat: 10 AM – 5:30 PM', 'Sun: 10 AM – 6 PM'],
  note: 'We’re out some weekdays, too. Call before you drive over.',
  order: ['https://www.ubereats.com/store/sems-cafe-halal/rILz8wGJQ4m4XVuti6IuoQ', 'Order on Uber Eats'],
  menu: [
    ['Breakfast', [
      ['Turkish Breakfast', 'Menemen, our own pastry, French fries, white cheese, olives, tomatoes, cucumber, butter, honey and bread', 15, '@smspread']]],
    ['Sandwiches and wraps', [
      ['Kumru Sandwich', 'Sausage, soujouk, salami, cheddar, tomatoes, ketchup and mayo, with a pickle', 12.5, '@smkumr'],
      ['Turkish Mixed Toast', '', 13.5, '@smmt'],
      ['Triple Cheese Toast', '', 10, '@smtc'],
      ['Beef Shawarma Wrap', '', 13.5, '@smbw'],
      ['Chicken Shawarma Wrap', '', 13.5, '@smcw']]],
    ['Sweets and drinks', [
      ['Baklava', 'Two slices', 3, '@smbkl'],
      ['Turkish Coffee', '', 3.5, '@smcof1'],
      ['Double Turkish Coffee', 'You’ll be up a while', 6.5, '@smcof2'],
      ['Turkish Tea', '', 2.5, '@smte'],
      ['Mexican Coke', '', 3.75, '@oysoda']]]]
};
export const layout = {
  pal: ['#dcf1f3', N, '#c1242c', '#ffffff', '#153f9b', W, '#f4c552', N], font: 'Lemonada|Lato', weight: 700,
  head: 'mid', band: 'none', menu: 'arched', about: 'split', visit: 'ticket', form: 'cater', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  h1: ['Sems', 'Turkish Cafe'], shots: [['@smhero', 'Two cups of Turkish coffee in patterned cups']], card: '@smspread', pics: [['@smtil', 'A tiled wall with a small arched window']],
  feature: 'fortune', title: ['Drink up, then flip it'], lead: ['The coffee’s good. What it leaves behind is better. Every shape in the cup means something.'], link: ['Read your cup']
};
export const drawing = {
  scene: `<svg class="tiles" aria-hidden="true" width="100%" height="100%"><defs><pattern id="iznik" width="200" height="200" patternUnits="userSpaceOnUse">${tile}</pattern></defs><rect width="100%" height="100%" fill="url(#iznik)"/></svg>`,
  art: `<i class="arch"></i><i class="arch in"></i><svg class="eye e1" viewBox="-40 -230 80 280" aria-hidden="true"><path d="M0-230V0" stroke="${N}" stroke-width="3"/>${nazar(0, 0, 38)}<circle cy="-62" r="9" fill="${T}"/><circle cy="-84" r="6" fill="${R}"/></svg><svg class="eye e2" viewBox="-40 -230 80 280" aria-hidden="true"><path d="M0-230V0" stroke="${N}" stroke-width="3"/>${nazar(0, 0, 30)}<circle cy="-50" r="7" fill="${R}"/><circle cy="-68" r="5" fill="${T}"/></svg>`,
  seal: nazar(100, 100, 40),
  edge: ['up', 100, 92, `<path d="M0 60C0 34 34 40 50 6 66 40 100 34 100 60V92H0z" fill="#153f9b"/><path d="M8 92V64C10 46 38 46 50 24 62 46 90 46 92 64V92" fill="none" stroke="${W}" stroke-width="3"/>${tulip(50, 86, 0, .72)}${leaf(50, 88, -48, .5)}${leaf(50, 88, 48, .5)}`]
};
