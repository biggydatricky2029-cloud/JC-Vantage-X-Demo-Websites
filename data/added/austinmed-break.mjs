// AustinMed Break, the Moroccan food truck on South First, has four pages of its own, made by custom/austinmed-break/site.mjs. The facts and the menu live here.
// Menu and prices: its Uber Eats and AllMenus listings. Address, phone and hours: its Yelp listing, December 2026.
import page from '../../custom/austinmed-break/site.mjs';
import {swatch} from '../../custom/austinmed-break/zellige.js';
export {page};
const RICE = 'With spiced basmati rice and a side salad.';
// The eight tiles of the star: [id, name, photo, what it is, [[which way, price, what's with it]…]]. Photos that start with @ are credited stand-ins from photos/stock/.
const star = [
  ['chicken', 'Chicken shawarma', '@gc2', 'Marinated chicken breast.', [['Wrap', 7.79, 'Pickles and garlic sauce in markouk bread.'], ['Wrap and fries', 10.79, ''], ['Over rice', 10.33, 'Spiced basmati rice, side salad and garlic sauce.']]],
  ['beef', 'Beef and lamb shawarma', '@htbeef', 'Beef and lamb, shaved thin.', [['Wrap', 7.79, 'Tomatoes, pickles, onions and tahini in markouk bread.'], ['Wrap and fries', 10.79, ''], ['Over rice', 10.33, RICE]]],
  ['lamb', 'Lamb kebab', '@am-lamb', 'Two skewers of lamb and vegetables.', [['Over rice', 12.99, 'Spiced basmati rice, side salad and tahini.']]],
  ['falafel', 'Falafel', '@htfal', 'Crushed garbanzo beans, spices, garlic and parsley.', [['Wrap', 7.49, 'Lettuce, onions, tomatoes, pickles and garlic sauce in markouk bread.'], ['Wrap and fries', 8.61, ''], ['Over rice', 10.33, 'With basmati rice.'], ['One to try', .79, 'Just the one falafel.']]],
  ['kofta', 'Kofta', '@rbcp', 'Ground beef and lamb in Moroccan spices.', [['Kebab wrap', 8.99, 'Tomatoes, onions and olives, in the bread you like.'], ['Burger', 10.33, 'Tomatoes, onions, lettuce, cheese, pickles and ranch.'], ['Burger and fries', 12.06, '']]],
  ['gyro', 'Gyro', '@gc7', 'Gyro meat, shaved thin.', [['Wrap', 7.79, 'Tomatoes, pickles, onions, lettuce and tahini in markouk bread.'], ['Over rice', 10.33, RICE]]],
  ['kebab', 'Chicken kebab', '@am-kebab', 'Chicken off the skewer.', [['Over rice', 12.99, RICE]]],
  ['merguez', 'Merguez', '@am-merguez', 'Spiced Moroccan sausage.', [['Wrap', 12.63, '']]]
];
const middle = ['tajine', 'Kofta tajine', '@am-pot', 'Kofta meatballs, tomato sauce and eggs, cooked in the pot.', [['The whole pot', 12.99, 'With French bread or pita.']]];
// What isn't on the star: [name, price, photo, what's in it]
const sides = [['Combo shawarma over rice', 10.33, '@htcombo', 'More than one kind, over rice.'], ['Hummus sandwich', 8.99, '@htcf', 'Hummus, tomatoes, lettuce and onions in pita.'], ['Greek salad', 10.33, '@am-greek', ''], ['AustinMed special salad', 9.33, '@greek2', ''], ['Veggies plate', 10.33, '@am-veg', ''], ['Hummus and pita', 3.99, '@am-hummus', 'Garbanzo beans, tahini, garlic, lemon and olive oil.'], ['Fries', 3.99, '@fries', ''], ['Cheesecake', 4.48, '@cheesecake2', '']];
const all = [middle, ...star].flatMap(([, n, , what, l]) => l.map(([way, p, d]) => [way === 'The whole pot' ? n : `${n}, ${way.toLowerCase()}`, d || what, p]));
export const site = {
  slug: 'austinmed-break', name: 'AustinMed Break', cuisine: 'Moroccan, Mediterranean, halal', type: 'Food truck', area: 'South Austin',
  tag: 'Moroccan food on South First, until 3 on weekend nights.', about: 'A halal Moroccan food truck on South First in Austin: kofta tajine, shawarma, falafel, kebabs and merguez. Open until 3 AM on Friday and Saturday nights.',
  address: [['', '1502 S 1st St, Austin, TX 78704']], phone: [['', '(512) 994-9857']], hours: ['Mon–Thu: 11 AM – 10 PM', 'Fri: 1:30 PM – 3 AM', 'Sat: 12 PM – 3 AM', 'Sun: 2 PM – 11 PM'],
  star, middle, sides, extra: 'Extra sauce or cheese is 79¢, and another pita is 56¢.', menu: [['On the star', all], ['On the side', sides.map(([n, p, , d]) => [n, d, p])]]
};
export const INKS = {petal: ['#2b3fd0', '#1b2a94'], star: '#fff3dc', button: '#ffb81c', cross: '#cf5b36', link: ['#1f7d5c', '#fff3dc', '#1f7d5c', '#fff3dc']};
export const files = {'photos/austinmed-break/zellige.svg': `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" fill="#e6d7b6"/><g stroke="#e6d7b6" stroke-width="1.7" stroke-linejoin="round">${swatch(120, INKS)}</g></svg>\n`};
export const layout = {pal: ['#2436bd', '#fff3dc', '#ffb81c', '#151a45'], card: 'card', title: ['Lift the lid']};
export const drawing = {};
