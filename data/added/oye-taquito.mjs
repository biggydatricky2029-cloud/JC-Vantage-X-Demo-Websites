// Oye Taquito, a mini taco truck on East Cesar Chavez. The pages: custom/oye-taquito/site.mjs
// Menu and prices come from its DoorDash page. "Oye!" means "Hey!", so the whole site is about how loud you say it.
import page from '../../custom/oye-taquito/site.mjs';
// key, name, what's in it, prices, photo, what the photo shows
const food = {
  Tacos: [
    ['mini', 'Taquitos', 'The mini tacos. Corn tortilla, beef or al pastor, cilantro, onion, avocado and queso fresco', [['One', 2.75], ['Six', 17]], '@oymini', 'Small corn tortilla tacos topped with chopped greens and onion'],
    ['pirata', 'Pirata', 'Flour tortilla with beef, melted cheese, onion, cilantro and avocado', 4.5, '@oypir', 'A taco piled with chopped beef, onion and cilantro'],
    ['quesa', 'Quesa taco', 'Corn tortilla with melted cheese and beef or al pastor', 4, '@oyques', 'A folded corn tortilla with melted cheese and meat'],
    ['gringa', 'Gringa', 'Flour tortilla with al pastor and melted cheese', 4.5, '@oygrin', 'A taco al pastor with cilantro and a wedge of lime'],
    ['campechano', 'Campechano', 'Flour tortilla with both meats, beef and al pastor', 5, '@oycamp', 'A taco with chopped meats, onion and cilantro']],
  'Bigger plates': [
    ['tostada', 'Beef tostadas', 'Refried beans, beef, lettuce, tomato, avocado and queso fresco', [['One', 4.5], ['Three', 13]], '@oytost', 'A crisp tostada with avocado, tomato and crumbled cheese'],
    ['sope', 'Sopes', 'Thick little masa cakes, piled with toppings', [['One', 5], ['An order', 14]], '@oysope', 'Four sopes with meat, avocado and crumbled cheese'],
    ['quesadilla', 'Quesadilla', 'A 10-inch flour tortilla with beef or al pastor', 9, '@oyquesa', 'A toasted flour quesadilla cut into wedges'],
    ['suprema', 'Quesadilla suprema', 'A 12-inch one, with lettuce, tomato, onion and avocado', 14, '@oysup', 'A big quesadilla with chopped tomato and onion']],
  'Beans, chips and drinks': [
    ['charros', 'Frijoles charros', 'Pinto beans with sausage and bacon', 4, '@oycharro', 'A square bowl of saucy beans'],
    ['especiales', 'Frijoles especiales', 'The same beans, topped with meat, avocado and queso fresco', 6.5, '@oyesp', 'Beans with shredded meat and green onion in a yellow bowl'],
    ['tostaditas', 'Tostaditas', 'Chips with salsa, lime and queso fresco', 7, '@oychips', 'Tortilla chips next to a stone bowl of salsa'],
    ['agua', 'Aguas frescas', 'Lime, watermelon, cantaloupe, pineapple or horchata', 6, '@oyagua', 'Three big dispensers of agua fresca'],
    ['soda', 'Sodas', 'Joya, Mexican Coke, Topo Chico, cans and water', [['Joya apple or fruit punch', 5], ['Mexican Coke', 4.5], ['Topo Chico', 4], ['Canned soda', 2.5], ['Water', 2]], '@oysoda', 'Glass bottles of soda in a cooler']]
};
export {page};
export const site = {
  slug: 'oye-taquito', name: 'Oye Taquito', cuisine: 'Mexican, mini tacos', type: 'Food truck', area: 'East Cesar Chavez', tag: 'Go on, shout it',
  about: 'Oye Taquito is a food truck on East Cesar Chavez in Austin. Mini tacos the way they make them in Matamoros and Brownsville: small corn tortillas, beef or al pastor, cilantro, onion, avocado and queso fresco.',
  address: [['', '1710 E Cesar Chavez St, Austin, TX 78702']], phone: [['', '(512) 497-4823']],
  order: ['https://www.doordash.com/en/store/oye-taquito-austin-871490/', 'Order on DoorDash'],
  food, menu: Object.entries(food).map(([g, l]) => [g, l.map(([, n, t, p]) => [n, t, p])])
};
export const layout = {pal: ['#ff2e7e', '#1c0511', '#ffe23d', '#1c0511'], card: 'card', title: ['Shout it', 'Oye Taquito']};
export const drawing = {};
