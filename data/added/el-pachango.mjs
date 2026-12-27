// El Pachango. The pages: custom/el-pachango/site.mjs
import page from '../../custom/el-pachango/site.mjs';
// [id, name, a line about it, the color of its tiles, [[dish, what it is, price or null, photo]…]]
const sets = [
  ['mofongo', 'Mofongo', 'Green plantain, fried, then pounded with garlic.', '#d3122f', [
    ['Mofongo con carne frita', 'With fried pork.', null, '@ep-mofrita'], ['Mofongo con pernil', 'With roast pork.', null, '@ep-mopernil'], ['Mofongo con lechón', 'With the good, crispy bits.', null, '@ddmof']]],
  ['platos', 'Plates', 'Ask for tostones on the side.', '#f09a00', [
    ['Pernil', 'Pork shoulder, roasted slow.', null, '@ep-pernil'], ['Carne frita', 'Chunks of pork, fried crisp.', null, '@ep-frita'], ['Pollo guisado', 'Chicken, stewed until it falls apart.', null, '@ep-pollo'], ['Cuban sandwich', 'Pork, ham, Swiss, pickles. Pressed.', 13, '@ep-cubano']]],
  ['frituras', 'Frituras', 'Hot from the fryer. Eat these walking.', '#f0377c', [
    ['Alcapurrias', 'A fritter with seasoned meat inside.', null, '@ep-alcap'], ['Papa rellena', 'A ball of mashed potato, stuffed and fried.', null, '@ep-papa'], ['Empanada de pollo', 'Chicken in a crisp half-moon.', null, '@caemp']]],
  ['acompanantes', 'On the side', 'Nobody leaves without rice.', '#1c8a49', [
    ['Arroz con gandules', 'Rice with pigeon peas.', null, '@ep-gandules'], ['Tostones', 'Green plantain, smashed and fried twice.', null, '@ctfrit'], ['Maduros', 'Ripe plantain, fried sweet.', null, '@shplan'], ['Yuca', 'Boiled until it’s soft.', null, '@ep-yuca'], ['Potato salad', '', null, '@ep-papas']]],
];
export {page};
export const site = {
  slug: 'el-pachango', name: 'El Pachango', cuisine: 'Puerto Rican, food truck', type: 'Food truck', area: 'East MLK, East Austin', tag: 'Mofongo and pernil, and a game of dominoes while you wait',
  about: 'El Pachango is a Puerto Rican food truck on East Martin Luther King in Austin, with mofongo, pernil, carne frita, alcapurrias and arroz con gandules.',
  address: [['', '2701 E Martin Luther King Jr Blvd, Austin, TX 78702']], phone: [['', '(512) 363-5525']], order: [], social: [],
  hours: ['Mon: 12 PM – 8 PM', 'Fri–Sat: 12 PM – 10 PM', 'Sun: 12 PM – 8 PM'],
  sets, menu: sets.map(([, n, , , l]) => [n, l.map(([d, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#0b7079', '#fff6e0', '#d3122f', '#fff6e0'], card: 'card', title: ['Mofongo, pernil and dominoes', 'El Pachango']};
export const drawing = {};
