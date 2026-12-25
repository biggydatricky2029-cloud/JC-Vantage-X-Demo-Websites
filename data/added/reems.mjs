// Reem's: a tiled Jerusalem archway.
const pt = (r, a) => `${(50 + r * Math.cos(a * Math.PI / 180)).toFixed(2)} ${(50 + r * Math.sin(a * Math.PI / 180)).toFixed(2)}`;
const khatam = (r, c) => `<path d="M${Array.from({length: 16}, (_, i) => pt(i % 2 ? r * .7654 : r, i * 22.5)).join('L')}z" fill="${c}"/>`;

export const site = {
  slug: 'reems', name: 'Reem’s', cuisine: 'Middle Eastern, falafel and shawarma', type: 'Food truck', area: 'St. Elmo',
  tag: 'Jerusalem street food: falafel, shawirmah and bright pink pickled turnips.',
  about: 'Reem’s began at the Barton Creek Farmers Market in April 2021. The falafel is made to order from a family recipe that goes back 150 years, and the chicken marinates in homemade grape vinegar for at least 12 hours.',
  address: [['', '440 E Saint Elmo Rd, Austin, TX 78745']],
  phone: [['', '(737) 270-4353']],
  order: ['https://order.toasttab.com/online/reems-atx', 'Order pickup'],
  hours: ['Wed–Sat: 12 – 9 PM', 'Sun: 12 – 8 PM', 'Mon–Tue: Closed'],
  menu: [
    ['Wraps', [
      ['Falafel wrap', 'With hummus, vegetables, pickles and tahini', 10.5, '@refwrap'],
      ['Chicken shawirmah wrap', 'Marinated thigh with hummus, cucumber, tomato, pickles, pickled turnips and tahini', 11.5, '@recwrap'],
      ['Wagyu beef and lamb wrap', '', 14.5, '@rebwrap']]],
    ['Plates and bowls', [
      ['Falafel plate', 'Four falafel on basmati rice with hummus and tabbouleh', 14, '@refplate'],
      ['Chicken shawirmah plate', 'On basmati rice with hummus, tabbouleh and pickles', 15, '@recplate'],
      ['Wagyu beef and lamb plate', '', 18, '@rebplate'],
      ['Wagyu beef and lamb bowl', '', 14.5, '@rebbowl']]],
    ['Sides and sweets', [
      ['Hummus and pita', 'Regular or spicy', 6, '@rehum'],
      ['Falafel bites', 'Four pieces', 6, '@rebites'],
      ['Tabbouleh', '', 6, '@retab'],
      ['Sumac fries', '', 4, '@refries'],
      ['Rice', '', 3, '@rerice'],
      ['Pita', '', 1, '@repita'],
      ['Pistachio baklava', 'Two pieces', 6, '@rebak'],
      ['Drinks', '', [['Soda', 2], ['Turkish mineral water', 2], ['Water', 1.5]], '@resoda']]]]
};
export const layout = {
  pal: ['#f8dfb8', '#10234f', '#cf2468', '#ffffff', '#0b4a96', '#ffffff', '#2bbdb5', '#04211f'], font: 'Rakkas|Tajawal',
  head: 'mid', band: 'facts', menu: 'hex', sections: true, about: 'overlap', visit: 'split', form: 'cater', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['@rebplate', 'Shawarma over rice with hummus and pink pickled turnips']], pics: [['@rebread', 'Sesame bread rings stacked at a Jerusalem bakery stand']],
  feature: 'wrap', title: ['Roll a wrap'], lead: ['Choose what goes in, then roll it up.'], link: ['Roll a wrap']
};
export const drawing = {
  scene: '<i class="tiles" aria-hidden="true"></i>',
  // A course of hand-painted tile
  edge: ['up', 100, 100, `<path d="M0 0h100v100H0z" fill="#fff"/><path d="M0 0h100v6H0zM0 94h100v6H0z" fill="#10234f"/><g transform="translate(50 50) scale(.86) translate(-50 -50)">${khatam(50, '#0b4a96')}${khatam(39, '#fff')}${khatam(32, '#2bbdb5')}<circle cx="50" cy="50" r="13" fill="#cf2468"/><circle cx="50" cy="50" r="6" fill="#ffd766"/></g><path d="M0 50l9-9v18zM100 50l-9-9v18z" fill="#cf2468"/>`],
  seal: `<g transform="translate(50 50)">${khatam(50, '#2bbdb5')}${khatam(36, '#fff')}${khatam(26, '#cf2468')}</g>`
};
