// Taco Piña in Aspen. Its pages are made by custom/taco-pina/site.mjs. The facts and the menu live here.
// Dishes: their printed menu, their ordering page, and the photos the owner supplied. Breakfast: supplied December 2026.
// Prices: their Toast ordering page, the version with the $12 breakfast burrito (December 2026). A dish that isn't on it says to ask.
// Once Toast is connected, prices and what's sold out come from there instead. See server/toast.mjs.
//
// A dish is [name, description, price, photo, more]. A photo that starts with @ is a credited stand-in from photos/stock/. more can hold
//   cut:  the name of the same photo with its background cut away
//   at:   which part of the photo to keep in view when it's cropped
//   or:   a second price, in words
//   also: other names this dish may have in Toast
import page from '../../custom/taco-pina/site.mjs';
export {page};

// What goes in a taco: [name, other names in Toast, its own price if it has one]. And on top.
const FILLINGS = [['Birria'], ['Barbacoa'], ['Carnitas'], ['Pastor', ['Al pastor']], ['Steak', ['Asada', 'Carne asada']], ['Chicken', ['Chicken adobo', 'Shredded chicken', 'Pollo']], ['Ground beef'], ['Mushroom + veggie', ['Mushroom+Veggies', 'Veggie', 'Mushroom']], ['Shrimp', ['Baja grilled shrimp', 'Grilled shrimp', 'Baja shrimp', 'Camaron'], 9]], TOPS = ['Onion', 'Cilantro', 'Pickled onion', 'Queso fresco', 'Guacamole', 'Salsa', 'Pineapple'];

