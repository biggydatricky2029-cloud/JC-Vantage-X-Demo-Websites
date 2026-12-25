// Matt's Mobile Car Detailing: a city map, a pin, and a van that finds its way to you.
const K = '#14273d', R = '#e0312a', Y = '#ffd43b';
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="26" fill="#5cab5a"/><circle cx="-8" cy="-8" r="13" fill="#7cc474"/></g>`;
const house = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-38-26h76v52h-76z" fill="${c}"/><path d="M-38 0h76M-20-26v52M20-26v52" stroke="#0002" stroke-width="5"/><path d="M-38-26h76v52h-76z" fill="none" stroke="#fff" stroke-width="5"/></g>`;
const van = `<g><rect x="-64" y="-32" width="128" height="64" rx="15" fill="${R}"/><rect x="26" y="-25" width="26" height="50" rx="8" fill="#bfe6ff"/><rect x="-58" y="-26" width="74" height="52" rx="8" fill="#fff"/><path d="M-46-10q9-12 18 0 9-12 18 0t18 0M-46 10q9-12 18 0 9-12 18 0t18 0" fill="none" stroke="#2f9be0" stroke-width="6" stroke-linecap="round"/><rect x="58" y="-26" width="9" height="14" rx="4" fill="${Y}"/><rect x="58" y="12" width="9" height="14" rx="4" fill="${Y}"/></g>`;

export const site = {
  slug: 'matts-mobile-car-detailing', name: 'Matt’s Mobile Car Detailing', cuisine: 'Car washing and detailing at your place', type: 'Mobile car detailing', area: 'North Austin', service: true,
  tag: 'We bring the car wash to your driveway. Or your office.',
  about: 'You stay put and we come to you, at home or at work. We wash by hand, or touchless if you’d rather. We clean the inside, clean up the engine, and put protection on the paint. You can book any day of the week, from 8 in the morning until 10 at night, so before work and after dinner both count.',
  phone: [['', '(815) 674-8116']],
  hours: ['Daily: 8 AM – 10 PM'],
  menu: [
    ['Outside', [
      ['Hand wash', 'The careful way', '', '@mthand'],
      ['Touchless wash', 'Nothing rubs the paint', '', '@mttouch'],
      ['Car wash', '', '', '@mtsign'],
      ['Paint protection', '', '', '@mtpaint']]],
    ['Inside and under', [
      ['Interior detailing', 'Yes, the fries too', '', '@mtinter'],
      ['Engine cleaning', '', '', '@mtengine'],
      ['Full detail', 'Inside and out', '', '@mtdetail']]]]
};
export const layout = {
  pal: ['#cfe8c4', K, '#c9251e', '#ffffff', K, '#eef7ff', Y, K], font: 'Kanit|Kanit', weight: 800,
  head: 'pill', band: 'run', menu: 'spotlight', about: 'split', visit: 'big', form: 'quote', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Matt’s Mobile', 'Car Detailing'], shots: [['@mtwheel', 'A clean wheel on a bright blue car']], card: '@mtdetail', pics: [['@mtabout', 'Sports cars parked in a row']],
  feature: 'route', title: ['Where’s the car?'], lead: ['Tap anywhere on the map. We’ll drive over.'], link: ['Drop a pin']
};
export const drawing = {
  scene: `<svg class="mapbg" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M1080-20q-40 180 60 260t60 260 200 380h80V-20z" fill="#8fd0f7"/><g fill="none" stroke="#fff" stroke-linecap="round"><path d="M-20 720H760q90 0 90-90V-20M-20 200H850M300-20V880M-20 460H300M850 420H1500M560 200V720" stroke-width="54"/></g><g fill="none" stroke="${Y}" stroke-width="4" stroke-dasharray="22 20"><path d="M-20 720H760q90 0 90-90V-20M-20 200H850M300-20V880M-20 460H300M850 420H1500M560 200V720"/></g>${[[90, 90], [200, 100], [440, 90], [690, 80], [110, 330], [430, 330], [100, 600], [430, 600], [700, 330], [690, 590], [980, 560], [960, 740], [980, 250], [960, 90], [150, 810], [460, 810], [660, 820]].map(([x, y], i) => i % 3 === 1 ? tree(x, y) + tree(x + 46, y + 26, .7) : house(x, y, ['#f3a87c', '#d9826b', '#8fb8d9', '#f0c36a'][i % 4])).join('')}<g class="vanm">${van}</g></svg>`,
  art: `<svg class="pinp" viewBox="0 0 500 660" aria-hidden="true"><ellipse cx="250" cy="632" rx="96" ry="22" fill="#14273d40"/><path d="M250 630C200 520 22 420 22 246 22 118 124 20 250 20s228 98 228 226c0 174-178 274-228 384z" fill="${R}"/><circle cx="250" cy="246" r="186" fill="#fff"/></svg>`,
  edge: ['up', 160, 40, `<path d="M0 0h160v40H0z" fill="#3a4654"/><path d="M10 17h70" stroke="${Y}" stroke-width="7"/><path d="M0 3h160" stroke="#fff" stroke-width="4"/>`]
};
