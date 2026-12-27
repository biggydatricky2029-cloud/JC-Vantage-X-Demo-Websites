// Sabor Cubano El Habanero. The pages: custom/el-habanero/site.mjs
import page from '../../custom/el-habanero/site.mjs';
// The panes of the window, left to right: six in the outer ring, three in the inner one, and the half moon in the middle.
// [Spanish, English, a line about it, price or null, photo]
const panes = [
  ['Tamal cubano', 'Cuban tamal', 'Ground corn, steamed in the husk.', null, '@eh-tamal'],
  ['Bistec de cerdo', 'Pork steak', 'Good with congrí and maduros.', null, '@eh-bistec'],
  ['Rabo', 'Oxtail', 'Stewed on the bone.', null, '@eh-rabo'],
  ['Chuletas de cordero', 'Lamb chops', 'Eat them with your hands.', null, '@eh-chuletas'],
  ['Potaje', 'Bean stew', 'A bowl of it, like at grandma’s.', null, '@eh-potaje'],
  ['Ensalada', 'Side salad', 'Something green.', null, '@eh-ensalada'],
  ['Congrí', 'Rice and beans', 'Cooked together in one pot.', null, '@eh-congri'],
  ['Frijoles colorados', 'Red beans', 'With rice and sweet plantains.', null, '@eh-frijoles'],
  ['Maduros', 'Sweet plantains', 'Ripe, and fried until they brown.', null, '@eh-maduros'],
  ['Flan', 'Caramel custard', 'Leave room for it.', null, '@eh-flan'],
];
export {page};
export const site = {
  slug: 'el-habanero', name: 'Sabor Cubano El Habanero', cuisine: 'Cuban', type: 'Restaurant', area: 'North Lamar, Austin', tag: 'Cuban home cooking, in a room lit by Havana stained glass',
  about: 'El Habanero serves Cuban home cooking on North Lamar in Austin: congrí, oxtail, tamales, bean stew and flan, Thursday to Sunday until four.',
  address: [['', '10601 N Lamar Blvd, Austin, TX 78753']], phone: [['', '(512) 744-8704']], order: [], social: [],
  hours: ['Thu–Fri: 11:30 AM – 4 PM', 'Sat–Sun: 11 AM – 4 PM'],
  panes, menu: [['The menu', panes.map(([n, en, d, p]) => [n, `${en}. ${d}`, p])]],
};
export const layout = {pal: ['#8a6028', '#ffedc2', '#a3271b', '#ffedc2'], card: 'card', title: ['Cuban cooking and Havana stained glass', 'Sabor Cubano El Habanero']};
export const drawing = {};
