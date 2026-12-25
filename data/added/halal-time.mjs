// Halal Time: a truck window at midnight, with a working LED sign.
const L = '#9dff4a', O = '#ff5a36', D = '#0b1512', P = '#f2ffe9';
const towers = [[0, 90, 150], [96, 60, 230], [160, 110, 120], [276, 70, 300], [352, 96, 190], [452, 54, 260], [512, 120, 140], [640, 80, 340], [726, 60, 210], [792, 120, 170], [918, 74, 280], [998, 100, 130], [1104, 66, 250], [1176, 110, 180], [1292, 70, 310], [1368, 90, 150]];

export const site = {
  slug: 'halal-time', name: 'Halal Time', cuisine: 'Halal, gyro and shawarma', type: 'Food truck', area: 'East 6th Street',
  tag: 'Gyro, shawarma and falafel on East 6th. Serving until 4 AM.',
  about: 'We open at 6 PM and keep the grill going until 4 in the morning, Tuesday through Sunday. Rice plates come with chopped chicken, lamb or falafel over basmati, plus salad, tzatziki and hot sauce. There are wraps and loaded fries too, for when you need one hand free. It’s all halal.',
  address: [['', '1501 E 6th St, Austin, TX 78702']],
  phone: [['', '(512) 750-3746']],
  hours: ['Tue–Sun: 6 PM – 4 AM', 'Mon: Closed'],
  order: ['https://www.ubereats.com/store/halal-time/CdloY9EoRrS_XmDPP45xKQ', 'Order on Uber Eats'],
  tagNote: 'Vegetarian labels are based on the listed ingredients. Tell us about any allergies.',
  menu: [
    ['Rice Plates', [
      ['Combination Plate', 'Lamb and chicken over basmati, with salad, tzatziki and hot sauce', 15.99, '@htcombo'],
      ['Chicken Over Rice', 'Chopped grilled chicken, salad, tzatziki and hot sauce', 15.99, '@htchick'],
      ['Lamb Over Rice', 'Lean grilled lamb, salad, tzatziki and hot sauce', 15.99, '@htlamb'],
      ['Falafel Over Rice', 'Fried falafel over basmati, with salad', 15.99, '@htfal', {tags: 'v'}],
      ['Beef Shawarma Over Rice', 'Ribeye over basmati, with salad and sauces', '', '@htbeef']]],
    ['Wraps', [
      ['Lamb Gyro Wrap', 'Romaine, cucumber, tomato, tzatziki and hot sauce', 14.99, '@htgyro'],
      ['Chicken Wrap', 'Romaine, cucumber, tomato, tzatziki and hot sauce', 14.99, '@htchw'],
      ['Falafel Wrap', 'Romaine, cucumber, tomato, tzatziki and hot sauce', 14.99, '@htfalw', {tags: 'v'}],
      ['Beef Shawarma Wrap', 'Ribeye in Arabian pita with hummus, tahini, tzatziki and hot sauce', 16.99, '@htbw'],
      ['Lamb & Chicken Wrap', '', 14.99, '@htlc'],
      ['Lamb & Falafel Wrap', '', 14.99, '@htlf'],
      ['Chicken & Falafel Wrap', '', 14.99, '@htcf']]],
    ['Loaded Fries', [
      ['Combo Loaded Fries', 'Lamb, chicken, cheese and tzatziki', 15.99, '@htfcombo'],
      ['Chicken Loaded Fries', '', 15.88, '@htfchi'],
      ['Cheese Fries', 'Ketchup, tzatziki and hot sauce', 8.99, '@htfch', {tags: 'v'}]]],
    ['Sides and Sweets', [
      ['Hummus & Pita', '', 7.99, '@hthum', {tags: 'v'}],
      ['Dolmah & Pita', 'Stuffed vine leaves with lemon', 8.99, '@htdol'],
      ['Falafel Balls & Pita', 'Six to an order', 6.99, '@rebites', {tags: 'v'}],
      ['Side of Fries', '', 7.99, '@wkfry', {tags: 'v'}],
      ['Side of Rice', 'With salad, tzatziki and hot sauce', 6.99, '@rerice'],
      ['Baklava', 'Nuts, honey and a lot of layers', 3.25, '@htbak', {tags: 'v n'}]]],
    ['Drinks', [
      ['Canned Soda', 'Coke, Pepsi, Sprite or Dr Pepper', 2.59, '@cpcan'],
      ['Mexican Soda', '', 3.59, '@oysoda'],
      ['Topo Chico', '', 3.59, '@resoda'],
      ['Gatorade', '', 3.59, '@htgat'],
      ['Bottled Water', '', 2.59, '@htwat']]]]
};
export const layout = {
  pal: [D, P, L, D, '#050a08', P, O, '#1f0500'], font: 'Doto|Sofia Sans', weight: 900,
  head: 'bar', band: 'run', menu: 'slant', about: 'split', visit: 'board', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Halal', 'Time'], shots: [['@hthero', 'Meat turning on a spit']], card: '@htbw', pics: [['@htnight', 'A downtown street at dusk']],
  feature: 'drizzle', title: ['You hold the bottles'], lead: ['Pick a plate, then drag across it to squeeze.'], link: ['Sauce a plate']
};
export const drawing = {
  scene: `<svg class="town" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#0f2a22">${towers.map(([x, w, h]) => `<path d="M${x} ${400 - h}h${w}v${h}h-${w}z"/>`).join('')}</g>${towers.flatMap(([x, w, h], i) => Array.from({length: Math.floor(h / 30) * 3}, (_, k) => (k * 7 + i * 5) % 4 ? '' : `<path d="M${x + 11 + k % 3 * (w - 14) / 3} ${412 - h + Math.floor(k / 3) * 30}h9v13h-9z" fill="${(k + i) % 3 ? '#ffd76a' : L}"/>`)).join('')}</svg><i class="moon" aria-hidden="true"></i>`,
  art: `<i class="truckw"></i><canvas class="led" width="900" height="170" aria-hidden="true"></canvas><svg class="shade" viewBox="0 0 600 92" preserveAspectRatio="none" aria-hidden="true">${Array.from({length: 10}, (_, i) => `<path d="M${i * 60} 0h60v62a30 30 0 0 1-60 0z" fill="${i % 2 ? P : O}"/>`).join('')}<path d="M0 0h600v12H0z" fill="#0003"/></svg><i class="ledge"><b>Order here</b></i><svg class="bulbs" viewBox="0 0 700 110" aria-hidden="true"><path d="M-20 10Q120 110 240 40T480 40 720 8" fill="none" stroke="#e8ffd8" stroke-width="3"/>${[[40, 50], [100, 73], [165, 72], [228, 46], [290, 28], [350, 26], [410, 32], [470, 40], [530, 46], [590, 42], [650, 28]].map(([x, y], i) => `<circle cx="${x}" cy="${y + 12}" r="10" fill="#ffdf7a" style="--d:${(i % 5) * .3}s"/>`).join('')}</svg>`,
  // Dripping hot sauce
  edge: ['down', 300, 70, `<path d="M0 0h300v18q-8 0-10 14t-14 14-13-16-15-12-16 20-14 32-15-30-14-26-20 10-15 10-15-14-16-8-14 26-14 26-14-28-16-22-17 12-13 10-12-16-13-8z" fill="${O}"/><path d="M210 24v26M96 20v18" stroke="#ffb09c" stroke-width="4" stroke-linecap="round"/>`]
};
