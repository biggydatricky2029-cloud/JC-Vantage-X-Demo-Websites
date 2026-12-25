// Megenagna Mart & Cafe: white cotton with a woven border, and a black clay coffee pot.
const C = {r: '#a81c2b', g: '#e2a11a', v: '#0b7a4b', k: '#2a1410'};
const M = ['k.....rrr.....k', '.k...rgggr...k.', '..k.rgvvvgr.k..', '...rgvrrrvgr...', '..rgvrkkkrvgr..', '.rgvrkgggkrvgr.', 'rgvrkgrrrgkrvgr', 'rgvrkgrkrgkrvgr'];
const rows = [...M, ...M.slice(0, 7).reverse()];
// The woven medallion, drawn as short runs of thread
export const weave = (s, x0 = 0, y0 = 0) => Object.keys(C).map(c => `<path fill="${C[c]}" d="${rows.map((r, y) => [...r.matchAll(new RegExp(c + '+', 'g'))].map(m => `M${x0 + m.index * s} ${y0 + y * s}h${m[0].length * s}v${s}h-${m[0].length * s}z`).join('')).join('')}"/>`).join('');
const pot = `<path d="M120 178C40 150 20 260 96 290" fill="none" stroke="#1b100d" stroke-width="22" stroke-linecap="round"/><path d="M268 290C310 268 322 226 352 190l22 14c-20 50-30 96-70 134z" fill="#1b100d"/><path d="M150 96h70l10 150c62 22 96 66 96 120 0 74-62 116-141 116S44 440 44 366c0-54 34-98 96-120z" fill="#1b100d"/><path d="M160 116l-8 140c-50 18-82 58-84 106" fill="none" stroke="#5b3d33" stroke-width="7" stroke-linecap="round"/><path d="M58 330q127 34 256 0M50 372q135 36 270 0" stroke="#5b3d33" stroke-width="4" fill="none" stroke-dasharray="10 8"/><path d="M140 98q45-62 90 0z" fill="#e2a11a"/><path d="M150 88q35-32 70 0" fill="none" stroke="#a86f08" stroke-width="5"/><circle cx="185" cy="58" r="11" fill="#e2a11a"/>`;
const cup = (x, c) => `<g transform="translate(${x} 470)"><path d="M0 0h78q-2 58-24 64H24Q2 58 0 0z" fill="#fff"/><path d="M3 18h72l-2 12H5z" fill="${c}"/><ellipse cx="39" cy="1" rx="38" ry="9" fill="#fff"/><ellipse cx="39" cy="2" rx="31" ry="6" fill="#3b1c10"/></g>`;

