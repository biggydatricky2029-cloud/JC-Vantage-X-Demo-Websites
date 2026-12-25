// Dominican Delights: a domino table on turquoise planks. The menu is a run of tiles, and you can play the cook.
const N = '#0b2a6b', R = '#c8102e', I = '#fbf4e2';
const PIP = {0: [], 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]};
const bone = (a, b, t = '') => `<g transform="${t}"><rect width="40" height="80" rx="7" fill="${I}"/><path d="M0 73q0 7 7 7h26q7 0 7-7v6q0 7-7 7H7q-7 0-7-7z" fill="#d6c59b"/><path d="M6 40h28" stroke="${N}" stroke-width="1.600"/><circle cx="20" cy="40" r="2.600" fill="#d29a2c"/>${[[a, 0], [b, 40]].map(([n, y]) => PIP[n].map(p => `<circle cx="${9 + p % 3 * 11}" cy="${y + 9 + Math.floor(p / 3) * 11}" r="4" fill="${n % 2 ? R : N}"/>`).join('')).join('')}</g>`;
const frond = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0Q180-70 400 10" fill="none" stroke="#0b4a5a" stroke-width="7"/>${Array.from({length: 17}, (_, i) => { const q = 20 + i * 22, h = -.35 * q + q * q * .00094, l = 120 - Math.abs(i - 6) * 7; return `<path d="M${q} ${h}q${l * .5}-${l * .2} ${l * .75}-${l * .8}q-${l * .55} ${l * .1}-${l * .75} ${l * .8}zM${q} ${h}q${l * .3} ${l * .4} ${l * .25} ${l}q-${l * .4}-${l * .35}-${l * .25}-${l}z" fill="#0b4a5a"/>`; }).join('')}</g>`;

