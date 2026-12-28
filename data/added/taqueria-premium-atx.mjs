// Taqueria Premium ATX, a food truck on East Cesar Chavez. The pages: custom/taqueria-premium-atx/site.mjs
// Menu and prices come from its DoorDash page. Hours: Yelp.
import page from '../../custom/taqueria-premium-atx/site.mjs';
// key, [name in English, in Spanish], [what it is], price, photo
const food = {
  birria: ['Birria', 'Birria', [
    ['quesabirrias', ['Quesabirrias (4)', 'Quesabirrias (4)'], ['Four cheesy beef birria tacos, and consomé to dunk them in', 'Cuatro tacos de birria de res con queso, y consomé para mojarlos'], 17.99, '@quesabirria'],
    ['pizza', ['Birria pizza quesadilla', 'Pizza quesadilla de birria'], ['A crisp nine-inch flour tortilla full of birria and melted cheese', 'Tortilla de harina de 9 pulgadas, crujiente, llena de birria y queso'], 17.99, '@birriapizza'],
    ['torta', ['Birria torta', 'Torta de birria'], ['Toasted bread, slow-cooked birria, melted cheese and consomé', 'Pan tostado, birria, queso fundido y consomé'], 16.99, '@birriatorta']]],
  alambres: ['Alambres', 'Alambres', [
    ['premier', ['Alambre Premier', 'Alambre Premier'], ['Steak, pastor, ham and chorizo under melted cheese', 'Bistec, pastor, jamón y chorizo con queso fundido'], 17.99, '@alambre1'],
    ['original', ['Alambre Original', 'Alambre Original'], ['Steak, bacon, peppers and onion under melted cheese', 'Bistec, tocino, pimiento y cebolla con queso fundido'], 15.99, '@alambre2'],
    ['hawaiano', ['Alambre Hawaiano', 'Alambre Hawaiano'], ['The Original, with pineapple', 'El Original, con piña'], 15.99, '@alambre3']]],
  antojitos: ['Street favorites', 'Antojitos', [
    ['papas', ['Papas locas', 'Papas locas'], ['Fries loaded with meat, cheese, bacon and creamy house sauce', 'Papas con carne, queso, tocino y salsa cremosa de la casa'], 16.99, '@papaslocas'],
    ['matanino', ['El Mata Niño', 'El Mata Niño'], ['A Mexican hot dog with everything on it', 'Un hot dog mexicano bien preparado'], 9.5, '@matanino'],
    ['gordita', ['Gordita', 'Gordita'], ['A thick corn pocket, stuffed', 'De maíz, bien rellena'], 9.5, '@gordita2'],
    ['volcan', ['Volcán', 'Volcán'], ['A crisp tostada with steak or pastor', 'Tostada crujiente, de bistec o de pastor'], 6.99, '@volcan']]],
  tacos: ['Tacos', 'Tacos', [
    ['taco', ['Street taco', 'Taco'], ['Pastor, steak, chicken fajita, beef fajita, chorizo, carnitas, barbacoa or campechano. Birria is $5.50.', 'Pastor, bistec, fajita de pollo o de res, chorizo, carnitas, barbacoa o campechano. De birria, $5.50.'], 4.5, '@pastor'],
    ['gringas', ['Mini gringas (4)', 'Mini gringas (4)'], ['Four little ones', 'Cuatro chiquitas'], 15.99, '@minigringas'],
    ['minis', ['6 mini tacos', '6 mini tacos'], ['Six, for one or for sharing', 'Seis, para uno o para compartir'], 18.99, '@minitacos'],
    ['combo', ['6 mini tacos and agua fresca', '6 mini tacos y agua fresca'], ['With a 32-ounce drink', 'Con bebida de 32 onzas'], 19.99, '@aguafresca']]]
};
export {page};
export const site = {
  slug: 'taqueria-premium-atx', name: 'Taqueria Premium ATX', cuisine: 'Mexican, birria and tacos', type: 'Food truck', area: 'East Cesar Chavez', tag: 'Fill ’er up.',
  about: 'Taqueria Premium ATX is a food truck on East Cesar Chavez in Austin, with quesabirrias and consomé, alambres, papas locas and $4.50 street tacos.',
  address: [['', '1710 E Cesar Chavez St, Austin, TX 78702']], phone: [['', '(737) 202-1269']],
  order: ['https://www.doordash.com/store/taqueria-premium-atx-austin-43247019/', 'Order on DoorDash'],
  hours: ['Mon–Sun: 2 PM – 10 PM'],
  food, menu: Object.values(food).map(([en, , l]) => [en, l.map(([, [n], [t], p]) => [n, t, p])])
};
export const layout = {pal: ['#0b4f42', '#fff4d8', '#e0a11b', '#14211d'], card: 'card', title: ['Fill ’er up.', 'Taqueria Premium ATX']};
export const drawing = {};
