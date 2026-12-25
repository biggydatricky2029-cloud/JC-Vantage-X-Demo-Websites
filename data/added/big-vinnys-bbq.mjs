// Big Vinny's BBQ: the opening is the side of the big red truck.
const lug = Array.from({length: 8}, (_, i) => `<circle cx="${(50 + 21 * Math.cos(i * Math.PI / 4)).toFixed(1)}" cy="${(50 + 21 * Math.sin(i * Math.PI / 4)).toFixed(1)}" r="4.600" fill="#3a2a24"/>`).join('');
const wheel = n => `<svg class="wheel w${n}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#17100e"/><circle cx="50" cy="50" r="45" fill="none" stroke="#3d302b" stroke-width="3" stroke-dasharray="5 4"/><circle cx="50" cy="50" r="32" fill="#e6dccf"/><circle cx="50" cy="50" r="32" fill="none" stroke="#a3968a" stroke-width="3"/>${lug}<circle cx="50" cy="50" r="9" fill="#c8161d"/></svg>`;

export const site = {
  slug: 'big-vinnys-bbq', name: 'Big Vinny’s BBQ', cuisine: 'Barbecue', type: 'Food truck', area: 'South Congress',
  tag: 'Brisket, ribs and sausage from the big red truck.',
  about: 'Look for the big red truck on South Congress. We serve smoked black Angus brisket, spare ribs, turkey and Hudson’s sausage by the plate, in a sandwich or by the pound.',
  story: [['4 days', 'We’re open Thursday through Sunday, from 11:30 until 7:30.'], ['Black Angus', 'That’s the beef behind our smoked brisket.'], ['Hudson’s', 'That’s our sausage. Get it original, or with jalapeño and cheese.']],
  address: [['', '1800 S Congress Ave, Austin, TX 78704']],
  phone: [['', '(512) 470-2040']],
  order: ['https://www.doordash.com/store/big-vinnys-bbq-austin-292988/', 'Order on DoorDash'],
  hours: ['Thu–Sun: 11:30 AM – 7:30 PM', 'Mon–Wed: Closed'],
  menu: [
    ['Plates and sandwiches', [
      ['Meat plate', 'Pick from brisket, spare ribs, turkey and sausage', [['One meat', 14], ['Two meats', 17], ['Three meats', 20]], '@bvplate'],
      ['The Big Vinny', 'Chopped brisket and Hudson’s sausage in one sandwich, with pickles, onions and sauce', 16, '@bvbig'],
      ['Chopped brisket sandwich', 'With pickles, onions and barbecue sauce', 14, '@bvchop'],
      ['Turkey sandwich', 'Smoked turkey', 14, '@bvturkey'],
      ['Sausage sandwich', 'Hudson’s sausage with pickles, onions and sauce', 14, '@bvsaus'],
      ['BBQ Frito pie', 'Fritos, beans, chopped brisket, sausage, cheese, pickles and onions', 14, '@bvfrito']]],
    ['By the pound', [
      ['Brisket', 'Smoked black Angus beef', [['Half pound', 14], ['One pound', 28]], '@bvbrisket'],
      ['Pork spare ribs', 'One pound', 26, '@bvribs'],
      ['Turkey', 'Sold by the pound', 26, '@bvturk'],
      ['Hudson’s sausage', 'Original, or jalapeño and cheese', 5, '@bvlinks']]],
    ['Sides and drinks', [
      ['Cole slaw', '', 4, '@bvslaw'],
      ['Potato salad', '', 4, '@bvpot'],
      ['Texas BBQ beans', '', 4, '@bvbeans'],
      ['Street corn', 'Grilled, in a tangy chili and lime sauce', 4, '@bvcorn'],
      ['Chips', 'Lay’s or Fritos', 1, '@bvchips'],
      ['Extras', 'Pickled jalapeños or barbecue sauce', .5, '@bvjal'],
      ['Cold drinks', 'Big Red, Dr Pepper, Coke, Sprite, sweet tea, Gatorade or water', [['Drinks', 1], ['Topo Chico', 2]], '@bvsoda']]]]
};
export const layout = {
  pal: ['#ffd998', '#2a0f08', '#bf141b', '#fff3da', '#241310', '#ffe9cf', '#ffb21a', '#2a0f08'], font: 'Ultra|Chivo',
  head: 'blocks', band: 'torn', menu: 'strips', sections: true, about: 'facts', visit: 'board', form: 'cater', foot: 'crop', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['@bvhero', 'Sliced brisket on butcher paper with pickles and sides']], pics: [],
  feature: 'tray', title: ['Load your tray'], lead: ['Up to three meats, any sides. The price adds itself up.'], link: ['Build a tray']
};
export const drawing = {
  scene: `<svg class="pipe" viewBox="0 0 160 200" aria-hidden="true"><g class="puffs" fill="#fff"><circle cx="66" cy="70" r="20"/><circle cx="66" cy="70" r="26"/><circle cx="66" cy="70" r="16"/><circle cx="66" cy="70" r="30"/></g><path d="M50 84h32v116H50z" fill="#3a2a24"/><path d="M42 72h48v18H42z" fill="#58443b"/></svg>${wheel(1)}${wheel(2)}`,
  // Barbecue sauce running down from the paper
  edge: ['down', 300, 90, '<path d="M0 0H300V14H286V52a12 12 0 0 1-24 0V22a9 9 0 0 0-18 0V36a10 10 0 0 1-20 0V20a9 9 0 0 0-18 0V74a13 13 0 0 1-26 0V24a9 9 0 0 0-18 0V30a9 9 0 0 1-18 0V18a9 9 0 0 0-18 0V60a12 12 0 0 1-24 0V24a9 9 0 0 0-18 0V40a10 10 0 0 1-20 0V14H0z" fill="#a8180f"/><path d="M0 0h300v7H0z" fill="#7d0f0a"/><path d="M268 30v20M186 34v36M108 32v24M70 24v14" stroke="#e8664f" stroke-width="5" stroke-linecap="round"/>']
};
