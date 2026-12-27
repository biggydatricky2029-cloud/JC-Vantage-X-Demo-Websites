// Ceviche Love. The pages: custom/ceviche-love/site.mjs
import page from '../../custom/ceviche-love/site.mjs';
// [id, name, a line about it, [[dish, what it is, price or null, photo, color of the rind, how it's done]…]]
// How it's done: 0 is minutes in lime, 1 is cured, 2 is some of both, 3 is cooked. null keeps it off the chemistry page.
const tides = [
  ['aguachiles', 'Aguachiles', 'Raw shrimp, lime and chile. The quick ones.', [
    ['Aguachile verde', 'Lime and green chile. It stings, and you’ll call it back.', 16.99, '@cl-verde', 'lime', 0], ['Aguachile negro', 'The dark one. Salty, limey, hot.', 16.99, '@emag1', 'black', 0], ['Aguachile mangonero', 'Cooked and cured shrimp, avocado, mango and habanero. Sweet, then not.', 18.99, '@cl-mang', 'mango', 2], ['Aguachile Patrón', 'The big one. Bring someone.', 25, '@cl-patron', 'red', null]]],
  ['ceviche', 'Ceviche and tostadas', 'Longer in the lime, and chopped fine.', [
    ['Ceviche Mitotero', 'Shrimp two ways, octopus, scallop and house sauce. The loud one.', 18.99, '@emcam', 'red', 2], ['Ceviche de pescado', 'Cured fish, cucumber, tomato, onion, avocado.', 10.99, '@bo-cevtost', 'lime', 1], ['Ceviche de mango', 'Mango, cucumber, tomato, onion, house sauce.', 12.99, '@emmango', 'mango', null], ['Oysters preparados', 'Gulf oysters with shrimp ceviche and salsa verde on top.', null, '@cl-oyst', 'sea', 0],
    ['Tostada de camarón', 'Shrimp ceviche on a crisp tortilla.', 5.99, '@tycev', 'lime', 1], ['Tostada de camarón y pulpo', 'Shrimp and octopus.', 8.99, '@cl-tost', 'sea', null], ['Tostada de callo de hacha', 'Scallop, for a special occasion. Tuesday counts.', 14.99, '@cl-callo', 'black', 0]]],
  ['cocteles', 'Cocteles and drinks', 'Cold, red, and served with a spoon or a straw.', [
    ['Coctel campechano', 'Shrimp, octopus, oysters and avocado. Large is $16.99.', 12.99, '@emcoctel', 'red', 2], ['Coctel de camarón y pulpo', 'Shrimp and octopus, for people who know what they like.', 11.99, '@cl-coctel', 'red', null], ['Michelada', 'Big, red and cold.', null, '@cl-mich', 'lime', null], ['Clamato preparado', 'All of the fun, none of the beer.', 5, '@tp-michelada', 'coral', null]]],
  ['fuego', 'From the fire', 'For whoever says they don’t do raw.', [
    ['Mojarra frita', 'A whole fried fish and homemade tortillas. Use your hands.', 16.99, '@cl-moj', 'coral', 3], ['Tacos gobernador', 'Three, with shrimp, cheese and poblano.', 9.99, '@emgrill', 'coral', 3], ['Shrimp tacos', 'Crisp shrimp, pico, chipotle and cilantro sauce.', 9.99, '@cl-tacos', 'coral', 3], ['Fish tacos', 'The same, with fish.', 9.99, '@embaja', 'coral', 3], ['Shrimp empanadas', 'Four of them, with tomato and onion.', 9.99, '@cl-emp', 'coral', 3]]],
];
export {page};
export const site = {
  slug: 'ceviche-love', name: 'Ceviche Love', cuisine: 'Mexican seafood, mariscos', type: 'Food truck', area: 'FM 812, near the airport', tag: 'Shrimp, lime, and a little chemistry',
  about: 'Ceviche Love is a mariscos trailer on FM 812 near the Austin airport, with aguachiles, ceviche, tostadas, cocteles, micheladas and whole fried mojarra, under a big covered patio.',
  address: [['', '9110 FM 812, Austin, TX 78719']], phone: [['', '(512) 785-2384']], order: [['DoorDash', 'https://www.doordash.com/store/ceviche-love-austin-33376267/']], social: [['Instagram', 'https://www.instagram.com/ceviche_lovee/']],
  hours: ['Sun–Thu: 10 AM – 8 PM', 'Fri–Sat: 10 AM – 9 PM'],
  tides, menu: tides.map(([, n, , l]) => [n, l.map(([d, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#053b45', '#fff6ea', '#ff7a5a', '#02262e'], card: 'card', title: ['Shrimp, lime, and a little chemistry', 'Ceviche Love']};
export const drawing = {};
