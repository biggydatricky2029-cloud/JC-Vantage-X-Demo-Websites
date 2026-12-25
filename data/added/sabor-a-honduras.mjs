// Sabor a Honduras: a scarlet macaw, the national bird, with its feathers fanned out around the photos.
const R = '#e0212b', Y = '#ffc81e', B = '#0b4fae', N = '#0c1f45', K = '#fff5df';
const plume = (a, len, w, c, tip) => `<g transform="rotate(${a} 330 560)"><path d="M330 560C${330 - w} ${560 - len * .35} ${330 - w} ${560 - len * .78} 330 ${560 - len}C${330 + w} ${560 - len * .78} ${330 + w} ${560 - len * .35} 330 560z" fill="${c}"/><path d="M330 ${560 - len}C${330 - w * .8} ${560 - len * .86} ${330 - w * .82} ${560 - len * .74} ${330 - w * .74} ${560 - len * .66}Q330 ${560 - len * .74} ${330 + w * .74} ${560 - len * .66}C${330 + w * .82} ${560 - len * .74} ${330 + w * .8} ${560 - len * .86} 330 ${560 - len}z" fill="${tip}"/></g>`;
const glyph = (x, k) => `<g transform="translate(${x} 0)"><path d="M6 14h68v56H6z" fill="none" stroke="${N}" stroke-width="6"/>${['<path d="M22 54V32h36v22H40V44" fill="none"/>', '<circle cx="40" cy="42" r="14" fill="none"/><path d="M40 42h.1"/>', '<path d="M20 56l20-28 20 28M30 56l10-14 10 14" fill="none"/>', '<path d="M20 30h40M20 42h40M20 54h40" fill="none"/>'][k]}</g>`;

