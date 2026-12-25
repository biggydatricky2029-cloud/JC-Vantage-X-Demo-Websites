// Lucky Halal: the truck's on Airport Boulevard, so the page is a 1960s airline.
const T = '#0a7078', O = '#ff7a2f', K = '#fff3d6', N = '#11181f', Y = '#ffcf4a', R = '#c8322b';
const stripe = (d, w) => [[R, 3], [O, 2], [Y, 1]].map(([c, k]) => `<path d="${d}" stroke="${c}" stroke-width="${w * k}" fill="none"/>`).join('');

export const site = {
  slug: 'lucky-halal', name: 'Lucky Halal Food Truck', cuisine: 'Nepali, Indian, Mediterranean, halal', type: 'Food truck', area: 'Airport Boulevard',
  tag: 'Kathmandu, Delhi and the Mediterranean, all from 1130 Airport.',
  about: 'One truck, a lot of ground covered. There are Nepali momos steamed, pan-fried or in jhol, Indian curries, biryani and kebabs, and gyros and falafel over rice. All of it is halal, and it’s takeout only. Find us at the Best Stop on Airport Boulevard, open until midnight Monday to Saturday.',
  address: [['', '1130 Airport Blvd, Austin, TX 78702']],
  phone: [['', '(512) 903-2137']],
  order: ['https://www.doordash.com/store/lucky-halal-food-truck-29688733/', 'Order on DoorDash'],
  hours: ['Mon–Sat: 12 PM – 12 AM', 'Sun: 12 – 10 PM'],
  menu: [
    ['Momos', [
      ['Steamed momos', '', [['Veggie', 10.99], ['Chicken', 11.99]], '@lhmomo'],
      ['Chilli momo', 'Chicken momos, deep-fried and tossed in chili sauce', 11.99, '@lhchilli'],
      ['Kothey momo', 'Pan-fried. Ask for the price', '', '@lhkothey'],
      ['Jhol momo', 'In broth, veggie or chicken. Ask for the price', '', '@lhjhol']]],
    ['Starters and bread', [
      ['Veggie samosas', 'Two', 5.99, '@lhsam'],
      ['Chicken 65', '', 10.99, '@lh65'],
      ['Fries', 'Regular, desi style or creamy', 5.99, '@lhfry'],
      ['Naan', '', [['Garlic, bullet or onion kulcha', 2.99], ['Rosemary cheese', 3.99]], '@lhnaan']]],
    ['Kebabs', [
      ['Chicken tikka kebab', '', 11.99, '@lhtikka'],
      ['Chicken malai kebab', '', 11.99, '@lhmalai'],
      ['Lamb seekh kebab', '', 11.99, '@lhseekh'],
      ['Tandoori chicken', '', 12.99, '@lhtand'],
      ['Lamb sekuwa', 'Grilled ground lamb skewer', 14.99, '@lhsek']]],
    ['Meat curries', [
      ['Butter chicken', '', 13.99, '@lhbc'],
      ['Tikka masala', '', [['Chicken', 13.99], ['Lamb or shrimp', 14.99]], '@lhctm'],
      ['Chicken curry', '', 12.99, '@lhcc'],
      ['Lamb curry', '', 14.99, '@lhlamb'],
      ['Goat curry', '', 14.99, '@lhgoat']]],
    ['Veggie curries', [
      ['Saag paneer', '', 13.99, '@lhsagp'],
      ['Paneer tikka masala', '', 11.99, '@lhptm'],
      ['Kadai paneer', '', 11.99, '@lhkadai'],
      ['Matar paneer', '', 11.99, '@lhmatar'],
      ['Malai kofta', '', 12.99, '@lhkof'],
      ['Bhindi masala', '', 11.99, '@lhbhin'],
      ['Saag aloo', '', 11.99, '@lhsaga'],
      ['Aloo gobi', '', 10.99, '@lhaloo'],
      ['Daal tadka', '', 10.99, '@lhdal']]],
    ['Rice and wraps', [
      ['Biryani', '', [['Chicken', 12.99], ['Lamb or goat', 14.99]], '@lhbir'],
      ['Over rice', '', [['Falafel', 11.99], ['Chicken', 12.99], ['Lamb or gyro', 13.99], ['Combination', 14.99]], '@lhrice'],
      ['Wraps', '', [['Chicken or falafel', 10.99], ['Half and half', 12.99], ['Lamb gyro on pita', 13.99]], '@lhwrap']]],
    ['Noodles and fried rice', [
      ['Chow mein', '', [['Veggie or egg', 10.99], ['Chicken', 11.99], ['Lamb or seafood', 12.99]], '@lhchow'],
      ['Fried rice', '', [['Veggie or egg', 9.99], ['Chicken', 10.99], ['Lamb, shrimp or seafood', 11.99]], '@lhfr'],
      ['Chili chicken', '', 10.99, '@lhchil'],
      ['Chicken Manchurian', '', 10.99, '@lhman'],
      ['Mango lassi', '', 3.99, '@lhlas']]]]
};
export const layout = {
  pal: [T, K, O, '#2a0d02', K, N, Y, N], font: 'Krona One|Sora',
  head: 'bar', band: 'none', menu: 'drawers', about: 'statement', visit: 'ticket', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Lucky', 'Halal'], shots: [['@lhmomo', 'Steamed momos'], ['@lhbc', 'Curry with rice and naan'], ['@lhwrap', 'A gyro piled with tomatoes and onions']], card: '@lhmomo', pics: [['@lhtand', 'Tandoori chicken with green chutney']],
  feature: 'flaps', title: ['Now boarding'], lead: ['Pick where to go. Tap a flight to put it in your order.'], link: ['Departures']
};
export const drawing = {
  scene: `<svg class="jet" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="1080" cy="380" r="330" fill="#ffcf4a"/><circle cx="1080" cy="380" r="262" fill="#ff7a2f"/><path d="M620 700L860 420l90 86 150-196 210 250 70-70 160 190v200H620z" fill="#0a5f66"/><path d="M1100 310l58 70-34 26-26-22-30 28-24-18z" fill="${K}"/><path d="M860 420l40 38-26 16-18-14-28 18z" fill="${K}"/>${stripe('M-40 812C420 812 700 760 900 640S1240 380 1480 330', 22)}<g class="plane" transform="translate(812 236) rotate(-20)"><path d="M0 0q40-26 210-24 130 2 172 36-60 30-190 30Q52 42 0 0z" fill="${K}"/><path d="M6 2L-40-74h42l50 58zM150 22L96 128h44l110-104zM170-22L140-90h34l62 68z" fill="${R}"/><path d="M318-10q34 2 50 14l-44 4z" fill="${N}"/><path d="M80 2h210" stroke="${T}" stroke-width="9" stroke-dasharray="11 11"/></g></svg>`,
  art: '<i></i>',
  edge: ['up', 200, 50, `<path d="M0 0h200v18H0z" fill="${R}"/><path d="M0 18h200v16H0z" fill="${O}"/><path d="M0 34h200v16H0z" fill="${Y}"/>`]
};
