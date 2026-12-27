// Taco Piña in Aspen. Its pages are made by custom/taco-pina/site.mjs. The facts and the menu live here.
// Dishes: their printed menu, their ordering page, and the photos the owner supplied. Breakfast: supplied December 2026.
// Prices: their Toast ordering page, the version with the $12 breakfast burrito (December 2026). A dish that isn't on it says to ask.
// Once Square is connected, prices and what's sold out come from there instead. See server/square.mjs.
//
// A dish is [name, description, price, photo, more]. A photo that starts with @ is a credited stand-in from photos/stock/. more can hold
//   cut:  the name of the same photo with its background cut away
//   at:   which part of the photo to keep in view when it's cropped
//   or:   a second price, in words
//   ask:  choices to make when ordering, each [what, at least, at most, [options]]. An option can be [name, cents more or less, [other names in Square]].
//   note: a hint for the note to the kitchen
//   also: other names this dish may have in Square
import page from '../../custom/taco-pina/site.mjs';
export {page};

const MEAT = [['Birria'], ['Barbacoa'], ['Carnitas'], ['Pastor', 0, ['Al pastor']], ['Steak', 0, ['Asada', 'Carne asada']], ['Chicken', 0, ['Pollo']], ['Ground beef']], NONE = ['No meat', -400], SALSA = ['Salsa', 1, 1, ['Red', 'Green']], CHICKEN_OR_BEEF = ['Filling', 1, 1, ['Shredded chicken', 'Ground beef']];

