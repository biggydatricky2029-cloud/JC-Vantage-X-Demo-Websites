// Shahi Cafe. The pages: custom/shahi-cafe/site.mjs
import page from '../../custom/shahi-cafe/site.mjs';
// [id, name, a line about it, which stones are in the arches, [[dish, what it is, price or null, photo]…]]
const halls = [
  ['biryani', 'Biryani and curry', 'The curries come with rice or naan, and salad.', 'ruby', [
    ['Chicken biryani', 'With salad and cucumber sauce.', 13.99, '@biryani'], ['Lamb shank biryani', 'The whole shank, on the rice.', 18.99, '@sh-shankb'], ['Beef tehari', 'Small pieces of beef, short rice, green chili. Usually weekends, so call first.', null, '@tibir'], ['Goat curry', 'On the bone, the way it should be.', 19.99, '@togoat'],
    ['Beef curry', 'Dark, slow and gingery.', 16.99, '@sh-beef'], ['Chicken curry', 'The everyday one, made properly.', 14.99, '@ticur'], ['Lamb shank', 'Falls off when you look at it.', 19.99, '@sh-shank']]],
  ['kebabs', 'Kebabs', 'With rice or naan, grilled vegetables, salad and cucumber sauce.', 'lapis', [
    ['Chicken tikka', 'Two pieces, straight from the heat.', 16.99, '@sh-tikka'], ['Chicken kebab', 'On the skewer.', 17.99, '@wkchick'], ['Beef kofta kebab', 'Ground beef and spice.', 17.99, '@rbap'], ['Chicken kofta kebab', 'The lighter one.', 17.99, '@sh-kofta'], ['Shawarma plate', 'Chicken or beef.', 16.99, '@htbeef'], ['Shawarma wrap', 'Chicken or beef, to go.', 9.99, '@rebwrap']]],
  ['side', 'On the side', 'To start, to share, or to cool down.', 'leaf', [
    ['Samosa', 'Potato, chicken or beef.', 2.49, '@sh-sam'], ['Naan', 'Hot.', 2.99, '@naan2'], ['Dal fry', 'Yellow lentils.', 4.99, '@tidal'], ['Mixed vegetables', 'Whatever’s good.', 5.99, '@sh-veg'], ['Rice', 'You’ll want more.', 4.99, '@sh-rice'], ['Salad', 'Cucumber, tomato, onion.', 2.99, '@gc15'], ['Mango lassi', 'Puts out the fire.', 4.99, '@lhlas'], ['Yogurt drink', 'So does this.', 2.99, '@sh-yog']]],
];
export {page};
export const site = {
  slug: 'shahi-cafe', name: 'Shahi Cafe', cuisine: 'Bangladeshi, Indian, halal', type: 'Restaurant', area: 'North Lamar, North Austin', tag: 'Biryani fit for a king, in a shop on North Lamar',
  about: 'Shahi Cafe is a halal Bangladeshi restaurant inside a South Asian market on North Lamar in Austin, with chicken and lamb shank biryani, weekend beef tehari, goat curry and kebabs.',
  address: [['', '12410 N Lamar Blvd, Austin, TX 78753']], phone: [['', '(512) 837-8669']], order: [['DoorDash', 'https://www.doordash.com/store/shahi-foods-austin-539010/']], social: [],
  hours: ['Tue–Sun: 11 AM – 10 PM'],
  halls, menu: halls.map(([, n, , , l]) => [n, l.map(([d, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#0d4a3a', '#f8f0e2', '#dba53f', '#07281f'], card: 'card', title: ['Biryani fit for a king', 'Shahi Cafe']};
export const drawing = {};
