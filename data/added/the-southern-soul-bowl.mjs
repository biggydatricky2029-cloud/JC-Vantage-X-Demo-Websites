// The Southern Soul Bowl: the whole page is stitched like a quilt.
const C = {brick: '#b3262e', denim: '#1f3a6e', gold: '#f0a92b', teal: '#1f7a74', cream: '#fff3da', rose: '#f3a08d'};
const tri = (x, y, s, turn, c) => `<path d="M0 0h${s}L0 ${s}z" transform="translate(${x} ${y}) rotate(${turn} ${s / 2} ${s / 2})" fill="${c}"/>`;
const sq = (x, y, s, c) => `<path d="M${x} ${y}h${s}v${s}h-${s}z" fill="${c}"/>`;
// Four traditional blocks, 200 across: pinwheel, star, nine patch and flying geese
const pin = (x, y, a, b) => sq(x, y, 200, b) + [[0, 0, 0], [100, 0, 90], [100, 100, 180], [0, 100, 270]].map(([p, q, r]) => tri(x + p, y + q, 100, r, a)).join('');
const star = (x, y, a, b, c) => sq(x, y, 200, b) + sq(x + 50, y + 50, 100, a) + [[50, 0, 270], [100, 0, 180], [50, 150, 0], [100, 150, 90], [0, 50, 90], [0, 100, 180], [150, 50, 0], [150, 100, 270]].map(([p, q, r]) => tri(x + p, y + q, 50, r, a)).join('') + sq(x + 75, y + 75, 50, c);
const nine = (x, y, a, b) => sq(x, y, 200, b) + [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]].map(([p, q]) => sq(x + p * 66.7, y + q * 66.7, 66.6, a)).join('');
const geese = (x, y, a, b) => sq(x, y, 200, b) + [0, 1, 2, 3].map(k => `<path d="M${x} ${y + 50 + k * 50}L${x + 100} ${y + k * 50}L${x + 200} ${y + 50 + k * 50}z" fill="${k % 2 ? C.gold : a}"/>`).join('');

export const site = {
  slug: 'the-southern-soul-bowl', name: 'The Southern Soul Bowl', cuisine: 'Cajun soul food and barbecue', type: 'Food truck', area: 'East 51st Street',
  tag: 'Oxtails, jerk bowls and banana pudding. Weekends only.',
  about: 'Cajun soul food and Texas barbecue from a food truck on East 51st, open Saturday and Sunday afternoons. Plates come with two sides, bowls come piled with jerk chicken, and there are six desserts to fight over.',
  address: [['', '1800 E 51st St, Austin, TX 78723']],
  phone: [['', '(512) 502-4462']],
  order: ['https://www.doordash.com/store/the-southern-soul-bowl-33187543/', 'Order on DoorDash'],
  hours: ['Sat–Sun: 12 – 6 PM', 'Mon–Fri: Closed'],
  menu: [
    ['Plates', [
      ['Oxtails in gravy', 'Over rice, with two sides', 30, '@soox'],
      ['Meat-Eater BBQ plate', '', 30, '@sobbq'],
      ['Beef tips', 'In brown gravy over white rice, with two sides', 25, '@sotips'],
      ['Pot roast', 'With carrots, red potatoes, gravy and rice, plus two sides', 25, '@soroast'],
      ['Southern fried catfish', 'With two sides', 25, '@socat'],
      ['Fried rib dinner', '', 23, '@sofrib'],
      ['Smothered pork chops', 'Two chops in gravy', [['On their own', 14], ['Plate', 23]], '@sochop'],
      ['Jerk chicken', 'Over white rice, with two sides', [['Half', 12], ['Full plate', 21]], '@sojerk'],
      ['Smoked meatloaf', 'Sliced, with white rice', [['On its own', 13], ['Plate', 21]], '@soloaf'],
      ['Single pork chop meal', 'With rice and two sides', 12, '@sosingle'],
      ['Fried pork chops', 'Two chops on their own', 13, '@sofchop'],
      ['Hot Cheeto boudin balls', 'Three to an order', 20, '@soboudin']]],
    ['Bowls', [
      ['Dirty South', 'Jerk chicken over red beans and Creole dirty rice', 20, '@sodirty'],
      ['Big Mac Attack', 'Jerk chicken over homemade mac and cheese', 20, '@somacbowl'],
      ['H-Town', 'Jerk chicken and white rice, topped with Cajun red beans', 19, '@sohtown'],
      ['Seafood dirty rice', '', 15, '@sosea']]],
    ['Sides', [
      ['Collard greens', '', 7, '@socollard'],
      ['Candied yams', '', 7, '@soyams'],
      ['Macaroni and cheese', '', 6, '@somac'],
      ['Fried cabbage', '', 6, '@socab'],
      ['Red beans and rice', '', 5, '@sobeans'],
      ['Cornbread', '', 2.25, '@socorn']]],
    ['Desserts', [
      ['Strawberry crunch cake', '', 7, '@sostraw'],
      ['Banana pudding', '', 7, '@sobanana'],
      ['Peach cobbler banana pudding', '', 7, '@socobbler'],
      ['Strawberry cheesecake crunch pudding', '', 7, '@socheese'],
      ['Biscoff cookie butter cheesecake', '', 7, '@sobiscoff'],
      ['Chocolate Reese’s cake', '', 7, '@soreese']]]]
};
export const layout = {
  pal: ['#fbe6c0', '#33121c', C.brick, '#ffffff', C.denim, '#ffffff', C.gold, '#33121c'], font: 'Caprasimo|Atkinson Hyperlegible',
  head: 'mid', band: 'tilt', menu: 'checker', sections: true, about: 'statement', visit: 'cards', form: 'cater', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['@sohero', 'A bowl of Cajun rice with shrimp and green onion']], pics: [['@soox', 'Oxtails in gravy']],
  feature: 'quilt', title: ['Piece together a plate'], lead: ['One main, two sides, one very good quilt.'], link: ['Piece a plate']
};
export const drawing = {
  scene: `<svg class="quilt" aria-hidden="true"><defs><pattern id="patch" width="600" height="400" patternUnits="userSpaceOnUse">${pin(0, 0, C.brick, C.cream)}${star(200, 0, C.gold, C.denim, C.brick)}${geese(400, 0, C.teal, C.cream)}${nine(0, 200, C.teal, C.gold)}${geese(200, 200, C.brick, C.rose)}${star(400, 200, C.cream, C.brick, C.gold)}<path d="M8 0v400M192 0v400M208 0v400M392 0v400M408 0v400M592 0v400M0 8h600M0 192h600M0 208h600M0 392h600" stroke="#fff" stroke-width="3" stroke-dasharray="9 8" opacity=".85" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="url(#patch)"/></svg>`,
  edge: ['down', 144, 60, `<path d="M0 0h144v12H0z" fill="var(--prev)"/><path d="M0 12h48L24 54zM96 12h48l-24 42z" fill="${C.gold}"/><path d="M48 12h48L72 54z" fill="${C.brick}"/><path d="M10 18h28L24 42zM106 18h28l-14 24zM58 18h28L72 42z" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="6 4"/>`],
  seal: `<g transform="translate(58 58) scale(.42)">${star(0, 0, C.gold, C.brick, C.cream)}</g>`
};
