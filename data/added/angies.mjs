// Angie's. The pages: custom/angies/site.mjs. The pop-up city: custom/angies/street.mjs
import page from '../../custom/angies/site.mjs';
// Each spread of the menu: [id, name, a line about it, its color, [[dish, what's in it, price or null, photo]…]]. The first dish gets the big plate.
const spreads = [
  ['breakfast', 'Breakfast', 'From 7 in the morning.', '#ffb11f', [
    ['Migas', 'Two eggs scrambled with corn tortillas, onion, cheese and tomato, under ranchero sauce. Beans, potatoes and two tortillas.', null, '@mk-chilaquiles'], ['Huevos rancheros', 'Two eggs any style, ranchero sauce, two tortillas.', null, '@huevostaco'], ['Chorizo con huevo', 'Spicy sausage and eggs.', null, '@ro-chorizo'], ['Breakfast tacos', '', null, '@an-btaco']]],
  ['tacos', 'Puffy tacos', 'The masa puffs up in the fryer. That’s the trick.', '#f4583f', [
    ['Three puffy tacos', '', 16.95, '@an-puff3'], ['One puffy taco', 'You’ll be back for the other two.', 5.95, '@an-puff1'], ['Carnitas taco plate', 'Three of them.', 17.95, '@an-carntaco'], ['Chalupas compuestas', 'Two, with beans, cheese, beef, lettuce, tomato and guacamole.', 17.5, '@an-chalupa'], ['Chicken flautas', 'Three corn tortillas, rolled round chicken and fried.', null, '@an-flauta']]],
  ['enchiladas', 'Enchiladas', 'And a few plates that can’t decide.', '#7a3f87', [
    ['Chicken enchiladas', 'Three, with rice and beans.', 17.75, '@an-ench'], ['Fajita enchiladas', '', 23, '@pienc'], ['Angie’s Special', 'A taco, an enchilada and guacamole salad. Rice, beans, two tortillas.', 17.25, '@an-special'], ['Platillo Plate', 'An enchilada and two tacos. Rice, beans, two tortillas.', 20, '@an-mex'], ['Deluxe Dinner', 'Two enchiladas, a taco and a chalupa with guacamole. Rice, beans, two tortillas.', 20.25, '@an-deluxe']]],
  ['carnitas', 'Carnitas', 'And everything off the hot iron.', '#18a7a0', [
    ['Carnitas plate', 'Rice, beans, lettuce, tomato and two tortillas.', 20, '@an-carn'], ['Fajita plate', 'Beef or chicken, with rice, beans, pico de gallo, sour cream, guacamole and two tortillas.', null, '@ro-sizzle'], ['Fajita a la Mexicana', '', 22.5, '@fajitas'], ['Steak a la Mexicana', '', 22.5, '@an-steak']]],
  ['caldos', 'Caldos', 'For a cold day, or a long night.', '#2f79ad', [
    ['Caldo de res', 'Beef and vegetables.', null, '@ro-res'], ['Caldo de pollo', 'Chicken and vegetables.', null, '@an-cpollo'], ['Menudo', '', null, '@pimenudo']]],
  ['margaritas', 'Margaritas', 'Happy hour is Wednesday to Friday, 4 to 7.', '#e8638a', [
    ['Frozen margarita', '', null, '@an-frozen'], ['Margarita on the rocks', '', null, '@an-rocks'], ['Nachos', '', null, '@an-nachos'], ['Chorizo flameado', 'Melted cheese and chorizo, with five tortillas.', null, '@tp-queso'], ['Guacamole salad', '', null, '@bw-guac'], ['Flan', '', null, '@an-flan']]],
];
export {page};
export const site = {
  slug: 'angies', name: 'Angie’s', cuisine: 'Tex-Mex', type: 'Restaurant', area: 'East 7th Street, East Austin', tag: 'Handmade tortillas and puffy tacos, in a pop-up book of East Austin',
  about: 'Angie’s Mexican Restaurant makes corn tortillas by hand on East 7th Street in Austin. Breakfast, puffy tacos, carnitas, enchiladas and margaritas since the early nineties.',
  address: [['', '1307 E 7th St, Austin, TX 78702']], phone: [['', '(512) 476-5413']], order: [], social: [['Facebook', 'https://www.facebook.com/AngiesMexicanRestaurant'], ['Instagram', 'https://www.instagram.com/angiesmexicanrestaurant/']],
  hours: ['Mon: 7 AM – 4 PM', 'Wed–Thu: 7 AM – 9 PM', 'Fri–Sat: 7 AM – 9:30 PM', 'Sun: 7 AM – 4 PM'],
  // For the wheel: [day, hours, what's on]
  week: [['Sunday', '7 AM to 4 PM', 'Breakfast and lunch'], ['Monday', '7 AM to 4 PM', 'Breakfast and lunch'], ['Tuesday', 'Closed', 'Our day off'], ['Wednesday', '7 AM to 9 PM', 'Happy hour, 4 to 7'], ['Thursday', '7 AM to 9 PM', 'Happy hour, 4 to 7'], ['Friday', '7 AM to 9:30 PM', 'Happy hour, 4 to 7'], ['Saturday', '7 AM to 9:30 PM', 'Breakfast to dinner']],
  spreads, menu: spreads.map(([, n, , , l]) => [n, l.map(([d, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#ffcf78', '#3a1233', '#f4583f', '#fff6e3'], card: 'card', title: ['Everything around here has changed. Except us.', 'Angie’s']};
export const drawing = {};
