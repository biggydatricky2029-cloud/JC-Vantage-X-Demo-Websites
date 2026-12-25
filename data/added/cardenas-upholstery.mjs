// Cardenas Upholstery: a tufted leather bench seat, with a chrome script emblem.
const tuft = (a, b, c) => `<pattern id="tuft" width="120" height="120" patternUnits="userSpaceOnUse"><defs><radialGradient id="pad" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><path d="M0 0h120v120H0z" fill="${c}"/>${[[60, 60], [0, 0], [120, 0], [0, 120], [120, 120]].map(([x, y]) => `<path d="M${x} ${y - 58}Q${x + 10} ${y - 10} ${x + 58} ${y}Q${x + 10} ${y + 10} ${x} ${y + 58}Q${x - 10} ${y + 10} ${x - 58} ${y}Q${x - 10} ${y - 10} ${x} ${y - 58}z" fill="url(#pad)" transform="rotate(0 ${x} ${y})"/>`).join('')}${[[60, 0], [60, 120], [0, 60], [120, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><circle cx="${x - 1}" cy="${y - 2}" r="5.500" fill="${a}"/>`).join('')}</pattern>`;

export const site = {
  slug: 'cardenas-upholstery', name: 'Cardenas Upholstery', cuisine: 'Car and furniture upholstery', type: 'Upholstery shop', area: 'Jim Hogg Avenue', service: true,
  tag: 'Car seats, convertible tops and couches since 1992.',
  about: 'We’ve been in business since 1992, more than 20 of those years right here on Jim Hogg Avenue. Bring us a sagging headliner, a torn seat or a tired convertible top. We cover furniture for homes and offices too, and we do custom stitching.',
  address: [['', '5220 Jim Hogg Ave, Austin, TX 78756']],
  phone: [['', '(512) 323-0342']],
  hours: ['Mon–Fri: 8 AM – 6 PM', 'Sat–Sun: Closed'],
  menu: [['Cars', [
    ['Seat repairs', '', '', '@cuseat'],
    ['Convertible tops', '', '', '@cuconv'],
    ['Headliners', 'The fabric overhead', '', '@cuhead'],
    ['Car upholstery repair', '', '', '@cuauto']]],
  ['Furniture and custom', [
    ['Home and office furniture', '', '', '@cufurn'],
    ['Custom stitching', '', '', '@custitch']]]]
};
export const layout = {
  pal: ['#a3470f', '#fff1dc', '#ffc65a', '#351403', '#0f3f42', '#fff1dc', '#fff1dc', '#351403'], font: 'Yellowtail|Assistant',
  head: 'mid', band: 'facts', menu: 'accordion', about: 'collage', visit: 'split', form: 'quote', foot: 'crop', flow: ['menu', 'try', 'about', 'visit'],
  h1: ['Cardenas', 'Upholstery'], shots: [['@cuhero', 'Red leather seats in a convertible']], pics: [['@cuabout', 'An orange and cream car interior'], ['@cuchair', 'A worn leather armchair'], ['@custitch', 'Orange button-tufted leather']],
  feature: 'seat', title: ['Design your seat'], lead: ['Pick the leather, the pattern and the thread.'], link: ['Design a seat']
};
export const drawing = {
  scene: `<svg class="tufts" aria-hidden="true"><defs>${tuft('#d0702c', '#b45316', '#8a3a0a')}</defs><rect width="100%" height="100%" fill="url(#tuft)"/></svg>`,
  art: '<i class="thread" aria-hidden="true"></i>',
  // A seam, double stitched
  edge: ['up', 60, 34, '<path d="M0 0h60v34H0z" fill="#0f3f42"/><path d="M0 0h60v5H0z" fill="#07282a"/><path d="M8 13h26M8 24h26M42 13h26M42 24h26M-18 13H0M-18 24H0" stroke="#ffc65a" stroke-width="4" stroke-linecap="round"/>']
};
