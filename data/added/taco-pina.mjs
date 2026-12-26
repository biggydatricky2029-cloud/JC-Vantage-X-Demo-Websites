// Taco Piña in Aspen has eight pages of its own, made by custom/taco-pina/site.mjs. The facts and the menu live here.
// Dishes: their printed menu, plus the printed menu in one of the supplied photos. Breakfast: supplied December 2026.
// Prices: their Toast ordering page, the version with the $12 breakfast burrito (December 2026). A dish that isn't on it says to ask.
// A dish is [name, description, price, photo, {cut: name of the cut-out}]. A photo that starts with @ is a credited stand-in from photos/stock/.
import page from '../../custom/taco-pina/site.mjs';
export {page};

export const site = {
  slug: 'taco-pina', name: 'Taco Piña', cuisine: 'Mexican', type: 'Restaurant', area: 'Aspen, Colorado',
  tag: 'Mexican food at 8,000 feet.',
  about: 'We opened in 2024 to share traditional Mexican cooking with a mountain town. Birria, pozole, menudo, and a long list of tacos, all made fresh to order. We’re locally owned, and there’s a big neon pineapple on the wall. You’ll know you’re in the right place.',
  address: [['', '300 Puppy Smith Street, Suite 211, Aspen, CO 81611']],
  phone: [['', '(970) 710-2836']],
  order: ['https://order.toasttab.com/online/taco-pina-300-puppy-smith-211', 'Order takeout'],
  site: 'https://www.tacopinaaspen.com/',
  hours: ['Mon–Fri: 9 AM – 9 PM', 'Sat–Sun: 12 – 9 PM'],
  menu: [
    ['Breakfast', [
      ['$12 Breakfast Burrito', 'Egg, cheese, and your choice of bacon, chorizo, ham or turkey franks.', 12, '@piburr'],
      ['Chilaquiles', 'With red salsa or green. Rojos o verdes.', 18, '@chila2'],
      ['Huevos Rancheros', '', 18, '@mk-huevos'],
      ['Lupe Torta', '', 19, '@smtor'],
      ['Quesadilla Breakfast', 'With your choice of eggs', 18, '@smbre2'],
      ['Omelet a la Mexicana', '', 18, '@mk-veggieomelette'],
      ['Skillet', '', 18, '@brisketbowl'],
      ['Dos Street Tacos', '', 18, '@btacos'],
      ['Burrito', '', 18, '@shbegg'],
      ['Avocado Toast', '', 18, '@avotoast'],
      ['Two Pancakes', 'Yes, two.', 18, '@pancakes']]],
    ['Starters', [
      ['Chips + Guacamole', 'The tray’s bigger than it looks.', 20, 'p-guac', {cut: 'guac'}],
      ['Street Corn', 'Mayo, lime, garlic, queso fresco, and chips to scoop it with. Add birria. We would.', 16, 'p-corn'],
      ['Chips + Salsa', 'You were going to order it anyway.', 9, 'p-salsa'],
      ['Queso Fundido', 'Melted cheese and chorizo, pico de gallo, tortillas', 23, '@tp-queso'],
      ['Loaded Nachos', 'Beans, cheese, lettuce, pico de gallo, sour cream and guacamole', 22, '@tp-nachos'],
      ['Dip Trio', 'Salsa, guacamole, and cheese or bean dip', 22, '@tp-dips'],
      ['Chile Relleno', 'Stuffed with cheese, with red sauce and sour cream', 20, '@tp-relleno'],
      ['Classic Ceviche', 'Shrimp, cucumber, tomato, lime, jalapeño, avocado', 25, '@emcam']]],
    ['Soups & salads', [
      ['Pozole Verde', 'Pork and hominy in green chile broth, with lettuce, radish and onion.', 20, 'p-pozole', {cut: 'pozole'}],
      ['Birriamen', 'Ramen noodles in birria consommé, with slow-cooked beef, cilantro and onion.', 20, 'p-birriamen', {cut: 'birriamen'}],
      ['Menudo', 'Tripe and hominy in red chile broth, with onion and lime. Good morning.', 22, 'p-menudo'],
      ['Chicken Tortilla Soup', '', 20, '@tp-tortilla'],
      ['House Salad', '', 18, '@ddsal'],
      ['Taco Salad', '', 20, '@tp-tacosalad']]],
    ['Tostadas & tacos', [
      ['Tostada de Ceviche', 'Shrimp, cucumber and fruit piled on a crispy corn tortilla, with lime and chile.', 23, 'p-ceviche', {cut: 'ceviche'}],
      ['Tuna Tostada', 'Tuna, avocado and onion under a wild crispy tangle. Chile oil on the side.', 'Ask for today’s price', 'p-tuna', {cut: 'tuna'}],
      ['Tostada Tinga Style', 'Shredded chicken, lettuce, guacamole, sour cream and pico de gallo', 21, '@tp-tinga'],
      ['Tacos', 'Birria, barbacoa, carnitas, pastor, steak, chicken, ground beef, mushroom and veggie, or shrimp', '$8 each, shrimp $9', '@asada']]],
    ['Quesadillas & burritos', [
      ['Crispy Quesabirrias', 'Crispy corn tortillas, slow-cooked beef and melted cheese. Dunk them in the consommé.', 26, 'p-quesabirrias', {cut: 'quesabirrias'}],
      ['Chimichanga', 'Deep-fried and stuffed with shredded chicken or ground beef. Cheese sauce, guacamole, pico de gallo and sour cream.', 26, 'p-chimichanga', {cut: 'chimichanga'}],
      ['Classic Quesadilla', 'Your choice of meat, with lettuce, pico de gallo, sour cream and guacamole', '$24, or $20 without meat', '@oyquesa'],
      ['Burrito, dry or wet', 'Your choice of meat, with rice, beans, cheese and pico de gallo', '$22, or $18 without meat', '@tp-burrito'],
      ['Chile Relleno Burrito', '', 23, '@arbur'],
      ['Piña Burrito', 'Steak, chicken, ham, shrimp and pineapple, with rice, beans and cheese', 24, '@hhb3'],
      ['Del Mar Burrito', 'Shrimp, fish, peppers, onions and mushrooms, with cheese sauce', 26, '@armigb']]],
    ['Plates', [
      ['Camarones a la Diabla', 'Shrimp simmered in chile, with rice and a house salad. Order it al mojo if the devil’s not your thing.', 32, 'p-camarones', {cut: 'camarones'}],
      ['Piña Fajitas', 'Steak, chicken, shrimp, peppers and onions, served on half a fresh pineapple. An actual pineapple.', 33, '@tp-pinafaj'],
      ['Fajitas', 'Steak, chicken adobo, shrimp, or a mix', 32, '@fajitas'],
      ['Mushroom & Veggie Fajitas', '', 32, '@tp-vegfaj'],
      ['Enchiladas', 'Shredded chicken or ground beef, red or green salsa, rice and beans', 29, '@arverd'],
      ['Carne Asada', 'Roasted onions, rice and refried beans', 32, '@roastplate'],
      ['Meat Plates', 'Chipotle chicken, carnitas, barbacoa or birria, with rice and beans', 'Ask for today’s price', '@tp-meats']]],
    ['Sandwiches', [
      ['Crispy Cheese Birria Sandwich', 'Slow-cooked beef and Chihuahua cheese, with cilantro and onion. Comes with consommé, two salsas, and fries or a salad.', 26, 'p-sandwich', {cut: 'sandwich'}],
      ['Mexican Torta', 'Bolillo bread, refried beans, guacamole, pico de gallo, cheese and your choice of meat', 26, '@artor'],
      ['Steak & Cheese', '', 'Ask for today’s price', '@tp-steak'],
      ['Chipotle Chicken', 'Chipotle aioli, lettuce and guacamole', 'Ask for today’s price', '@wkjsand']]],
    ['Margaritas', [
      ['Frozen Margarita', 'This one’s a two-tone. Go ahead, give it a stir.', 10, 'p-frozen', {cut: 'frozen'}],
      ['Chile-Rim Margarita', 'Same margarita, louder rim.', 10, 'p-chilerim', {cut: 'chilerim'}],
      ['House Margarita, Rocks', 'Salt, lime, done. $8 without the alcohol.', 10, 'p-rocks'],
      ['Chili Piña', 'Casamigos Blanco, jalapeño pineapple juice, lime, Tajín', 18, '@tp-chilipina'],
      ['Spicy Guava Margarita', '', 20, '@tp-guava'],
      ['Paloma', '', 18, '@tp-paloma'],
      ['Mezcal Negroni', '', 18, '@ph-negroni'],
      ['Bloody Maria', '', 12, '@mk-bloody'],
      ['Michelada', '', 12, '@tp-michelada'],
      ['Beer', '', 6, '@tp-beer'],
      ['Wine by the glass', '', 12, '@tp-wine'],
      ['A liter of margarita', '', 48],
      ['A gallon of margarita', 'You know who you are.', 150]]],
    ['Sweets & kids', [
      ['Churros', '', 10, '@tp-churros'],
      ['Homemade Cake', 'Ask what kind', 10, '@tp-cake'],
      ['Kids’ Taco', 'With rice and beans', 15, '@emcrisp'],
      ['Kids’ Cheese Quesadilla', 'With rice and beans', 15, '@emquesa']]]]
};
export const layout = {pal: ['#1f2d6e', '#ffffff', '#ffcd3c', '#141c4a'], card: 'p-quesabirrias', title: ['Slice the piña']};
export const drawing = {};
