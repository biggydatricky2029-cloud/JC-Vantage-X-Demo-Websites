// Limey Bikes: racing green, lime green, and a motorcycle with lime slices for wheels.
const G = '#0c3a2a', L = '#c9f03c', C = '#f7f3df', K = '#07211a';
export const lime = (x, y, r) => `<g class="lm" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#101614"/><circle cx="${x}" cy="${y}" r="${r * .84}" fill="#5f9e1f"/><circle cx="${x}" cy="${y}" r="${r * .77}" fill="#f4fbd2"/>${Array.from({length: 9}, (_, i) => `<path d="M${x} ${y - r * .1}L${x - r * .22} ${y - r * .62}Q${x} ${y - r * .8} ${x + r * .22} ${y - r * .62}z" fill="#bfe83a" stroke="#dff58c" stroke-width="${r * .03}" stroke-linejoin="round" transform="rotate(${i * 40} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * .09}" fill="#101614"/></g>`;
const bike = `${lime(150, 330, 112)}${lime(570, 330, 112)}<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M150 330L300 322 352 232 560 326" stroke="#22302b" stroke-width="13"/><path d="M570 330L474 122" stroke="#c4ced2" stroke-width="15"/><path d="M150 330L232 210" stroke="#22302b" stroke-width="11"/><path d="M352 232L250 214" stroke="#22302b" stroke-width="13"/><path d="M340 388Q250 404 74 392" stroke="#c4ced2" stroke-width="22"/><path d="M362 330Q390 392 330 392" stroke="#c4ced2" stroke-width="17"/></g><path d="M292 250h132l16 76-34 40H312l-34-44z" fill="#c4ced2"/><path d="M300 264h118M298 280h124M296 296h130" stroke="#6f7f86" stroke-width="5"/><circle cx="352" cy="340" r="27" fill="#eef3f4" stroke="#6f7f86" stroke-width="5"/><path d="M262 208Q276 156 352 150h72q48 2 52 28l-10 26q-66 34-204 4z" fill="${L}"/><path d="M286 190Q344 210 462 190" fill="none" stroke="${G}" stroke-width="7"/><circle cx="380" cy="178" r="22" fill="${C}"/><text x="380" y="188" text-anchor="middle" style="font:400 28px var(--head);fill:${G}">L</text><path d="M104 214Q96 168 144 166 170 196 262 200L250 224Q168 228 104 214z" fill="#131a18"/><path d="M462 128Q452 96 416 92" fill="none" stroke="#c4ced2" stroke-width="12" stroke-linecap="round"/><path d="M414 92h-26" stroke="#131a18" stroke-width="16" stroke-linecap="round"/><circle cx="512" cy="152" r="33" fill="#c4ced2"/><path d="M524 122a33 33 0 0 1 0 60z" fill="#fff6c4"/>`;

export const site = {
  slug: 'limey-bikes', name: 'Limey Bikes', cuisine: 'Vintage motorcycle repair and builds', type: 'Motorcycle shop', area: 'Dungan Lane', service: true,
  tag: 'Old motorcycles, fixed and rebuilt. The older the better.',
  about: 'We set up shop in 2010 to look after old motorcycles, Japanese and British. Hondas, Suzukis, Kawasakis, Yamahas. We rebuild carburetors, chase electrical gremlins and put tired engines back together. We’ll restore yours to how it left the factory, or turn it into a cafe racer, a bobber or a street tracker. The Daily Texan wrote about us in 2014. Back then the rule was nothing after 1980.',
  address: [['', '1706 Dungan Ln, Unit C104, Austin, TX 78754']],
  phone: [['', '(512) 909-1542']],
  hours: ['Tue–Sat: 11 AM – 7 PM'],
  social: 'https://www.facebook.com/p/Limey-Bikes-Vintage-Motorcycles-100063693795416/',
  menu: [
    ['Repair', [
      ['Vintage Japanese bikes', 'Honda, Suzuki, Kawasaki, Yamaha', '', '@lbj'],
      ['Vintage British bikes', '', '', '@lbb'],
      ['Regular maintenance', '', '', '@lbm'],
      ['Carburetor rebuilds', '', '', '@lbc'],
      ['Electrical work', 'Yes, we’ll find it', '', '@lbe'],
      ['Engine building', '', '', '@lbg'],
      ['Modern bikes', 'Service and tires, Japanese and British', '', '@lbmo']]],
    ['Builds', [
      ['Full restorations', '', '', '@lbres'],
      ['Cafe racers', '', '', '@lbcr'],
      ['Bobbers', '', '', '@lbbo'],
      ['Street trackers', '', '', '@lbst'],
      ['Chassis upgrades', '', '', '@lbch']]]]
};
export const layout = {
  pal: [G, C, L, K, C, G, L, K], font: 'Yesteryear|Barlow',
  head: 'mid', band: 'none', menu: 'bento', about: 'collage', visit: 'ticket', form: 'quote', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Limey', 'Bikes'], shots: [['@lbhero', 'An orange racing motorcycle with the number 2']], card: '@lbhero', pics: [['@lbhero', 'An orange racing motorcycle with the number 2'], ['@lbold', 'An old motorcycle leaning in a shed'], ['@lbcr', 'A red cafe racer']],
  feature: 'build', title: ['What are we building?'], lead: ['Pick a style and a color, then twist the throttle.'], link: ['Build one']
};
export const drawing = {
  scene: `<i class="stripe" aria-hidden="true"></i>`,
  art: `<svg class="bk" viewBox="20 60 680 400" aria-hidden="true">${bike}</svg>`,
  edge: ['up', 80, 40, `<path d="M0 0h20v20H0zM40 0h20v20H40zM20 20h20v20H20zM60 20h20v20H60z" fill="${C}"/><path d="M20 0h20v20H20zM60 0h20v20H60zM0 20h20v20H0zM40 20h20v20H40z" fill="${K}"/>`]
};
