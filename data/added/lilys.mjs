// Lily's Sandwich. The pages: custom/lilys/site.mjs
import page from '../../custom/lilys/site.mjs';
// [id, name, [[dish, Vietnamese, what it is, price, photo, what floats for it on the cash page]…]]
const boats = [
  ['banhmi', 'Bánh mì', [
    ['Lily Gourmet', 'Bánh mì đặc biệt', 'Pork roll, barbecue pork and pâté. Start here.', 6.75, '@li-gourmet', 'banhmi'], ['BBQ pork', 'Bánh mì thịt nướng', 'Grilled, a little sweet.', 6.75, '@li-bbq', 'banhmi'], ['Pork roll', 'Bánh mì chả lụa', 'Mild, soft Vietnamese ham.', 6.75, '@li-roll', 'banhmi'], ['Meatball', 'Bánh mì xíu mại', 'Pork meatballs, squashed into the bread.', 6.75, '@li-meatball', 'banhmi'],
    ['Chicken', 'Bánh mì gà', 'With all the pickles.', 6.75, '@li-chicken', 'banhmi'], ['Fish', 'Bánh mì cá', 'Lighter, just as crunchy.', 6.75, '@li-fish', 'banhmi'], ['Tofu', 'Bánh mì đậu hũ', 'No meat, same bread.', 6.75, '@li-tofu', 'banhmi'], ['Egg', 'Bánh mì ốp la', 'Fried eggs. Lean over the paper.', 6.25, '@li-egg', 'banhmi']]],
  ['hot', 'Bowls, rice & coffee', [
    ['Steamed rice rolls', 'Bánh cuốn', 'Thin, slippery, made for dipping.', 10, '@li-cuon', 'bowl'], ['Spicy beef noodle soup', 'Bún bò Huế', 'Thick noodles, lemongrass, chile oil.', 15, '@li-bbh', 'bowl'], ['Pork ball noodle soup', 'Bún mọc', 'The gentle one.', 15, '@li-moc', 'bowl'], ['Broken rice plate', 'Cơm bì, sườn, trứng', 'Shredded pork, a pork chop and an egg.', 15, '@li-com', 'bowl'],
    ['House fried rice', 'Cơm chiên Dương Châu', 'A bit of everything in it.', 13.75, '@li-fried', 'bowl'], ['Iced black coffee', 'Cà phê đá', 'Strong enough to stand up.', 5, '@li-da', 'cup'], ['Iced milk coffee', 'Cà phê sữa đá', 'With condensed milk.', 5, '@li-sua', 'cup']]],
];
export {page};
export const site = {
  slug: 'lilys', name: 'Lily’s Sandwich', cuisine: 'Vietnamese, bánh mì', type: 'Restaurant', area: 'Chinatown Center, North Lamar', tag: 'Bánh mì by the boatload, on a pond full of lilies',
  about: 'Lily’s Sandwich is a bánh mì counter in Austin’s Chinatown Center on North Lamar, with sandwiches from $6.25, noodle soups, rice plates and iced coffee. Cash only.',
  address: [['', '10901 N Lamar Blvd, Ste A105, Austin, TX 78753']], phone: [['', '(512) 973-9479']], order: [], social: [],
  hours: ['Daily: 9 AM – 9 PM'], tax: .0825,
  boats, menu: boats.map(([, n, l]) => [n, l.map(([d, v, t, p]) => [d, `${v}. ${t}`, p])]),
};
export const layout = {pal: ['#0d4436', '#fff6e2', '#ff8db4', '#3b0a20'], card: 'card', title: ['Bánh mì by the boatload', 'Lily’s Sandwich']};
export const drawing = {};
