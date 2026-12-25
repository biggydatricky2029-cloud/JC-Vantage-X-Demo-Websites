// Lumi's Crepes: open 6 PM to 1 AM, so a crepe stands in for the moon.
const rnd = s => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const stars = Array.from({length: 60}, (_, i) => { const x = (rnd(i) * 1440).toFixed(0), y = (rnd(i + 70) * 640).toFixed(0), s = (.4 + rnd(i + 140) * .9).toFixed(2); return i % 4 ? `<circle cx="${x}" cy="${y}" r="${(s * 3).toFixed(1)}" fill="#ffe6c4" opacity="${(.3 + rnd(i + 9) * .6).toFixed(2)}"/>` : `<path class="twinkle" style="--d:${(-rnd(i) * 4).toFixed(1)}s" transform="translate(${x} ${y}) scale(${s})" d="M0-16Q2-2 16 0 2 2 0 16-2 2-16 0-2-2 0-16z" fill="#c8e86b"/>`; }).join('');

export const site = {
  slug: 'lumis-crepes', name: 'Lumi’s Crepes', cuisine: 'Dessert crepes and waffles', type: 'Food truck', area: 'Hamilton Road',
  tag: 'Crepes and waffles after dark. Open until 1 in the morning.',
  about: 'Lumi’s started as a single food truck in 2022. The griddle comes on at 6 and stays on until 1 AM, every night but Monday. We make our own pistachio butter and kunafa, and both go into the pistachio kunafa crepe.',
  address: [['', '5004 Hamilton Rd, Austin, TX 78759']],
  phone: [['', '(512) 584-1343']],
  order: ['https://www.doordash.com/store/lumis-crepes-23383674/', 'Order on DoorDash'],
  social: 'https://www.facebook.com/Lumiscrepes/',
  hours: ['Tue–Sun: 6 PM – 1 AM', 'Mon: Closed'],
  menu: [
    ['Crepes', [
      ['Pistachio kunafa crepe', 'Belgian chocolate with our own pistachio butter and kunafa', 20.99, '@lupist'],
      ['Lotus Biscoff crepe', 'Biscoff crumbs with milk and white chocolate', 14.99, '@lulotus'],
      ['Nutella crepe', 'With milk chocolate and powdered sugar', 13.49, '@lunut'],
      ['Triple chocolate crepe', 'White, dark and milk', 13.49, '@lutrip'],
      ['Churro crepe', 'Cinnamon sugar inside and on top, with milk and white chocolate', 13.49, '@luchurro'],
      ['Cookies and cream crepe', 'Crushed Oreos with white and milk chocolate', 14.99, '@lucook'],
      ['Chocolate Massacre', 'Ribbons of crepe with vanilla ice cream and two chocolates', 17.49, '@lumass'],
      ['Fruit crepe', 'Bananas and strawberries', 16.99, '@lufruit'],
      ['Plain crepe', 'Add your own fillings', 9.99, '@luplain']]],
    ['Waffles', [
      ['Pistachio kunafa waffle', 'With ice cream', 22.49, '@luwpist'],
      ['Fruit waffle', '', 16.99, '@luwfruit'],
      ['Cookies and cream waffle', 'With ice cream', 15.99, '@luwcook'],
      ['Lotus Biscoff waffle', 'With ice cream', 15.99, '@luwlotus'],
      ['Triple chocolate waffle', '', 13.49, '@luwtrip'],
      ['Plain waffle', '', 9.99, '@luwplain']]],
    ['Cups and drinks', [
      ['Dubai strawberry cup', '', 19.99, '@lucup'],
      ['Chocolate ice cream crunch', '', 9.99, '@lucrunch'],
      ['Lemonade', '', 5.99, '@lulem']]]]
};
export const layout = {
  pal: ['#2c120c', '#ffeeda', '#c8e86b', '#1d2606', '#ffe6c4', '#2c120c', '#ff7d99', '#2b0510'], font: 'Sansita Swashed|Hind Madurai', weight: 800,
  head: 'mid', band: 'run', menu: 'hex', about: 'statement', visit: 'cards', form: 'basic', foot: 'name', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer', card: '@lunut',
  shots: [['@lumoon', 'A thin golden crepe, seen from above'], ['@lunut', 'Crepes with chocolate sauce and strawberries'], ['@lupist', 'Kunafa topped with pistachio']], pics: [['@lufruit', 'Crepes with strawberries and chocolate']],
  feature: 'spread', title: ['Spread the batter'], lead: ['Drag around the griddle until it’s covered. Then fill it and fold it.'], link: ['Make a crepe']
};
export const drawing = {
  scene: `<svg class="sky" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stars}</svg>`,
  // Melted chocolate rolling over cream
  edge: ['down', 320, 84, '<path d="M0 0H320V22q-14 0-16 16t-15 18-14-16-16-14-16 24-16 26-16-24-17-24-15 12-16 12-16-14-16-12-16 22-16 22-15-20-16-20-16 10-16 8-14-14-16-14z" fill="var(--prev)"/><path d="M20 12h64M116 14h90M236 12h56" stroke="#5b2a1c" stroke-width="7" stroke-linecap="round"/>']
};
