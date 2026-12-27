// La Sanguchería. The pages: custom/la-sangucheria/site.mjs
import page from '../../custom/la-sangucheria/site.mjs';
// [id, name, a line about it, [[dish, what it is, price, photo, two colors, its poster if it has one]…]]
const menu = [
  ['sanguches', 'Sánguches', 'In Peru, a sandwich is a sánguche. It tastes better that way.', [['Chicharrón', 'Crisp pork belly, sweet potato and salsa criolla. Start here.', 17, '@ls-chi', 'pink sun', 'chicharron'], ['Lomo saltado', 'Steak from the wok, onion and tomato, and a sauce for dipping.', 19, '@ls-losa', 'fire lime', 'lomo'], ['Pollo a la brasa', 'Peruvian rotisserie chicken and lettuce on toasted bread.', 16, '@ls-bra', 'sun sea', 'brasa'], ['Roast beef', 'For the friend who isn’t ready.', 17, '@ls-roa', 'grape pink'], ['Turkey', 'Same friend, lighter lunch.', 16, '@ls-tur', 'lime sea'], ['Cubano', 'A neighbor from the islands.', 14, '@ls-cub', 'sea sun'], ['Philly cheesesteak', 'It’s a long way from Philly. We don’t mind.', 14, '@ls-phi', 'sun pink']]],
  ['platos', 'Platos', 'For when bread isn’t enough.', [['Lomo saltado plate', 'The same steak, with fries and rice. Yes, both.', 21, '@ls-lopl', 'fire sun', 'lomo'], ['Ceviche', 'White fish in lime, with onion, chili and cilantro.', 18, '@ls-cev', 'lime pink', 'ceviche'], ['Leche de tigre', 'What’s left when ceviche is this good, in a cup. No tigers.', 12, '@ls-tig', 'fire lime', 'tigre'], ['Salchipapa', 'Fries, sausage, chili sauce and Peruvian mayo. Late-night science.', 12, '@ls-sal', 'sun pink', 'salchipapa']]],
  ['bebidas', 'Drinks', 'Every color in the cooler.', [['Chicha morada', 'Purple corn, fruit and spices. No, really, corn.', 4.5, '@ls-mor', 'grape pink', 'morada'], ['Inca Kola', 'Yellow and sweet. In Peru, it’s bigger than the red one.', 4.5, '@ls-inc', 'sun sea'], ['Passion fruit juice', 'Tart enough to wake you up.', 4.5, '@en-mar', 'fire sun'], ['Mango juice', 'Soft landing.', 4.5, '@ls-man', 'lime fire'], ['Water', 'For after the ají.', 3, null, 'sea grape']]],
];
export {page};
export const site = {
  slug: 'la-sangucheria', name: 'La Sanguchería', cuisine: 'Peruvian street food, sandwiches', type: 'Food truck', area: 'Downtown', tag: 'Peruvian sandwiches, late on 5th Street',
  about: 'La Sanguchería is a Peruvian street food truck in downtown Austin, with chicharrón and lomo saltado sandwiches, ceviche, leche de tigre, salchipapa and chicha morada, open until midnight Thursday to Saturday.',
  address: [['', '318 E 5th St, Austin, TX 78701']], phone: [['', '(512) 909-8401']], order: [['DoorDash', 'https://www.doordash.com/store/la-sangucheria-us-austin-43388051/']], social: [['Instagram', 'https://www.instagram.com/lasangucheria.us/']],
  hours: ['Lunch, Mon–Fri: 10 AM – 3 PM', 'Dinner, Mon–Wed: 5 PM – 10 PM', 'Dinner, Thu–Fri: 5 PM – 12 AM', 'Sat: 10 AM – 12 AM', 'Sun: 10 AM – 10 PM'],
  dishes: menu, menu: menu.map(([, n, , l]) => [n, l.map(([d, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#0b0a0f', '#ffffff', '#fff200', '#050408'], card: 'card', title: ['Peruvian sandwiches, late on 5th Street', 'La Sanguchería']};
export const drawing = {};