export const site = {
  slug: 'taco-pina', name: 'Taco Piña', cuisine: 'Mexican', type: 'Restaurant', area: 'Aspen, Colorado',
  tag: 'Mexican cooking in Aspen, made fresh to order.',
  about: 'Taco Piña opened in 2024 to share traditional Mexican cooking with Aspen: birria, pozole, menudo and a long list of tacos, all made fresh to order. We’re locally owned, on Puppy Smith Street, under the pineapple sign.',
  address: [['', '300 Puppy Smith Street, Suite 211, Aspen, CO 81611']],
  phone: [['', '(970) 710-2836']], email: 'admin@tacopinaaspen.com',
  order: ['https://order.toasttab.com/online/taco-pina-300-puppy-smith-211', 'Order on Toast'],
  site: 'https://www.tacopinaaspen.com/',
  hours: ['Mon–Fri: 9 AM – 9 PM', 'Sat–Sun: 12 – 9 PM'],
  // The taco bars on their own catering page. They quote prices by phone or email.
  catering: [
    ['Piña Classic', 'Shredded chicken and ground beef', ['Lettuce, pico de gallo and queso', 'Mexican rice and refried beans', 'Chips and salsa']],
    ['Piña Deluxe', 'Grilled chicken, steak and veggie', ['Cilantro, onion, sour cream and more', 'Mexican rice and refried beans', 'Chips and salsa']],
    ['Piña Premium', 'Grilled chicken, steak, veggie and shrimp', ['Cilantro, onion, sour cream and more', 'Mexican rice and refried beans', 'Chips, salsa and guacamole']]],
  menu: [
    ['Breakfast', [
      ['$12 Breakfast Burrito', 'Egg, cheese, and your choice of filling', 12, '@piburr', {ask: [['Filling', 1, 1, ['Bacon', 'Chorizo', 'Ham', 'Turkey franks']]], also: ['Breakfast Burrito', '12 Breakfast Burrito']}],
      ['Chilaquiles', 'Scrambled eggs, beans, queso fresco and pickled onion, in red salsa or green', 18, 'chilaquiles', {ask: [['Salsa', 1, 1, ['Rojos', 'Verdes']]]}],
      ['Lupe Torta', 'With egg, in red chile sauce, with pickled onion', 19, 'lupe'],
      ['Quesadilla Breakfast', 'Served with guacamole and green salsa', 18, 'breakfast-quesadilla', {note: 'How would you like your eggs?', also: ['Breakfast Quesadilla']}],
      ['Huevos Rancheros', '', 18, '@mk-huevos'],
      ['Omelet a la Mexicana', '', 18, '@mk-veggieomelette', {also: ['Omelette a la Mexicana', 'Mexican Omelet']}],
      ['Skillet', '', 18, '@brisketbowl', {also: ['Breakfast Skillet']}],
      ['Dos Street Tacos', '', 18, '@btacos', {also: ['Two Street Tacos', 'Breakfast Tacos']}],
      ['Burrito', 'The breakfast plate', 18, '@shbegg', {also: ['Breakfast Burrito Plate', 'Burrito Plate']}],
      ['Avocado Toast', '', 18, '@avotoast'],
      ['Two Pancakes', '', 18, '@pancakes', {also: ['Pancakes']}]]],
    ['Starters', [
      ['Chips + Guacamole', 'Made to share', 20, 'p-guac', {cut: 'guac', also: ['Guacamole']}],
      ['Street Corn', 'Off the cob, with mayo, lime, garlic, queso fresco and chips', 16, 'p-corn', {also: ['Elote', 'Esquites', 'Mexican Street Corn']}],
      ['Classic Ceviche', 'Shrimp, cucumber, tomato, lime, jalapeño and avocado', 25, 'classic-ceviche', {also: ['Ceviche']}],
      ['Chips + Salsa', '', 9, 'p-salsa'],
      ['Queso Fundido', 'Melted cheese and chorizo, pico de gallo, tortillas', 23, '@tp-queso'],
      ['Loaded Nachos', 'Beans, cheese, lettuce, pico de gallo, sour cream and guacamole', 22, '@tp-nachos', {also: ['Nachos']}],
      ['Dip Trio', 'Salsa, guacamole, and cheese or bean dip', 22, '@tp-dips', {ask: [['Third dip', 1, 1, ['Cheese', 'Bean']]]}],
      ['Chile Relleno', 'Stuffed with cheese, with red sauce and sour cream', 20, '@tp-relleno']]],
    ['Soups & salads', [
      ['Pozole Verde', 'Pork and hominy in green chile broth, with lettuce, radish and onion', 20, 'p-pozole', {cut: 'pozole', also: ['Pozole']}],
      ['Birriamen', 'Ramen noodles in birria consommé, with slow-cooked beef, cilantro and onion', 20, 'p-birriamen', {cut: 'birriamen', also: ['Birria Ramen']}],
      ['Menudo', 'Tripe and hominy in red chile broth, with onion and lime', 22, 'p-menudo'],
      ['Chicken Tortilla Soup', '', 20, '@tp-tortilla', {also: ['Tortilla Soup']}],
      ['House Salad', '', 18, '@ddsal'],
      ['Taco Salad', '', 20, '@tp-tacosalad']]],
    ['Tostadas & tacos', [
      ['Tostada de Ceviche', 'Shrimp, cucumber and fruit on a crisp corn tortilla, with lime and chile', 23, 'p-ceviche', {cut: 'ceviche', also: ['Playa Tostada', 'Ceviche Tostada']}],
      ['Tuna Tostada', 'Tuna, avocado and onion on a crisp corn tortilla, with chile oil on the side', 'Ask for today’s price', 'p-tuna', {cut: 'tuna'}],
      ['Tostada Tinga Style', 'Shredded chicken, lettuce, guacamole, sour cream and pico de gallo', 21, '@tp-tinga', {also: ['Tinga Tostada']}],
      ['Tacos', 'On corn, with your choice of filling and toppings', 8, '@asada', {or: 'shrimp $9', one: 'Taco', each: 'Filling', ask: [['Filling', 1, 1, [...MEAT, ['Mushroom + veggie', 0, ['Veggie', 'Mushroom', 'Vegetarian']], ['Shrimp', 100, ['Camaron']]]], ['On top', 0, 7, ['Onion', 'Cilantro', 'Pickled onion', 'Queso fresco', 'Guacamole', 'Salsa', 'Pineapple']]]}]]],
    ['Quesadillas & burritos', [
      ['Crispy Quesabirrias', 'Slow-cooked beef and melted cheese in crisp corn tortillas, with consommé for dipping', 26, 'p-quesabirrias', {cut: 'quesabirrias', also: ['Quesabirria', 'Quesabirria Tacos', 'Quesabirrias']}],
      ['Chimichanga', 'Deep-fried, with cheese sauce, guacamole, pico de gallo and sour cream', 26, 'p-chimichanga', {cut: 'chimichanga', ask: [CHICKEN_OR_BEEF]}],
      ['Burrito, dry or wet', 'Rice, beans, cheese and pico de gallo. Wet comes covered in salsa.', 22, 'wet-burrito', {or: '$18 without meat', ask: [['Style', 1, 1, ['Dry', 'Wet']], ['Filling', 1, 1, [...MEAT, NONE]]], also: ['Classic Burrito', 'Burrito Dry or Wet', 'Wet Burrito']}],
      ['Classic Quesadilla', 'With lettuce, pico de gallo, sour cream and guacamole', 24, '@oyquesa', {or: '$20 without meat', ask: [['Filling', 1, 1, [...MEAT, NONE]]], also: ['Quesadilla']}],
      ['Piña Burrito', 'Steak, chicken, ham, shrimp and pineapple, with rice, beans and cheese', 24, '@hhb3'],
      ['Del Mar Burrito', 'Shrimp, fish, peppers, onions and mushrooms, with cheese sauce', 26, '@armigb'],
      ['Chile Relleno Burrito', '', 23, '@arbur']]],
    ['Plates', [
      ['Camarones a la Diabla', 'Shrimp simmered in chile, with rice and a house salad. Or order them al mojo.', 32, 'p-camarones', {cut: 'camarones', ask: [['Style', 1, 1, ['A la diabla', 'Al mojo']]], also: ['Camarones']}],
      ['Piña Fajitas', 'Steak, chicken, shrimp, peppers and onions, served in half a fresh pineapple', 33, 'pina-fajitas'],
      ['Molcajete Mar y Tierra', 'Steak, chicken, shrimp and grilled cheese in a hot skillet, with charred jalapeño', 'Ask for today’s price', 'molcajete', {also: ['Molcajete']}],
      ['Carne Asada', 'With roasted onions, rice and refried beans', 32, '@roastplate'],
      ['Enchiladas', 'With rice and beans', 29, '@arverd', {ask: [CHICKEN_OR_BEEF, SALSA]}],
      ['Fajitas', 'With peppers and onions', 32, '@fajitas', {ask: [['With', 1, 1, ['Steak', 'Chicken adobo', 'Shrimp', 'A mix']]], also: ['Classic Fajitas']}],
      ['Mushroom & Veggie Fajitas', '', 32, '@tp-vegfaj', {also: ['Veggie Fajitas', 'Vegetarian Fajitas']}],
      ['Meat Plates', 'Chipotle chicken, carnitas, barbacoa or birria, with rice and beans', 'Ask for today’s price', '@tp-meats']]],
    ['Sandwiches', [
      ['Crispy Cheese Birria Sandwich', 'Slow-cooked beef and Chihuahua cheese, cilantro and onion, with consommé and two salsas', 26, 'p-sandwich', {cut: 'sandwich', ask: [['Side', 1, 1, ['Fries', 'Salad']]], also: ['Birria Cheese Sandwich', 'Birria Sandwich']}],
      ['Piña Burger', 'With melted cheese and grilled onions, and fries', 26, 'burger', {at: '50% 6%', also: ['Pina Burger', 'Burger']}],
      ['Mexican Torta', 'Bolillo bread, refried beans, guacamole, pico de gallo and cheese', 26, '@artor', {ask: [['Filling', 1, 1, MEAT]], also: ['Torta']}],
      ['Torta Cubana', '', 26, '@bltor', {also: ['Cubana']}],
      ['Steak & Cheese', '', 'Ask for today’s price', '@tp-steak', {also: ['Filimex Cheesesteak', 'Cheesesteak']}],
      ['Chipotle Chicken', 'Chipotle aioli, lettuce and guacamole', 'Ask for today’s price', '@wkjsand', {also: ['Chipotle Pollo Sandwich', 'Chipotle Chicken Sandwich']}]]],
    ['Margaritas', [
      ['Frozen Margarita', 'Red and white, in a salted glass', 10, 'p-frozen', {cut: 'frozen'}],
      ['Chile-Rim Margarita', 'Frozen, with a chile and salt rim', 10, 'p-chilerim', {cut: 'chilerim'}],
      ['House Margarita, Rocks', 'Salt and lime', 10, 'p-rocks', {or: '$8 without alcohol'}],
      ['Chili Piña', 'Casamigos Blanco, jalapeño pineapple juice, lime, Tajín', 18, '@tp-chilipina'],
      ['Spicy Guava Margarita', '', 20, '@tp-guava'],
      ['Paloma', '', 18, '@tp-paloma'],
      ['Mezcal Negroni', '', 18, '@ph-negroni'],
      ['Bloody Maria', '', 12, '@mk-bloody'],
      ['Michelada', '', 12, '@tp-michelada'],
      ['Beer', '', 6, '@tp-beer'],
      ['Wine by the glass', '', 12, '@tp-wine'],
      ['A liter of margarita', 'For the table', 48],
      ['A gallon of margarita', 'For a big table', 150]]],
    ['Sweets & kids', [
      ['Churros', '', 10, '@tp-churros'],
      ['Homemade Cake', 'Ask what we’ve made today', 10, '@tp-cake'],
      ['Kids’ Taco', 'With rice and beans', 15, '@emcrisp', {also: ['Kids Taco']}],
      ['Kids’ Cheese Quesadilla', 'With rice and beans', 15, '@emquesa', {also: ['Kids Quesadilla', 'Kids Cheese Quesadilla']}]]]]
};

