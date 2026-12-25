// Arandas Tacos & Deli: a grocery-store flyer. Every price sits in a burst, and you take a number at the counter.
const R = '#dd1420', G = '#0a6b37', Y = '#ffdf1b', K = '#14210f';
const burst = (n, a, b, x = 0, y = 0) => `M${Array.from({length: n * 2}, (_, i) => { const q = i % 2 ? b : a, t = i / n * Math.PI; return `${(x + Math.sin(t) * q).toFixed(1)} ${(y - Math.cos(t) * q).toFixed(1)}`; }).join('L')}z`;

export const site = {
  slug: 'arandas-tacos-and-deli', name: 'Arandas Tacos & Deli', cuisine: 'Mexican', type: 'Restaurant', area: 'Menchaca Road',
  tag: 'Tacos from 6:30 in the morning. Every single day.',
  about: 'We’re on Menchaca Road, open from 6:30 in the morning until 10 at night, all seven days. Breakfast tacos, barbacoa, enchiladas and tortas. Build your own breakfast burrito with anywhere from three to six things in it. Migas come in a taco or a burrito, depending on how hungry you woke up.',
  es: {tag: 'Tacos desde las 6:30 de la mañana. Todos los días.', about: 'Estamos en Menchaca Road, abiertos de 6:30 de la mañana a 10 de la noche, los siete días. Tacos de desayuno, barbacoa, enchiladas y tortas. Arma tu burrito de desayuno con tres a seis ingredientes. Las migas van en taco o en burrito, según el hambre con que amaneciste.'},
  address: [['', '11200 Menchaca Rd, Bldg 1, Austin, TX 78748']],
  phone: [['', '(737) 388-5050']],
  hours: ['Daily: 6:30 AM – 10 PM'],
  order: ['https://www.doordash.com/en/store/arandas-tacos-&-deli-%28menchaca-rd%29-austin-31302841/', 'Order on DoorDash', 'Pedir en DoorDash'],
  menu: [
    ['Breakfast', [
      ['Bacon & Egg Taco', '', 3.5, '@btacos', {es: ['Taco de huevo con tocino', '']}],
      ['Chorizo & Egg Taco', '', 3.75, '@pichor', {es: ['Taco de huevo con chorizo', '']}],
      ['Potato & Egg Taco', '', 3.75, '@blbt', {es: ['Taco de huevo con papa', '']}],
      ['Bean & Cheese Taco', '', 3.75, '@arbeanc', {es: ['Taco de frijoles con queso', '']}],
      ['Migas Taco', '', 3.99, '@pimig', {es: ['Taco de migas', '']}],
      ['Migas Burrito', '', 9.99, '@armigb', {es: ['Burrito de migas', '']}],
      ['Breakfast Burrito', 'Pick 3 to 6 ingredients. Some cost extra.', 9.99, '@piburr', {es: ['Burrito de desayuno', 'De 3 a 6 ingredientes. Algunos cuestan más.']}]]],
    ['Tacos and tortas', [
      ['Barbacoa Taco', '', 3.99, '@barbacoa', {es: ['Taco de barbacoa', '']}],
      ['Mini Tacos', 'Five of them', 14.99, '@armin', {es: ['Mini tacos', 'Cinco']}],
      ['Burrito', '', 11.99, '@arbur', {es: ['Burrito', '']}],
      ['Torta', '', 9.99, '@artor', {es: ['Torta', '']}]]],
    ['Plates', [
      ['Enchiladas Rojas', '', 13.99, '@arrojas', {es: ['Enchiladas rojas', '']}],
      ['Enchiladas Verdes', '', 13.99, '@arverd', {es: ['Enchiladas verdes', '']}],
      ['Plato Combinado', '', 15.99, '@arcomb', {es: ['Plato combinado', '']}],
      ['Tex-Mex Plate', '', 16.99, '@artex', {es: ['Plato Tex-Mex', '']}]]],
    ['Sides', [
      ['Chile con Queso', '', 6.99, '@arques', {es: ['Chile con queso', '']}],
      ['Aguas Frescas', '', 4.85, '@aragu', {es: ['Aguas frescas', '']}]]]]
};
export const layout = {
  pal: ['#ffffff', K, R, '#ffffff', G, '#ffffff', Y, K], font: 'Knewave|Barlow Semi Condensed',
  head: 'blocks', band: 'run', menu: 'flyer', about: 'statement', visit: 'ticket', form: 'cater', foot: 'crop', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  h1: ['Arandas', 'Tacos & Deli'], shots: [['@arhero', 'A plate of tacos'], ['@artor', 'A torta cut in half']], card: '@arhero', pics: [['@aragu', 'Aguas frescas in dispensers']],
  feature: 'number', title: ['Take a number', 'Tome su número'], lead: ['Pull the ticket and wait for the sign. It moves fast.', 'Jale el boleto y espere su turno. Va rápido.'], link: ['Take a number', 'Tome su número']
};
export const drawing = {
  art: `<svg class="sun1" viewBox="-300 -300 600 600" aria-hidden="true"><path d="${burst(26, 292, 246)}" fill="${Y}"/><path d="${burst(26, 262, 222)}" fill="${R}"/></svg><p class="px p1" aria-hidden="true"><span>Barbacoa taco</span><b>$3.99</b></p><p class="px p2" aria-hidden="true"><span>Torta</span><b>$9.99</b></p><i class="cut" aria-hidden="true"></i>`,
  edge: ['up', 200, 46, `<path d="M0 0h200v46H0z" fill="${G}"/>${[[R, 0, 9], ['#ff8a1c', 9, 5], [Y, 14, 6], ['#fff', 20, 3], ['#12a0a8', 23, 7], ['#5b2a9a', 30, 5], ['#f0418c', 35, 6]].map(([c, y, h]) => `<path d="M0 ${y}h200v${h}H0z" fill="${c}"/>`).join('')}${Array.from({length: 10}, (_, i) => `<path d="M${i * 20 + 10} 14l7 9-7 9-7-9z" fill="#fff" fill-opacity=".9"/>`).join('')}`]
};
