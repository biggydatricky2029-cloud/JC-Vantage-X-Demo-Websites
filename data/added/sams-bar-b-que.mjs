// Sam's Bar-B-Que: a roadside sign with chasing bulbs, snapshots on a line, and a slot machine for the undecided.
const house = (x, w, h, lit) => `<path d="M${x} 110V${110 - h}l${w / 2}-20 ${w / 2} 20v${h}z" fill="var(--b)"/><path d="M${x + w * .18} ${110 - h + 14}h${w * .2}v16h-${w * .2}zM${x + w * .6} ${110 - h + 14}h${w * .2}v16h-${w * .2}z" fill="${lit ? '#ffcf5c' : '#3b3933'}"/>`;
const atom = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M0-34v68M-34 0h68M-22-22l44 44M22-22l-44 44"/><g fill="${c}" stroke="none"><circle cy="-40" r="6"/><circle cy="40" r="6"/><circle cx="40" r="6"/><circle cx="-40" r="6"/></g></g>`;

export const site = {
  slug: 'sams-bar-b-que', name: 'Sam’s Bar-B-Que', cuisine: 'Barbecue', type: 'Restaurant', area: 'East Austin',
  tag: 'Brisket, ribs and mutton on East 12th. Open until 10, Wednesday to Saturday.',
  about: 'The lineup hasn’t changed in decades: brisket, ribs, mutton, chicken and sausage, with sides to match. Come late. We’re still here.',
  story: [['1957', 'The year Sam’s opened, by most accounts.'], ['1970s', 'A new family takes over the pit, and never lets go.'], ['Today', 'Same meats as ever. Yes, that includes mutton.']],
  address: [['', '2000 E 12th St, Austin, TX 78702']],
  phone: [['', '(512) 478-0378']],
  hours: ['Wed–Sat: 10 AM – 10 PM', 'Sun–Mon: 10 AM – 8 PM', 'Tue: Closed'],
  note: 'Call for today’s prices.',
  menu: [
    ['Meats', [
      ['Brisket', 'By the pound', '', '@sabrisket'],
      ['Ribs', 'By the pound', '', '@saribs'],
      ['Mutton', 'By the pound', '', '@samutton'],
      ['Sausage', 'By the pound', '', '@sasausage'],
      ['Chicken', 'Half or quarter', '', '@sahalf']]],
    ['Plates', [
      ['Sam’s Special', 'Any two meats and two sides', '', '@saspecial'],
      ['BBQ sandwich', '', '', '@sasand']]],
    ['Sides and drinks', [
      ['Macaroni and cheese', '', '', '@samac'],
      ['Baked beans', '', '', '@sabeans'],
      ['Green beans', '', '', '@sagreen'],
      ['Potato salad', '', '', '@sapot'],
      ['Lemonade', 'Sodas and water too', '', '@salemon']]]]
};
export const layout = {
  pal: ['#93dcc8', '#1b1a17', '#ad1b17', '#fff4dc', '#1b1a17', '#fff1cf', '#ffcf5c', '#1b1a17'], font: 'Shrikhand|Archivo Narrow',
  head: 'sign', band: 'facts', menu: 'polaroid', about: 'timeline', visit: 'split', form: 'basic', foot: 'row', flow: ['about', 'menu', 'try', 'visit'],
  h1: ['Sam’s', 'Bar-B-Que'],
  shots: [['@sahero', 'Racks of ribs with a dark smoked bark']], pics: [['@sarack', 'A rack of ribs on the grill'], ['@sapit', 'A barrel smoker'], ['@saatx', 'The Austin skyline in black and white']],
  feature: 'slots', title: ['Can’t decide?'], lead: ['Spin for two meats and two sides.'], link: ['Spin']
};
export const drawing = {
  scene: `<svg class="atoms" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${atom(90, 120, .9, '#ad1b17')}${atom(610, 90, .6, '#ffcf5c')}${atom(1390, 150, 1, '#ffcf5c')}${atom(560, 620, .8, '#ad1b17')}${atom(60, 560, .6, '#ffcf5c')}${atom(1330, 640, .7, '#ad1b17')}</svg>`,
  art: `<svg class="sign" viewBox="0 0 620 640" aria-hidden="true"><path d="M150 520h34v120h-34zM436 520h34v120h-34z" fill="#4c4a42"/><path d="M24 196L310 34 596 196V506q0 32-32 32H56q-32 0-32-32z" fill="#7b110e"/><path d="M36 203L310 48 584 203V504q0 22-22 22H58q-22 0-22-22z" fill="#ad1b17"/><text x="310" y="180" text-anchor="middle" font-size="46" class="neon">Yes, mutton!</text><path class="dim" d="M44 208L310 58 576 208V500q0 18-18 18H62q-18 0-18-18z"/><path class="lit" d="M44 208L310 58 576 208V500q0 18-18 18H62q-18 0-18-18z"/></svg>`,
  edge: ['up', 620, 112, `${house(8, 92, 48, 1)}${house(112, 70, 40, 0)}<path d="M200 110V34h34v76z" fill="var(--b)"/><path d="M194 28h46v10h-46z" fill="var(--b)"/><g class="puff" fill="#fff" opacity=".8"><circle cx="222" cy="16" r="9"/><circle cx="236" cy="6" r="7"/></g>${house(238, 130, 56, 1)}${house(388, 80, 44, 0)}<path d="M492 110V14h7v96zM474 26h43v5h-43z" fill="var(--b)"/>${house(520, 88, 50, 1)}<path d="M0 104h620v8H0z" fill="var(--b)"/>`]
};
