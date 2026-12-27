// Rosita's Al Pastor on East Riverside has four pages of its own, made by custom/rositas-al-pastor/site.mjs. The facts and the menu live here.
// Menu and prices: the restaurant's menus on Yelp and AllMenus. Hours, phone and address: its Yelp listing, December 2026.
import page from '../../custom/rositas-al-pastor/site.mjs';
export {page};
// The menu is a trompo of four layers, widest on top. A dish is [name, what it is, price, photo]. Photos that start with @ are credited stand-ins from photos/stock/.
const layers = [
  ['pastor', 'Al pastor', [
    ['Al pastor taco', 'The one everybody comes for.', 1.75, '@ro-pastor'], ['Torta al pastor', 'On a soft roll.', 3.99, '@artor'], ['Gordita al pastor', 'Thick corn masa, split and filled.', 3.99, '@ro-gordita'], ['Chalupa al pastor', 'On a crisp corn tortilla.', 3.5, '@ro-chalupa'],
    ['Flautas al pastor', 'Rolled and fried.', 7.99, '@ro-flautas'], ['Quesadilla al pastor', 'Flour tortilla, melted cheese.', 7.99, '@oyques'], ['Burrito al pastor', 'Everything, rolled up.', 8.99, '@lt-burrito2'], ['Huevos al pastor', 'With eggs, for breakfast.', 5.99, '@ro-huevos'],
    ['Al pastor dinner', 'A full plate.', 8.99, '@egcoch'], ['Special plate', 'The bigger one.', 9.99, '@smst'], ['Sizzling for two', 'Still talking when it gets to the table.', 22.99, '@ro-sizzle'], ['By the pound', 'To take home, or not.', 17.99, '@ro-pound']]],
  ['tacos', 'Tacos', [
    ['Campechana taco', 'Two meats at once.', 3.25, '@suadero'], ['Gringa taco', 'Flour tortilla and cheese.', 2.99, '@quesillo'], ['Tripa taco', 'Ask for it crispy.', 2.99, '@lt-tripa'], ['Steak a la mexicana', 'Tomato, onion and chile.', 2.99, '@oycamp'], ['Barbacoa taco', 'Slow and soft.', 2.25, '@egbarb'],
    ['Lengua taco', 'Beef tongue. Try it once.', 2.25, '@armin'], ['Veggie taco', 'No meat.', 2.49, '@btacos'], ['Breakfast taco', 'Egg, with bean, potato, chorizo or bacon.', 1.65, '@ro-btaco'], ['Nachos', 'For the table.', 4.99, '@ro-nachos'], ['Barbacoa plate', 'With the works.', 9.99, '@piasa']]],
  ['breakfast', 'Breakfast', [
    ['Migas plate', 'With beans, potatoes and tortillas.', 5.99, '@hamegg'], ['Chorizo mexican plate', 'Chorizo and egg.', 5.99, '@ro-chorizo'], ['Chilaquiles', 'Tortilla chips, softened in salsa.', 6.99, '@chilaquiles'], ['Nopalitos and eggs', 'Cactus, with beans, potatoes and tortillas.', 6.99, '@ro-nopal'], ['Machacado plate', 'Dried beef and egg.', 7.99, '@scramble'], ['Steak and eggs', 'Exactly that.', 8.99, '@ro-steak'], ['Horchata', '32 ounces.', 2.99, '@horchata2'], ['Agua fresca', '$2.99 for a large.', 1.99, '@aguafresca']]],
  ['caldos', 'Caldos', [
    ['Menudo', 'Tripe and hominy, in red chile.', 7.99, '@ro-menudo'], ['Caldo de res', 'Beef and vegetables.', 7.99, '@ro-res'], ['Caldo de pollo', 'Chicken. It fixes things.', 7.99, '@ro-pollo'], ['Fish and shrimp caldo', 'Caldo de pescado y camarón.', 7.99, '@emcaldo'], ['Fajitas', 'On the skillet.', 19.99, '@fajitas'], ['Barbacoa, one pound', 'With tortillas and pico de gallo.', 16.99, '@ro-barb']]]
];
export const site = {
  slug: 'rositas-al-pastor', name: 'Rosita’s Al Pastor', cuisine: 'Mexican, al pastor', type: 'Restaurant', area: 'East Riverside',
  tag: 'Al pastor off the trompo on East Riverside.', about: 'Al pastor carved off the trompo on East Riverside in Austin, plus tacos, breakfast and caldos. Open until midnight, and until 3:30 AM on Fridays and Saturdays.',
  address: [['', '1801 E Riverside Dr, Austin, TX 78741']], phone: [['', '(512) 442-8402']], hours: ['Mon–Thu: 8 AM – 12 AM', 'Fri–Sat: 8 AM – 3:30 AM', 'Sun: 9 AM – 12 AM'],
  layers, pound: {pastor: 17.99, barbacoa: 16.99}, menu: layers.map(([, g, l]) => [g, l.map(([n, d, p]) => [n, d, p])])
};
export const layout = {pal: ['#1b080c', '#ffe9cf', '#ff3d7f', '#1b080c'], card: 'card', title: ['Carve your own taco']};
export const drawing = {};
