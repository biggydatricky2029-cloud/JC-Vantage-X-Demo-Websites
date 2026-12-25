// El Grandpa: a linocut of the maguey fields, printed in three inks. The plate is the sun.
const INK = '#173029';
const leaf = (len, w, a, cut) => `<g transform="rotate(${a})"><path d="M0 0C${-w} ${-len * .3} ${-w * .7} ${-len * .75} 0 ${-len}C${w * .7} ${-len * .75} ${w} ${-len * .3} 0 0z" fill="${INK}"/><path d="M${-w * .28} ${-len * .16}Q${-w * .36} ${-len * .5} 0 ${-len * .84}M${w * .3} ${-len * .2}Q${w * .26} ${-len * .5} ${w * .06} ${-len * .74}" fill="none" stroke="${cut}" stroke-width="4" stroke-linecap="round"/></g>`;
const maguey = (x, y, s, cut = '#a9cfae') => `<g transform="translate(${x} ${y}) scale(${s})">${[[-82, 96], [82, 96], [-62, 118], [62, 118], [-43, 138], [43, 138], [-24, 152], [24, 152], [-8, 164], [9, 160]].map(([a, l]) => leaf(l, 23, a, cut)).join('')}</g>`;
const rays = Array.from({length: 44}, (_, i) => `<path d="M300 ${i % 2 ? 6 : 28}l${i % 2 ? 9 : 6} ${i % 2 ? 64 : 42}h-${i % 2 ? 18 : 12}z" fill="${i % 2 ? '#a32d1a' : INK}" transform="rotate(${i * 360 / 44} 300 300)"/>`).join('');
const brick = (x, y, w) => `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="24" rx="3" fill="#a32d1a"/><path d="M${x + 9} ${y + 9}h${w * .4}M${x + w * .5} ${y + 18}h${w * .3}" stroke="#d2603f" stroke-width="3" stroke-linecap="round"/>`;

