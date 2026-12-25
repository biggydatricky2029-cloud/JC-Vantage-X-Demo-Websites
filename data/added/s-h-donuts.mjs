// S-H Donuts: a giant iced donut, with the real thing showing through the hole.
const HUES = ['#ff3f8e', '#ffd23f', '#35b6e6', '#5ccb5f', '#ffffff', '#ff7a2f'];
const rnd = s => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const sprinkle = (x, y, i, s = 1) => `<rect x="${(x - 11 * s).toFixed(1)}" y="${(y - 3.5 * s).toFixed(1)}" width="${22 * s}" height="${7 * s}" rx="${3.5 * s}" fill="${HUES[i % 6]}" transform="rotate(${Math.round(rnd(i) * 180)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
const ring = Array.from({length: 74}, (_, i) => { const a = i / 74 * 6.283 * 3.02, r = 196 + rnd(i + 4) * 74; return sprinkle(300 + r * Math.cos(a), 292 + r * Math.sin(a), i); }).join('');

export const site = {
  slug: 's-h-donuts', name: 'S-H Donuts', cuisine: 'Donuts, kolaches, breakfast tacos', type: 'Bakery', area: 'Manor Road',
  tag: 'Donuts, kolaches and breakfast tacos on Manor Road, from 6 in the morning.',
  about: 'We unlock the door at 6 and close at 1, every day but Monday. Come in for a single donut, a half dozen or a full dozen, and don’t leave without a kolache. There’s one with boudin and jalapeños.',
  address: [['', '5313 Manor Rd, Austin, TX 78723']],
  phone: [['', '(512) 926-6094']],
  order: ['https://www.doordash.com/store/s-h-donuts-austin-40708175/', 'Order on DoorDash'],
  hours: ['Tue–Sun: 6 AM – 1 PM', 'Mon: Closed'],
  menu: [
    ['Donuts', [
      ['Glazed', '', 1.75, '@shglaz'],
      ['Iced', 'Assorted icings', 1.75, '@shiced'],
      ['Old-fashioned or sprinkle', '', 1.99, '@shold'],
      ['Filled', '', 2, '@shfill'],
      ['Donut holes', 'By the half dozen or dozen. This is the price for one.', .49, '@shhole'],
      ['Apple fritter', '', 3.49, '@shfrit'],
      ['Cinnamon roll', '', 3.49, '@shroll'],
      ['Cinnamon twist', '', 3.49, '@shtwist'],
      ['Long john', '', 3.49, '@shlong'],
      ['Bear claw', 'Almond filling', 3.49, '@shbear']]],
    ['Kolaches and croissants', [
      ['Sausage kolache', 'Also with cheese and jalapeños', 3.25, '@shkol'],
      ['Big kolaches', '', [['Jumbo cheese jalapeño', 4.59], ['Sausage, egg and cheese jalapeño', 4.59], ['Sausage or bacon, egg and cheese', 5]], '@shkolj'],
      ['Boudin kolache', 'With jalapeños', 5, '@shboud'],
      ['Croissant sandwich', 'Egg and cheese with bacon, ham or sausage', 7.49, '@shcroi'],
      ['Croissant wraps', 'The bigger ones come with jalapeños', [['Smoked sausage', 3.25], ['Sausage and cheese', 5.25], ['Ham or turkey and Swiss', 5.25]], '@shwrap'],
      ['Breakfast taco with egg', 'Sausage, bacon or potato, with egg and cheese', 3.99, '@shtac'],
      ['Potato and bacon taco', 'With cheese', 3.99, '@shtac2']]],
    ['Drinks', [
      ['Coffee', '', 2.49, '@shcof'],
      ['Cappuccino', 'French vanilla, mocha or hot chocolate', 2.99, '@shcapp'],
      ['Thai tea', '', 5.99, '@shthai'],
      ['Iced coffee', '24 ounces', 5.99, '@shice']]]]
};
export const layout = {
  pal: ['#ff93c4', '#3b140b', '#4a1c10', '#ffffff', '#fff4e0', '#3b140b', '#ffd65a', '#3b140b'], font: 'Coiny|Lexend',
  head: 'pill', band: 'none', menu: 'shelf', about: 'split', visit: 'split', form: 'basic', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer', card: '@shiced',
  shots: [['@shhero', 'A donut covered in rainbow sprinkles']], pics: [['@shbox', 'A box of a dozen assorted donuts']],
  feature: 'box', title: ['Fill the box'], lead: ['Twelve spots. You know what to do.'], link: ['Fill a box']
};
export const drawing = {
  art: `<svg class="donut" viewBox="0 0 600 600" aria-hidden="true"><defs><mask id="hole"><rect width="600" height="600" fill="#fff"/><circle cx="300" cy="300" r="122" fill="#000"/></mask></defs><g mask="url(#hole)"><circle cx="300" cy="306" r="288" fill="#b5702c"/><circle cx="300" cy="300" r="286" fill="#e9a852"/><circle cx="300" cy="300" r="152" fill="#c98438"/><path d="M300 26c60 0 104 14 150 46 48 34 70 58 96 108 24 48 34 88 28 136-4 34-26 32-28 66-2 40-30 34-52 72-18 32-44 24-74 50-32 28-66 10-104 24-44 16-60-6-104-14-38-6-50-34-82-54-36-22-28-48-54-82-22-30-30-60-30-96 0-34 10-40 10-76 0-40 30-46 48-80 20-38 48-40 82-66 34-24 70-34 114-34z" fill="#ff3f8e"/><path d="M300 40c54 0 98 14 140 42 44 32 66 56 90 100" stroke="#ffc1dc" stroke-width="13" stroke-linecap="round" fill="none"/>${ring}</g><circle cx="300" cy="300" r="123" fill="none" stroke="#a55f22" stroke-width="7"/></svg>`,
  // Icing running down from the section above, sprinkles and all
  edge: ['down', 360, 96, `<path d="M0 0H360V20H346V58a14 14 0 0 1-28 0V34a11 11 0 0 0-22 0V44a12 12 0 0 1-24 0V30a11 11 0 0 0-22 0V76a15 15 0 0 1-30 0V32a11 11 0 0 0-22 0V40a11 11 0 0 1-22 0V28a11 11 0 0 0-22 0V64a14 14 0 0 1-28 0V32a11 11 0 0 0-22 0V46a12 12 0 0 1-24 0V28a11 11 0 0 0-22 0V20H0z" fill="var(--prev)"/>${Array.from({length: 26}, (_, i) => sprinkle(10 + (i * 97) % 344, 8 + rnd(i + 9) * 16, i, .62)).join('')}`]
};
