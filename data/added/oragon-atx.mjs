// Oragon ATX, the Filipino truck at the South First Food Court, has four pages of its own, made by custom/oragon-atx/site.mjs. The facts and the menu live here.
// Menu and prices: its DoorDash listing, December 2026. Address and opening: Community Impact.
import page from '../../custom/oragon-atx/site.mjs';
export {page};
// Each group is a jeepney, and each dish a window: [name, what it is, price, photo]. Photos that start with @ are credited stand-ins from photos/stock/.
const rides = [
  ['plates', 'Plates', [['Pork sisig', 'Chopped pork, crisp at the edges.', 15.99, '@or-sisig'], ['Pork BBQ', 'On skewers, with two lumpia.', 14.99, '@or-bbq'], ['Lechon kawali combo', 'Crispy pork belly, two lumpia, rice and atchara pickles.', 15.99, '@or-kawali'], ['Grilled pork belly', 'Straight off the grill.', 15.99, '@or-liempo'], ['Beef short rib', 'Grilled on the bone.', 14.99, '@or-ribs']]],
  ['sides', 'Sides', [['Crispy lumpia', 'Golden, with pickled papaya.', 6, '@or-lumpia'], ['Fried rice', 'Good under everything.', 9, '@or-rice'], ['Fries', 'Also good under everything.', 4, '@fries']]],
  ['sweets', 'Sweet & cold', [['Halo-halo', 'Shaved ice, milk and a lot going on. It means mix-mix.', 12, '@or-halo'], ['Taho', 'Warm silken tofu in syrup.', 5, '@or-taho'], ['Buko pandan', 'Young coconut and pandan.', 7, '@or-pandan'], ['Ube', 'Purple yam, to drink.', 7, '@or-ube']]]
];
export const site = {
  slug: 'oragon-atx', name: 'Oragon ATX', cuisine: 'Filipino', type: 'Food truck', area: 'South Austin',
  tag: 'Filipino food at the South First Food Court.', about: 'Oragon ATX is a Filipino food truck at the South First Food Court in Austin: pork sisig, lechon kawali, pork barbecue, lumpia, halo-halo and taho.',
  address: [['', '601 W Live Oak St, Austin, TX 78704']], order: ['https://www.doordash.com/store/oragon-atx-austin-53398570/', 'Order on DoorDash'], social: 'https://www.instagram.com/oragonatx/',
  rides, small: 'Coke, Diet Coke, Sprite and Fanta are $3. Water is $1.50.', menu: rides.map(([, g, l]) => [g, l.map(([n, d, p]) => [n, d, p])])
};
export const layout = {pal: ['#ffb68a', '#3a1259', '#e4322b', '#fff7e6'], card: 'card', title: ['Ride the jeepney']};
export const drawing = {};
