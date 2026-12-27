// ZZIM Korean Grill. The pages: custom/zzim/site.mjs
import page from '../../custom/zzim/site.mjs';
// The shelves. [id, name, a line about it, [[dish, Korean, what it is, price, photo]…]]
// Lunch dishes start with "Lunch" so the owner's desk can tell them from dinner. The page leaves that word out.
const shelves = [
  ['lunch', 'Lunch', 'The lunch specials, seven days a week.', [
    ['Lunch bibimbap', '비빔밥', 'In a hot stone bowl.', 20, '@zz-dolsot'], ['Lunch beef bulgogi', '불고기', 'Sweet soy beef.', 23, '@zz-bulgogi2'], ['Lunch spicy pork bulgogi', '제육불고기', 'Red chile pork.', 23, '@zz-spicy2'], ['Lunch short rib soup', '갈비탕', 'Clear and beefy.', 20, '@zz-galbitang2'],
    ['Lunch soft tofu stew', '순두부찌개', 'Red, and still bubbling.', 20, '@zz-sundubu'], ['Lunch kimchi stew', '삼겹 김치찌개', 'With pork belly.', 20, '@zz-kimchi'], ['Lunch soybean stew', '차돌 된장찌개', 'With beef brisket.', 20, '@zz-doenjang']]],
  ['grill', 'Zzim & grill', 'What the place is named for, and what’s on the fire.', [
    ['Galbi zzim for one', '갈비찜', 'Braised short ribs, with beef soup.', 37, '@zz-galbizzim'], ['Marinated short rib', '양념갈비', 'Soaked in the sauce, then grilled.', 39, '@zz-yangnyeom'], ['LA galbi', 'LA갈비', 'Short rib cut thin, across the bone.', 30, '@zz-lagalbi'], ['Pork belly', '삼겹살', 'Thick slices. Wrap it in a leaf.', 29, '@zz-samgyeop'],
    ['Beef bulgogi', '불고기', 'Sweet soy beef.', 29, '@zz-bulgogi'], ['Spicy pork bulgogi', '돼지불고기', 'Red chile pork.', 29, '@zz-spicy'], ['Chicken bulgogi', '닭불고기', 'Marinated chicken.', 25, '@zz-chicken'], ['Gopchang combo', '곱창 모둠', 'Beef intestines. The large has egg, a stew and corn cheese too.', [['Medium', 89], ['large', 119]], '@zz-gopchang']]],
  ['soups', 'Soups & stews', 'For cold days, late nights and the morning after.', [
    ['Short rib soup', '갈비탕', 'Clear and beefy.', 25, '@zz-galbitang'], ['Ox bone soup', '설렁탕', 'Milky white. Salt it yourself.', 23, '@zz-seolleong'], ['Beef tendon soup', '도가니탕', 'Soft and rich.', 33, '@zz-dogani'], ['Soft tofu stew', '순두부찌개', 'Red, and still bubbling.', 23, '@zz-sundubu'],
    ['Kimchi stew', '삼겹 김치찌개', 'With pork belly.', 23, '@zz-kimchi'], ['Soft tofu combo', '순두부 콤보', 'Tofu stew, made into a meal.', 30, '@zz-tofucombo']]],
  ['more', 'Rice, noodles & pancakes', 'Put these in the middle and share.', [
    ['Bibimbap', '비빔밥', 'Rice, vegetables, an egg. Stir it all up.', 24, '@zz-bibimbap'], ['Bulgogi japchae', '불고기 잡채', 'Glass noodles with beef.', 21, '@zz-japchae'], ['Tteokbokki', '떡볶이', 'Rice cakes in red sauce. Ask for cheese.', 19, '@zz-tteok'], ['Fried mandu', '튀김만두', 'Five dumplings.', 12, '@zz-mandu'],
    ['Seafood pancake', '해물파전', 'Green onions all the way through.', 24, '@zz-pajeon'], ['Kimchi pancake', '김치전', 'Crisp at the edges.', 24, '@zz-kimchijeon'], ['Kimchi seafood pancake', '김치해물전', 'Both at once.', 29, '@zz-kimchisea']]],
];
export {page};
export const site = {
  slug: 'zzim', name: 'ZZIM Korean Grill', cuisine: 'Korean', type: 'Restaurant', area: 'North Lamar, Austin', tag: 'Braised short ribs, a royal folding screen, and a tiger who wants some',
  about: 'ZZIM is a Korean restaurant on North Lamar in Austin, named for its braised short ribs, with grilled meats, bubbling stews, bibimbap and pancakes.',
  address: [['', '10901 N Lamar Blvd, Ste B204, Austin, TX 78753']], phone: [['', '(512) 243-6187']], order: [['DoorDash', 'https://www.doordash.com/store/zzim-korean-grill-austin-45591885/'], ['Uber Eats', 'https://www.ubereats.com/store/zzim-korean-grill/Fhe8bbx4XXGPjofVKB09iw']], social: [],
  hours: ['Lunch, Mon–Fri: 11 AM – 3 PM', 'Dinner, Mon–Fri: 5 PM – 10 PM', 'Sat: 11 AM – 10 PM', 'Sun: 11 AM – 9 PM'],
  // What goes in a leaf on the "Feed the tiger" page: [id, name, dish it stands for, or null]
  fill: [['belly', 'Pork belly', 'Pork belly'], ['rib', 'Short rib', 'Marinated short rib'], ['beef', 'Bulgogi', 'Beef bulgogi'], ['pork', 'Spicy pork', 'Spicy pork bulgogi'], ['rice', 'Rice', null], ['kimchi', 'Kimchi', null], ['garlic', 'Garlic', null], ['jang', 'Ssamjang', null], ['chile', 'Green chile', null], ['scallion', 'Green onion', null]],
  shelves, menu: shelves.map(([, n, , l]) => [n, l.map(([d, k, t, p]) => [d, t, p])]),
};
export const layout = {pal: ['#14506f', '#fff1d2', '#c8321f', '#fff1d2'], card: 'card', title: ['Short ribs, a folding screen and a tiger', 'ZZIM Korean Grill']};
export const drawing = {};