export const site = {
  slug: 'sabor-a-honduras', name: 'Sabor a Honduras', cuisine: 'Honduran', type: 'Honduran kitchen', area: 'East Oltorf',
  tag: 'Baleadas, pupusas and pollo con tajadas on Elmont Drive.',
  about: 'The food of home, if home is Honduras. Fried chicken over sliced plantains, warm baleadas with beans or steak, pupusas, tacos catrachos and pastelitos. We’re on Elmont Drive, near Oltorf and Pleasant Valley, and we’re open every day.',
  es: {tag: 'Baleadas, pupusas y pollo con tajadas en Elmont Drive.', about: 'La comida de la casa, si tu casa es Honduras. Pollo frito con tajadas, baleadas calientitas con frijoles o carne, pupusas, tacos catrachos y pastelitos. Estamos en Elmont Drive, cerca de Oltorf y Pleasant Valley, y abrimos todos los días.'},
  address: [['', '2538 Elmont Dr, Austin, TX 78741']],
  phone: [['', '(512) 326-1086']],
  order: ['https://www.ubereats.com/store/sabor-honduras/f6am1Z2HWxWQGmz-TMmiWw', 'Order on Uber Eats', 'Pedir en Uber Eats'],
  hours: ['Daily: 9 AM – 10 PM'],
  menu: [
    ['Plates', [
      ['Pollo catracho', 'Honduran chicken over sliced plantains', [['Classic', 17], ['All breast', 19]], '@shpollo', {es: ['Pollo catracho', 'Pollo con tajadas']}],
      ['Carne asada', 'With plantains', 18, '@shcarne', {es: ['Carne asada', 'Con tajadas']}],
      ['Carne molida', 'Ground beef with plantains', 17, '@shmolida', {es: ['Carne molida', 'Con tajadas']}],
      ['Chuleta', 'Pork chop', 18, '@shchul', {es: ['Chuleta', 'De cerdo']}],
      ['Tacos catrachos', '', 17, '@shtacos', {es: ['Tacos catrachos', '']}],
      ['Enchiladas', '', 7.5, '@shenc', {es: ['Enchiladas', '']}],
      ['Desayuno catracho', 'Honduran breakfast', 14, '@shdes', {es: ['Desayuno catracho', '']}],
      ['Desayuno with beef', '', 22, '@shdesb', {es: ['Desayuno con carne', '']}]]],
    ['Baleadas and pupusas', [
      ['Baleada sencilla', 'The simple one', 6, '@shbal', {es: ['Baleada sencilla', '']}],
      ['Baleada with egg', '', 7.5, '@shbegg', {es: ['Baleada con huevo', '']}],
      ['Baleada with steak', '', 9.5, '@shbsteak', {es: ['Baleada con carne', '']}],
      ['Pupusas', '', [['Cheese', 4], ['Chicharrón', 5]], '@shpchi', {es: ['Pupusas', 'De queso o de chicharrón']}]]],
    ['Extras', [
      ['Pastelitos', '', 6, '@shpast', {es: ['Pastelitos', '']}],
      ['Plantains', '', 10, '@shplan', {es: ['Tajadas', '']}],
      ['Plantains with ground beef', '', 11.5, '@shplanb', {es: ['Tajadas con carne molida', '']}],
      ['Sodas', '', [['Banana', 5], ['Coke, bottle', 4]], '@shdrink', {es: ['Refrescos', 'De banano o Coca']}]]]]
};
export const layout = {
  pal: [K, N, R, '#ffffff', B, '#ffffff', Y, N], font: 'Sigmar One|Commissioner',
  head: 'sign', band: 'duo', menu: 'checker', about: 'split', visit: 'cards', form: 'basic', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['@shplan', 'Fried plantains'], ['@shpchi', 'Pupusas with slaw'], ['@shpollo', 'Fried chicken with slaw'], ['@shcarne', 'Grilled steak'], ['@shbal', 'Folded flour tortillas with beans and cheese']], card: '@shpollo', pics: [['@shmac', 'A scarlet macaw']],
  feature: 'counter', title: ['What’ll twenty get me?', '¿Qué me dan por veinte?'], lead: ['Put your money down and we’ll plate it up.', 'Pon tu dinero y te armamos el plato.'], link: ['Got a twenty?', '¿Traes veinte?']
};
export const drawing = {
  art: `<svg class="fan" viewBox="0 0 660 640" aria-hidden="true">${[[-82, R, Y], [82, R, Y], [-68, B, R], [68, B, R], [-54, Y, B], [54, Y, B], [-41, R, Y], [41, R, Y], [-27, B, Y], [27, B, Y], [-14, Y, R], [14, Y, R], [0, R, B]].map(([a, c, t]) => plume(a, {82: 325, 68: 350, 54: 398, 41: 476, 27: 525, 14: 545, 0: 552}[Math.abs(a)], 62, c, t)).join('')}</svg><svg class="macaw" viewBox="0 0 260 300" aria-hidden="true"><path d="M40 300q-10-150 40-214Q112 30 168 40q64 14 62 86 0 60-14 174z" fill="${R}"/><path d="M58 300q-6-96 22-146 30 62 70 146z" fill="${Y}"/><path d="M52 300q-4-60 12-96 34 40 56 96z" fill="${B}"/><path d="M120 92q14-40 58-34 44 10 38 62-10 38-58 34-44-14-38-62z" fill="#fffaf2"/><path d="M134 84h26M130 96h24M130 108h24M134 120h28M142 132h26" stroke="${R}" stroke-width="4" stroke-linecap="round"/><circle cx="170" cy="84" r="13" fill="${Y}"/><circle cx="170" cy="84" r="7" fill="${N}"/><path d="M192 72q58-10 62 46 0 40-26 58-2-40-34-46-22-26-2-58z" fill="#f4e6c8"/><path d="M224 128q8 22 4 48-2-40-34-46z" fill="#c9b186"/><path d="M190 132q24 8 28 34-24 12-42-6-4-22 14-28z" fill="${N}"/></svg>`,
  seal: `<path d="M62 142q-4-60 24-84 34-22 56 8 14 26 4 76z"/><path d="M118 74q30-2 30 28-2 18-16 26-2-20-18-24-8-18 4-30z" fill="#fff5df" style="fill:#fff5df"/><circle cx="104" cy="80" r="6" style="fill:#0c1f45"/>`,
  // Stone carvings, after the Maya city of Copán
  edge: ['up', 320, 84, `<path d="M0 0h320v84H0z" fill="${Y}"/><g stroke="${N}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${[0, 1, 2, 3].map(k => glyph(k * 80, k)).join('')}</g>`]
};
