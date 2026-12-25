// Oye Taquito: "Oye!" means "Hey!", so the page shouts like a comic book.
const burst = (cx, cy, n, R, r, c) => `<path d="M${Array.from({length: n * 2}, (_, i) => { const a = i * Math.PI / n, k = i % 2 ? r : R * (.9 + .1 * ((i * 7) % 5) / 4); return `${(cx + k * Math.cos(a)).toFixed(1)} ${(cy + k * Math.sin(a)).toFixed(1)}`; }).join('L')}z" fill="${c}"/>`;

export const site = {
  slug: 'oye-taquito', name: 'Oye Taquito', cuisine: 'Mexican, mini tacos', type: 'Food truck', area: 'East Cesar Chavez',
  tag: 'Matamoros-style mini tacos on East Cesar Chavez.',
  about: 'Mini tacos the way they make them in Matamoros and Brownsville: small corn tortillas, beef or al pastor, cilantro, onion, avocado and queso fresco. Order at the truck, grab a spot on the gravel, and don’t stop at one.',
  address: [['', '1710 E Cesar Chavez St, Austin, TX 78702']],
  phone: [['', '(512) 497-4823']],
  order: ['https://www.doordash.com/en/store/oye-taquito-austin-871490/', 'Order on DoorDash'],
  menu: [
    ['Tacos', [
      ['Mini tacos', 'Beef or al pastor with cilantro, onion, avocado and queso fresco', [['One', 2.75], ['Six', 17]], '@oymini'],
      ['Pirata', 'Flour tortilla with beef, melted cheese, onion, cilantro and avocado', 4.5, '@oypir'],
      ['Quesa taco', 'Corn tortilla with melted cheese and beef or al pastor', 4, '@oyques'],
      ['Gringa', 'Flour tortilla with al pastor and melted cheese', 4.5, '@oygrin'],
      ['Campechano', 'Flour tortilla with both meats', 5, '@oycamp']]],
    ['Bigger plates', [
      ['Beef tostadas', 'Refried beans, beef, lettuce, tomato, avocado and queso fresco', [['One', 4.5], ['Three', 13]], '@oytost'],
      ['Sopes', '', [['One', 5], ['An order', 14]], '@oysope'],
      ['Quesadilla', 'A 10-inch flour tortilla with beef or al pastor', 9, '@oyquesa'],
      ['Quesadilla suprema', 'A 12-inch one, with lettuce, tomato, onion and avocado', 14, '@oysup']]],
    ['Beans, chips and drinks', [
      ['Frijoles charros', 'Pinto beans with sausage and bacon', 4, '@oycharro'],
      ['Frijoles especiales', 'The same beans topped with meat, avocado and queso fresco', 6.5, '@oyesp'],
      ['Tostaditas', 'Chips with salsa, lime and queso fresco', 7, '@oychips'],
      ['Aguas frescas', 'Lime, watermelon, cantaloupe, pineapple or horchata', 6, '@oyagua'],
      ['Sodas', '', [['Joya apple or fruit punch', 5], ['Mexican Coke', 4.5], ['Topo Chico', 4], ['Canned soda', 2.5], ['Water', 2]], '@oysoda']]]]
};
export const layout = {
  pal: ['#ff62a5', '#160410', '#160410', '#ffe600', '#ffe600', '#160410', '#22c1ec', '#041318'], font: 'Bangers|Comic Neue',
  head: 'chips', band: 'tilt', menu: 'bento', about: 'statement', visit: 'board', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@oyhero', 'Three tacos with onion and cilantro']], pics: [['@oygrin', 'A taco al pastor with lime']],
  feature: 'bite', title: ['Go on, take a bite'], lead: ['Tap the taco. Keep tapping.'], link: ['Take a bite']
};
export const drawing = {
  art: `<svg class="shout" viewBox="0 0 600 600" aria-hidden="true">${burst(300, 306, 17, 300, 226, '#160410')}${burst(300, 306, 17, 282, 214, '#ffe600')}${burst(300, 306, 17, 246, 190, '#ffffff')}</svg><svg class="oye" viewBox="0 0 300 190" aria-hidden="true"><path d="M20 24Q150-8 280 20q18 56-4 104-60 22-120 18l-52 42 6-44Q50 136 22 122 2 70 20 24z" fill="#fff" stroke="#160410" stroke-width="9" stroke-linejoin="round"/><text x="150" y="104" text-anchor="middle" font-size="88">¡OYE!</text></svg>`,
  edge: ['up', 200, 76, '<path d="M0 76V44L24 60 34 8 62 50 92 4 104 46 138 14 146 54 178 24 200 44V76z" fill="var(--b)" stroke="#160410" stroke-width="8" stroke-linejoin="round"/><path d="M0 72h200v8H0z" fill="var(--b)"/>']
};
