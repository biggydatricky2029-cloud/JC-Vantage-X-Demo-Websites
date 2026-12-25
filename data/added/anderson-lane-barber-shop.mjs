// Anderson Lane Barber Shop: white tile, a checkered floor and two turning poles. The haircut chart is drawn by features/trim.js.
const N = '#16305c', R = '#c93a2a', M = '#bfe3d8', K = '#fbf6ea';
const pole = id => `<svg class="pole2 ${id}" viewBox="0 0 120 520" aria-hidden="true"><defs><pattern id="${id}" width="70" height="120" patternUnits="userSpaceOnUse"><path d="M0 0h70v120H0z" fill="#fff"/><path d="M0 40L70 0v26L0 66z" fill="${R}"/><path d="M0 100L70 60v26L0 126z" fill="${N}"/><path d="M0-20L70-60v26L0 6z" fill="${N}"/></pattern></defs><circle cx="60" cy="40" r="34" fill="#e5b23c"/><circle cx="49" cy="29" r="9" fill="#fff8"/><rect x="14" y="66" width="92" height="34" rx="8" fill="#c9d2dc"/><rect x="14" y="72" width="92" height="8" fill="#fff"/><g clip-path="inset(0)"><svg x="25" y="98" width="70" height="330"><rect class="turn" y="-120" width="70" height="600" fill="url(#${id})"/><rect width="16" height="330" x="8" fill="#fff" opacity=".45"/></svg></g><rect x="14" y="426" width="92" height="34" rx="8" fill="#c9d2dc"/><rect x="14" y="432" width="92" height="8" fill="#fff"/><path d="M32 460h56l-12 34H44z" fill="#e5b23c"/></svg>`;

export const site = {
  slug: 'anderson-lane-barber-shop', name: 'Anderson Lane Barber Shop', cuisine: 'Haircuts, hot shaves, beard trims', type: 'Barber', area: 'West Anderson Lane', service: true, drawn: true,
  tag: 'Old-school barbering. Walk right in.',
  about: 'We’re a family-owned, traditional barber shop, here on West Anderson Lane since 2000. Haircuts, fades, flat tops, high and tights, hot shaves and beard trims. You don’t need an appointment. Come by Tuesday through Saturday, and we stay a little later on Thursdays.',
  address: [['', '1728 W Anderson Ln, Austin, TX 78757']],
  phone: [['', '(512) 302-0331']],
  hours: ['Tue–Wed: 8:30 AM – 6:30 PM', 'Thu: 8:30 AM – 7 PM', 'Fri: 8:30 AM – 6:30 PM', 'Sat: 8:30 AM – 6 PM', 'Sun–Mon: Closed'],
  menu: [
    ['Haircuts', [
      ['Men’s haircut', '', '', 'cut'],
      ['Fade', '', '', 'fade'],
      ['Flat top', '', '', 'flat'],
      ['High and tight', '', '', 'tight']]],
    ['Shaves and beards', [
      ['Hot shave', '', '', 'shave'],
      ['Beard trim', '', '', 'beard']]]]
};
export const layout = {
  pal: [K, N, R, '#ffffff', N, K, M, N], font: 'Bevan|Cabin',
  head: 'mid', band: 'facts', menu: 'arched', about: 'split', visit: 'cards', form: 'basic', foot: 'row', flow: ['menu', 'try', 'about', 'visit'],
  h1: ['Anderson Lane', 'Barber Shop'], shots: [['@abchair', 'A red leather barber chair']], card: 'flat', pics: [['@abraz', 'A straight razor']],
  feature: 'trim', title: ['You’re the barber'], lead: ['Run the clippers over the hair. It’s fine, he’s not real.'], link: ['Cut some hair']
};
export const drawing = {
  scene: '<i class="floor" aria-hidden="true"></i>',
  art: pole('pa') + pole('pb'),
  edge: ['up', 120, 60, `<path d="M0 0h120v60H0z" fill="#fff"/><path d="M0 60L60 0h30L30 60zM-60 60L0 0v0L0 30l-30 30z" fill="${R}"/><path d="M60 60L120 0v30L90 60zM0 0h30L0 30z" fill="${N}"/><path d="M0 0h120v6H0zM0 54h120v6H0z" fill="${N}"/>`]
};