export const site = {
  slug: 'dominican-delights', name: 'Dominican Delights', cuisine: 'Dominican', type: 'Food truck', area: 'Kramer Lane',
  tag: 'Sancocho, mofongo and a proper chimi on Kramer Lane.',
  about: 'We cook Dominican food from a truck on Kramer Lane. There’s sancocho, stewed chicken, pernil and mofongo, with tostones or yuca on the side. Start with a quipe, which is ground beef in a bulgur wheat shell. Finish with flan, if there’s room.',
  es: {tag: 'Sancocho, mofongo y un buen chimi en Kramer Lane.', about: 'Cocinamos comida dominicana en nuestro camión de Kramer Lane. Hay sancocho, pollo guisado, pernil y mofongo, con tostones o yuca al lado. Empieza con un quipe, de carne molida y trigo. Termina con flan, si te queda espacio.'},
  address: [['', '907 Kramer Ln, Austin, TX 78758']],
  phone: [['', '(512) 539-9561']],
  hours: ['Mon–Tue: Closed', 'Wed–Thu: 12 – 8 PM', 'Fri: 12 – 10 PM', 'Sat: 11:30 AM – 10 PM', 'Sun: 11:30 AM – 8 PM'],
  order: ['https://www.ubereats.com/store/dominican-delights-907-kramer-ln/hersmapQU0KzdwnfiX_6Yg', 'Order on Uber Eats', 'Pedir en Uber Eats'],
  menu: [
    ['Starters', [
      ['Empanada', 'Beef, chicken, ham and cheese, cheese, or chicken with corn', 4.6, '@anemp4', {es: ['Empanada', 'De carne, pollo, jamón y queso, queso, o pollo con maíz']}],
      ['Quipe', 'Bulgur wheat and ground beef', 4.6, '@ddquip', {es: ['Quipe', 'Trigo y carne molida']}]]],
    ['Plates', [
      ['Sancocho', 'The big stew', 21.79, '@ddsanc', {es: ['Sancocho', 'El caldo grande']}],
      ['Pollo Guisado', 'Stewed chicken', 16.68, '@ddguis', {es: ['Pollo guisado', '']}],
      ['Pernil', 'Roast pork', 21.62, '@ddper', {es: ['Pernil', 'Cerdo asado']}],
      ['Mofongo Bowl', 'With churrasco steak', 22.5, '@ddmofb', {es: ['Mofongo', 'Con churrasco']}],
      ['Chimi Burger', 'The Dominican street burger', 14.38, '@ddchim', {es: ['Chimi', 'La hamburguesa de la calle']}],
      ['Pollo a la Plancha', 'Grilled chicken', 18.11, '@ddplan', {es: ['Pollo a la plancha', '']}],
      ['Chicharrón de Cerdo', 'Fried pork', 21.28, '@ddchi', {es: ['Chicharrón de cerdo', '']}],
      ['Bistec de Palomilla', 'Thin steak', 23.92, '@ddbis', {es: ['Bistec de palomilla', '']}],
      ['Picalonga', 'For one', 28.75, '@ddpica', {es: ['Picalonga', 'Para uno']}],
      ['Alitas de Pollo', 'Chicken wings', 10.92, '@tohero', {es: ['Alitas de pollo', '']}]]],
    ['Sides', [
      ['Mofongo', 'Mashed fried plantain', 6.5, '@ddmof', {es: ['Mofongo', 'Plátano frito y majado']}],
      ['Tostones', 'Fried green plantain', 4.31, '@ddtos', {es: ['Tostones', '']}],
      ['Yuca Frita', 'Fried cassava', 4.5, '@ddyuca', {es: ['Yuca frita', '']}],
      ['Arroz del Día', 'Rice of the day', 5, '@ddrice', {es: ['Arroz del día', '']}],
      ['Ensalada Verde', 'Green salad', 4, '@ddsal', {es: ['Ensalada verde', '']}]]],
    ['Desserts', [
      ['Flan', '', 5.75, '@ddflan', {es: ['Flan', '']}],
      ['Tres Leches', '', 7.47, '@ddtres', {es: ['Tres leches', '']}]]],
    ['Drinks', [
      ['Batida', 'Milkshake', 7, '@tcban', {es: ['Batida', '']}],
      ['Jugo de Chinola', 'Passion fruit juice', 4.89, '@ddchin', {es: ['Jugo de chinola', '']}],
      ['Country Club', 'Raspberry soda', 4.6, '@ddred', {es: ['Country Club', 'Refresco de frambuesa']}],
      ['Malta India', 'Sweet malt soda', 3.3, '@ddmalt', {es: ['Malta India', '']}],
      ['Diet Coke', '', 2.3, '@cpcan', {es: ['Coca-Cola Light', '']}]]]]
};
export const layout = {
  pal: [I, '#0f1b3d', R, '#ffffff', N, I, '#43c6d9', '#04222f'], font: 'Luckiest Guy|Nunito Sans',
  head: 'chips', band: 'run', menu: 'domino', about: 'split', visit: 'postcard', form: 'cater', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  h1: ['Dominican', 'Delights'], card: '@ddmofb',
  shots: [['@ddmof', 'Mofongo'], ['@ddchim', 'A chimi burger'], ['@ddsanc', 'Sancocho with corn on the cob'], ['@ddtos', 'Tostones with garlic sauce'], ['@ddguis', 'Stewed chicken with rice'], ['@ddflan', 'Flan'], ['@ddper', 'Sliced roast pork'], ['@ddquip', 'Quipes']],
  pics: [['@ddsea', 'Palm trees on a beach in the Dominican Republic']],
  feature: 'domino', title: ['Beat the cook at dominoes', 'Gánale al cocinero'], lead: ['Seven tiles each. If you can’t play, draw one.', 'Siete fichas cada uno. Si no puedes jugar, roba una.'], link: ['Play dominoes', 'Dominó']
};
export const drawing = {
  scene: `<svg class="palm" viewBox="0 0 900 600" aria-hidden="true">${frond(560, 10, 60, 1)}${frond(700, -20, 96, 1.100)}${frond(800, -10, 128, 1)}${frond(480, -30, 34, .9)}</svg>`,
  art: `<svg class="t2" viewBox="-4 -4 88 48" aria-hidden="true">${bone(6, 6, 'translate(0 40) rotate(-90)')}</svg><svg class="t3" viewBox="-4 -4 48 96" aria-hidden="true">${bone(2, 1)}</svg><i class="slab"></i>`,
  seal: `<rect x="74" y="54" width="52" height="92" rx="11" style="fill:${I}"/><path d="M82 100h36" style="stroke:${N};stroke-width:3"/>${[[88, 66], [112, 88], [100, 77], [88, 112], [112, 134], [88, 134], [112, 112], [100, 123]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4.500" style="fill:${R}"/>`).join('')}`,
  edge: ['up', 320, 96, [[1, 5, 14, 0], [4, 2, 66, 4], [6, 3, 122, 10], [0, 6, 178, 19], [3, 3, 232, 32]].map(([a, b, x, r]) => bone(a, b, `translate(${x} 12) rotate(${r} 40 80)`)).join('')]
};
