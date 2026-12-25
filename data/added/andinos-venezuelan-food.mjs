// Andino's: sunrise over the Andes, with a plate of pabellón for a sun.
const leaf = (n, len, w, from, to) => Array.from({length: n}, (_, i) => `<ellipse cy="${-len / 2}" rx="${w}" ry="${len / 2}" transform="rotate(${from + (to - from) * i / (n - 1)})"/>`).join('');
// A frailejón, the woolly flower that grows on Venezuela's high mountains
const frailejon = (x, h, s) => `<g transform="translate(${x} ${100 - h}) scale(${s})"><path d="M-8 0h16v${(h / s + 4).toFixed(0)}h-16z"/>${leaf(13, 40, 5.5, -104, 104)}<g stroke="var(--b)" stroke-width="3" fill="none"><path d="M-6-20q-8-22-20-32M0-24V-58M6-20q8-22 20-32"/></g><g fill="var(--c)"><circle cx="-26" cy="-52" r="7"/><circle cy="-60" r="8"/><circle cx="26" cy="-52" r="7"/></g></g>`;

export const site = {
  slug: 'andinos-venezuelan-food', name: 'Andino’s Venezuelan Food', cuisine: 'Venezuelan', type: 'Food truck', area: 'South Austin',
  tag: 'Arepas, empanadas and cachapas on Menchaca Road.',
  about: 'A little Venezuelan food truck with picnic tables alongside. Come for empanadas, stuffed arepas, sweet corn cachapas and pabellón criollo, and try all the sauces.',
  es: {tag: 'Arepas, empanadas y cachapas en Menchaca Road.', about: 'Un pequeño food truck venezolano con mesas de picnic al lado. Ven por empanadas, arepas rellenas, cachapas y pabellón criollo, y prueba todas las salsas.'},
  address: [['', '5212 Menchaca Rd, Austin, TX']],
  phone: [['', '(737) 742-1269']],
  order: ['https://www.doordash.com/store/andino%E2%80%99s-venezuelan-food-austin-39363115/', 'Order on DoorDash', 'Pedir por DoorDash'],
  menu: [
    ['Empanadas', [
      ['Shredded beef and cheese', '', 4.5, '@anemp1', {es: ['Carne mechada con queso', '']}],
      ['Shredded chicken and cheese', '', 4.5, '@anemp2', {es: ['Pollo mechado con queso', '']}],
      ['Black beans and cheese', '', 4.5, '@anemp3', {es: ['Caraotas con queso', '']}],
      ['White cheese', '', 4.5, '@anemp4', {es: ['Queso blanco', '']}],
      ['Ham and cheese', '', 4.5, '@anemp5', {es: ['Jamón y queso', '']}],
      ['Ground beef', '', 4.5, '@anemp6', {es: ['Carne molida', '']}],
      ['Pastelitos', 'Beef, chicken, rice and beef, or cheese. Yuca costs a little more.', [['Each', 3.2], ['Yuca', 4.5]], '@anpast', {es: ['Pastelitos', 'Carne, pollo, arroz con carne o queso. El de yuca cuesta un poco más.']}]]],
    ['Arepas', [
      ['La Reina', 'Shredded beef or chicken with cheese', 8.5, '@anreina', {es: ['La Reina', 'Carne o pollo mechado con queso']}],
      ['Pabellón arepa', '', 8.5, '@anpabar', {es: ['Arepa de pabellón', '']}],
      ['Shredded beef or chicken', '', 8.5, '@anshred', {es: ['Carne o pollo mechado', '']}],
      ['Scrambled eggs', '', 8.5, '@anegg', {es: ['Huevos revueltos', '']}],
      ['Cheese', '', 8.5, '@ancheese', {es: ['Queso', '']}],
      ['Arepitas', 'Six small arepas', [['Cheese and nata', 5.5], ['With fried pork', 8.5], ['Beef and black beans', 9.5]], '@anarepitas', {es: ['Arepitas', 'Seis arepas pequeñas']}]]],
    ['Cachapas and plates', [
      ['Cachapa with cheese and nata', 'Sweet corn pancake', 14.5, '@ancach', {es: ['Cachapa con queso y nata', 'Panqueca de maíz dulce']}],
      ['Cachapa with meat', 'Shredded chicken, shredded beef or fried pork, with cheese and nata', 15.5, '@ancach2', {es: ['Cachapa con carne', 'Pollo mechado, carne mechada o cochino frito, con queso y nata']}],
      ['Pabellón criollo', 'Shredded beef, black beans, rice, sweet plantains, a fried egg and a sweet corn pancake', 15.5, '@anpab', {es: ['Pabellón criollo', 'Carne mechada, caraotas negras, arroz, tajadas, huevo frito y cachapa']}],
      ['Tequeños', 'Breaded cheese sticks with green sauce', 8.5, '@anteq', {es: ['Tequeños', 'Con salsa verde']}]]],
    ['Drinks', [
      ['Papelón with lime', '', 4.5, '@anpape', {es: ['Papelón con limón', '']}],
      ['Natural juices', '', 4.5, '@anjuice', {es: ['Jugos naturales', '']}],
      ['Malta and sodas', 'Malta, Frescolita, Coke, Mexican Coke or Sprite', 3.5, '@ansoda', {es: ['Malta y refrescos', 'Malta, Frescolita, Coca-Cola, Coca-Cola mexicana o Sprite']}]]]]
};
export const layout = {
  pal: ['#d3c4ff', '#23104f', '#d5281f', '#ffffff', '#23104f', '#ffeccb', '#ffcb2e', '#23104f'], font: 'Lilita One|Varela Round',
  head: 'dock', band: 'none', menu: 'rails', about: 'wide', visit: 'postcard', form: 'basic', foot: 'name', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  h1: ['Andino’s', 'Venezuelan Food'], card: '@anpab',
  shots: [['@anplate', 'A plate of pabellón criollo with rice, black beans, beef and plantains']], pics: [['@anpabar', 'A stuffed arepa'], ['@anemp1', 'An empanada with a bite taken out'], ['@anarepitas', 'Arepas on the griddle']],
  feature: 'arepa', title: ['Stuff your arepa', 'Rellena tu arepa'], lead: ['Seven fillings, one price.', 'Siete rellenos, un solo precio.'], link: ['Stuff an arepa', 'Tu arepa']
};
export const drawing = {
  scene: `<svg class="andes" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="far"><path d="M0 300L130 190 210 250 340 110 450 220 560 150 700 280 830 130 930 210 1060 80 1180 220 1290 150 1440 270V520H0z" fill="#a789ee"/><path d="M340 110l-52 56 30 6 22-14 20 20 26-10 26 8zM830 130l-46 54 26 2 22-12 18 18 30-8 16-4zM1060 80l-66 72 34 4 30-20 22 24 32-14 30 14z" fill="#fff6ff"/></g><g class="mid"><path d="M0 380L150 270 280 350 430 230 600 370 760 260 910 360 1080 240 1250 370 1440 280V520H0z" fill="#6d45c9"/><path d="M430 230l-46 37 26 8 20-16 18 18 28-6zM1080 240l-44 31 24 10 22-16 20 18 30-8z" fill="#e9dcff"/></g><path class="near" d="M0 440q180-90 360-30t380-40 360 40 340-50V520H0z" fill="#432093"/></svg>`,
  edge: ['up', 520, 104, `<g fill="var(--b)">${frailejon(70, 54, .8)}${frailejon(196, 30, .56)}${frailejon(330, 62, .92)}${frailejon(452, 36, .62)}<path d="M0 98q65-14 130 0t130 0 130 0 130 0v6H0z"/></g>`]
};
