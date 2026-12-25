// Gyro Center: circles inside circles, Bauhaus colors, and a spit you can shave yourself.
const K = '#161616', R = '#db2f1b', B = '#1b4fa8', Y = '#f6b51c', C = '#f5efe2';
const ring = (cx, cy, set) => set.map(([r, c]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`).join('');

export const site = {
  slug: 'gyro-center', name: 'Gyro Center', cuisine: 'Gyros and kababs', type: 'Food truck', area: 'Rosedale',
  tag: 'Half lamb, half chicken, on the corner of 45th and Burnet.',
  about: 'Look for the truck at the southeast corner of 45th and Burnet. The combo’s half lamb and half chicken, over rice, over salad or in a wrap. Kabab plates come with two skewers. The falafel wrap has five pieces in it, and yes, people count. Most things come with white sauce and spicy sauce, so say something if you’re not brave.',
  address: [['', '1309 W 45th St, Austin, TX 78756']],
  phone: [['', '(512) 904-0300']],
  hours: ['Mon–Sat: 11 AM – 10 PM', 'Sun: 12 – 9 PM'],
  order: ['https://www.doordash.com/store/gyro--center-austin-1467175/', 'Order on DoorDash'],
  menu: [
    ['Over rice', [
      ['Combo Plate', 'Half lamb, half chicken', 16.99, '@htcombo'],
      ['Gyro Plate', '', 16.99, '@gc1'],
      ['Chicken Plate', '', 15.99, '@gc2'],
      ['Falafel Plate', '', 16.99, '@gc4'],
      ['Beef Kabab Plate', 'Two skewers', 17.99, '@gc5'],
      ['Chicken Kabab Plate', 'Two skewers', 17.99, '@gc6']]],
    ['Wraps', [
      ['Gyro Wrap', '', 12.99, '@gc7'],
      ['Chicken Wrap', '', 12.99, '@gc8'],
      ['Combo Wrap', '', 12.99, '@htgyro'],
      ['Falafel Wrap', 'Five pieces of falafel', 12.99, '@gc10'],
      ['Kabab Wrap', 'Two beef skewers in a 7-inch pita, with lettuce, tomato, cucumber and red onion', 14.99, '@gc11']]],
    ['Over salad', [
      ['Combo Over Salad', 'Lettuce, tomato, cucumber, pickles and dressing', 16.99, '@gc12'],
      ['Chicken Over Salad', '', 16.99, '@gc13'],
      ['Chicken Kabab Salad', '', 17.99, '@gc14'],
      ['Gyro Over Salad', 'Ask for today’s price', '', '@gc15'],
      ['Falafel Over Salad', 'Ask for today’s price', '', '@gc16']]],
    ['Snacks and sweets', [
      ['Meat Over Fries', 'Lamb, chicken or both on seasoned fries', 14.99, '@gc17'],
      ['Hummus', '', 3.99, '@gc18'],
      ['Baklava', '', 4.02, '@htbak'],
      ['Falafel or Dolma', 'Six pieces, no pita. Ask for today’s price.', '', '@gc20'],
      ['Onion Rings', 'Or mozzarella or jalapeño sticks. Ask for the price.', '', '@gc21'],
      ['Soft Drink', '', 1.5, '@sodas']]]]
};
export const layout = {
  pal: [C, K, R, '#ffffff', K, C, Y, K], font: 'Unbounded|Jost', weight: 800,
  head: 'bar', band: 'facts', menu: 'circles', about: 'collage', visit: 'split', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Gyro', 'Center'], shots: [['@gc7', 'A gyro with tomato and onion on pita']], card: '@gc7', pics: [['@gcab', 'A stack of pita bread'], ['@gc5', 'Skewers off the grill'], ['@gc12', 'Chicken over salad']],
  feature: 'carve', title: ['Shave it yourself'], lead: ['Run the knife down the edge. Lamb on one side, chicken on the other.'], link: ['Shave the spit']
};
export const drawing = {
  scene: `<svg class="bau" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M1240 0h200v200a200 200 0 0 1-200-200z" fill="${B}"/><path d="M620 820a170 170 0 0 1 340 0z" fill="${Y}"/><path d="M0 700h120v120H0z" fill="${R}"/><path d="M120 700a120 120 0 0 1 120 120H120z" fill="${B}"/></svg>`,
  art: `<svg class="gy r1" viewBox="-300 -300 600 600" aria-hidden="true"><circle r="284" fill="none" stroke="${R}" stroke-width="30"/><path d="M-284 0a284 284 0 0 1 284-284" fill="none" stroke="${K}" stroke-width="30"/><circle cy="-284" r="30" fill="${Y}"/></svg><svg class="gy r2" viewBox="-300 -300 600 600" aria-hidden="true"><circle r="236" fill="none" stroke="${B}" stroke-width="30"/><path d="M0 236a236 236 0 0 1-236-236" fill="none" stroke="${Y}" stroke-width="30"/><circle cx="236" r="26" fill="${K}"/></svg><svg class="gy r3" viewBox="-300 -300 600 600" aria-hidden="true"><circle r="190" fill="none" stroke="${Y}" stroke-width="26"/><path d="M190 0a190 190 0 0 1-190 190" fill="none" stroke="${R}" stroke-width="26"/></svg>`,
  edge: ['up', 240, 60, `<path d="M0 60a60 60 0 0 1 60-60v60z" fill="${R}"/><path d="M60 0a60 60 0 0 1 60 60H60z" fill="${Y}"/><path d="M120 0h60v60h-60z" fill="${B}"/><circle cx="150" cy="30" r="18" fill="${C}"/><path d="M180 60L240 0v60z" fill="${K}"/><path d="M180 0h60L180 60z" fill="${Y}"/>`]
};
