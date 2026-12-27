// Abo Youssef Mediterranean Food. The pages: custom/abo-youssef/site.mjs
import page from '../../custom/abo-youssef/site.mjs';
// The scrolls. [id, name, Arabic, [[dish, Arabic, what it is, price or null, photo, how it's spelled on the stone]…]]
// The spelling is the sounds of the name, one sign each. stone.js has the signs.
const scrolls = [
  ['plates', 'Plates', 'أطباق', [
    ['Gyro plate', 'جيرو', 'Shaved gyro meat.', 14.99, '@gc1', 'gyro'], ['Chicken shawarma plate', 'شاورما فراخ', 'Marinated chicken, shaved.', 14.99, '@gc2', 'shwrma'], ['Gyro and shawarma plate', 'جيرو وشاورما', 'Half and half, for the undecided.', 14.99, '@ay-mixed', 'gyro shwrma'], ['Falafel and gardenia plate', 'فلافل وجاردينيا', 'The one without meat.', 14.99, '@gc4', 'flafl'],
    ['Grilled chicken plate', 'فراخ مشوية', 'Off the grill.', 15.99, '@wkjskew', 'chkn'], ['Lamb kebab plate', 'كباب ضاني', 'Lamb, on the fire.', 16.99, '@am-lamb', 'lamb'], ['Mix grill plate', 'مشاوي مشكلة', 'A bit of everything that’s on the fire.', 16.99, '@wkmix', 'grl']]],
  ['wraps', 'Wraps', 'سندوتشات', [
    ['Gyro wrap', 'سندوتش جيرو', 'For one hand.', 10.99, '@ay-gwrap', 'gyro'], ['Chicken shawarma wrap', 'سندوتش شاورما فراخ', 'Chicken, rolled up.', 10.99, '@rebwrap', 'shwrma'], ['Falafel wrap', 'سندوتش فلافل', 'Crisp inside the bread.', 10.99, '@refwrap', 'flafl'], ['Lamb kebab wrap', 'سندوتش كباب ضاني', 'Lamb, to go.', 12.99, '@ay-lwrap', 'lamb']]],
  ['small', 'Small things', 'حاجات صغيرة', [
    ['Falafel', 'فلافل', 'Four of them.', 5.99, '@ay-fal', 'flafl'], ['Hummus', 'حمص', 'People write about this one.', 5.99, '@rehum', 'hums'], ['Baba ganoush', 'بابا غنوج', 'Smoky eggplant.', 5.99, '@ay-baba', 'baba'], ['Gardenia', 'جاردينيا', 'The vegetables. Ask what’s in it tonight.', 6.99, '@ay-gard', 'grdn'],
    ['Hawawshy', 'حواوشي', 'Bread stuffed with spiced meat, Egypt’s own.', null, '@ay-haw', 'hwshy'], ['Baklava', 'بقلاوة', 'Leave room.', 2.99, '@wkbak', 'baklwa'], ['Mint lemonade', 'ليمون بالنعناع', 'Fresh lime and mint.', null, '@ay-lemon', 'lymn']]],
];
export {page};
export const site = {
  slug: 'abo-youssef', name: 'Abo Youssef Mediterranean Food', cuisine: 'Egyptian, Mediterranean, halal', type: 'Food truck', area: 'Manor Road, East Austin', tag: 'Gyro and shawarma at the foot of a lighthouse',
  about: 'Abo Youssef is a halal Mediterranean food truck at the gas station on Manor Road in Austin, with gyro, chicken shawarma, falafel, hummus and lamb kebab, evenings from five.',
  address: [['', '2101 Manor Rd, Austin, TX 78722']], phone: [['', '(512) 815-6804']], order: [['DoorDash', 'https://www.doordash.com/store/abo-youssef-mediterranean-food-austin-43310371/']], social: [],
  hours: ['Mon–Wed: 5 PM – 9 PM', 'Thu–Sat: 5 PM – 10 PM'],
  scrolls, menu: scrolls.map(([, n, , l]) => [n, l.map(([d, , t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#12233f', '#ffe9bd', '#f2a23a', '#2a1608'], card: 'card', title: ['Gyro at the foot of a lighthouse', 'Abo Youssef Mediterranean Food']};
export const drawing = {};
