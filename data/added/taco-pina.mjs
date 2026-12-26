// Taco Piña in Aspen has a page of its own, made by custom/taco-pina/page.mjs. The facts and the menu live here.
// Menu: their printed menu from spring 2025, plus the printed menu in one of the supplied photos. Birriamen's price is from online ordering.
// Breakfast: the current breakfast menu, supplied December 2026.
// A dish is [name, description, price, photo, {cut: name of the cut-out, note}].
import page from '../../custom/taco-pina/page.mjs';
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
      ['$12 Breakfast Burrito', 'Egg, cheese, and your choice of bacon, chorizo, ham or turkey franks.', 12],
      ['Chilaquiles', 'With red salsa or green. Rojos o verdes.', 18],
      ['Huevos Rancheros', '', 18],
      ['Lupe Torta', '', 19],
      ['Quesadilla Breakfast', 'With your choice of eggs', 18],
      ['Omelet a la Mexicana', '', 18],
      ['Skillet', '', 18],
      ['Dos Street Tacos', '', 18],
      ['Burrito', '', 18],
      ['Avocado Toast', '', 18],
      ['Two Pancakes', 'Yes, two.', 18]]],
    ['Starters', [
      ['Chips + Guacamole', 'The tray’s bigger than it looks.', 14, 'p-guac', {cut: 'guac'}],
      ['Street Corn', 'Mayo, lime, garlic, queso fresco, and chips to scoop it with. Add birria for $5. We would.', 12, 'p-corn'],
      ['Chips + Salsa', 'You were going to order it anyway.', 6, 'p-salsa'],
      ['Queso Fundido', 'Melted cheese and chorizo, pico de gallo, tortillas', 15],
      ['Loaded Nachos', '', 16],
      ['Dip Trio', 'Salsa, guacamole, and cheese or bean dip', 14],
      ['Chile Relleno', 'Stuffed with cheese, with red sauce and sour cream', 13],
      ['Classic Ceviche', 'Shrimp, cucumber, tomato, lime, jalapeño, avocado', 20]]],
    ['Soups & salads', [
      ['Pozole Verde', 'Pork and hominy in green chile broth, with lettuce, radish and onion.', [['Cup', 9], ['Bowl', 16]], 'p-pozole', {cut: 'pozole'}],
      ['Birriamen', 'Ramen noodles in birria consommé, with slow-cooked beef, cilantro and onion.', 20, 'p-birriamen', {cut: 'birriamen'}],
      ['Menudo', 'Tripe and hominy in red chile broth, with onion and lime. Good morning.', 18, 'p-menudo'],
      ['Chicken Tortilla Soup', '', [['Cup', 9], ['Bowl', 16]]],
      ['House Salad', '', 16],
      ['Taco Salad', '', 17]]],
    ['Tostadas & tacos', [
      ['Tostada de Ceviche', 'Shrimp, cucumber and fruit piled on a crispy corn tortilla, with lime and chile.', 16, 'p-ceviche', {cut: 'ceviche'}],
      ['Tuna Tostada', 'Tuna, avocado and onion under a wild crispy tangle. Chile oil on the side.', 'Ask for today’s price', 'p-tuna', {cut: 'tuna'}],
      ['Tostada Tinga Style', 'Shredded chicken, lettuce and guacamole, with fries or a house salad', 15],
      ['Tacos', 'Birria, barbacoa, carnitas, pastor, steak, chicken, ground beef, mushroom and veggie, or shrimp', '$5 to $9 each']]],
    ['Quesadillas & burritos', [
      ['Crispy Quesabirrias', 'Crispy corn tortillas, slow-cooked beef and melted cheese. Dunk them in the consommé.', 23, 'p-quesabirrias', {cut: 'quesabirrias'}],
      ['Chimichanga', 'Deep-fried and stuffed with shredded chicken or ground beef. Cheese sauce, guacamole, pico de gallo and sour cream.', 24, 'p-chimichanga', {cut: 'chimichanga'}],
      ['Classic Quesadilla', '', 16],
      ['Burrito, dry or wet', 'Rice, beans, cheese and pico de gallo', 16],
      ['Chile Relleno Burrito', '', 19],
      ['Piña Burrito', 'Steak, chicken, ham, shrimp and pineapple, with rice, beans and cheese', 23],
      ['Del Mar Burrito', 'Shrimp, fish, peppers, onions and mushrooms, with cheese sauce', 24]]],
    ['Plates', [
      ['Camarones a la Diabla', 'Shrimp simmered in chile, with rice and a house salad. Order it al mojo if the devil’s not your thing.', 29, 'p-camarones', {cut: 'camarones'}],
      ['Piña Fajitas', 'Steak, chicken, shrimp, peppers and onions, served on half a fresh pineapple. An actual pineapple.', 29],
      ['Fajitas', 'Steak, chicken adobo, shrimp, or a mix', 29],
      ['Mushroom & Veggie Fajitas', '', 27],
      ['Enchiladas', 'Shredded chicken or ground beef, red or green salsa, rice and beans', 26],
      ['Carne Asada or Chipotle Chicken', 'Roasted onions, rice and refried beans', 29],
      ['Carnitas, Barbacoa or Birria', 'Guacamole, pico de gallo, sour cream, rice and beans', 29]]],
    ['Sandwiches', [
      ['Crispy Cheese Birria Sandwich', 'Slow-cooked beef and Chihuahua cheese, with cilantro and onion. Comes with consommé, two salsas, and fries or a salad.', 28, 'p-sandwich', {cut: 'sandwich'}],
      ['Steak & Cheese', '', 28],
      ['Chipotle Chicken', 'Chipotle aioli, lettuce and guacamole', 28],
      ['Mexican Torta', 'Bolillo bread, refried beans, guacamole, pico de gallo, cheese and your choice of meat', 28]]],
    ['Margaritas', [
      ['Frozen Margarita', 'This one’s a two-tone. Go ahead, give it a stir.', 12, 'p-frozen', {cut: 'frozen'}],
      ['Chile-Rim Margarita', 'Same margarita, louder rim.', 12, 'p-chilerim', {cut: 'chilerim'}],
      ['House Margarita, Rocks', 'Salt, lime, done. $8 without the alcohol.', 12, 'p-rocks', {cut: 'rocks'}],
      ['Chili Piña', 'Casamigos Blanco, jalapeño pineapple juice, lime, Tajín', 18],
      ['Spicy Guava Margarita', '', 20],
      ['Paloma', '', 18],
      ['Mezcal Negroni', '', 18],
      ['Bloody Maria', '', 12],
      ['Michelada', '', 10],
      ['Beer', '', 5],
      ['Wine by the glass', '', 12],
      ['A liter of margarita', '', 48],
      ['A gallon of margarita', 'You know who you are.', 150]]],
    ['Sweets & kids', [
      ['Churros', '', 10],
      ['Homemade Cake', 'Ask what kind', 10],
      ['Kids’ Taco', 'With rice and beans', 10],
      ['Kids’ Cheese Quesadilla', 'With rice and beans', 10]]]]
};
export const layout = {pal: ['#1f2d6e', '#ffffff', '#ffcd3c', '#141c4a'], card: 'p-quesabirrias', title: ['Slice the piña']};
export const drawing = {};
