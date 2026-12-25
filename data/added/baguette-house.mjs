// Baguette House: a house actually made of baguettes. You can build one, too.
const K = '#3a2110', B = '#e0a04a', D = '#b8752a', L = '#f6cf86', G = '#1f6b52', R = '#c23a22';
const bag = (x, y, w, h = 46, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect width="${w}" height="${h}" rx="${h / 2}" fill="${D}"/><rect y="0" width="${w}" height="${h * .86}" rx="${h * .43}" fill="${B}"/>${Array.from({length: Math.floor(w / 46)}, (_, i) => `<path d="M${24 + i * 46} ${h * .16}q17 ${h * .1} 24 ${h * .5}q-20 ${h * .02}-24-${h * .5}z" fill="${L}"/>`).join('')}</g>`;
const house = `${[0, 1, 2, 3, 4, 5].map(i => bag(i % 2 ? 44 : 30, 500 - i * 44, i % 2 ? 512 : 540)).join('')}${[0, 1, 2, 3, 4].map(i => `<circle cx="${i % 2 ? 24 : 40}" cy="${522 - i * 44 - 22}" r="0"/>`).join('')}<g>${bag(300, 40, 330, 50, 38)}${bag(300, 40, 330, 50, 142).replace('rotate(142)', 'rotate(142) translate(0 -50)')}</g><path d="M130 240L300 104 470 240V282H130z" fill="${L}"/><path d="M150 236L300 116 450 236" fill="none" stroke="${B}" stroke-width="6"/>`;

export const site = {
  slug: 'baguette-house', name: 'Baguette House & Cafe', cuisine: 'Vietnamese sandwiches', type: 'Sandwich shop', area: 'Chinatown Center',
  tag: 'Crispy banh mi in Chinatown Center. Bring napkins for the crumbs.',
  about: 'We’re the banh mi shop in the Chinatown Center on North Lamar. The owner came from a sandwich shop in the Los Angeles area and set up here. Get the house special, or try the ones you won’t find everywhere, like Cajun shrimp and smoked turkey. There’s pâté chaud in the case, grilled pork over noodles, and iced coffee strong enough to get you home. You can also just buy the bread.',
  address: [['', '10901 N Lamar Blvd, Suite C-312, Austin, TX 78753']],
  phone: [['', '(512) 837-9100']],
  hours: ['Mon–Tue: 8:30 AM – 7 PM', 'Wed: Closed', 'Thu–Sat: 8:30 AM – 7 PM'],
  note: 'Extra pâté or mayo is 50 cents. Tapioca in your drink is 75.',
  menu: [
    ['Banh mi', [
      ['House Special Combination', '', 6, '@bh1'],
      ['House Combination', '', 5.45, '@bh2'],
      ['Grilled Beef', '', 6.65, '@bh3'],
      ['Cajun Shrimp', 'Not your grandmother’s banh mi', 6.95, '@bh4'],
      ['Smoked Turkey', '', 6.75, '@bh5'],
      ['Vegetarian', '', 5.75, '@bh6', {tags: 'v'}],
      ['Pork Meat Loaf and Pâté', '', 4.95, '@bh7'],
      ['Plain Baguette', 'Just the crunch', 1.85, '@bh8']]],
    ['From the case', [
      ['Pâté Chaud', '', 2.75, '@bh9'],
      ['Banh Bao', 'Steamed pork bun', 2.5, '@bh10']]],
    ['Spring rolls', [
      ['Grilled Pork Spring Rolls', 'Three rolls', 7, '@bh11'],
      ['Grilled Beef Spring Rolls', 'Three rolls', 7.5, '@bh12'],
      ['Nem Nuong Spring Rolls', 'With grilled pork loaf', 7.5, '@bh13']]],
    ['Noodles, rice and salad', [
      ['Grilled Beef Vermicelli', '', 12.5, '@bh14'],
      ['Grilled Pork Vermicelli', '', 11.95, '@bh15'],
      ['Hainanese Chicken Rice', '', 11.95, '@bh16'],
      ['Beef Stew', '', 11.95, '@bh17'],
      ['Papaya Salad with Beef Jerky', '', 8.5, '@bh18']]],
    ['Coffee, tea and smoothies', [
      ['Special Vietnamese Iced Coffee', '', 4, '@bh19'],
      ['Hot Black Coffee', '', 3.5, '@bh20'],
      ['Milk Tea', '', 4, '@bh21'],
      ['Thai Tea', '', 4, '@bh22'],
      ['Fruit Smoothie', 'Peach, piña colada, strawberry or taro', 4.5, '@bh23'],
      ['Avocado Smoothie', '', 5, '@bh24']]]]
};
export const layout = {
  pal: ['#d3ecd9', K, R, '#ffffff', G, '#fff6e0', '#f8c95c', K], font: 'Gluten|Be Vietnam Pro',
  head: 'pill', band: 'none', menu: 'labels', about: 'split', visit: 'ticket', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Baguette', 'House & Cafe'], shots: [['@bhhero', 'A banh mi with pickled carrots and cilantro']], card: '@bhhero', pics: [['@bhab', 'A row of dark, crusty baguettes']],
  feature: 'stackb', title: ['Build a baguette house'], lead: ['Drop each one on the last. Whatever hangs over snaps off.'], link: ['Build a house']
};
export const drawing = {
  scene: `<svg class="hill" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120Q220 20 470 110T980 90T1440 130V260H0z" fill="#a9dcbc"/><path d="M0 190Q300 110 620 180T1440 170V260H0z" fill="#7fc79d"/></svg>`,
  art: `<svg class="hs2" viewBox="0 0 600 600" aria-hidden="true"><path d="M416 62h52v150h-52z" fill="${R}"/><path d="M408 52h68v20h-68z" fill="#8a2413"/><path d="M442 40c-20-24 18-34 0-62" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-opacity=".9"/>${house}<g><path d="M248 546V380q0-52 52-52t52 52v166z" fill="${G}"/><path d="M248 546V380q0-52 52-52t52 52v166z" fill="none" stroke="${L}" stroke-width="9"/><circle cx="336" cy="452" r="7" fill="${L}"/></g>${[[108, 366], [398, 366]].map(([x, y]) => `<path d="M${x} ${y}h94v88h-94z" fill="#fff6e0" stroke="${G}" stroke-width="10"/><path d="M${x + 47} ${y}v88M${x} ${y + 44}h94" stroke="${G}" stroke-width="7"/>`).join('')}</svg>`,
  edge: ['up', 300, 62, `${bag(-10, 26, 170, 34)}${bag(150, 26, 170, 34)}${bag(66, 0, 172, 34)}<path d="M0 50h300v12H0z" fill="${G}"/>`]
};