export const site = {
  slug: 'el-grandpa-mexican-bbq', name: 'El Grandpa Mexican BBQ', cuisine: 'Mexican barbacoa, barbecue', type: 'Food truck', area: 'Menchaca Road',
  tag: 'Whole lambs, maguey leaves, oak coals and twelve hours.',
  about: 'Barbacoa de borrego, the slow way. We wrap whole lambs in maguey leaves and cook them for twelve hours over oak, in two brick pits inside a screened-in trailer. We’re named for the grandfather who taught the family how.',
  es: {tag: 'Borrego entero, pencas de maguey, leña de encino y doce horas.', about: 'Barbacoa de borrego, sin prisa. Envolvemos el borrego entero en pencas de maguey y lo cocemos doce horas con leña de encino, en dos hornos de ladrillo dentro del tráiler. Llevamos el nombre del abuelo que le enseñó a la familia.'},
  story: [['2023', 'The first pit, outside Georgetown.'], ['12 hours', 'That’s how long the lamb cooks. Every time.'], ['2026', 'Texas Monthly’s barbecue editor puts our lamb-sausage taco among the best things he ate all year.']],
  address: [['', '10700 Menchaca Rd, Austin, TX 78748']],
  phone: [['', '(737) 444-9382']],
  note: 'The menu changed with our move to Austin. Call for today’s cuts and prices.',
  menu: [
    ['Tacos', [
      ['Lamb barbacoa', 'The one it’s all about', '', '@egbarb', {es: ['Barbacoa de borrego', 'La especialidad']}],
      ['Arrachera', 'Chopped skirt steak over guacamole on a corn tortilla', '', '@egarr', {es: ['Arrachera', 'Picada sobre guacamole en tortilla de maíz']}],
      ['Lamb-sausage costra', 'New since the move to Austin', '', '@egcostra', {es: ['Costra de longaniza de borrego', 'Nuevo en Austin']}],
      ['Cochinita pibil', '', '', '@egcoch', {es: ['Cochinita pibil', '']}],
      ['Lengua', 'Beef tongue', '', '@eglen', {es: ['Lengua', 'De res']}],
      ['Montalayo', '', '', '@egmont', {es: ['Montalayo', '']}]]],
    ['By the pound', [
      ['Lamb, by the pound', 'Twelve hours in the pit', '', '@eglamb', {es: ['Borrego por libra', 'Doce horas en el horno']}],
      ['Beef cheek and tongue', '', '', '@egcach', {es: ['Cachete y lengua', '']}],
      ['Consomé', 'Barbacoa broth with garbanzos', '', '@egcons', {es: ['Consomé', 'De barbacoa, con garbanzos']}]]],
    ['Also try', [
      ['Barbacoa flauta', '', '', '@egflaut', {es: ['Flauta de barbacoa', '']}],
      ['Quesadilla de tinga', 'Shredded chicken in chipotle sauce', '', '@egques', {es: ['Quesadilla de tinga', 'Pollo deshebrado en chipotle']}],
      ['Breakfast tacos', 'Mornings only', '', '@egbtac', {es: ['Tacos de desayuno', 'Solo por la mañana']}],
      ['Chilaquiles', 'With two eggs and your choice of meat', '', '@egchila', {es: ['Chilaquiles', 'Con dos huevos y la carne que quieras']}]]]]
};
export const layout = {
  pal: ['#a9cfae', '#18261e', '#a32d1a', '#fff3dc', INK, '#fbeed2', '#f6a623', '#18261e'], font: 'Londrina Solid|Alegreya Sans', weight: 900,
  head: 'sign', band: 'none', menu: 'bento', about: 'timeline', visit: 'big', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['El Grandpa', 'Mexican BBQ'], shots: [['@egbarb', 'Lamb barbacoa tacos']], pics: [['@egmag', 'A field of maguey below the mountains'], ['@egfire', 'Coals glowing deep in a fire'], ['@egplant', 'Maguey plants up close']],
  feature: 'pit', title: ['Twelve hours in the pit', 'Doce horas en el horno'], lead: ['Slide through the night.', 'Desliza y pasa la noche.'], link: ['The pit', 'El horno']
};
export const drawing = {
  art: `<svg class="sun" viewBox="0 0 600 600" aria-hidden="true">${rays}<circle cx="300" cy="300" r="212" fill="#f6a623"/><circle cx="300" cy="300" r="203" fill="none" stroke="${INK}" stroke-width="7"/></svg>`,
  scene: `<svg class="field" viewBox="0 0 1440 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 170L170 70 300 130 470 40 640 140 800 80 960 150 1130 50 1290 130 1440 80V330H0z" fill="#a32d1a"/><path d="M190 90l50 60M470 60l-40 90M490 66l60 90M1130 72l-50 90M1150 72l70 90M800 98l-40 60" stroke="#a9cfae" stroke-width="6" stroke-linecap="round"/><path d="M0 214Q360 150 720 206T1440 190V330H0z" fill="#f6a623"/>${Array.from({length: 7}, (_, i) => `<path d="M0 ${232 + i * 13}Q360 ${170 + i * 14} 720 ${224 + i * 13}T1440 ${208 + i * 14}" fill="none" stroke="${INK}" stroke-width="4" opacity=".8"/>`).join('')}${[[90, 316, .9], [300, 304, .72], [520, 322, .98], [742, 306, .74], [950, 320, .94], [1160, 304, .74], [1360, 320, .96]].map(a => maguey(...a, '#ffe2ad')).join('')}</svg>`,
  edge: ['up', 200, 84, `<path d="M0 0h200v84H0z" fill="#e9d3ad"/>${brick(0, 0, 100)}${brick(100, 0, 100)}${brick(-50, 28, 100)}${brick(50, 28, 100)}${brick(150, 28, 100)}${brick(0, 56, 100)}${brick(100, 56, 100)}`]
};
