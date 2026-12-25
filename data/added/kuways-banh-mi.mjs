// Kuway's Banh Mi: the truck parks at a gas station, so the page is one, at sunset.
const pump = x => `<g transform="translate(${x} 214)"><path d="M0 176V40q0-22 22-22h40q22 0 22 22v136z" fill="#d8322b"/><path d="M0 150h84v26H0z" fill="#8e1c17"/><rect x="13" y="46" width="58" height="38" rx="6" fill="#fff6e4"/><path d="M22 58h40M22 70h26" stroke="#0f5f5a" stroke-width="6" stroke-linecap="round"/><circle cx="42" cy="0" r="23" fill="#fff6e4"/><path d="M42-15l4.500 10 11 1-8 7.500 2.500 11L42 9l-10 5.500 2.500-11-8-7.500 11-1z" fill="#ffd23f"/><path d="M84 70q34 4 26 60-8 26-24 6" fill="none" stroke="#0c2f2d" stroke-width="6" stroke-linecap="round"/></g>`;

export const site = {
  slug: 'kuways-banh-mi', name: 'Kuway’s Banh Mi', cuisine: 'Vietnamese', type: 'Food truck', area: '45th and Burnet',
  tag: 'Fill up at the gas station. No, not with gas.',
  about: 'You’ll find our truck in a gas station parking lot near 45th and Burnet. We bake our own bread for the banh mi, roll fresh spring rolls, and change the specials every month.',
  address: [['', '1309 W 45th St, Austin, TX 78756']],
  phone: [['', '(512) 852-8468']],
  order: ['https://kuways-banh-mi.square.site/', 'Order pickup'],
  social: ['https://www.instagram.com/kuwayatx/', 'https://www.facebook.com/kuwayatx/'],
  hours: ['Mon–Fri: 11 AM – 7 PM', 'Sat: 11 AM – 3 PM', 'Sun: Closed'],
  menu: [
    ['Bread and bites', [
      ['Banh mi', 'Toasted baguette with pork pâté, aioli, cucumber, pickled carrot, jalapeño and cilantro', 9.75, '@kwbanh'],
      ['Steam bun sliders', 'Two buns with cucumber, pickled carrot, jalapeño and cilantro', 8.75, '@kwbao'],
      ['Pot stickers', 'Six, with house soy sauce', 8.5, '@kwpot'],
      ['Egg rolls', 'Four, with sweet chili sauce', 8.5, '@kwegg'],
      ['Spring rolls', 'Three fresh rolls with vermicelli, lettuce and peanut sauce', 8.5, '@kwspr']]],
    ['Rice', [
      ['Broken rice combo', 'Grilled pork, grilled chicken, shrimp and an egg roll, with pickles, scallions and fish sauce', 17.5, '@kwbroken'],
      ['Steamed rice', '', 15.5, '@kwrice'],
      ['Fried rice', '', [['Regular', 16.5], ['Combo', 17.5]], '@kwfr']]],
    ['Noodles and salad', [
      ['Vermicelli', 'With an egg roll, lettuce, cucumber, pickled carrot, peanuts and fish sauce', [['Regular', 15.5], ['Combo', 17.5]], '@kwverm'],
      ['Zucchini noodles', 'With an egg roll, lettuce, cucumber and cilantro mayo', [['Regular', 15.5], ['Combo', 17.5]], '@kwzuc'],
      ['Salad', 'With an egg roll, fried onion, peanuts and cilantro mayo', [['Regular', 15.5], ['Combo', 17.5]], '@kwsalad']]],
    ['Specials', [
      ['Banh mi chao', 'Stir-fried beef, pork meatballs, a sunny egg, salad and a toasted baguette', 16.5, '@kwchao'],
      ['Sweet chili chicken rice', 'A crispy leg quarter in sweet chili sauce', 15, '@kwsweet'],
      ['Ube coffee', 'Vietnamese coffee with purple yam foam', 5.5, '@kwube']]],
    ['Drinks', [
      ['Milk tea', 'Signature, mango, peach, strawberry or lychee', 5.49, '@kwmilk'],
      ['Vietnamese coffee', '', 5.49, '@kwcof'],
      ['Tea', '', [['Thai or green tea', 5.49], ['Iced tea', 2]], '@kwtea']]]]
};
export const layout = {
  pal: ['#ff8f78', '#0c2f2d', '#0f5f5a', '#fff6e4', '#fff3da', '#0c2f2d', '#ffd23f', '#0c2f2d'], font: 'Righteous|Be Vietnam Pro',
  head: 'pill', band: 'none', menu: 'sticky', about: 'overlap', visit: 'board', form: 'basic', foot: 'row', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@kwhero', 'A banh mi packed with pickled carrots and cilantro']], pics: [['@kwgas', 'A vintage gas station with red pumps']],
  feature: 'pump', title: ['Fill ’er up'], lead: ['Hold the handle and watch the layers go in.'], link: ['Fill up']
};
export const drawing = {
  scene: `<svg class="station" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 390h1440v30H0z" fill="#0c2f2d"/><path d="M110 150h22v240h-22zM610 150h22v240h-22z" fill="#fff6e4"/><path d="M30 96h690q14 0 14 14v30q0 14-14 14H30q-14 0-14-14v-30q0-14 14-14z" fill="#fff6e4"/><path d="M16 114h718v20H16z" fill="#d8322b"/><path d="M16 128h718v6H16z" fill="#ffd23f"/>${pump(260)}${pump(420)}<path d="M230 390v-14h310v14z" fill="#ffd23f"/><g><path d="M860 200h300q22 0 22 22v132H838V222q0-22 22-22z" fill="#0f5f5a"/><path d="M1182 246h66q18 0 28 18l28 46v44h-122z" fill="#0f5f5a"/><path d="M1200 262h46q8 0 13 9l20 37h-79z" fill="#bfe9e0"/><path d="M880 226h216v72H880z" fill="#ffe39b"/><path d="M868 214h240v22q-15 16-30 0-15 16-30 0-15 16-30 0-15 16-30 0-15 16-30 0-15 16-30 0-15 16-30 0-15 16-30 0z" fill="#ffd23f"/><path d="M898 214h30v26q-15 12-30 0zM958 214h30v26q-15 12-30 0zM1018 214h30v26q-15 12-30 0zM1078 214h30v26q-15 12-30 0z" fill="#d8322b"/><path d="M876 298h224v10H876z" fill="#fff6e4"/><path d="M838 330h466v24H838z" fill="#0a403d"/><g class="tires"><circle cx="918" cy="362" r="30" fill="#0c2f2d"/><circle cx="918" cy="362" r="12" fill="#fff6e4"/><circle cx="1216" cy="362" r="30" fill="#0c2f2d"/><circle cx="1216" cy="362" r="12" fill="#fff6e4"/></g></g></svg>`,
  art: '<i class="pole" aria-hidden="true"></i>',
  edge: ['up', 240, 60, '<path d="M0 0h240v60H0z" fill="#0c2f2d"/><path d="M20 26h90v9H20zM140 26h90v9h-90z" fill="#ffd23f"/><path d="M0 0h240v5H0z" fill="#fff6e4"/>']
};
