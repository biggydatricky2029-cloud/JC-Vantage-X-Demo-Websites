// Arepera Tu Rincón Venezolano. The pages: custom/tu-rincon/site.mjs
import page from '../../custom/tu-rincon/site.mjs';
// The houses on the lake. [id, name, English, wall color, [[dish, what it is, price or null, photo]…]]
const casas = [
  ['arepas', 'Arepas', 'Corn cakes, split and filled', '#7a3459', [
    ['Reina pepiada', 'Chicken and avocado.', 7.99, '@careina'], ['Pabellón', 'Beef, black beans, sweet plantain and cheese.', 8.99, '@anpabar'], ['Pelúa', 'Shredded beef and yellow cheese.', 7.99, '@capelua'],
    ['Catira', 'Chicken and yellow cheese.', 7.99, '@tr-catira'], ['Dominó', 'Black beans and white cheese.', 6.99, '@tr-domino'], ['Parrillera', 'Straight off the grill.', 9.99, '@tr-parrilla']]],
  ['cachapas', 'Cachapas & bowls', 'Bring an appetite', '#1f626b', [
    ['Cachapa', 'A sweet corn pancake with cheese.', 13.99, '@ancach'], ['Cachapa con carne', 'With shredded meat too.', 16.99, '@cacach'], ['Pabellón bowl', 'The national plate, in a bowl.', 15.99, '@anpab']]],
  ['picar', 'To pick at', 'For the middle of the table', '#8a6123', [
    ['Tequeños', 'Fried cheese sticks.', 7.99, '@cateq'], ['Empanada', 'Chicken or shredded beef.', 6, '@tr-emp'], ['Tostones', 'Three, smashed and fried.', 7.99, '@tr-toston'],
    ['Plátano frito', 'Four pieces, sweet.', 4.99, '@eh-maduros'], ['Yuca frita', 'Four pieces, crisp outside.', null, '@tr-yuca']]],
];
export {page};
export const site = {
  slug: 'tu-rincon', name: 'Arepera Tu Rincón Venezolano', cuisine: 'Venezuelan', type: 'Food truck', area: 'Tree House Park, Southeast Austin', tag: 'Arepas under the lightning that never stops',
  about: 'Tu Rincón Venezolano is a Venezuelan food truck at the Tree House Park in Southeast Austin, serving arepas from $6.99, cachapas, tequeños and pabellón bowls.',
  address: [['The Tree House Park', '7701 Colton Bluff Springs Rd, Austin, TX 78744']], phone: [['', '(737) 703-0484']], order: [['DoorDash', 'https://www.doordash.com/store/arepera-tu-rincon-venezolano-austin-30964527/']], social: [['Instagram', 'https://www.instagram.com/tu_rincon_venezolanotx']],
  hours: ['Tue–Sun: 9 AM – 8 PM'],
  // For "Name that arepa": [id, English, Spanish], then [what's in it, its name, why, the dish on the menu or null]
  fill: [['pollo', 'Chicken', 'pollo'], ['mechada', 'Shredded beef', 'carne mechada'], ['parrilla', 'Grilled meat', 'parrilla'], ['caraotas', 'Black beans', 'caraotas'], ['tajadas', 'Sweet plantain', 'tajadas'], ['aguacate', 'Avocado', 'aguacate'], ['blanco', 'White cheese', 'queso blanco'], ['amarillo', 'Yellow cheese', 'queso amarillo']],
  names: [
    [['pollo', 'aguacate'], 'Reina pepiada', '“The curvy queen.” Named in 1955 for Susana Duijm, the first Miss World from Venezuela.', 'Reina pepiada'],
    [['mechada', 'caraotas', 'tajadas', 'blanco'], 'Pabellón', 'The national plate, closed up inside an arepa.', 'Pabellón'],
    [['mechada', 'amarillo'], 'Pelúa', '“The hairy one,” for all those strands of beef and cheese.', 'Pelúa'],
    [['pollo', 'amarillo'], 'Catira', '“The blonde.” One look and you’ll see it.', 'Catira'],
    [['caraotas', 'blanco'], 'Dominó', 'Black beans, white cheese. Like the tiles.', 'Dominó'],
    [['parrilla'], 'Parrillera', 'From the grill, and that’s the whole story.', 'Parrillera'],
    [['pollo', 'aguacate', 'amarillo'], 'Sifrina', '“The snob.” A reina pepiada that wanted yellow cheese as well.', null],
    [[], 'La viuda', '“The widow.” That’s what you call an arepa with nothing in it.', null]],
  casas, menu: casas.map(([, n, , , l]) => [n, l.map(([d, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#17122f', '#fff0c9', '#ffc24d', '#2a1420'], card: 'card', title: ['Arepas under the lightning', 'Arepera Tu Rincón Venezolano']};
export const drawing = {};
