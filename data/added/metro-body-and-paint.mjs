// Metro Body & Paint: a candy-painted hood with hot rod flames. Pick another color in the shop and the whole page changes.
const K = '#14181c', W = '#eef1f4';
const lick = (x, s, f) => `<path d="M${x} 200C${x + 6 * s} 150 ${x - 8 * s} 120 ${x + 20 * s} 84c${2 * s} 26 ${16 * s} 34 ${26 * s} 20 ${14 * s}-20 ${2 * s}-52 ${34 * s}-84-${8 * s} 40 ${20 * s} 56 ${18 * s} 100 ${12 * s}-10 ${16 * s}-24 ${14 * s}-40 ${28 * s} 36 ${20 * s} 84 ${24 * s} 120z" fill="${f}"/>`;

export const site = {
  slug: 'metro-body-and-paint', name: 'Metro Body & Paint', cuisine: 'Collision repair, dents and car painting', type: 'Auto body shop', area: 'East 5th Street', service: true,
  tag: 'Small dents, big wrecks and custom paint on East 5th.',
  about: 'We fix cars that have had a bad day. It might be a door ding or a shopping cart, or it might be the whole front end. We do collision repair, bodywork and full paint jobs, custom colors included. Can’t get here? We can pick the car up and bring it back, and there’s a shuttle for you.',
  address: [['', '2811 E 5th St, Austin, TX 78702']],
  phone: [['', '(512) 389-1900']],
  hours: ['Mon–Fri: 8 AM – 5 PM', 'Sat–Sun: Closed'],
  menu: [
    ['Body work', [
      ['Dent repair', 'Dings, creases and shopping carts', '', '@mbdent'],
      ['Collision repair', 'From fenders to the whole front end', '', '@mbcoll'],
      ['Auto body work', '', '', '@mbwork']]],
    ['Paint', [
      ['Full paint jobs', '', '', '@mbpaint'],
      ['Custom paint', 'Any color you can think of', '', '@mbcust']]],
    ['Also', [
      ['Auto repair', '', '', '@mbrep'],
      ['Pickup and delivery', 'We’ll come and get it', '', '@mbtow'],
      ['Shuttle', 'So you’re not stuck here', '', '@mbvan']]]]
};
export const layout = {
  pal: [W, K, '#c8102e', '#ffffff', K, W, '#ffc21a', K], font: 'Audiowide|Saira',
  head: 'blocks', band: 'duo', menu: 'slant', about: 'split', visit: 'ticket', form: 'quote', foot: 'row', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Metro', 'Body & Paint'], shots: [['@mbhero', 'A red hot rod painted with flames']], pics: [['@mbabout', 'A blue 1930s car with a chrome grille']],
  feature: 'dent', title: ['Pop it, prime it, paint it'], lead: ['Hammer out the dents, then grab the spray gun. Whatever color you pick, the page gets too.'], link: ['Paint a car']
};
export const drawing = {
  scene: `<svg class="flames" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">${[0, 128, 250, 384, 500, 640, 762, 880, 1010, 1120].map((x, i) => lick(x - 40, 1.35 + (i % 3) * .18, '#ff6a00')).join('')}${[14, 146, 266, 400, 520, 656, 780, 898, 1026, 1134].map((x, i) => lick(x - 30, .95 + (i % 3) * .14, '#ffc21a')).join('')}</svg><svg class="pin" viewBox="0 0 700 300" aria-hidden="true"><path d="M20 150C160 30 260 40 330 120S470 260 540 150 660 60 690 40M20 158C160 270 260 262 330 180S470 40 540 150 660 240 690 262" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
  art: '',
  edge: ['up', 96, 48, `<path d="M0 0h96v48H0z" fill="${W}"/><path d="M0 0h24v24H0zM48 0h24v24H48zM24 24h24v24H24zM72 24h24v24H72z" fill="${K}"/>`]
};
