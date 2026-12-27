// El Borrego de Oro. The pages: custom/el-borrego-de-oro/site.mjs
import page from '../../custom/el-borrego-de-oro/site.mjs';
// Each band of the serape: [id, name, a line about it, its colors from the edge in, [[dish, what's in it, price or null, photo]…]]
const bands = [
  ['birria', 'Birria', 'What we’re named after, and what you came for.', ['#4d0710', '#a5121c', '#e23a22', '#ff8a34', '#ffd07a'], [
    ['Birria plate', 'Slow-cooked lamb with onion and tomato, rice and beans.', null, '@bo-plate'], ['Birria soup', 'Lamb consomé, with corn or flour tortillas.', 10.5, '@bo-soup'], ['Cabrito plate', 'Goat in guajillo sauce, with a little guacamole salad.', 12.95, '@bo-cabrito'], ['Cabrito soup', 'Goat consomé.', 12.95, '@goat']]],
  ['breakfast', 'Breakfast', 'All day, from the minute we open.', ['#7a3200', '#d96a00', '#ffa51a', '#ffd35c', '#fff0bd'], [
    ['Breakfast tacos', 'Try the potato and egg.', null, '@bo-btaco'], ['Migas', 'Eggs scrambled with crisp tortilla.', null, '@mk-chilaquiles'], ['Chilaquiles', 'In red sauce, with two eggs.', null, '@chila2'], ['Breakfast burrito', 'Everything in one tortilla.', null, '@bo-burrito']]],
  ['caldos', 'Caldos', 'Big bowls.', ['#450b38', '#94155e', '#dd2a7c', '#ff7dae', '#ffd3e2'], [
    ['Caldo de res', 'Beef shank, squash, carrots, corn and potatoes. Rice on the side.', 10.95, '@bo-res'], ['Tortilla soup', 'Chicken, rice, corn, avocado, Monterrey cheese and tortilla strips.', 8.95, '@bo-tortilla'], ['Menudo', 'Tripe in red chile broth.', 8.99, '@pimenudo'], ['Caldo de camarón', 'Shrimp with carrots and potatoes.', 13.95, '@bo-camaron']]],
  ['enchiladas', 'Enchiladas', 'By the three, or with a little of everything.', ['#08352a', '#0d7350', '#2bb069', '#a4dc72', '#f0f6ae'], [
    ['Mole enchiladas', 'Three, with Monterrey cheese or chicken, under mole and melted cheese.', 10.5, '@bo-mole'], ['Enchiladas', 'Three, with cheese, ground beef or chicken. Pick your salsa.', 10.95, '@bo-ench'], ['Combo 1', 'An enchilada, a crispy taco and a tamale.', 8.95, '@arcomb'], ['Combo 2', 'Two enchiladas, a crispy taco and a guacamole salad.', 10.95, '@bo-puffed'], ['Combo 3', 'Two enchiladas, a crispy taco, a tamale and guacamole.', 11.95, '@bo-tamal']]],
  ['platillos', 'Platillos', 'With rice and beans.', ['#171450', '#2f2fa3', '#4b6ae0', '#8db2ff', '#dde8ff'], [
    ['Carne guisada', 'Tender beef tips in gravy.', 11.95, '@bo-guisada'], ['Steak ranchero', 'Grilled steak under ranchero salsa.', 11.95, '@bo-ranchero'], ['Carne asada', 'Beef, straight off the grill.', 11.95, '@bo-asada'], ['T-bone steak', 'For the very hungry.', 15.95, '@bo-tbone'], ['Pollo a la Mexicana', 'Chicken with tomato, onion and chile.', 10.95, '@bo-pollo']]],
  ['tacos', 'Tacos', 'And quesadillas, and things to share.', ['#05384a', '#0a7685', '#17b3ae', '#8ce4cf', '#e6fff2'], [
    ['Tacos', 'One at a time.', 2.5, '@bo-taco'], ['Crispy taco plate', '', 9.95, '@bo-crisp'], ['Fish tacos', '', 9.95, '@fishtacos'], ['Fajita quesadillas', '', 10.95, '@lt-ques'], ['Spinach and mushroom quesadillas', '', 8.95, '@bo-spinach'], ['Cheese quesadillas', '', 7.95, '@quesadilla'], ['Queso flameado', '', 7.95, '@tp-queso'], ['Stuffed jalapeños', '', 6.5, '@bo-jala']]],
  ['mariscos', 'Mariscos', 'Shrimp four ways, and fish.', ['#2a0d50', '#5e209b', '#954cd2', '#cc97f0', '#f4e2ff'], [
    ['Camarones a la diabla', 'Hot.', 15.95, '@bo-diabla'], ['Camarones al mojo de ajo', 'In garlic.', 13.95, '@bo-mojo'], ['Camarones rancheros', '', 13.95, '@bo-rancheros'], ['Camarones en chipotle', '', 13.95, '@bo-chipotle'], ['Mojarra frita', 'A whole fish, fried.', 10.95, '@bo-mojarra'], ['Grilled tilapia', '', 12.95, '@bo-tilapia'], ['Ceviche tostada', '', 3.95, '@bo-cevtost'], ['Coctel de camarón', '', 10.95, '@bo-coctel']]],
];
const drinks = [['Aguas frescas', '', 2.5], ['Jarritos', '', 2], ['Iced tea', '', 2.25], ['Coffee', '', 2.25]];
export {page};
export const site = {
  slug: 'el-borrego-de-oro', name: 'El Borrego de Oro', cuisine: 'Mexican, birria', type: 'Restaurant', area: 'South Congress, South Austin', tag: 'Lamb birria, breakfast all day, and a ram sewn in gold thread',
  about: 'El Borrego de Oro cooks Michoacán-style lamb birria, caldos and breakfast all day at 3900 South Congress in Austin, with tortillas made by hand.',
  address: [['', '3900 S Congress Ave, Austin, TX 78704']], phone: [['', '(512) 383-0031']], order: [], social: [],
  hours: ['Mon–Tue: 6:30 AM – 2:30 PM', 'Wed: 6:30 AM – 3 PM', 'Thu: 6:30 AM – 3:30 PM', 'Fri: 6:30 AM – 3 PM', 'Sat–Sun: 7 AM – 5 PM'],
  bands, drinks, menu: [...bands.map(([, n, , , l]) => [n, l.map(([d, t, p]) => [d, t, p])]), ['Drinks', drinks]],
};
export const layout = {pal: ['#17141a', '#fff3da', '#ffb92e', '#17141a'], card: 'card', title: ['Lamb birria and breakfast all day', 'El Borrego de Oro']};
export const drawing = {};
