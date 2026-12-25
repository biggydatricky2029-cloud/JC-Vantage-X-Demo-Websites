// A Lizeth Cleaning Services: a soapy window being squeegeed, and a kitchen that needs you.
const T = '#0a7ea4', K = '#083a4f';
const spark = (x, y, s) => `<path d="M${x} ${y - 22 * s}q${3 * s} ${19 * s} ${22 * s} ${22 * s}-${19 * s} ${3 * s}-${22 * s} ${22 * s}-${3 * s}-${19 * s}-${22 * s}-${22 * s} ${19 * s}-${3 * s} ${22 * s}-${22 * s}z"/>`;

export const site = {
  slug: 'a-lizeth-cleaning-services', name: 'A Lizeth Cleaning Services', cuisine: 'House and office cleaning', type: 'House cleaning', area: 'Cedar Creek and Austin', service: true,
  tag: 'House and office cleaning around Austin. The oven, too.',
  about: 'We’ve been cleaning homes and offices around Austin since 2017. Book a regular cleaning, a deep one, or a move-out clean so you can hand over the keys. If the oven’s bad, or the fridge, or the windows, tell us and we’ll add it. You can pay by cash, check, Venmo or Zelle.',
  es: {tag: 'Limpieza de casas y oficinas en Austin. También el horno.', about: 'Limpiamos casas y oficinas en el área de Austin desde 2017. Pide una limpieza regular, una profunda o una de mudanza para entregar las llaves sin pendientes. Si el horno está muy sucio, o el refrigerador, o las ventanas, avísanos y lo agregamos. Puedes pagar en efectivo, con cheque, Venmo o Zelle.'},
  phone: [['', '(512) 970-0422']],
  hours: ['Tue–Sat: 7:30 AM – 5 PM', 'Sun–Mon: Closed'],
  social: 'https://www.facebook.com/Alizethcleaning',
  menu: [
    ['Cleaning', [
      ['Regular house cleaning', '', '', '@lzstd', {es: ['Limpieza regular de casa', '']}],
      ['Deep cleaning', 'For when it’s been a while', '', '@lzdeep', {es: ['Limpieza profunda', 'Cuando ya hace falta']}],
      ['Move-out cleaning', 'Before you hand over the keys', '', '@lzmove', {es: ['Limpieza de mudanza', 'Antes de entregar las llaves']}],
      ['Office cleaning', '', '', '@lzofc', {es: ['Limpieza de oficinas', '']}]]],
    ['Extras', [
      ['Inside windows', '', '', '@lzglass', {es: ['Ventanas por dentro', '']}],
      ['Fridge', '', '', '@lzfrid', {es: ['Refrigerador', '']}],
      ['Oven', '', '', '@lzoven', {es: ['Horno', '']}]]]]
};
export const layout = {
  pal: ['#ddf6ff', K, '#c8145a', '#ffffff', T, '#ffffff', '#ffe45c', K], font: 'Pacifico|Nunito Sans',
  head: 'pill', band: 'facts', menu: 'accordion', about: 'split', visit: 'cards', form: 'quote', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['A Lizeth', 'Cleaning Services'], shots: [['@lzstd', 'A bright, tidy living room']], pics: [['@lzbroom', 'A yellow broom against a green wall']],
  feature: 'wipe', title: ['Go on, wipe it', 'Ándale, límpialo'], lead: ['Drag the sponge over the mess. Every spot you finish goes on your list.', 'Pasa la esponja por lo sucio. Lo que limpies se agrega a tu lista.'], link: ['Clean something', 'Limpia']
};
export const drawing = {
  art: `<i class="frame"></i><i class="soap"></i><i class="cross"></i><svg class="squee" viewBox="0 0 120 620" aria-hidden="true"><rect x="30" y="40" width="26" height="540" rx="6" fill="${K}"/><rect x="18" y="40" width="15" height="540" rx="5" fill="#8fa3ad"/><rect x="56" y="280" width="62" height="60" rx="12" fill="#c8145a"/></svg><svg class="gl2" viewBox="0 0 600 600" aria-hidden="true" fill="#fff">${spark(90, 120, 1.600)}${spark(470, 90, 1.100)}${spark(520, 440, 1.900)}${spark(150, 470, 1)}</svg>`,
  seal: `<g>${spark(100, 100, 2)}${spark(136, 70, .7)}${spark(66, 132, .6)}</g>`,
  edge: ['down', 240, 78, `<path d="M0 0h240v26q-16 24-34 6-8 34-34 22-20 30-44 4-22 22-42-2-22 30-44 4-26 8-42-22z" fill="#fff"/>${[[30, 20, 9], [74, 34, 12], [120, 26, 8], [166, 34, 11], [214, 18, 9], [96, 12, 5], [190, 12, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ddf6ff"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .25}" fill="#fff"/>`).join('')}`]
};
