// Las Trancas on East Cesar Chavez has four pages of its own, made by custom/las-trancas/site.mjs. The facts and the menu live here.
// Menu and prices: the stand's online ordering page, December 2026. Hours and phone: Yelp and Time Out.
import page from '../../custom/las-trancas/site.mjs';
export {page};
// Every meat is one row of the menu: [id, name, how to ask for it, how it sounds, what it is, [taco, burrito, quesadilla plate, torta], [a photo of each]]
// A price of null means it isn't on the ordering page. Photos that start with @ are credited stand-ins from photos/stock/.
const meats = [
  ['asada', 'Asada', 'de asada', 'ah-SAH-dah', 'Grilled steak, chopped.', [3.25, 13, 12, null], ['@oypir', '@arbur', '@egques', '@bltor']],
  ['pastor', 'Al pastor', 'de pastor', 'pahs-TOR', 'Marinated pork.', [3.25, 12, 12, null], ['@lt-pastor', '@lt-burrito2', '@smque', '@artor']],
  ['pollo', 'Chicken', 'de pollo', 'POY-oh', 'Chicken. No translation needed.', [3.25, 12, 12, null], ['@lt-pollo', '@lt-pollob', '@lt-ques', '@bltor']],
  ['carnitas', 'Carnitas', 'de carnitas', 'car-NEE-tahs', 'Pork, cooked until it falls apart.', [3.25, 12, 12, 12], ['@tytaco', '@lt-burrito', '@piquesa', '@lt-torta']],
  ['cabeza', 'Cabeza', 'de cabeza', 'cah-BEH-sah', 'Beef cheek and head meat. Soft and rich.', [3.25, 12, 12, 12], ['@lt-cabeza', '@bw-babs', '@egques', '@artor']],
  ['chorizo', 'Chorizo', 'de chorizo', 'cho-REE-so', 'Spiced pork sausage.', [3.25, 13, 13, 13], ['@campechano', '@piburr', '@smque', '@artor']],
  ['campechano', 'Campechano', 'campechan*', 'cam-peh-CHAH-no', 'Steak and chorizo, together.', [3.25, 13, 13, 13], ['@suadero', '@lgbur', '@quesadorada', '@lt-torta']],
  ['barbacoa', 'Barbacoa', 'de barbacoa', 'bar-bah-CO-ah', 'Beef, cooked low and slow.', [3.5, 13, 13, 13], ['@barbacoa', '@lt-barbb', '@piquesa', '@bltor']],
  ['tripa', 'Tripa', 'de tripa', 'TREE-pah', 'Beef tripe. Ask for it extra crispy.', [3.5, 13, 13, 13], ['@lt-tripa', '@arbur', '@egques', '@lt-torta']],
  ['lengua', 'Lengua', 'de lengua', 'LEN-gwah', 'Beef tongue. Tender, and nothing to be scared of.', [3.5, 13, 13, 13], ['@armin', '@hhb2', '@quesadorada', '@artor']],
  ['frijol', 'Bean & cheese', 'de frijol con queso', 'free-HOL con KEH-so', 'Beans and cheese. No meat.', [3.25, 10, null, null], ['@lt-frijol', '@arbeanc', '@piquesa', '@bltor']],
  ['vegetariano', 'Veggie', 'vegetarian*', 'veh-heh-tah-ree-AH-no', 'No meat in this one.', [null, 10, 10, 10], ['@lt-frijol', '@hhb3', '@oyquesa', '@bltor']],
  ['jamon', 'Ham & cheese', 'de jamón con queso', 'hah-MOHN con KEH-so', 'Ham and cheese.', [null, null, 10, 10], ['@lt-frijol', '@arbeanc', '@smque', '@lt-cubana']]
];
// What isn't on a row: [id, name, how to ask for it, how it sounds, what it is, price, photo, which of the four ways it belongs to]
const extras = [
  ['cubana', 'Cubana', 'cubana', 'coo-BAH-nah', 'Chorizo, ham, cheese and steak on a torta.', 11, '@lt-cubana', 'torta'],
  ['hawaiana', 'Hawaiana', 'hawaiana', 'ah-wai-AH-nah', 'Ham, cheese and pineapple on a torta.', 10, '@lt-torta', 'torta'],
  ['chicharron', 'Chicharrón', 'de chicharrón', 'chee-chah-RRON', 'Pork rind, in a burrito.', 12, '@armigb', 'burrito'],
  ['botella', 'Bottled drink', 'de botella', 'boh-TEH-yah', 'Cold, from the bottle.', 4, '@bljar', 'drink'],
  ['lata', 'Canned drink', 'de lata', 'LAH-tah', 'Cold, from the can.', 2, '@sodas', 'drink']
];
const ways = [['taco', 'Taco', 'Tacos'], ['burrito', 'Burrito', 'Burritos'], ['quesadilla', 'Quesadilla plate', 'Quesadilla plates'], ['torta', 'Torta', 'Tortas']];
export const site = {
  slug: 'las-trancas', name: 'Las Trancas', cuisine: 'Mexican, tacos', type: 'Taco stand', area: 'East Austin',
  tag: 'Tacos on East Cesar Chavez, open until midnight.', about: 'A taco stand on East Cesar Chavez in Austin. Eleven kinds of taco from $3.25, plus burritos, quesadilla plates and tortas, 11 AM to midnight.',
  address: [['', '1210 E Cesar Chavez St, Austin, TX 78702']], phone: [['', '(512) 701-8287']],
  order: ['https://order.online/store/24756709', 'Order online'], hours: ['Daily: 11 AM – 12 AM'],
  meats, extras, ways,
  // What the ordering page says is in some of them
  inside: {'tripa-burrito': 'With Mexican rice, refried beans, onion and cilantro.', 'asada-quesadilla': 'With onion, cilantro, salsa and a wedge of lime.', 'lengua-quesadilla': 'With onion and cilantro.'},
  menu: [...ways.map(([k, , many], i) => [many, [...meats.filter(m => m[5][i] !== null).map(m => [`${m[1]} ${k}`, m[4], m[5][i]]), ...extras.filter(x => x[7] === k).map(x => [`${x[1]} ${k}`, x[4], x[5]])]]), ['Drinks', extras.filter(x => x[7] === 'drink').map(x => [x[1], x[4], x[5]])]]
};
export const layout = {pal: ['#0f625f', '#fff1d0', '#ffb52e', '#2a160b'], card: 'card', title: ['Slide the gate open']};
export const drawing = {};
