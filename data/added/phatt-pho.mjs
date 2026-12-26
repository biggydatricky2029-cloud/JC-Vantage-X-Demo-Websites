// Phatt Pho n' Sushi in Aspen has a page of its own, made by custom/phatt-pho/page.mjs. The facts and the menu live here.
// Menu and prices: the restaurant's online ordering page, December 2026. Hours, phone and address: its own website and the Aspen Chamber listing.
// A dish is [name, description, price, tags]. Tags: vegan, gluten free. A price with a + means "from".
import page from '../../custom/phatt-pho/page.mjs';
export {page};
export const site = {
  slug: 'phatt-pho', name: 'Phatt Pho n’ Sushi', cuisine: 'Vietnamese', type: 'Restaurant', area: 'Aspen, Colorado',
  tag: 'Big bowls and giant cookies in Aspen.', about: 'Pho in eight-hour broth, vermicelli bowls, banh mi, boba and very large cookies. Next to Clark’s Market in Aspen.',
  address: [['', '300 Puppy Smith Street, Suite 201, Aspen, CO 81611']], phone: [['', '(970) 710-2381']],
  order: ['https://phattphonsushi.com/', 'Order online'], site: 'https://phattphonsushi.com/', hours: ['Daily: 11 AM – 9 PM'],
  notes: {Pho: 'Rice noodles in eight-hour broth, topped with onion, cilantro, bean sprouts and basil.', 'Bun bowls': 'Rice vermicelli with fresh herbs, salad, pickled veggies, peanuts and fish sauce dressing.'},
  menu: [
    ['Pho', [
      ['Pho Bo', 'Thin-sliced rare beef. The popular one.', '$19+', []], ['Pho Bo Combo', 'Rare beef, brisket and beef balls.', '$20+', ['gluten free']], ['Pho Bo Kho', 'Slow-cooked beef stew.', '$19+', ['gluten free']], ['Pho Ga', 'Sliced chicken breast.', '$18+', ['gluten free']], ['Pho Chay', 'Fried tofu, shiitake and broccoli in veggie broth.', '$17+', ['vegan', 'gluten free']]]],
    ['Bun bowls', [
      ['Bun Ga', 'Grilled lemongrass chicken and a veggie egg roll.', 24, []], ['Bun Bo', 'Grilled lemongrass beef and a veggie egg roll.', 26, []], ['Bun Husa', 'Lemongrass tofu and a veggie egg roll.', 22, []], ['Bun Cha Gio Chay', 'Fried vegetarian egg rolls.', 21, []]]],
    ['Before the noodles', [
      ['Phatt Summer Roll', 'Lemongrass chicken and shrimp in rice paper, with lettuce, mint, rice noodles and peanut sauce.', 17, ['gluten free']], ['Vegan Summer Roll', 'Lemongrass tofu, herbs and vegetables in rice paper.', 17, ['vegan', 'gluten free']], ['Banh Mi', 'Lemongrass grilled beef or tofu, homemade mayo, cilantro, cucumber, shallots and pickled daikon.', '$17+', []], ['Phatt Edamame', 'Tossed in spicy garlic ginger sauce.', 10, []], ['Coconut Shrimp', 'Crispy, with sweet chili aioli.', 17, []], ['Shrimp Tempura', 'With vegetables and homemade tempura sauce.', 21, []], ['Veggie Tempura', 'With homemade tempura sauce.', 16, []], ['Seaweed Salad', 'Crunchy, with roasted sesame and rice vinegar.', 12, ['vegan']], ['Miso Soup', '', 7, []]]],
    ['After the noodles', [
      ['Cake', 'Coconut, chocolate, Thai tea or matcha green tea.', 14, []], ['Matcha Brownies', '', 14, []], ['Mini Cream Puffs', '', 14, []], ['Ice Cream', 'Vanilla, chocolate, coconut, matcha green tea or fried.', 13, []], ['A Bake and Ice Cream', 'One of each.', 25, []], ['Mango Sticky Rice', 'When mangoes are in season.', 16, []]]],
  ],
  // Bowls that roll by: [menu name, photo]
  rolls: [['Pho Bo Combo', 'combo'], ['Pho Ga', 'ga'], ['Pho Chay', 'chay'], ['Pho Bo', 'bo'], ['Bun Husa', 'bun']],
  cookies: [['Red Velvet', 'White chocolate, cream cheese and cashews.', 'redvelvet'], ['Walnut Chocolate', 'Walnuts and chocolate chips.', 'walnut'], ['Matcha', 'Almond and white chocolate.', 'matcha'], ['Monster', 'Cream cheese, chocolate chips and Oreo.', 'monster'], ['Double Chocolate', 'Chocolate, with more chocolate.', 'double'], ['Lavender', 'White chocolate chips and almonds.', 'lavender'], ['Biscoff', 'Biscoff cookies and spread, with chocolate chips.', 'biscoff'], ['S’more', 'Marshmallow, chocolate chips and cashews.', 'smore'], ['Oat Chocolate', 'Oats and chocolate chips.', 'oatchoc'], ['Oat Raisin', 'Oats and raisins.', 'oatraisin']], cookie: 6,
  // [name, drink colors from top to bottom, brown sugar stripes]
  boba: [['Brown Sugar', ['#fff3dc', '#efd0a2', '#a05a22'], 1], ['Classic Milk Tea', ['#ecd0ab', '#d6ab7d', '#c08f5f']], ['Thai Tea', ['#ffe0b8', '#ff9d40', '#ee741a']], ['Thai Coffee', ['#f1d9bb', '#9a6438', '#5f351b']], ['Taro', ['#e7dafc', '#c0a2ee', '#a585e0']], ['Matcha Green Tea', ['#eef0c8', '#b3cf6c', '#8bb143']], ['Strawberry', ['#fff0f0', '#ffb3c0', '#ff7d97']], ['Honeydew', ['#f3fbd9', '#cfec9c', '#add976']], ['Lavender', ['#f3eafe', '#d5c0f7', '#b99ded']]],
  sips: [['Milk tea boba', '24 oz', 9, null], ['Fruit tea', '16 oz', 7, ['Peach black tea', 'Passionfruit black tea', 'Lychee green tea', 'Mango green tea', 'Thai tea lemonade']], ['Matcha', '16 oz', 8, ['Honey lime', 'Strawberry', 'Caramel', 'Lavender', 'Butterfly pea']]],
};
export const layout = {pal: ['#c8f135', '#2a1038', '#ff5fa8', '#2a1038'], card: 'card', title: ['Stir the pho']};
export const drawing = {};
