// Ben & Lynn's, fried chicken sandwiches in East Austin. The pages: custom/ben-and-lynns/site.mjs
// Menu, prices, hours, rewards and gift cards come from the restaurant's own website, benandlynns.com. So do the food photos.
import page from '../../custom/ben-and-lynns/site.mjs';
const food = [
  ['classic', 'B&L Classic', 'Texas fried chicken, house-made dill pickles, B&L Sauce and a butter-toasted bun', 11.95],
  ['nuggets', 'B&L Nuggets', 'Texas fried chicken bites, with one house-made sauce', 9.95],
  ['fries', 'Fries', 'Extra crispy, with sea salt', 4],
  ['serve', 'Soft Serve', 'The flavor changes with the season', 6],
  ['soda', 'Soda', '', 4],
  ['beer', 'Local Beer', 'Changes with the season', 0],
  ['champagne', 'Champagne', 'Yes, champagne. It changes with the season, too.', 0]];
export {page};
export const site = {
  slug: 'ben-and-lynns', name: 'Ben & Lynn’s', cuisine: 'Fried chicken sandwiches', type: 'Restaurant', area: 'East Cesar Chavez', tag: 'Dunk it',
  about: 'Ben & Lynn’s makes Texas fried chicken sandwiches in a restored 1920s bungalow in East Austin, with house-made sauces, nuggets, fries and soft serve. Open until midnight, and until 2 AM on Fridays and Saturdays.',
  address: [['', '2600 E Cesar Chavez St, Austin, TX 78702']], phone: [], order: [], social: [['Instagram', 'https://www.instagram.com/benandlynns/']],
  // The restaurant's own pages on Toast
  club: 'https://www.toasttab.com/ben-lynns-2600-east-cesar-chavez-street/rewardsSignup', gifts: 'https://order.toasttab.com/egiftcards/ben-lynns-2600-east-cesar-chavez-street',
  mail: 'help@benandlynns.com',
  hours: ['Sun–Thu: 11:30 AM – 12 AM', 'Fri–Sat: 11:30 AM – 2 AM'],
  dunk: 1.95, food, menu: [['Chicken', food.slice(0, 2)], ['Sides', food.slice(2, 4)], ['Drinks', food.slice(4)]].map(([g, l]) => [g, l.map(([, n, t, p]) => [n, t, p || null])]),
};
export const layout = {pal: ['#f0e8e2', '#2b1410', '#c93a33', '#ffffff'], card: 'card', title: ['Dunk it', 'Ben & Lynn’s']};
export const drawing = {};
