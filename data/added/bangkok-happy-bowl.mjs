// Bangkok Happy Bowl in Aspen has a page of its own, made by custom/happy-bowl/page.mjs. The facts and the menu live here.
// Menu and prices: the restaurant's online ordering page, December 2026. Hours and the spice levels: the Aspen Chamber listing.
// Story: Aspen Public Radio, January 3, 2024. A dish is [name, description, price, tags]. Tags: hot, vegan, vegan option, gluten free.
import page from '../../custom/happy-bowl/page.mjs';
export {page};
const C = 'Tofu, chicken or pork. Beef is $5 more, shrimp $7.';
export const site = {
  slug: 'bangkok-happy-bowl', name: 'Bangkok Happy Bowl', cuisine: 'Thai', type: 'Restaurant', area: 'Aspen, Colorado',
  tag: 'Thai food in Aspen since 2012.', about: 'Curries, noodles and stir-fries from chef Paula Rungsawang Coult, next to Clark’s Market in Aspen. Order any dish mild, spicy, or the way Paula eats it.',
  address: [['', '300 Puppy Smith Street, Suite 202, Aspen, CO 81611']], phone: [['', '(970) 925-2527']],
  order: ['https://www.bangkokhappybowlaspen.com/', 'Order takeout'], site: 'https://www.bangkokhappybowlaspen.com/', hours: ['Daily: 11 AM – 9 PM'],
  notes: {'Curry bowls': C, 'Stir-fried': `Served with our wild rice. ${C}`},
  menu: [
    ['Appetizers', [
      ['Egg Roll', 'Two crispy vegetable rolls with sweet chili sauce.', 9.95, ['vegan']], ['Edamame', 'Soybean pods tossed in sea salt.', 9.95, ['vegan']], ['Chicken Gyoza', 'Five pot stickers, steamed or fried, with Thai soy sauce.', '$12.95+', []], ['Vegetable Gyoza', 'Five pot stickers, steamed or fried, with Thai soy sauce.', '$12.95+', ['vegan option']], ['Golden Triangle', 'Ground chicken with garlic and pepper, wrapped and deep-fried.', 11.95, []], ['Crab Rangoon', 'Six wontons with cream cheese and imitation crab. Sweet and sour sauce.', 14.95, []], ['Satay Chicken', 'Grilled skewers with our homemade peanut sauce.', 14.95, ['gluten free']], ['Bangkok Wings', 'Five wings in homemade chili sauce.', 15.95, []], ['Bangkok Fresh Roll', 'Shrimp, tofu, basil and salad in rice paper, with peanut sauce.', 15.95, ['gluten free', 'vegan option']]]],
    ['Soup', [
      ['Tom Yum', 'Hot and sour, with mushrooms, herbs and roasted chili.', '$9.95+', ['hot']], ['Tom Kha', 'Tangy coconut with lemongrass, galangal, mushrooms and a dash of chili oil.', '$9.95+', ['hot', 'gluten free', 'vegan option']], ['Wonton Soup', 'Clear broth with chicken, chicken dumplings and vegetables.', 9.95, ['vegan option']]]],
    ['Curry bowls', [
      ['Green Curry', 'The classic, with vegetables and Thai basil.', 24.95, ['hot', 'gluten free', 'vegan option']], ['Panang Curry', 'Thicker red curry with fresh vegetables and lime leaf.', 24.95, ['hot', 'gluten free', 'vegan option']], ['Massaman Curry', 'The mild one. Carrots, potatoes, onions and roasted peanuts.', 24.95, ['gluten free', 'vegan option']], ['Yellow Curry', 'Medium spice, with onions, potatoes and carrots.', 24.95, ['hot', 'gluten free', 'vegan option']]]],
    ['Salads', [
      ['Thai Salad', 'Lots of vegetables, boiled egg, fried tofu, and our peanut dressing.', 16.95, []], ['Papaya Salad', 'Shredded green papaya, chili, garlic, tomato, green beans, lime and peanuts.', 18.95, ['hot', 'gluten free', 'vegan option']], ['Larb Gai', 'Ground chicken in spicy lime dressing, with green onion, carrot and mint.', 18.95, ['hot']], ['Mango Tango Salad', 'Chicken, shrimp, mango, orange, onion, celery and cashews in spicy lime.', 21.95, ['hot']]]],
    ['Noodles & rice', [
      ['Pad Thai', 'Thin rice noodles with egg, bean sprouts, scallions and crunchy peanuts.', 23.95, ['gluten free']], ['Pad See Ew', 'Flat rice noodles in black soy sauce, with egg, carrot and bok choy.', 23.95, []], ['Pad Kee Moa', 'Drunken noodles. Garlic, chili, onion, bell pepper and Thai basil.', 23.95, ['hot']], ['Bkk Chow-Mein', 'Egg noodles and vegetables in homemade sauce, Bangkok style.', 23.95, []], ['Thai Fried Rice', 'With egg, onion, scallion and tomato.', 23.95, []], ['Drunken Fried Rice', 'Jasmine rice with garlic, chili, bell pepper and Thai basil.', 23.95, ['hot']], ['Thai Laksa Bowl', 'Noodles in yellow curry soup, with chicken, fried tofu, bean sprouts and fried onions.', 23.95, ['hot']]]],
    ['Specialties', [
      ['Pad Thai Crispy Duck', 'Our Pad Thai, topped with the crispy duck everyone asks about.', 35.95, []], ['Royal Duck Curry', 'Crispy duck, peppers, lychee, pineapple, grapes, cherry tomatoes and basil.', 37.95, []], ['Blue Crab Fried Rice', 'Light, fluffy rice with egg, garlic and jumbo lump blue crab.', 36.95, []], ['Hawaiian Fried Rice', 'Pineapple, chicken, shrimp, egg, onion, carrots, broccoli, cashews and curry powder.', 35.95, []]]],
    ['Stir-fried', [
      ['Bangkok Bowl', 'Our Thai sriracha sauce with fresh mushrooms and mixed vegetables.', 24.95, ['hot', 'vegan option']], ['Pad Cashew Nut', 'Mild chili sauce, onion, carrots, broccoli, mushrooms and cashews.', 24.95, ['vegan option']], ['Pad Ka-Pow', 'Garlic, bell peppers, chili and Thai basil.', 24.95, ['hot', 'vegan option']], ['Orange Chicken', 'Lightly battered chicken in a homemade sauce with fresh oranges.', 26.95, []]]],
    ['Vegan corner', [
      ['Pad Ginger Tofu', 'Fresh ginger and mixed vegetables in vegan yellow bean sauce.', 23.95, ['vegan']], ['Eggplant Lover', 'Baby eggplant with chili, garlic, bell pepper and Thai basil.', 23.95, ['vegan']], ['Vegan Veggie Delight', 'Mixed vegetables in a light vegan brown sauce.', 22.95, ['vegan']], ['Tofu Broccoli', 'Organic tofu, broccoli and carrot in a light vegan brown sauce.', 23.95, ['vegan']], ['Panang Jay', 'Red curry with fresh vegetables and lime leaf.', 24.95, ['hot', 'vegan', 'gluten free']]]]],
  kids: [['Orange Chicken', 14.95], ['Thai Fried Rice with Chicken', 14.95]],
  sides: [['Wild Bangkok Rice', 4.95], ['Sticky Rice', 5.95], ['Coconut Rice', 5.95], ['Steamed Vegetables', 7.95], ['Extra Sauce', 1.95]],
  lunch: [['Pad Thai', 16.95], ['Thai Laksa', 16.95], ['Bangkok Bowl', 16.95], ['Cashew Nut', 16.95], ['Green Curry', 16.95], ['Veggie Delight', 16.95], ['Thai Fried Rice', 16.95], ['Orange Chicken', 19.95]],
  bakes: [['Coconut Cake', 'coconut-cake'], ['Chocolate Cake', 'chocolate-cake'], ['Thai Tea Cake', 'thai-tea-cake'], ['Matcha Green Tea Cake', 'matcha-cake'], ['Matcha Brownies', 'brownies'], ['Mini Cream Puffs', 'cream-puffs']],
  scoops: ['Vanilla Ice Cream', 'Matcha Green Tea Ice Cream', 'Chocolate Ice Cream', 'Fried Ice Cream'],
  drinks: [['Tea and coffee', '$5 to $8', ['Thai Iced Tea', 'Thai Iced Coffee', 'Vietnamese Coffee', 'Iced Tea', 'Iced Green Tea', 'Hot Tea']], ['Boba, 24 oz', '$9', ['Brown Sugar', 'Classic Milk Tea', 'Thai Tea', 'Thai Coffee', 'Taro', 'Matcha', 'Strawberry', 'Honeydew', 'Lavender']], ['Fruit tea', '$7', ['Peach', 'Passionfruit', 'Lychee', 'Mango', 'Thai Tea Lemonade']], ['Matcha', '$8', ['Honey Lime', 'Strawberry', 'Caramel', 'Lavender', 'Butterfly Pea']]]
};
export const layout = {pal: ['#dbe6ff', '#16318f', '#ff9ebb', '#16318f'], card: 'bowl', title: ['Fill the happy bowl']};
export const drawing = {};
