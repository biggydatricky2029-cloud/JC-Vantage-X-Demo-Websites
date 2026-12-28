// Bread Boat, Georgian khachapuri in East Austin. The pages: custom/bread-boat/site.mjs
// Menu, prices, hours and both addresses come from the restaurant's own website, breadboattx.com. So do the photos of the boats, the round pies and the small plates.
import page from '../../custom/bread-boat/site.mjs';
// [key, name, what it is, price, {bottle: its price by the bottle, only: 'bottle' when there's no glass, marks: what to say about diets}]
const boats = [
  ['adjaruli', 'Adjaruli Khachapuri', 'The classic: cheese, butter and an egg', 17.9],
  ['beef', 'Beef Boat', 'Half the classic, half slow-braised beef with tomatoes and Georgian spices', 19.9],
  ['chicken', 'Chicken Boat', 'Half the classic, half chicken with garlic and herbs', 17.9],
  ['bean', 'Smoky Bean Boat', 'Half the classic, half spiced kidney beans with pickled red pepper and crispy bacon', 17.9],
  ['veggie', 'Veggie Boat', 'Half the classic, half tomato and bell pepper stew', 17.9, {marks: 'Vegetarian'}]];
const pies = [
  ['kubdari', 'Kubdari', 'From the Svaneti mountains: spiced ground beef, onions and herbs, sealed in bread', 22.9],
  ['megruli', 'Megruli', 'Cheese on the inside, and more of it baked on top', 20.9],
  ['imeruli', 'Imeruli', 'From Imereti: round, golden and full of melted cheese', 18.9],
  ['lobiani', 'Lobiani', 'From Racha: mashed kidney beans, smoky bacon, onions and herbs', 18.9]];
const small = [
  ['kharcho', 'Kharcho', 'Beef stew with Georgian spices, and house bread', 14.5],
  ['pkhali', 'Pkhali Platter', 'Green beans, beets, carrots and bell pepper with walnut paste and pomegranate', 12.5, {marks: 'Vegan, has nuts'}],
  ['beets', 'Beets in Tkemali', 'Roasted beets in sour plum sauce', 7.5, {marks: 'Vegan, has nuts'}],
  ['cake', 'Ideal Cake', 'Golden layers, honey and walnuts', 7, {marks: 'Has nuts'}],
  ['kada', 'Georgian Kada', 'Flaky pastry with a sweet walnut filling', 6, {marks: 'Has nuts'}],
  ['bread', 'House Bread', 'A small one, for dipping', 1],
  ['sauce', 'House Sauce', 'Spicy, and made here', 1]];
const wine = [
  ['rkatsiteli', 'Dila-O Rkatsiteli-Mtsvane', 'Amber. Honey and melon. A good first one', 9, {bottle: 30}],
  ['kisi', 'Orgo Kisi', 'Amber, from Georgia’s Kisi grape', 38, {only: 'bottle'}],
  ['sesikeli', 'Sesikeli Rkatsiteli', 'Amber, deep, from a tiny family winery', 50, {only: 'bottle'}],
  ['saperavi', 'Dila-O Saperavi', 'Red, dry, old vines. Cherry and cracked pepper', 9, {bottle: 30}],
  ['nika', 'Nika Red Blend', 'Red, dry. Fourteen grapes that had nearly disappeared', 12, {bottle: 50}],
  ['kindzmarauli', 'Teliani Kindzmarauli', 'Red, semi-sweet. Plum and rose', 9, {bottle: 30}]];
const drinks = [
  ['lager', 'Kazbegi Georgian Lager', 'A crisp pilsner', 8],
  ['lemonade', 'Georgian Lemonade', 'Tarragon, pear, lemon or mandarin', 4],
  ['tea', 'Georgian Black Tea', '', 3.5],
  ['coffee', 'Brewed Coffee', '', 3.5],
  ['water', 'Sparkling Water', '', 4],
  ['zero', 'Coke Zero', '', 3],
  ['cola', 'Mexican Cola', '', 4]];
const food = [['boats', 'Boats', boats], ['pies', 'Round pies', pies], ['small', 'Small plates and sweets', small], ['wine', 'Wine', wine], ['drinks', 'Everything else to drink', drinks]];
export {page};
export const site = {
  slug: 'bread-boat', name: 'Bread Boat', cuisine: 'Georgian, khachapuri', type: 'Restaurant', area: 'East 7th', tag: 'Stir the egg in',
  about: 'Bread Boat bakes Georgian khachapuri on East 7th Street: boats of bread filled with cheese, butter and an egg, round pies from the mountains, and wine aged in clay. Every boat is shaped by hand and baked to order.',
  address: [['', '1912 E 7th St, Ste D, Austin, TX 78702']], phone: [['', '(512) 284-9195']], mail: 'info@breadboattx.com',
  order: [['Order online', 'https://order.toasttab.com/online/bread-boat-1912-e-7th-street-suite-d']], social: [['Instagram', 'https://www.instagram.com/breadboattx/'], ['TikTok', 'https://www.tiktok.com/@breadboattx']],
  hours: ['Tue–Thu: 11 AM – 8 PM', 'Fri: 11 AM – 9 PM', 'Sat: 10 AM – 9 PM', 'Sun: 10 AM – 8 PM', 'Mon: Closed'],
  // Days that don't follow the usual hours, in minutes. 0 means closed. Both places keep them.
  special: {'2026-12-31': [660, 900], '2027-01-01': 0},
  ports: [
    {key: 'austin', city: 'Austin', street: '1912 E 7th St, Suite D', town: 'Austin, TX 78702', phone: '(512) 284-9195', order: 'https://order.toasttab.com/online/bread-boat-1912-e-7th-street-suite-d', gift: 'https://order.toasttab.com/egiftcards/bread-boat-1912-e-7th-street-suite-d', note: 'The first one. It opened in July 2025, and it’s a short walk from Plaza Saltillo station.'},
    {key: 'houston', city: 'Houston', street: '3835 Richmond Ave', town: 'Houston, TX 77027', phone: '(713) 485-6828', order: 'https://order.toasttab.com/online/bread-boat-houston', gift: 'https://order.toasttab.com/egiftcards/bread-boat-houston', note: 'The second one. Same recipes, same hours, a different room.'}],
  food, menu: food.map(([, g, l]) => [g, l.map(([, n, t, p]) => [n, t, p])]),
};
export const layout = {pal: ['#1b2c6e', '#f3efe4', '#ffb81c', '#101b4a'], card: 'card', title: ['Stir the egg in', 'Bread Boat']};
export const drawing = {};
