// Ray's Street Bites: a wall of hand-painted tiles after dark, and every eye on it follows you. The pages are in custom/rays-street-bites/.
import page from '../../custom/rays-street-bites/site.mjs';
export {page};
export const site = {
  slug: 'rays-street-bites', name: 'Ray’s Street Bites', cuisine: 'Turkish street food', type: 'Food truck', area: 'East Cesar Chavez',
  tag: 'Loaded potatoes and charcoal kebab, until 3 AM.',
  about: 'Ray’s Street Bites is a Turkish food truck on East Cesar Chavez in Austin, open late. Start with kumpir, a twice-baked potato loaded until it won’t close. The Adana kebab is hand-minced and grilled over charcoal, and the künefe is the reason to stay for dessert.',
  address: [['', '2902 E Cesar Chavez St, Austin, TX 78702']],
  phone: [['', '(774) 383-1514']],
  hours: ['Mon: 4 PM – 2 AM', 'Tue: Closed', 'Wed–Thu: 4 PM – 2 AM', 'Fri–Sun: 1:30 PM – 3 AM'],
  order: ['https://www.ubereats.com/store/rays-street-bites-2902-cesar-chavez-st-e-food-truck-park/BehSy8xTRFWF5JrC1dGN_g', 'Order on Uber Eats'],
  social: [],
  // Name, what's in it, price (or sizes), photo, what the photo shows, and where the food sits in it: x, y, zoom
  menu: [
    ['Kumpir', [
      ['Istanbul Loaded', 'Village butter, kashkaval, hot dog, Russian salad, corn, olives, red slaw, pickles, carrot, ketchup and mayo', 15.99, 'loaded', 'A split baked potato in foil, piled with corn, olives, pickles, red slaw and sauce', [50, 50, 1]],
      ['Philly Steak', 'The same potato, gone to Philly: steak and melted cheese', 15.99, '@rs-philly', 'Strips of steak under melted cheese', [50, 50, 1]],
      ['Mega Mash Bowl', 'Butter and kashkaval mashed in. Pick your own toppings.', 8.99, '@rbmb', 'A bowl of mashed potato with cheese', [52, 60, 1.1]]]],
    ['Toasts', [
      ['Adana Kebab Sandwich', 'Toasted ciabatta, melted cheese, roasted eggplant, red pepper and onion salad', 15.99, '@rbas', 'A toasted sandwich packed with meat and vegetables', [50, 50, 1]],
      ['Aegean Mix (Ayvalık)', 'Beef sucuk, salami, sausage, kashkaval and Russian salad', 15.49, '@rs-egean', 'A pressed toast with sliced sausage and melted cheese', [50, 50, 1]],
      ['Signature Street Toast', '', 13.99, '@rbst', 'A toasted flatbread sandwich with grill marks', [60, 84, 1.5]]]],
    ['Wraps', [
      ['Lamb Liver Wrap', 'Grilled over charcoal with cumin and paprika', 15.99, '@rblw', 'A warm flatbread with grilled meat, greens and long green peppers', [50, 50, 1]],
      ['Adana Kebab Wrap', 'Hand-minced lamb with chili and sumac', 14.99, '@rbaw', 'A wrap cut open, with fries', [34, 50, 1.1]],
      ['Vegan Çiğ Köfte Wrap', 'Spiced bulgur, and no meat at all', 12.99, '@rbcw', 'A flatbread wrap with vegetables', [55, 50, 1]]]],
    ['Plates', [
      ['Half-Pound Adana Plate', 'Lavash, Turkish rice, onion salad, pickles, charred pepper and roasted eggplant', 22.99, '@rbap', 'Two long Adana kebabs with rice and salad', [50, 56, 1.1]],
      ['Adana Plate', 'Adana kebab off the charcoal, with its sides', 19.99, '@rs-adana', 'Adana kebab on a white plate with rice, tomato and greens', [50, 50, 1]],
      ['Beyti Kebab Plate', 'Ground lamb or beef off the grill, rolled in lavash', 20.99, '@rs-beyti', 'Grilled kebab over spiced rice', [50, 50, 1]],
      ['Double Beyti Kebap', 'Two Adana skewers in lavash, sliced, with yogurt and tomato sauce', 24.99, '@rs-double', 'A pile of grilled minced kebabs', [50, 50, 1]],
      ['Lamb Liver Plate', 'Over charcoal, with cumin and paprika, lavash and Turkish rice', 19.99, '@rs-liver', 'Two skewers of charred meat with grilled onions', [50, 50, 1]],
      ['Vegan Çiğ Köfte Plate', 'Spiced bulgur, made to share', [['For 2', 18.99], ['For 3', 24.99], ['For 4', 29.99]], '@rs-cig', 'A bowl of dark bulgur with chopped herbs and lemon', [50, 50, 1]]]],
    ['Burgers', [
      ['Ray’s Classic', 'A ribeye burger, no fuss', 10.99, '@rbb1', 'A burger with lettuce and tomato on a sesame bun', [50, 50, 1]],
      ['Ray’s Cheeseburger', 'The Classic, with cheese', 11.99, '@rbb2', 'A thick cheeseburger with lettuce and tomato', [50, 50, 1]],
      ['Pastırma BBQ', 'With pastırma, Turkish cured beef', 14.99, '@rbb3', 'A burger piled high with crispy onions, and fries', [50, 50, 1]],
      ['Double Grilled Halloumi', '', 14.99, '@rbb4', 'Grilled halloumi and greens in a bun', [50, 50, 1]]]],
    ['Desserts', [
      ['Künefe', 'Crisp shredded pastry over melted cheese, soaked in syrup', 9.99, '@rs-kunefe', 'Künefe in a metal dish, its cheese stretching on a fork', [50, 50, 1]],
      ['Katmer', 'Thin, flaky pastry, folded while it’s hot', 9.99, '@rs-katmer', 'A plate of torn, flaky golden pastry', [50, 50, 1]],
      ['Pistachio Baklava', '', 9.99, '@rbbk', 'Pieces of baklava with chopped pistachio', [50, 60, 1.1]]]],
    ['Drinks', [
      ['Black Mulberry Refresher', '', 4.99, '@rbmul', 'A dark red drink in a glass with a slice of lemon', [50, 54, 1.1]],
      ['Ayran', 'Cold, salty yogurt. It’s what you drink with kebab.', 3.99, '@rs-ayran', 'A copper cup of frothy white ayran', [50, 50, 1]],
      ['Niğde Raspberry Pop', 'A raspberry soda from Niğde, Turkey', 3.49, '@rs-rasp', 'A fizzy pink drink with raspberries and mint', [50, 50, 1]],
      ['Fermented Purple Carrot Juice', 'Sour, salty and a little spicy. Trust us.', 3.29, '@rbrp', 'A deep red drink in a glass jar', [50, 50, 1]]]]]
};
export const layout = {pal: ['#0b1740', '#f6f7f2', '#ffb347', '#0b1740'], card: 'card', title: ['Every eye is on you', 'Ray’s Street Bites']};
export const drawing = {};
