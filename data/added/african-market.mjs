// African Market / Nigerian Restaurant. The pages: custom/african-market/site.mjs
import page from '../../custom/african-market/site.mjs';
// [id, name, a line about it, [[dish, its square on the cloth (motifs.js), what it is, price or null, photo, how you'd ask for it]…]]
const rows = [
  ['soups', 'Soups', 'Each one comes with pounded yam, eba or wheat, and your choice of meat or fish.', [
    ['Egusi', 'egusi', 'Ground melon seed and greens. Rich, a little nutty.', 23.99, '@nm-egusi', 'an egusi'], ['Okra', 'okra', 'If you grew up on gumbo, start here.', 23.99, '@nm-okra', 'an okra soup'], ['Efo riro', 'efo', 'Spinach, stewed in pepper sauce.', 23.99, '@nm-efo', 'an efo riro'], ['Ogbono', 'ogbono', 'Wild mango seed. Silky, and it stretches.', 23.99, '@nm-ogbono', 'an ogbono'],
    ['Edikaikong', 'edikaikong', 'A mountain of greens, cooked right down.', 23.99, '@nm-edi', 'an edikaikong'], ['Banga', 'banga', 'Made from palm fruit. Deep red.', 30, '@nm-banga', 'a banga'], ['Nsala', 'nsala', 'The white soup. No palm oil, plenty of pepper.', 30, '@nm-nsala', 'an nsala'], ['Oha', 'oha', 'Named for the leaf that’s in it.', 29.99, '@nm-oha', 'an oha soup']]],
  ['pots', 'Rice and pots', 'The rice comes with goat, beef, chicken or fish.', [
    ['Jollof rice', 'jollof', 'Rice cooked in tomato and pepper until it’s red.', 23.99, '@afjol', 'a jollof rice'], ['Fried rice', 'rice', 'The other rice at every party.', 23.99, '@nm-frice', 'a fried rice'], ['Catfish pepper soup', 'catfish', 'Clear, hot, and it means it.', 15.99, '@nm-cat', 'a catfish pepper soup'], ['Nkwobi', 'nkwobi', 'Cow foot in spiced palm oil.', 25.99, '@nm-nkw', 'an nkwobi'], ['Isi ewu', 'isi', 'Goat head, the Igbo way.', 25.99, '@nm-isi', 'an isi ewu']]],
  ['small', 'Small things', 'For the table, or for the road.', [
    ['Beef suya', 'suya', 'Peppery beef off the grill.', 4, '@afbplate', 'a beef suya'], ['Moi moi', 'moimoi', 'Steamed bean pudding.', 4, '@nm-moi', 'a moi moi'], ['Plantains', 'plantain', 'Fried, and sweet at the edges.', 4, '@nm-plan', 'plantains'], ['Meat pie', 'pie', 'One hand, no plate.', null, '@nm-pie', 'a meat pie'], ['Extra pounded yam', 'yam', 'For the soup that’s left.', 5, '@nm-yam', 'an extra pounded yam']]],
];
export {page};
export const site = {
  slug: 'african-market', name: 'African Market / Nigerian Restaurant', cuisine: 'Nigerian, West African', type: 'Restaurant', area: 'North Lamar, North Austin', tag: 'Every square on the cloth is something they cook',
  about: 'African Market is a Nigerian restaurant, bar and African grocery on North Lamar in Austin, with egusi, okra and banga soups, pounded yam, jollof rice, suya and pepper soup.',
  address: [['', '10805 N Lamar Blvd, Unit J, Austin, TX 78753']], phone: [['', '(512) 832-5382']], order: [['DoorDash', 'https://www.doordash.com/store/nigerian-restaurant-austin-788623/']], social: [['Facebook', 'https://www.facebook.com/africannigerianfood/']],
  hours: ['Sun–Thu: 9 AM – 10 PM', 'Fri–Sat: 9 AM – 11 PM'],
  rows, menu: rows.map(([, n, , l]) => [n, l.map(([d, , t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#16246b', '#f7f3e8', '#ee7a1c', '#0c1540'], card: 'card', title: ['Every square is something they cook', 'African Market / Nigerian Restaurant']};
export const drawing = {};
