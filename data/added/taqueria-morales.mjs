// Taqueria Morales. The pages: custom/taqueria-morales/site.mjs
import page from '../../custom/taqueria-morales/site.mjs';
// The branches. [id, name, a line about it, [[dish, what it is, price or null, photo, how you'd say it at the window]…]]
const branches = [
  ['breakfast', 'Breakfast', 'Tacos with egg and one good thing.', [
    ['Potato and egg', '', 3, '@mo-potato', 'a potato and egg'], ['Bacon and egg', '', 3, '@ro-btaco', 'a bacon and egg'], ['Chorizo and egg', '', 3, '@pichor', 'a chorizo and egg'], ['Sausage and egg', '', 3, '@mo-sausage', 'a sausage and egg'],
    ['Bean and egg', '', 3, '@dntacp', 'a bean and egg'], ['Ham and egg', '', 3, '@btacos', 'a ham and egg'], ['Cactus and egg', 'Nopales, if you’re asking.', 3, '@mo-cactus', 'a cactus and egg'], ['Migas', 'Egg with crisp tortilla.', 3, '@mo-migas', 'a migas']]],
  ['tacos', 'Tacos', 'Corn tortillas, cilantro and onion.', [
    ['Barbacoa', 'The one people write about.', null, '@barbacoa', 'a barbacoa'], ['Suadero', 'Beef, slow and tender.', 4.75, '@suadero', 'a suadero'], ['Al pastor', 'Marinated pork.', 4.13, '@smst', 'an al pastor'], ['Alambre', 'Steak, bacon, peppers, cheese.', 4.75, '@alambre1', 'an alambre'], ['Carnitas', 'Pork, cooked slowly.', 4.75, '@carnitas', 'a carnitas'], ['Bistec', 'Steak.', 4.75, '@bistec', 'a bistec'],
    ['Beef fajita', '', 4.75, '@mo-bfaj', 'a beef fajita'], ['Chicken fajita', '', 4.13, '@fajitataco', 'a chicken fajita'], ['Picadillo', 'Seasoned ground beef.', 4.13, '@mo-pic', 'a picadillo'], ['Chicharrón', 'Pork skin.', 4.13, '@mo-chich', 'a chicharrón'], ['Tripa', 'For those who know.', 4.75, '@lt-tripa', 'a tripa'], ['Mini tacos', 'Six little ones.', 13, '@minitacos', 'six mini tacos']]],
  ['bigger', 'Bigger things', 'You choose the meat.', [
    ['Torta', 'The Mexican sandwich.', 13, '@smtor', 'a torta'], ['Burrito', 'Twelve inches, with beans and cheese.', 10, '@lgbur', 'a burrito'], ['Quesadilla', 'Cheese and your meat.', 8, '@mo-ques', 'a quesadilla'], ['Sope', 'Thick crisp masa, beans, lettuce, avocado, crema, queso fresco.', 7, '@sopes', 'a sope'],
    ['Gringa', 'Grilled cheese, meat, cilantro and onion.', 5.25, '@minigringas', 'a gringa'], ['Sincronizada', 'Toasted shut between tortillas.', 6, '@blpiz', 'a sincronizada'], ['Cheeseburger', 'Because someone always wants one.', 9, '@mdcheese', 'a cheeseburger']]],
  ['aguas', 'Aguas frescas', 'Something cold.', [
    ['Horchata', 'Rice and cinnamon.', 4.13, '@horchata2', 'a horchata'], ['Jamaica', 'Hibiscus.', 4.13, '@mk-hibiscus', 'a jamaica'], ['Tamarindo', 'Tamarind.', 4.13, '@mo-tam', 'a tamarindo'], ['Limonada', 'Lime.', 4.13, '@mo-lim', 'a limonada']]],
];
export {page};
export const site = {
  slug: 'taqueria-morales', name: 'Taqueria Morales', cuisine: 'Mexican, tacos', type: 'Food truck', area: 'William Cannon, South Austin', tag: 'Tacos in the shade of a mulberry tree',
  about: 'Taqueria Morales is a family taco trailer on West William Cannon in South Austin, with barbacoa, suadero, al pastor and alambre tacos, and breakfast tacos from 7 AM.',
  address: [['', '1415 W William Cannon Dr, Austin, TX 78745']], phone: [['', '(512) 906-4933']], order: [['Uber Eats', 'https://www.ubereats.com/store/taqueria-morales/_jbz1oXjWw-YiiXA9S2UFQ']], social: [],
  hours: ['Mon–Thu: 7 AM – 10 PM', 'Fri–Sat: 7 AM – 11 PM', 'Sun: 8 AM – 4 PM'],
  branches, menu: branches.map(([, n, , l]) => [n, l.map(([d, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#4b1238', '#fff4dc', '#7fae35', '#2b0a20'], card: 'card', title: ['Tacos in the shade of a mulberry tree', 'Taqueria Morales']};
export const drawing = {};