export const site = {
  slug: 'megenagna-mart-and-cafe', name: 'Megenagna Mart & Cafe', cuisine: 'Ethiopian', type: 'Cafe and grocery', area: 'Wells Branch',
  tag: 'Injera, stews and strong coffee, at the back of a grocery store.',
  about: 'Half of us is a grocery, with spices, coffee and ceramics on the shelves. The other half is a cafe, with a few tables in the back. Get the veggie combo if you’d like a bit of everything, or doro wot if you came hungry. Then stay for coffee.',
  address: [['', '2013 Wells Branch Pkwy #109, Austin, TX 78728']],
  phone: [['', '(512) 291-7281']],
  hours: ['Daily: 9 AM – 9 PM'],
  order: ['https://www.ubereats.com/store/megenagna-mart-&-cafe/P7UEbc30ROSzD0gg6Biwsw', 'Order on Uber Eats'],
  menu: [
    ['Breakfast', [
      ['Chechebsa Special', 'Torn flatbread with spiced butter', 17.99, '@mgchech'],
      ['Foul', 'Stewed fava beans', 15.99, '@mgfoul'],
      ['Foul Special', '', 17.99, '@mgfouls'],
      ['Injera Firfir', 'Torn injera soaked in berbere sauce', 16.99, '@mgfirfir'],
      ['Quanta Firfir', 'Firfir with dried beef', 19.99, '@sequanta'],
      ['Scrambled Eggs', '', 16.99, '@mgeggs'],
      ['Scrambled Eggs with Meat', '', 17.99, '@mgeggm']]],
    ['Vegan and Vegetarian', [
      ['Veggie Combo', 'A bit of everything on injera', 19.99, '@mgcombo'],
      ['Lentil Wot', 'Red lentils in berbere', 17.99, '@mglent'],
      ['Split Peas', '', 17.99, '@mgpeas'],
      ['Collard Greens', '', 17.99, '@mggreens'],
      ['Salsa Firfir', 'A fasting dish of torn injera', 18.99, '@seinj'],
      ['Salad', '', 16.99, '@ddsal']]],
    ['Meat', [
      ['Doro Wot', 'Slow chicken stew with an egg', 22.99, '@mgdoro'],
      ['Kitfo Special', 'Minced raw beef, seasoned', 21.99, '@sekitfo'],
      ['Kitfo', 'The regular one', 19.99, '@mgtray'],
      ['Awaze Tibs', 'Beef with chili paste', 19.99, '@setibs'],
      ['Gaslight Tibs', '', 18.99, '@hhbeef'],
      ['Minchet Abish', 'Beef stew', 18.99, '@mgminchet'],
      ['Gored Gored', 'Cubed beef. Raw, medium or well done.', 18.99, '@segored'],
      ['Alecha', 'A milder stew', 15.99, '@seteg'],
      ['Pasta Bolognese', '', 17.99, '@mgpasta']]],
    ['Coffee', [
      ['Coffee', '', 4.95, '@mgcoffee'],
      ['Espresso', '', 4.95, '@mgesp'],
      ['Macchiato', '', 5.04, '@mgmacc'],
      ['Latte', '', 5.95, '@mglatte']]]]
};
export const layout = {
  pal: ['#fbf5e9', '#2a1410', C.r, '#ffffff', '#2a1410', '#fbf5e9', C.g, '#2a1410'], font: 'Grenze Gotisch|Proza Libre', weight: 800,
  head: 'mid', band: 'none', menu: 'sticky', about: 'overlap', visit: 'postcard', form: 'basic', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Megenagna', 'Mart & Cafe'], shots: [['@mgcombo', 'A platter of Ethiopian vegetables on injera']], pics: [['@mgspice', 'Baskets of spices and coffee']],
  feature: 'jebena', title: ['Roast it, then pour it'], lead: ['Keep the beans moving. When they’re brown, take them off and fill the cups.'], link: ['Roast coffee']
};
export const drawing = {
  scene: `<svg class="cloth" aria-hidden="true"><defs><pattern id="til" width="135" height="135" patternUnits="userSpaceOnUse">${weave(9)}</pattern></defs><rect width="100%" height="100%" fill="url(#til)"/></svg>`,
  art: `<svg class="jeb" viewBox="0 0 560 560" aria-hidden="true"><g class="steam" stroke="#a79b92" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"><path d="M430 440q-20-34 0-66t0-66"/><path d="M500 440q-20-34 0-66t0-66" style="animation-delay:-1.200s"/></g>${pot}${cup(392, C.r)}${cup(476, C.v)}</svg>`,
  seal: `<g style="fill:#fbf5e9" transform="translate(66 60) scale(.18)"><path d="M150 96h70l10 150c62 22 96 66 96 120 0 74-62 116-141 116S44 440 44 366c0-54 34-98 96-120zM268 290C310 268 322 226 352 190l22 14c-20 50-30 96-70 134zM140 88q45-62 90 0z"/></g>`,
  edge: ['up', 90, 98, `<path d="M0 0h90v98H0z" fill="#fbf5e9"/><path d="M0 0h90v3H0zM0 95h90v3H0z" fill="${C.r}"/>${weave(6, 0, 4)}`]
};
