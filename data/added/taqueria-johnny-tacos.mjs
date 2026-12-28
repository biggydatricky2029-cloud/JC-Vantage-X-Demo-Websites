// Taqueria Johnny Tacos, a taco truck on East Cesar Chavez. The pages: custom/taqueria-johnny-tacos/site.mjs
// Menu and prices come from its Uber Eats and DoorDash pages, December 2026. Hours, address and phone: Yelp, the Chamber of Commerce and the truck's ordering page.
import page from '../../custom/taqueria-johnny-tacos/site.mjs';
// key, name, what's on it, price, photo. The tacos are also the slices of the tray on the front page.
const food = {
  Tacos: [
    ['pastor', 'Al pastor', 'Marinated pork, grilled pineapple, grilled onion and cilantro', 4, '@lt-pastor'],
    ['bistek', 'Bistek', 'Steak with onion, cilantro and queso fresco', 4, '@bistec'],
    ['campechano', 'Campechano', 'Beef fajita and chorizo, grilled pineapple, grilled onion, cilantro and queso fresco', 4, '@campechano'],
    ['barbacoa', 'Barbacoa', 'Slow-cooked beef', 4, '@barbacoa'],
    ['res', 'Beef fajita', 'Grilled peppers and onion, pico de gallo, lettuce and cheese', 4, '@fajitataco'],
    ['pollo', 'Chicken fajita', 'Grilled chicken, the fajita way', 4, '@lt-pollo'],
    ['guisada', 'Carne guisada', 'Stewed beef with lettuce, pico de gallo and mixed cheese', 4, '@jm-guisadataco'],
    ['pulled', 'Pulled pork', 'With lettuce, pico de gallo and mixed cheese', 4, '@egcoch'],
    ['shrimp', 'Shrimp', 'Grilled, with lettuce, pico de gallo, guacamole and chipotle mayo', 4, '@jt-shrimp'],
    ['islander', 'Islander', 'Teriyaki chicken, grilled pineapple, lettuce, pico de gallo and mixed cheese', 4, '@jt-island'],
    ['east', 'East Side', 'Yellow squash, zucchini and spinach', 4, '@jt-east'],
    ['south', 'South Side', 'Mushrooms, potato, grilled bell pepper and avocado', 4, '@jt-south'],
    ['bean', 'Bean & cheese', 'You know what it is', 4, '@lt-frijol']],
  Specials: [
    ['birria', 'Three birria tacos', 'With cheese, and a cup of consomé to dip them in', 13, '@quesabirria'],
    ['minis', 'Five mini tacos', 'Al pastor or bistek, with onion, cilantro, queso fresco and guacamole', 13, '@jt-mini'],
    ['locos', 'Tacos Locos', 'Three tacos with melted mozzarella and your choice of filling, plus grilled onions and a whole jalapeño', 12, '@jt-locos'],
    ['qbirria', 'Birria quesadilla', 'Birria and cheese, with consomé', 14, '@quesabirria2']],
  Quesadillas: [
    ['qfajita', 'Fajita quesadilla', 'Beef or chicken', 13, '@smque'], ['qshrimp', 'Shrimp quesadilla', 'Grilled shrimp and melted cheese', 13, '@emquesa'], ['qbistec', 'Bistek quesadilla', 'Steak and melted cheese', 13, '@mo-ques'], ['gringa', 'La Gringa', 'Al pastor, grilled ham, cheese and grilled pineapple', 12, '@gringa'], ['qveg', 'Vegetarian quesadilla', 'All the vegetables, all the cheese', 12, '@bo-spinach'], ['sincro', 'Sincronizada', 'Grilled ham and white cheese', 11, '@oyques']],
  'Tortas & burritos': [
    ['diabla', 'La Diabla', 'A torta with grilled beef, chorizo, refried beans, white cheese, onion and cilantro', 13, '@jt-diabla'], ['southwest', 'The Southwestern', 'A torta with fajita, sausage, a fried egg, beans, lettuce, tomato, white cheese and pickled jalapeños', 14, '@jt-southwest'], ['tpastor', 'Al pastor torta', 'Marinated pork, grilled pineapple, jalapeños and mozzarella', 13, '@jt-pastor'], ['tbistek', 'Bistek torta', 'Steak on a toasted roll', 13, '@jt-bistek'],
    ['bfajita', 'Fajita burrito', 'Beef or chicken', 13, '@arbur'], ['bpastor', 'Al pastor burrito', 'The best taco, rolled up big', 13, '@lt-burrito'], ['azteca', 'Burrito Azteca', 'Beef fajita and grilled shrimp, beans, lettuce, pico de gallo, sour cream, avocado and cheese', 15, '@bw-babs']],
  'On the side': [
    ['papas', 'Papas locas', 'Fries with chicken or beef fajita, melted cheese, sour cream and jalapeños', 12, '@papaslocas'], ['nachos', 'Nachos', 'Fajita, beans, melted cheese, lettuce, tomato, sour cream and jalapeños', 13, '@ro-nachos'], ['compuesto', 'Queso compuesto', 'Queso with fajita, chorizo, grilled pineapple and onion', 10, '@jm-conqueso'], ['queso', 'Chips & queso', 'Melted cheese with pico de gallo', 8, '@tp-queso'], ['poppers', 'Jalapeño poppers', 'Ten of them, with ranch', 10, '@jt-popper'], ['fries', 'Fries', '', 5, '@fries']]
};
export {page};
export const site = {
  slug: 'taqueria-johnny-tacos', name: 'Taqueria Johnny Tacos', cuisine: 'Mexican, tacos', type: 'Food truck', area: 'East Cesar Chavez', tag: 'Give it a spin',
  about: 'Taqueria Johnny Tacos is a taco truck on East Cesar Chavez in Austin. Thirteen kinds of taco for $4 each, plus birria, tortas and papas locas, from 5 PM until 2 AM.',
  address: [['', '1910 E Cesar Chavez St, Austin, TX 78702']], phone: [['', '(512) 596-8778']],
  order: ['https://www.ubereats.com/store/taqueria-johnny-tacos-cesar-chavez-st/XBv6bueIXjOfh3A84wNTsw', 'Order on Uber Eats'],
  hours: ['Tue–Sun: 5 PM – 2 AM'],
  food, menu: Object.entries(food).map(([g, l]) => [g, l.map(([, n, t, p]) => [n, t, p])])
};
export const layout = {pal: ['#1a0f33', '#fff1cf', '#ffc12e', '#2a0c1c'], card: 'card', title: ['Give it a spin', 'Taqueria Johnny Tacos']};
export const drawing = {};
