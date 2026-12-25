// Sipps On Wheels: stuffed catfish on a lake. The menu floats on fishing bobbers.
const N = '#04213a', R = '#d92a08', Y = '#ffd21f', W = '#eaf7ff';
const cat = `<g><path d="M448 150c36-52 78-76 112-80-20 34-24 62-20 88 6 30 18 50 34 66-40 0-86-20-122-56z" fill="#2c4a5c"/><path d="M212 74C250 20 300 14 330 30c-8 20-6 40 6 62zM230 250c14 34 44 56 76 58-6-22-4-40 8-62z" fill="#2c4a5c"/><path d="M20 170C24 96 110 60 220 66c110 6 190 40 246 90-58 60-150 100-256 100C104 256 22 232 20 170z" fill="#3d6478"/><path d="M34 196c60 40 220 44 330-4-46 34-104 62-154 64C120 256 48 238 34 196z" fill="#dfeef2"/><circle cx="100" cy="134" r="21" fill="#fff"/><circle cx="95" cy="136" r="11" fill="${N}"/><circle cx="91" cy="131" r="4" fill="#fff"/><path d="M22 184q44 26 92 14" stroke="${N}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 168C-20 150-60 160-92 130M34 180C-14 190-50 214-90 208M58 206C40 246 10 262-14 296M84 212c-4 40-20 60-22 96" stroke="#2c4a5c" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M196 96q-26 60 2 122" stroke="#2c4a5c" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#33566a"><circle cx="266" cy="112" r="8"/><circle cx="310" cy="136" r="10"/><circle cx="350" cy="118" r="6"/><circle cx="286" cy="160" r="6"/><circle cx="390" cy="148" r="8"/></g></g>`;

export const site = {
  slug: 'sipps-on-wheels', name: 'Sipps On Wheels', cuisine: 'Stuffed catfish, wings and Southern sides', type: 'Food truck', area: 'East Austin',
  tag: 'Catfish stuffed with mac and cheese and dirty rice. Really.',
  about: 'Our catfish comes stuffed. The Originator is packed with mac and cheese and dirty rice, and the Cajun one is full of Cajun alfredo pasta. The wings are smoke-seasoned, then tossed in a house flavor. Get the boudin balls with Hot Cheetos if you’re feeling brave, and wash it down with Sipps Juice, our tropical Kool-Aid.',
  phone: [['', '(512) 758-9315']],
  note: 'We’re on wheels, so we move. Call or check Instagram for today’s spot.',
  social: ['https://www.instagram.com/sippsonwheels/', 'https://www.facebook.com/sippsonwheels/'],
  order: ['https://www.doordash.com/store/sipps-on-wheels-austin-24512509/', 'Order on DoorDash'],
  menu: [
    ['Catfish', [
      ['The Originator', 'Catfish stuffed with mac and cheese and dirty rice', 25, '@sporig'],
      ['The Cajun', 'Stuffed with Cajun alfredo pasta. Chicken or sausage costs extra.', 28.5, '@spcajun'],
      ['One Fillet Platter', 'With one side', 14.5, '@spone'],
      ['Two Fillets', '', 18.5, '@sptwo'],
      ['Fillet and Six Wings', 'With one side', 23.5, '@spcombo']]],
    ['Wings', [
      ['Wings', 'Smoke-seasoned, in a house flavor', [['5 for', 15], ['8 for', 18.5], ['12 for', 22.5]], '@spwing']]],
    ['Sides and pasta', [
      ['Boudin Balls', 'Three. Original or Hot Cheeto.', 20, '@spboud'],
      ['Cajun Pasta', '', 20, '@sppasta'],
      ['Loaded Woo Fries', '', 13.5, '@spwoo'],
      ['Mac & Cheese', '', 6, '@mac'],
      ['Dirty Rice', '', 5.5, '@sprice'],
      ['Fries', '', 5, '@refries']]],
    ['Drinks', [
      ['Sipps Juice', 'Tropical Kool-Aid', 4, '@spjuice'],
      ['Coke or Sprite', '', 2, '@pidrink'],
      ['Water', '', 2, '@htwat']]]]
};
export const layout = {
  pal: ['#2fb1ee', N, R, '#ffffff', N, W, Y, N], font: 'Rubik Wet Paint|Rubik',
  head: 'chips', band: 'tilt', menu: 'circles', about: 'collage', visit: 'ticket', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Sipps', 'On Wheels'], shots: [['@sporig', 'Fried catfish with sauce and hushpuppies']], pics: [['@splake', 'A deep blue lake'], ['@spface', 'A catfish up close'], ['@spwing', 'Wings in sauce']],
  feature: 'fishing', title: ['Catch your lunch'], lead: ['Hold down to drop the line. Let go to reel it in. Mind the boots.'], link: ['Go fishing']
};
export const drawing = {
  scene: `<svg class="waves" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true"><path class="w1" d="M-200 90q100-40 200 0t200 0 200 0 200 0 200 0 200 0 200 0 200 0 200 0V300H-200z" fill="#1c93d2"/><path class="w2" d="M-200 150q100 40 200 0t200 0 200 0 200 0 200 0 200 0 200 0 200 0 200 0V300H-200z" fill="#0f76b4"/></svg>`,
  art: `<svg class="fishy" viewBox="-100 0 700 330" aria-hidden="true">${cat}</svg><svg class="hook" viewBox="0 0 80 400" aria-hidden="true"><path d="M52-900V290c0 60-46 60-46 22 0-10 6-16 14-20l2 24" fill="none" stroke="${N}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  edge: ['up', 200, 60, `<path d="M0 60V34q25-34 50 0t50 0 50 0 50 0V60z" fill="${N}"/><path d="M0 34q25-34 50 0t50 0 50 0 50 0" stroke="${W}" stroke-width="6" fill="none"/>`]
};