export const site = {
  slug: 'taco-pina', name: 'Taco Piña', cuisine: 'Mexican', type: 'Restaurant', area: 'Aspen, Colorado',
  tag: 'Mexican cooking in Aspen, made fresh to order.',
  about: 'Taco Piña opened in 2024 to share traditional Mexican cooking with Aspen: birria, pozole, menudo and a long list of tacos, all made fresh to order. We’re locally owned, on Puppy Smith Street, under the pineapple sign.',
  address: [['', '300 Puppy Smith Street, Suite 211, Aspen, CO 81611']],
  phone: [['', '(970) 710-2836']], email: 'admin@tacopinaaspen.com',
  order: ['https://order.toasttab.com/online/taco-pina-300-puppy-smith-211', 'Order online'],
  // Dishes whose own address on that page is known: by dish, or by filling for tacos. With a Toast key, the server finds the rest.
  links: {'12-breakfast-burrito': 'item-12-breakfast-burrito_a886181f-10e0-4638-ae52-27e2fdd401c4', chilaquiles: 'item-chilaquiles_56664672-e25c-45be-bf9f-2361b851a7b1', 'quesadilla-breakfast': 'item-quesadilla-breakfast_e020c5cc-a481-40cb-ae6d-1c531a0cf6b4', Birria: 'item-taco-birria_adc3fbc4-fc56-432c-b222-7435b1fb2e5d'},
  site: 'https://www.tacopinaaspen.com/',
  hours: ['Mon–Fri: 9 AM – 9 PM', 'Sat–Sun: 12 – 9 PM'],
  // The taco bars on their own catering page. They quote prices by phone or email.
  catering: [
    ['Piña Classic', 'Shredded chicken and ground beef', ['Lettuce, pico de gallo and queso', 'Mexican rice and refried beans', 'Chips and salsa']],
    ['Piña Deluxe', 'Grilled chicken, steak and veggie', ['Cilantro, onion, sour cream and more', 'Mexican rice and refried beans', 'Chips and salsa']],
    ['Piña Premium', 'Grilled chicken, steak, veggie and shrimp', ['Cilantro, onion, sour cream and more', 'Mexican rice and refried beans', 'Chips, salsa and guacamole']]],
  menu: [
    ['Breakfast', [
      ['$12 Breakfast Burrito', 'Egg and cheese, with bacon, chorizo, ham or turkey franks', 12, '@piburr', {also: ['Breakfast Burrito', '12 Breakfast Burrito']}],
      ['Chilaquiles', 'Scrambled eggs, beans, queso fresco and pickled onion, in red salsa or green', 18, 'chilaquiles'],
      ['Lupe Torta', 'With egg, in red chile sauce, with pickled onion', 19, 'lupe'],
      ['Quesadilla Breakfast', 'Eggs your way, with guacamole and green salsa', 18, 'breakfast-quesadilla', {also: ['Breakfast Quesadilla']}],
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
      ['Dip Trio', 'Salsa, guacamole, and cheese or bean dip', 22, '@tp-dips'],
      ['Chile Relleno', 'Stuffed with cheese, with red sauce and sour cream', 20, '@tp-relleno']]],
    ['Soups & salads', [
      ['Pozole Verde', 'Pork and hominy in green chile broth, with lettuce, radish and onion', 20, 'p-pozole', {cut: 'pozole', also: ['Pozole']}],
      ['Birriamen', 'Ramen noodles in birria consommé, with slow-cooked beef, cilantro and onion', 20, 'p-birriamen', {cut: 'birriamen', also: ['Birria Ramen']}],
      ['Menudo', 'Tripe and hominy in red chile broth, with onion and lime', 22, 'p-menudo', {also: ['Menudo Bowl']}],
      ['Chicken Tortilla Soup', '', 20, '@tp-tortilla', {also: ['Tortilla Soup']}],
      ['House Salad', '', 18, '@ddsal'],
      ['Taco Salad', '', 20, '@tp-tacosalad']]],
    ['Tostadas & tacos', [
      ['Tostada de Ceviche', 'Shrimp, cucumber and fruit on a crisp corn tortilla, with lime and chile', 23, 'p-ceviche', {cut: 'ceviche', also: ['Playa Tostada', 'Ceviche Tostada']}],
      ['Tuna Tostada', 'Tuna, avocado and onion on a crisp corn tortilla, with chile oil on the side', 'Ask for today’s price', 'p-tuna', {cut: 'tuna'}],
      ['Tostada Tinga Style', 'Shredded chicken, lettuce, guacamole, sour cream and pico de gallo', 21, '@tp-tinga', {also: ['Tinga Tostada']}],
      ['Tacos', 'On corn, with your choice of filling and toppings', 8, '@asada', {or: 'shrimp $9', fillings: FILLINGS, tops: TOPS}]]],
    ['Quesadillas & burritos', [
      ['Crispy Quesabirrias', 'Slow-cooked beef and melted cheese in crisp corn tortillas, with consommé for dipping', 26, 'p-quesabirrias', {cut: 'quesabirrias', also: ['Quesabirria', 'Quesabirria Tacos', 'Quesabirrias']}],
      ['Chimichanga', 'Shredded chicken or ground beef, deep-fried, with cheese sauce, guacamole, pico de gallo and sour cream', 26, 'p-chimichanga', {cut: 'chimichanga'}],
      ['Burrito, dry or wet', 'Your choice of meat, with rice, beans, cheese and pico de gallo. Wet comes covered in salsa.', 22, 'wet-burrito', {or: '$18 without meat', also: ['Classic Burrito', 'Burrito Dry or Wet', 'Wet Burrito']}],
      ['Classic Quesadilla', 'Your choice of meat, with lettuce, pico de gallo, sour cream and guacamole', 24, '@oyquesa', {or: '$20 without meat', also: ['Quesadilla']}],
      ['Piña Burrito', 'Steak, chicken, ham, shrimp and pineapple, with rice, beans and cheese', 24, '@hhb3'],
      ['Del Mar Burrito', 'Shrimp, fish, peppers, onions and mushrooms, with cheese sauce', 26, '@armigb'],
      ['Chile Relleno Burrito', '', 23, '@arbur']]],
    ['Plates', [
      ['Camarones a la Diabla', 'Shrimp simmered in chile, with rice and a house salad. Or order them al mojo.', 32, 'p-camarones', {cut: 'camarones', also: ['Camarones']}],
      ['Piña Fajitas', 'Steak, chicken, shrimp, peppers and onions, served in half a fresh pineapple', 33, 'pina-fajitas'],
      ['Molcajete Mar y Tierra', 'Steak, chicken, shrimp and grilled cheese in a hot skillet, with charred jalapeño', 'Ask for today’s price', 'molcajete', {also: ['Molcajete']}],
      ['Carne Asada', 'With roasted onions, rice and refried beans', 32, '@roastplate'],
      ['Enchiladas', 'Shredded chicken or ground beef, red or green salsa, rice and beans', 29, '@arverd'],
      ['Fajitas', 'Steak, chicken adobo, shrimp or a mix, with peppers and onions', 32, '@fajitas', {also: ['Classic Fajitas']}],
      ['Mushroom & Veggie Fajitas', '', 32, '@tp-vegfaj', {also: ['Veggie Fajitas', 'Vegetarian Fajitas']}],
      ['Meat Plates', 'Chipotle chicken, carnitas, barbacoa or birria, with rice and beans', 'Ask for today’s price', '@tp-meats']]],
    ['Sandwiches', [
      ['Crispy Cheese Birria Sandwich', 'Slow-cooked beef and Chihuahua cheese, with consommé, two salsas, and fries or a salad', 26, 'p-sandwich', {cut: 'sandwich', also: ['Birria Cheese Sandwich', 'Birria Sandwich']}],
      ['Piña Burger', 'With melted cheese and grilled onions, and fries', 26, 'burger', {at: '50% 6%', also: ['Pina Burger', 'Burger']}],
      ['Mexican Torta', 'Your choice of meat on bolillo bread, with refried beans, guacamole, pico de gallo and cheese', 26, '@artor', {also: ['Torta']}],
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

// What the server looks for in Toast. Drinks too, so their prices stay right.
const key = n => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const offers = site.menu.flatMap(([part, items]) => items.map(([name, , , , m = {}]) => ({key: key(name), name, ...(part === 'Breakfast' ? {early: true} : {}), ...(m.also ? {also: m.also} : {}), ...(m.fillings ? {fillings: m.fillings.map(([n, also]) => ({name: n, ...(also ? {also} : {})}))} : {})})));
// build.mjs writes this for the server, which can't read this file
export const files = {'server/taco-pina-menu.mjs': `// Written by build.mjs from data/added/taco-pina.mjs. Change it there.\nexport const page = ${JSON.stringify(site.order[0])};\nexport const links = ${JSON.stringify(site.links, null, 1)};\nexport const offers = ${JSON.stringify(offers, null, 1)};\n`};

export const layout = {pal: ['#16244f', '#ffffff', '#f0b53f', '#0e1836'], card: 'p-quesabirrias', title: ['Pick a slice']};
export const drawing = {};
