// Jims Top Shop: seventies stripes, an open road, and a sky that can't make up its mind.
const K = '#42190c', O = '#e0561f', G = '#f2a324', C = '#fbe8c6', B = '#8a3a18', T = '#1f8a86';
const car = `<path d="M60 232Q58 190 120 180L300 172 388 168H600L742 176Q862 184 880 222L886 246Q884 262 862 262H812A60 60 0 0 0 692 262H262A60 60 0 0 0 142 262H84Q62 258 60 232z" fill="${T}"/><path d="M78 214H876" stroke="#fff" stroke-width="7"/><path d="M78 224H878" stroke="${O}" stroke-width="5"/><path d="M596 170L548 88" stroke="#cfd8dc" stroke-width="9" stroke-linecap="round"/><path d="M590 166L545 92 556 90 610 166z" fill="#d9f1f7"/><path d="M296 172Q306 128 344 128 366 130 370 170zM432 170Q440 130 474 130 496 132 500 170z" fill="${O}"/><path d="M296 172Q306 128 344 128M432 170Q440 130 474 130" fill="none" stroke="#fff" stroke-width="4"/><path d="M212 172Q230 146 288 146 300 150 296 172z" fill="${K}"/><path d="M394 172V246M540 170V246" stroke="#0004" stroke-width="4"/><path d="M420 192h40" stroke="#dfe6e8" stroke-width="7" stroke-linecap="round"/><path d="M846 200h30l6 22h-36z" fill="#fff6c8"/><path d="M58 206h26v22H60z" fill="#d2261f"/><path d="M48 246h70M838 250h56" stroke="#dfe6e8" stroke-width="13" stroke-linecap="round"/>${[202, 752].map(x => `<circle cx="${x}" cy="262" r="51" fill="#1a0f0b"/><circle cx="${x}" cy="262" r="37" fill="#fff"/><circle cx="${x}" cy="262" r="28" fill="#cfd8dc"/><circle cx="${x}" cy="262" r="12" fill="${O}"/>`).join('')}`;

export const site = {
  slug: 'jims-top-shop', name: 'Jims Top Shop', cuisine: 'Convertible tops and car interiors', type: 'Convertible tops', area: 'North Lamar', service: true,
  tag: 'Convertible tops and interiors on North Lamar.',
  about: 'We’ve been putting tops on convertibles since 1976. If yours leaks, sticks, flaps or won’t latch, bring it in and we’ll give you a free estimate. Bought your own top online? Call us, we’ve put those on, too. While it’s here, we can fix the seats, the leather on the doors, and whatever the dog did to the back.',
  address: [['', '10718 N Lamar Blvd, Austin, TX 78753']],
  phone: [['', '(512) 836-6065']],
  hours: ['Mon–Fri: 9 AM – 5 PM', 'Sat–Sun: Closed'],
  menu: [
    ['Tops', [
      ['Convertible top replacement', 'Free estimates', '', '@jt1'],
      ['Convertible top repair', '', '', '@jt2'],
      ['Fitting a top you bought', 'Call first and tell us which one', '', '@jt3']]],
    ['Interiors', [
      ['Custom leather interiors', '', '', '@jt4'],
      ['Seat covers', '', '', '@jt7'],
      ['Fabric repairs', '', '', '@jt5'],
      ['Interior repairs', '', '', '@jt6'],
      ['Door leather repair', '', '', '@jt8']]]]
};
export const layout = {
  pal: [C, K, '#c5421a', '#ffffff', K, C, G, K], font: 'Monoton|Karla',
  head: 'pill', band: 'none', menu: 'trail', about: 'wide', visit: 'postcard', form: 'quote', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Jims', 'Top Shop'], shots: [['@jthero', 'A red and white 1950s convertible with the top down']], card: '@jthero', pics: [['@jtab', 'A long red convertible parked in the sun'], ['@jt6', 'A white leather interior with the top down']],
  feature: 'droptop', title: ['Top up or top down?'], lead: ['It’s Texas. Give it a minute.'], link: ['Drop the top']
};
export const drawing = {
  art: `<i class="arcs" aria-hidden="true"></i><i class="road" aria-hidden="true"></i><svg class="cab" viewBox="30 70 880 260" aria-hidden="true">${car}</svg>`,
  edge: ['up', 100, 58, `<path d="M0 0h100v14H0z" fill="${G}"/><path d="M0 14h100v14H0z" fill="${O}"/><path d="M0 28h100v14H0z" fill="${B}"/><path d="M0 42h100v16H0z" fill="${K}"/>`]
};
