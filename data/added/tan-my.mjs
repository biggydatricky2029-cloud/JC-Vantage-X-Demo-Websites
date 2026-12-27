// Tan My. The pages: custom/tan-my/site.mjs
import page from '../../custom/tan-my/site.mjs';
// Four panels. [id, name, picture, a line about it, [[dish, what it is, price or null, photo or null]…]]
const panels = [
  ['pho', 'Phở', 'mai', 'Beef broth, rice noodles, and a plate of herbs.', [
    ['Phở tái', 'Rare eye of round.', 16.25, '@tm-tai'], ['Phở tái chín', 'Rare steak and brisket.', 16.25, '@tm-taichin'], ['Phở tái gân', 'Rare steak and tendon.', 16.25, '@tm-taigan'], ['Phở đặc biệt', 'Rare steak, flank, fatty brisket, tendon and tripe.', 16.25, '@tm-dacbiet'], ['Phở bò viên', 'Beef meatballs.', 16.25, '@tm-bovien'], ['Phở gà', 'Chicken.', 16.25, '@tm-ga'], ['Phở rau', 'Vegetables.', 16.25, '@tm-rau']]],
  ['bun', 'Bún & mì', 'lan', 'More noodles, with and without the soup.', [
    ['Bún bò Huế', 'Spicy beef noodle soup, the way they make it in Huế.', 17.5, '@tm-bbh'], ['Bún nướng', 'Cool vermicelli with grilled pork, chicken or beef.', 16.25, '@tm-bun'], ['Bún chả giò nướng', 'The same, with egg rolls, peanuts and pickles.', 16.25, '@pp-bunga'], ['Hủ tiếu tôm', 'Rice noodles and shrimp in chicken broth.', 16.25, '@tm-hutieu'], ['Mì tôm', 'Egg noodles and shrimp in chicken broth.', 16.25, '@tm-mi']]],
  ['com', 'Cơm', 'cuc', 'Rice, for when it’s not a soup day.', [
    ['Cơm nướng', 'Grilled pork, chicken or beef over steamed rice, with green onion and pickles.', 16.25, '@tm-com'], ['Cơm chiên thập cẩm', 'Fried rice with a little of everything.', 16.75, '@tm-chien'], ['Cơm chiên tôm', 'Fried rice with shrimp.', 16.75, '@tm-chientom']]],
  ['rolls', 'Rolls & drinks', 'truc', 'Two rolls to an order.', [
    ['Gỏi cuốn', 'Fresh rolls with shrimp and pork. Peanut sauce.', 6, '@tm-goi'], ['Gỏi cuốn rau', 'Fried tofu instead.', null, '@bh11'], ['Chả giò', 'Egg rolls, fried until they crackle.', 6, '@tm-chagio'], ['Cà phê sữa đá', 'Iced coffee with condensed milk.', 5, '@tm-caphe'], ['Thai iced tea', '', 5, '@tm-thai'], ['Thai iced green tea', '', 5, null], ['Iced tea', '', 2, null]]],
];
export {page};
export const site = {
  slug: 'tan-my', name: 'Tan My', cuisine: 'Vietnamese', type: 'Restaurant', area: 'Ohlen Road, North Austin', tag: 'Phở and bún bò Huế, under a dragon in gold leaf and eggshell',
  about: 'Tan My is a small, family-run Vietnamese restaurant on Ohlen Road in North Austin, known for its phở, bún bò Huế and grilled pork over rice or vermicelli.',
  address: [['', '1601 Ohlen Rd, Ste E, Austin, TX 78758']], phone: [['', '(512) 832-9585']], order: [['DoorDash', 'https://www.doordash.com/store/tan-my-restaurant-austin-1070445/'], ['Uber Eats', 'https://www.ubereats.com/store/tan-my-restaurant/jAXtxuyRQWCiChqUPbngKw']], social: [],
  hours: ['Mon–Sat: 10 AM – 8:30 PM'],
  // For "Which phở?": what's in each bowl, and roughly how to say it
  cuts: [['tai', 'Rare steak', 'tái'], ['chin', 'Brisket', 'chín'], ['nam', 'Flank', 'nạm'], ['gan', 'Tendon', 'gân'], ['sach', 'Tripe', 'sách'], ['vien', 'Meatballs', 'bò viên'], ['ga', 'Chicken', 'gà'], ['rau', 'Vegetables', 'rau']],
  bowls: [['Phở tái', ['tai'], 'fuh tie'], ['Phở tái chín', ['tai', 'chin'], 'fuh tie cheen'], ['Phở tái gân', ['tai', 'gan'], 'fuh tie gun'], ['Phở đặc biệt', ['tai', 'nam', 'chin', 'gan', 'sach'], 'fuh dack bee-et'], ['Phở bò viên', ['vien'], 'fuh baw vee-en'], ['Phở gà', ['ga'], 'fuh gah'], ['Phở rau', ['rau'], 'fuh row, like “now”']],
  panels, menu: panels.map(([, n, , , l]) => [n, l.map(([d, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#170906', '#f6ecd8', '#e5b454', '#170906'], card: 'card', title: ['Phở, bún bò Huế and a gold dragon', 'Tan My']};
export const drawing = {};