// What can be ordered online, for the order page and the server. Not the bar: selling alcohol to go takes its own license.
const key = n => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const offers = site.menu.filter(([k]) => k !== 'Margaritas').flatMap(([k, items]) => items.map(([name, , price, , m = {}]) => ({
  key: key(name), name: m.one ?? name, price: typeof price === 'number' ? price * 100 : null, when: k === 'Breakfast' ? 'breakfast' : 'day', ...(m.each ? {each: m.each} : {}), ...(m.also ? {also: m.also} : {}), ...(m.note ? {note: m.note} : {}),
  asks: (m.ask ?? []).map(([n, min, max, l]) => ({name: n, min, max, options: l.map(o => typeof o === 'string' ? {name: o, price: 0} : {name: o[0], price: o[1] ?? 0, ...(o[2] ? {also: o[2]} : {})})}))
})));
// build.mjs writes this for the server, which can't read the page's own files
export const files = {'server/taco-pina-menu.mjs': `// Written by build.mjs from data/added/taco-pina.mjs. Change it there.\nexport default ${JSON.stringify(offers, null, 1)};\n`};

export const layout = {pal: ['#16244f', '#ffffff', '#f0b53f', '#0e1836'], card: 'p-quesabirrias', title: ['Pick a slice']};
export const drawing = {};
