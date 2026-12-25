// AfroGrill ATX: rings and rays in the style of West African wax prints.
const rings = (x, y, cs) => cs.map((c, i) => `<circle cx="${x}" cy="${y}" r="${100 - i * 15}" fill="${c}"/>`).join('') + Array.from({length: 20}, (_, i) => `<path d="M${x} ${y - 82}l5 18h-10z" fill="#fff2d6" transform="rotate(${i * 18} ${x} ${y})"/>`).join('');
const I = '#2a1b7a', O = '#ff8a1f', Y = '#ffd22e', R = '#d8262f', G = '#0d8a52', N = '#190d33';

export const site = {
  slug: 'afrogrill-atx', name: 'AfroGrill ATX', cuisine: 'Nigerian, African', type: 'Food truck', area: 'North Austin',
  tag: 'Suya, jollof and pepper soup, outdoors and after dark.',
  about: 'A Nigerian food truck in North Austin with a big outdoor space and a canopy of trees overhead. We light the grill at 7, Thursday through Sunday. Start with the suya, then see where the night goes.',
  address: [['', '12363 Waters Park Rd, Austin, TX 78759']],
  order: ['https://www.toasttab.com/local/order/mini-strui-of-suya-111-sopapilla-way', 'Order online'],
  hours: ['Thu–Sun: 7 – 11:30 PM', 'Mon–Wed: Closed'],
  menu: [
    ['Suya', [
      ['Beef suya', 'Spiced skewers off the grill', [['Small', 15], ['Medium', 20], ['Large', 35]], '@afsuya'],
      ['Chicken suya', 'Ask about sizes', '', '@afchs'],
      ['Beef suya plate', '', 30, '@afbplate'],
      ['Chicken suya plate', '', 25, '@afcplate']]],
    ['Plates and soup', [
      ['Beef jollof plate', '', 20, '@afjbeef'],
      ['Shrimp jollof plate', '', 14.99, '@afjshr'],
      ['Turkey wings', 'In pepper sauce or with suya spice', 20, '@afwing'],
      ['Yam pepper soup', '', 20, '@afsoup'],
      ['Asun', 'Pepper-stewed goat. Ask for the price', '', '@afasun']]],
    ['Sides and drinks', [
      ['Jollof rice', '', 10, '@afjol'],
      ['Plantain', 'Fried or roasted', 6, '@afplan'],
      ['Fried yam', '', 8, '@afyam'],
      ['Moi moi', '', 10, '@afmoi'],
      ['Drinks', '', [['Soda', 3], ['Malt', 5]], '@afdrink']]]]
};
export const layout = {
  pal: [O, N, I, '#fff2d6', N, '#fff2d6', Y, N], font: 'Bungee|Albert Sans',
  head: 'tabs', band: 'none', menu: 'circles', sections: true, about: 'split', visit: 'split', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@afbplate', 'Grilled beef skewers']], pics: [['@afgrill', 'Skewers of meat and vegetables on a grill']],
  feature: 'suya', title: ['Shake the suya spice'], lead: ['Drag the shaker over the skewers. How brave are you?'], link: ['Shake the spice']
};
export const drawing = {
  scene: `<svg class="wax" aria-hidden="true"><defs><pattern id="wax" width="400" height="400" patternUnits="userSpaceOnUse"><path d="M0 0h400v400H0z" fill="${O}"/>${rings(100, 100, [I, Y, R, '#fff2d6', G, Y])}${rings(300, 300, [N, O, Y, I, '#fff2d6', R])}${[[300, 100, G], [100, 300, R]].map(([x, y, c]) => `<path d="M${x} ${y - 92}L${x + 92} ${y} ${x} ${y + 92} ${x - 92} ${y}z" fill="${c}"/><path d="M${x} ${y - 66}L${x + 66} ${y} ${x} ${y + 66} ${x - 66} ${y}z" fill="${Y}"/><path d="M${x} ${y - 42}L${x + 42} ${y} ${x} ${y + 42} ${x - 42} ${y}z" fill="${I}"/><circle cx="${x}" cy="${y}" r="15" fill="#fff2d6"/>`).join('')}</pattern></defs><rect width="100%" height="100%" fill="url(#wax)"/></svg>`,
  edge: ['up', 160, 80, `<path d="M0 0h160v80H0z" fill="${I}"/><path d="M0 0h160v10H0zM0 70h160v10H0z" fill="${Y}"/><path d="M0 70L20 14 40 70zM80 70l20-56 20 56z" fill="${R}"/><path d="M40 70L60 14 80 70zM120 70l20-56 20 56z" fill="${G}"/><path d="M12 70l8-24 8 24zM52 70l8-24 8 24zM92 70l8-24 8 24zM132 70l8-24 8 24z" fill="#fff2d6"/>`]
};
