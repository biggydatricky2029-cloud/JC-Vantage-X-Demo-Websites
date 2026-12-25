// Los Mangos: photos ripen on the branch, swaying a little.
const leaf = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0q34 44 26 112-6 34-26 52-20-18-26-52Q-34 44 0 0z" fill="${c}"/><path d="M0 8v138M0 50l14-12M0 50l-14-12M0 84l15-13M0 84l-15-13M0 116l12-11M0 116l-12-11" stroke="#fff6" stroke-width="3" fill="none"/></g>`;

export const site = {
  slug: 'los-mangos-ice-cream', name: 'Los Mangos', cuisine: 'Mexican ice cream, raspas, elotes', type: 'Ice cream shop', area: 'East Riverside',
  tag: 'Mangonadas, paletas, raspas and elotes, every day until 10.',
  about: 'Mango ice cream with chamoy, chile and a tamarind stick. Shaved ice in five flavors. Corn piled with mayo, cotija and lime. We scoop it all, seven days a week, at two shops in Austin.',
  address: [['East Riverside', '4410 E Riverside Dr, Ste 190, Austin, TX 78741'], ['South Congress', '6610 S Congress Ave, Austin, TX']],
  phone: [['East Riverside', '(512) 432-5756'], ['South Congress', '(512) 401-3195']],
  order: ['https://www.doordash.com/en/store/los-mangos-ice-cream-austin-892627/', 'Order on DoorDash'],
  hours: ['Daily: 11 AM – 10 PM'],
  note: 'Prices are for the East Riverside shop.',
  menu: [
    ['Cold', [
      ['Mangonada', 'Mango ice cream, ice, mango chunks, chamoy, chile and a tamarind stick', [['Small', 8], ['Medium', 8.5], ['Large', 9.5]], '@lmmang'],
      ['Raspa', 'Shaved ice in watermelon, orange, mango, strawberry or bubblegum', [['Small', 5.5], ['Medium', 6.5], ['Large', 8]], '@lmraspa'],
      ['Nieve', 'Ice cream by the scoop. Try cotton candy or pine nut', [['One scoop', 4.25], ['Two scoops', 6.75]], '@lmone'],
      ['Paleta', '', 3.5, '@lmpal'],
      ['Licuado', '32 ounces', 9, '@lmlic'],
      ['Agua fresca', 'Limeade, jamaica, tamarind, horchata and more', [['Small', 4.5], ['Large', 5.5]], '@lmagua']]],
    ['Fruit', [
      ['Fruit cup', 'Mixed fresh fruit', [['Medium', 8], ['Large', 9]], '@lmmix'],
      ['Mango cup', '20 ounces', 8, '@lmmango']]],
    ['Corn and snacks', [
      ['Elote en vaso', 'Corn with mayo, cheese and chile', [['12 ounces', 5.5], ['16 ounces', 6.5]], '@lmelote'],
      ['Elotes locos', 'With mayo, cotija, lime, and hot Cheetos or Tostitos', 9, '@lmlocos'],
      ['Nachos con elote', '', 12, '@lmnacho'],
      ['Chicharrón', '', 12, '@lmchich'],
      ['Cheesy Cheetos', '', 7.25, '@lmcheet']]]]
};
export const layout = {
  pal: ['#ffb41f', '#47091a', '#c30f3e', '#ffffff', '#0b6440', '#fff6d8', '#ff94bb', '#47091a'], font: 'Galindo|Signika',
  head: 'pill', band: 'run', menu: 'arched', about: 'statement', visit: 'cards', form: 'basic', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer', card: '@lmraspa',
  shots: [['@lmraspa', 'A rainbow raspa'], ['@lmmango', 'Fresh mango'], ['@lmpal', 'A watermelon paleta'], ['@lmmix', 'Cups of cut fruit']], pics: [['@lmrack', 'Fruit paletas in every color']],
  feature: 'raspa', title: ['Pour a raspa'], lead: ['Tap a syrup to pour it. Stack as many as you like.'], link: ['Pour a raspa']
};
export const drawing = {
  art: `<svg class="branch" viewBox="0 0 700 260" aria-hidden="true"><path d="M-40 66Q160 20 340 58T760 34" fill="none" stroke="#7a4a1e" stroke-width="20" stroke-linecap="round"/><path d="M-40 60Q160 14 340 52T760 28" fill="none" stroke="#a86a30" stroke-width="6" stroke-linecap="round"/>${leaf(60, 52, 38, .8, '#1c8a4c')}${leaf(150, 40, -20, .9, '#0b6440')}${leaf(262, 44, 24, .85, '#35a85c')}${leaf(330, 52, -34, .95, '#1c8a4c')}${leaf(438, 56, 14, .9, '#0b6440')}${leaf(520, 48, -26, .85, '#35a85c')}${leaf(610, 40, 30, .9, '#1c8a4c')}${leaf(20, 58, -30, .7, '#35a85c')}</svg>`,
  edge: ['down', 420, 128, `<path d="M0 0h420v14q-105 22-210 0T0 14z" fill="#7a4a1e"/>${[[18, 30, .62, '#35a85c'], [64, -18, .72, '#1c8a4c'], [128, 14, .6, '#58c777'], [250, -24, .7, '#35a85c'], [300, 20, .62, '#1c8a4c'], [388, -8, .7, '#58c777']].map(([x, r, s, c]) => leaf(x, 8, r, s, c)).join('')}<g><path d="M192 12v26" stroke="#7a4a1e" stroke-width="5"/><path d="M192 34c28 0 42 22 40 46-2 22-22 34-44 32s-36-18-34-40 14-38 38-38z" fill="#ff8a1f"/><path d="M192 34c20 0 32 14 32 34-18 6-44-4-52-26 6-6 12-8 20-8z" fill="#e8323f" opacity=".7"/></g><g><path d="M346 12v18" stroke="#7a4a1e" stroke-width="5"/><path d="M346 28c22 0 34 18 32 38s-18 28-36 26-30-16-28-34 12-30 32-30z" fill="#ffc53a"/></g>`],
  seal: '<g><path d="M100 56c30 0 44 24 42 50s-24 38-48 36-40-20-38-46 16-40 44-40z"/><path d="M100 56q4-14 22-16-2 16-22 16z"/></g>'
};
