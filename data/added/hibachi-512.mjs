// Hibachi 512: a black-and-white comic with one ink, orange. The chef flips shrimp and you try to catch it.
const O = '#d63c05', K = '#111111';
const shrimp = `<g stroke="${K}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M250 92C214 26 118 4 60 60 10 110 20 204 86 236c44 20 96 8 118-24-30 4-62-4-78-26-22-32-2-72 40-72 24 0 40 14 54 30 8-16 24-34 30-52z" fill="#ff8a4d"/><path d="M96 38q-6 36 24 64M46 82q22 20 60 34M26 146q36 0 78-14M44 204q30-20 62-24" fill="none"/><path d="M200 210q34 6 56 34-34 4-58-14-10 24-36 30 0-28 14-44z" fill="${O}"/><path d="M234 70q50-44 106-30M240 82q58-20 108 14" fill="none"/><path d="M130 118q4 22-6 40M156 114q8 18 4 36M182 122q10 14 10 30" fill="none"/></g><circle cx="216" cy="82" r="8" fill="${K}"/>`;

export const site = {
  slug: 'hibachi-512', name: 'Hibachi 512', cuisine: 'Hibachi', type: 'Food truck', area: 'Old Lockhart Road',
  tag: 'Steak, shrimp and lobster off the grill. Until 2 AM on weekends.',
  about: 'We’re the hibachi truck on Old Lockhart Road. You might remember us as FatBoyz Hibachi. We grill chicken, steak, shrimp and lobster, and we’ll put any two on one plate. The 512 Trio is all three at once. Five sauces, a dollar each. On Friday and Saturday we’re here until 2 AM.',
  address: [['', '9610 Old Lockhart Rd, Austin, TX 78747']],
  phone: [['', '(512) 962-5656']],
  hours: ['Mon: Closed', 'Tue: 6 – 11 PM', 'Fri–Sat: 6 PM – 2 AM', 'Sun: Closed'],
  note: 'We’re open Wednesday and Thursday, too. Call for those hours.',
  social: 'https://www.facebook.com/Fatboyzhibachi/',
  order: ['https://www.doordash.com/store/hibachi-512-austin-37518263/', 'Order on DoorDash'],
  menu: [
    ['Plates', [
      ['Chicken Plate', '', 22.99, '@hbpc'],
      ['Shrimp Plate', '', 28.99, '@hbps'],
      ['NY Steak Plate', '', 29.99, '@hbpn'],
      ['Filet Mignon Plate', '', 32.99, '@hbpf'],
      ['NY Steak Bowl', '', 21.5, '@hbbo']]],
    ['Combos', [
      ['512 Trio', 'Chicken, steak and shrimp', 51.5, '@hbtri'],
      ['Surf and Turf', 'Steak, lobster and shrimp', 55.75, '@hbst'],
      ['Chicken and Shrimp', '', 37.25, '@hbcs'],
      ['Steak and Chicken', '', 37.5, '@hhsteak'],
      ['Steak and Shrimp', '', 39.99, '@hbss'],
      ['Duo Mix', 'Any two proteins', 48.99, '@hbduo']]],
    ['Rice and sides', [
      ['Fried Rice', '', 11.5, '@hhgrill'],
      ['Chicken Fried Rice', '', 17, '@eggrice'],
      ['Shrimp Fried Rice', '', 18.5, '@friedrice'],
      ['Combo Fried Rice', 'Chicken and shrimp', 19.99, '@rtfr'],
      ['Hibachi Veggies', '', 9, '@hbvegg'],
      ['Steamed White Rice', '', 8.5, '@hbrice'],
      ['Egg Roll', '', 3.99, '@hbroll']]],
    ['Add to a plate', [
      ['Lobster Tail', '', 17.99, '@hblo'],
      ['Side Chicken', '', 4.75, '@hbsc'],
      ['Extra Steak', '', 7.25, '@hbse'],
      ['Side Shrimp', '', 9.99, '@hbsp']]],
    ['Sauces and drinks', [
      ['Sauce', 'Teriyaki, sweet chili, yum yum, garlic butter or sriracha', 1, '@hbdip'],
      ['Soda or Brisk Tea', 'Coke, Dr Pepper, Sprite or Big Red', 3, '@bvsoda'],
      ['Bottled Water', '', 3, '@htwat']]]]
};
export const layout = {
  pal: ['#ffffff', K, O, '#ffffff', K, '#ffffff', '#ffcfb5', K], font: 'Reggae One|Zen Kaku Gothic New',
  head: 'bar', band: 'none', menu: 'panels', about: 'split', visit: 'split', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Hibachi', '512'], shots: [['@hbpc', 'Chicken sizzling on an iron plate']], pics: [['@hhgrill', 'Fried rice on a flat grill']],
  feature: 'flip', title: ['Open wide'], lead: ['The chef has five shrimp and a spatula. You have a mouth.'], link: ['Catch the shrimp']
};
export const drawing = {
  scene: '<i class="zoom" aria-hidden="true"></i><i class="tone" aria-hidden="true"></i>',
  art: `<i class="frm"></i><svg class="shr" viewBox="0 0 360 280" aria-hidden="true">${shrimp}</svg><b class="sfx s1" aria-hidden="true">Sizzle!</b><b class="sfx s2" aria-hidden="true">Fwip!</b>`,
  // Halftone dots growing toward the menu
  edge: ['up', 24, 96, [0, 1, 2, 3].map(r => [0, 1].map(c => `<circle cx="${c * 24 + (r % 2 ? 12 : 0)}" cy="${12 + r * 22}" r="${4 + r * 3.700}" fill="${K}"/>`).join('')).join('') + `<path d="M0 88h24v8H0z" fill="${K}"/>`]
};
