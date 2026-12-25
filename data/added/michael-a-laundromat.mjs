// Michael A Laundromat: bubbles, foam, and services that look out of washer doors.
const B = '#0a2fb5', S = '#c6ecff';
const bub = (x, y, s, d, t) => `<i class="bub" style="left:${x}%;top:${y}%;width:${s}px;--d:${d}s;--t:${t}s"></i>`;

export const site = {
  slug: 'michael-a-laundromat', name: 'Michael A Laundromat', cuisine: 'Self-serve laundry, wash and fold', type: 'Laundromat', area: 'Bluebonnet Lane', service: true,
  tag: 'Do your own, or drop it off and we’ll fold it.',
  about: 'Our machines come in different sizes, so a week of socks and one big comforter can go at the same time. Pay with coins or a card. If you forgot soap, we sell it. There’s free Wi-Fi while you wait and a parking lot out front. No time to wait? Leave it with us for wash and fold.',
  address: [['', '1701 Bluebonnet Ln, Austin, TX 78704']],
  phone: [['', '(512) 206-6330']],
  hours: ['Daily: 6:30 AM – 10:30 PM'],
  menu: [
    ['Laundry', [
      ['Self-serve', 'Washers in different sizes', '', '@malself'],
      ['Big machines', 'Comforters fit', '', '@malbig'],
      ['Wash and fold', 'Drop it off, get it back folded', '', '@malfold']]],
    ['While you’re here', [
      ['Soap', 'And other supplies, if you ran out', '', '@malsoap'],
      ['Coins or card', 'Either one works', '', '@malcoin'],
      ['Free Wi-Fi', 'It goes faster with a show on', '', '@malwifi'],
      ['Parking', 'Our own lot', '', '@malpark']]]]
};
export const layout = {
  pal: [S, '#0a1e5e', '#d81b72', '#ffffff', B, '#ffffff', '#ffe14a', '#0a1e5e'], font: 'Sniglet|M PLUS Rounded 1c', weight: 800,
  head: 'pill', band: 'run', menu: 'circles', about: 'wide', visit: 'cards', form: 'basic', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Michael A', 'Laundromat'], shots: [['@malhero', 'Bright clothes spinning behind a washer door']], pics: [['@malyel', 'A row of yellow machines'], ['@malline', 'Clothes drying on a line between houses']],
  feature: 'drum', title: ['Do a load'], lead: ['Throw some things in and press start. Careful with the red sock.'], link: ['Do a load']
};
export const drawing = {
  scene: `<div class="suds" aria-hidden="true">${bub(4, 12, 74, 0, 9)}${bub(15, 74, 44, -3, 7)}${bub(33, 6, 54, -5, 8)}${bub(44, 60, 96, -1, 11)}${bub(51, 18, 34, -4, 6)}${bub(90, 8, 90, -2, 10)}${bub(95, 62, 54, -6, 8)}${bub(26, 88, 30, -2, 6)}${bub(60, 88, 62, -7, 9)}${bub(80, 86, 38, -3, 7)}</div>`,
  art: '<i class="rim"></i><i class="glass"></i><i class="latch"></i>',
  // Foam sitting on the water
  edge: ['up', 340, 86, `${[[20, 52, 34], [62, 34, 26], [104, 50, 38], [150, 30, 24], [188, 48, 36], [234, 36, 28], [274, 52, 34], [318, 34, 27], [340, 52, 30], [0, 52, 30]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#9adcf7" stroke-width="3"/><circle cx="${x - r * .35}" cy="${y - r * .4}" r="${r * .16}" fill="#d9f3ff"/>`).join('')}<path d="M0 60h340v26H0z" fill="#fff"/><path d="M0 86V72q42.500-16 85 0t85 0 85 0 85 0v14z" fill="${B}"/>`]
};
