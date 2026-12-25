// Creole Taste: a Haitian tap-tap, the painted buses of Port-au-Prince. Paint yours, load a plate, honk.
const R = '#d61f2c', B = '#123c9c', Y = '#ffc91f', G = '#0f9d84', P = '#f0568c', K = '#1a1540', C = '#fff4d2';
const bloom = (x, y, s, c, d = Y) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<path d="M0 0Q-20-18-10-38 0-48 10-38 20-18 0 0z" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="8" fill="${d}"/></g>`;
const zig = (x, y, n, w, h, c) => `<path d="M${x} ${y}${Array.from({length: n}, () => `l${w / 2}-${h} ${w / 2} ${h}`).join('')}z" fill="${c}"/>`;
const bus = `<g><rect x="26" y="96" width="520" height="24" rx="10" fill="${B}"/>${zig(36, 96, 20, 25, 22, Y)}<path d="M40 120h470v210H40z" fill="${Y}"/><path d="M40 238h470v92H40z" fill="${R}"/><path d="M510 176h72q18 0 24 16l22 62q4 10 4 20v56H510z" fill="${R}"/><path d="M522 190h52q12 0 16 10l16 46h-84z" fill="#c9f0ff"/><path d="M36 326h606v24H36z" fill="${B}"/>${Array.from({length: 20}, (_, i) => `<circle cx="${52 + i * 30}" cy="338" r="6" fill="${i % 2 ? Y : C}"/>`).join('')}<path d="M40 230h470v14H40z" fill="${G}"/>${Array.from({length: 16}, (_, i) => `<path d="M${46 + i * 29} 230l12 14h-24z" fill="${C}"/>`).join('')}${bloom(92, 288, .9, C)}${bloom(286, 288, .9, P, C)}${bloom(470, 288, .9, C)}${[[158, G], [216, Y], [354, Y], [412, G]].map(([x, c]) => `<path d="M${x} 262l8 18 20 2-15 13 4 20-17-10-17 10 4-20-15-13 20-2z" fill="${c}"/>`).join('')}<path d="M330 92V46h170v46z" fill="${R}"/><path d="M338 84V54h154v30z" fill="${C}"/><text x="415" y="78" text-anchor="middle" style="font:400 24px var(--head);fill:${B}">Mèsi</text><path d="M60 96q30-34 74-26 24-30 62-14 40-18 62 12 30-4 36 28z" fill="${G}"/><circle cx="128" cy="78" r="15" fill="${Y}"/><circle cx="196" cy="74" r="17" fill="${R}"/><circle cx="244" cy="82" r="12" fill="${Y}"/>${[140, 470].map(x => `<circle cx="${x + 40}" cy="352" r="44" fill="${K}"/><circle cx="${x + 40}" cy="352" r="24" fill="${Y}"/><circle cx="${x + 40}" cy="352" r="9" fill="${R}"/>`).join('')}<circle cx="626" cy="300" r="13" fill="${C}"/></g>`;

export const site = {
  slug: 'creole-taste', name: 'Creole Taste', cuisine: 'Haitian and Caribbean', type: 'Food truck', area: 'Springdale Road',
  tag: 'Haitian cooking on Springdale Road. Plantains on every entrée.',
  about: 'We’re a food truck on Springdale Road with a Haitian cook. Come for legumes, kalalou stew and fritay, or a bowl of coconut curry soup. Entrées come with creole rice or couscous, and always plantains. We cook for office events, birthdays and graduations, too, so call if there’s a crowd coming.',
  address: [['', '900 Springdale Rd, Austin, TX 78702']],
  phone: [['', '(713) 578-0140']],
  note: 'Prices aren’t up yet. Call and we’ll tell you.',
  social: 'https://www.facebook.com/creoletastellc/',
  menu: [
    ['Entrées', [
      ['Haitian Legumes', 'The vegetable stew', '', '@ctlegu'],
      ['Kalalou Stew', 'That’s okra', '', '@ctkal'],
      ['Chickpea Bowl', '', '', '@ctchick'],
      ['Tofu Bowl', '', '', '@cttof']]],
    ['Soups', [
      ['Coconut Curry Tofu Soup', '', '', '@ctcur'],
      ['Fresh Vegetable Soup', '', '', '@ctveg']]],
    ['Sides', [
      ['Pâté', 'The chef’s favorite', '', '@ctpat'],
      ['Fritay', 'Fried, hot and crisp', '', '@ctfrit'],
      ['Potato Salad', '', '', '@ctpota'],
      ['Chickpea Salad', '', '', '@ctcsal'],
      ['Tossed Salad', '', '', '@cttos']]],
    ['Drinks', [
      ['Soft Drink', 'Cola, diet cola or lemon-lime', 2.5, '@sodas'],
      ['Bottled Water', '', '', '@htwat']]]]
};
export const layout = {
  pal: [C, K, R, '#ffffff', B, C, Y, K], font: 'Oi|Cabin',
  head: 'chips', band: 'duo', menu: 'circles', about: 'overlap', visit: 'split', form: 'cater', foot: 'row', flow: ['menu', 'try', 'about', 'visit'],
  h1: ['Creole', 'Taste'], shots: [['@ctchick', 'Chickpea stew with rice and plantains'], ['@ctfrit', 'Fried plantains']], card: '@ctchick', pics: [['@ctbusp', 'A yellow toy tap-tap bus from Haiti']],
  feature: 'taptap', title: ['Paint your tap-tap'], lead: ['In Haiti the buses are painted like this, and louder is better. Do one for us, then put your lunch on it.'], link: ['Paint a bus']
};
export const drawing = {
  scene: `<i class="rays" aria-hidden="true"></i>`,
  art: `<svg class="bus" viewBox="0 0 660 420" aria-hidden="true">${bus}</svg>`,
  edge: ['up', 240, 64, `<path d="M0 24h240v40H0z" fill="${B}"/><path d="M0 24h240v10H0z" fill="${Y}"/>${zig(0, 24, 8, 30, 22, R)}${bloom(20, 48, .3, C)}${bloom(100, 48, .3, P)}${bloom(180, 48, .3, C)}<path d="M60 40l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1zM140 40l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1zM220 40l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="${Y}"/>`]
};
