// Don Felix Bakery: a giant pink concha, sheet pans of pan dulce, and a rosca with a baby hidden inside.
const D = '#d58a3f', P = '#ff8fb0', Y = '#ffdb6e', H = '#7a3a22', K = '#47190f';
const concha = (x, y, r, c, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><circle r="${r}" fill="#a85f25"/><circle r="${r * .97}" cy="${-r * .03}" fill="${D}"/><circle r="${r * .88}" cy="${-r * .06}" fill="${c}"/>${[-3, -2, -1, 0, 1, 2, 3].map(k => { const a = k * .43; return `<path d="M0 ${r * .8}Q${(k * r * .3).toFixed(1)} ${(r * .16).toFixed(1)} ${(Math.sin(a) * r * .87).toFixed(1)} ${(-Math.cos(a) * r * .87 - r * .06).toFixed(1)}" fill="none" stroke="${D}" stroke-width="${(r * .07).toFixed(1)}"/>`; }).join('')}<path d="M${-r * .62} ${-r * .28}Q${-r * .4} ${-r * .72} ${r * .08} ${-r * .8}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${r * .07}" stroke-linecap="round"/></g>`;
const pig = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M8 34Q8 12 34 11h40q14-1 22 9l12-4v12l12 5v13l-12 3q-4 8-10 10v15H82V62H42v12H26V58Q8 52 8 34z" fill="${H}"/><path d="M12 32Q13 16 34 15h40q14 0 20 10l10-2v9l12 4v7l-12 3q-4 8-10 9H34Q12 52 12 32z" fill="#a4552f"/><circle cx="96" cy="31" r="2.600" fill="${K}"/><path d="M9 30Q-6 28-2 16T12 14" fill="none" stroke="${H}" stroke-width="4.500" stroke-linecap="round"/></g>`;

export const site = {
  slug: 'don-felix-bakery', name: 'Don Felix Bakery', cuisine: 'Mexican bakery', type: 'Bakery', area: 'Parmer Lane',
  tag: 'Fresh conchas on Parmer Lane. Get there early.',
  about: 'We’re a Mexican bakery on Parmer Lane, with conchas, puerquitos and empanadas in the case. If you can’t choose, the Surprise Bag is a mix of whatever we baked that morning. There’s flan, there are breakfast tacos, and in January there’s rosca de Reyes, with somebody small hiding inside.',
  es: {tag: 'Conchas recién hechas en Parmer Lane. Llega temprano.', about: 'Somos una panadería mexicana en Parmer Lane, con conchas, puerquitos y empanadas. Si no puedes decidir, la bolsa sorpresa trae de todo lo que horneamos esa mañana. Hay flan, hay tacos de desayuno y en enero hay rosca de Reyes, con alguien chiquito escondido adentro.'},
  address: [['', '2406 W Parmer Ln, Austin, TX 78727']],
  phone: [['', '(737) 802-9711']],
  hours: ['Mon–Fri: 7 AM – 7 PM', 'Sat: 8 AM – 6 PM'],
  note: 'Coming on a Sunday? Call first.',
  order: ['https://www.ubereats.com/store/don-felix-bakery/umenA9T5Xs6qdzMPRF8U6w', 'Order on Uber Eats', 'Pedir en Uber Eats'],
  menu: [
    ['Pan dulce', [
      ['Concha', '', 1.75, '@dfconch', {es: ['Concha', '']}],
      ['Mantecada', 'A buttery little muffin', 1, '@dfmant', {es: ['Mantecada', '']}],
      ['Puerquito', 'The gingerbread pig', 1.2, '@dfpuer', {es: ['Puerquito', 'De piloncillo']}],
      ['Empanada', '', 1.65, '@dfempa', {es: ['Empanada', '']}],
      ['Dona', 'With chocolate icing', 1.25, '@dfdona', {es: ['Dona', 'Con chocolate']}],
      ['Surprise Bag', 'A mix of this morning’s bread', 6.99, '@dfbag', {es: ['Bolsa sorpresa', 'De todo lo que salió hoy del horno']}]]],
    ['Cookies', [
      ['Ojarascas', '', 4, '@dfoja', {es: ['Hojarascas', '']}],
      ['Pastizetas', '', 4, '@dfpast', {es: ['Pastisetas', '']}],
      ['Piedra', 'It means rock. It’s a cookie.', 1.4, '@dfpied', {es: ['Piedra', 'De nombre, nada más']}],
      ['Ladrillo', 'Means brick. Also a cookie.', 1, '@dflad', {es: ['Ladrillo', 'También es galleta']}]]],
    ['Desserts and rosca', [
      ['Rosca de Reyes', 'Three Kings bread', 25, '@dfros', {es: ['Rosca de Reyes', '']}],
      ['Rosca Rellena', 'The filled one', 35, '@dfrell', {es: ['Rosca rellena', '']}],
      ['Flan', '', 5.25, '@dfflan', {es: ['Flan', '']}],
      ['Choco Flan', '', 5.5, '@dfcflan', {es: ['Chocoflán', '']}]]],
    ['Breakfast', [
      ['Croissant with Egg, Ham and Cheese', '', 4.25, '@dfcro', {es: ['Croissant con huevo, jamón y queso', '']}],
      ['Egg and Ham Taco', '', 2, '@hamegg', {es: ['Taco de huevo con jamón', '']}],
      ['Egg and Bacon Taco', '', 2, '@dntacb', {es: ['Taco de huevo con tocino', '']}]]],
    ['Drinks', [
      ['Latte', '', 3.25, '@dflatt', {es: ['Latte', '']}],
      ['Frappé', '', 3.25, '@dffrap', {es: ['Frappé', '']}],
      ['Coca-Cola', '', 2.4, '@dfcoke', {es: ['Coca-Cola', '']}],
      ['Red Bull', '', 3.25, '@dfbull', {es: ['Red Bull', '']}],
      ['Monster', '', 3.49, '@dfmons', {es: ['Monster', '']}],
      ['Bottled Water', '', 1, '@htwat', {es: ['Agua', '']}]]]]
};
export const layout = {
  pal: ['#fff0c9', K, '#c21a5a', '#ffffff', '#0e5c62', '#fff0c9', P, K], font: 'Gorditas|Varela Round', weight: 700,
  head: 'sign', band: 'awning', menu: 'trays', about: 'split', visit: 'cards', form: 'cater', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Don Felix', 'Bakery'], shots: [['@dfhero', 'A basket of sweet bread with a concha']], card: '@dfhero', pics: [['@dfcaseb', 'A bakery case stacked with bread']],
  feature: 'rosca', title: ['Who gets the baby?', '¿A quién le toca el niño?'], lead: ['There are three babies in this rosca. Find one and you’re bringing the tamales.', 'Hay tres niños en esta rosca. Si te toca uno, pones los tamales.'], link: ['Cut the rosca', 'Parte la rosca']
};
export const drawing = {
  art: `<svg class="shell" viewBox="-320 -320 640 640" aria-hidden="true"><circle r="300" fill="#a85f25"/><circle r="292" cy="-6" fill="${D}"/>${Array.from({length: 18}, (_, i) => `<path d="M-34-186Q-52-262-28-284 0-304 28-284 52-262 34-186z" fill="${P}" transform="rotate(${i * 20})"/><path d="M-20-268q12-12 26-12" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 20})"/>`).join('')}</svg><svg class="small" viewBox="-320 -320 640 640" aria-hidden="true">${concha(-216, 214, 104, Y, -18)}${concha(226, 218, 88, H, 14)}</svg>`,
  seal: `<g transform="translate(100 100)"><circle r="44" fill="${D}"/><circle r="39" fill="${P}"/>${[-2, -1, 0, 1, 2].map(k => `<path d="M0 38Q${k * 20} 4 ${k * 17}-${41 - Math.abs(k) * 4}" fill="none" stroke="${D}" stroke-width="4"/>`).join('')}</g>`,
  edge: ['up', 520, 104, `${concha(62, 62, 46, P)}${pig(128, 24, 1.050)}${concha(316, 66, 42, Y, 12)}${concha(410, 62, 46, '#5b2a18', -8)}${pig(452, 58, .6)}`]
};
