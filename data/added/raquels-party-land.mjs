// Raquel's Party Land: crepe paper everywhere, a seven-point star piñata, and one you're allowed to hit.
const C = ['#ff2e88', '#ff8a1c', '#ffd21f', '#6fce3a', '#12b3c2', '#8a3ffc'], K = '#33114a';
// Rows of cut tissue paper, clipped to a shape
const fringe = (id, x, y, w, h, set, d) => `<g clip-path="url(#${id})">${Array.from({length: Math.ceil(h / 17) + 1}, (_, r) => { const c = set[r % set.length], Y = y + r * 17; return `<path d="M${x} ${Y}h${w}v14${Array.from({length: Math.ceil(w / 11)}, (_, i) => `l-3 ${i % 2 ? 9 : 5}h-6l-2-${i % 2 ? 9 : 5}`).join('')}z" fill="${c}"/><path d="M${x} ${Y}h${w}v5h-${w}z" fill="#000" fill-opacity=".1"/>`; }).reverse().join('')}</g><clipPath id="${id}"><path d="${d}"/></clipPath>`;
const cone = i => { const a = i / 7 * 360, c = C[i % 6]; return `<g transform="rotate(${a})">${fringe('cn' + i, -58, -286, 116, 170, [c, C[(i + 2) % 6], '#fff'], 'M0-290L54-128H-54z')}<path d="M0-288v20" stroke="${K}" stroke-width="4"/><g class="tas">${[-9, -3, 3, 9].map((x, k) => `<path d="M${x * .3}-290Q${x * 1.5}-318 ${x * 2}-342" fill="none" stroke="${C[(i + k) % 6]}" stroke-width="6" stroke-linecap="round"/>`).join('')}</g></g>`; };

export const site = {
  slug: 'raquels-party-land', name: 'Raquel’s Party Land', cuisine: 'Piñatas and party rentals', type: 'Party rentals', area: 'East Cesar Chavez', service: true,
  tag: 'Piñatas, bouncers, and somewhere for everybody to sit.',
  about: 'We’re a family-owned shop on East Cesar Chavez, and we’ve been helping Austin throw parties for over 15 years. Tell us what you want your piñata to be. People have ordered a Dracula and a crawfish, so yours won’t scare us. We can fill it with candy, too. Then rent the bouncer, the canopy, the tables and the chairs while you’re here.',
  es: {tag: 'Piñatas, brincolines y sillas para todos.', about: 'Somos una tienda familiar en East Cesar Chavez, con más de 15 años ayudando a hacer fiestas en Austin. Dinos cómo quieres tu piñata. Nos han pedido un Drácula y un langostino, así que la tuya no nos asusta. También la llenamos de dulces. Y ya que estás aquí, renta el brincolín, la carpa, las mesas y las sillas.'},
  address: [['', '2017 E Cesar Chavez St, Austin, TX 78702']],
  phone: [['', '(512) 524-0716']],
  hours: ['Mon–Fri: 11 AM – 7 PM'],
  note: 'Party’s on a weekend? Call us before Friday.',
  social: 'https://www.facebook.com/p/Raquels-Party-Land-100057536675531/',
  menu: [
    ['Piñatas', [
      ['Piñatas', 'Horses, unicorns, stars and friends', '', '@rpuni', {es: ['Piñatas', 'Caballos, unicornios, estrellas y más']}],
      ['Mini piñatas', '', '', '@rpmini', {es: ['Mini piñatas', '']}],
      ['Custom piñatas', 'If you can describe it, ask us', '', '@rpe', {es: ['Piñatas a tu gusto', 'Si lo puedes describir, pregúntanos']}],
      ['Piñata filling', 'Candy, already inside', '', '@rpfill', {es: ['Relleno de piñata', 'Con los dulces ya adentro']}]]],
    ['Rentals', [
      ['Tables', '', '', '@rptabl', {es: ['Mesas', '']}],
      ['Bouncers', 'Shoes off', '', '@rpboun', {es: ['Brincolines', 'Sin zapatos']}],
      ['Chairs', '', '', '@rpchai', {es: ['Sillas', '']}],
      ['Canopies', '', '', '@rpcano', {es: ['Carpas', '']}]]],
    ['Decorations and gifts', [
      ['Balloon garlands', '', '', '@rpball', {es: ['Guirnaldas de globos', '']}],
      ['Linens', '', '', '@rplinn', {es: ['Manteles', '']}],
      ['Maracas', '', '', '@rpmara', {es: ['Maracas', '']}],
      ['Mexican blankets', '', '', '@rpblan', {es: ['Cobijas mexicanas', '']}]]]]
};
export const layout = {
  pal: ['#fff3d9', K, '#d3126b', '#ffffff', '#0a7f8c', '#ffffff', '#ffd21f', K], font: 'Rubik Bubbles|Fredoka',
  head: 'pill', band: 'none', menu: 'bento', about: 'overlap', visit: 'cards', form: 'quote', foot: 'row', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Raquel’s', 'Party Land'], shots: [['@rpshop', 'Piñatas hanging outside a shop']], card: '@rpshop', pics: [['@rpshop', 'A row of piñatas hanging outside a shop']],
  feature: 'pinata', title: ['Hit it', 'Dale, dale, dale'], lead: ['Pick one and swing. Whoever’s on the rope isn’t going to make it easy.', 'Escoge una y pégale. El de la cuerda no te la va a poner fácil.'], link: ['Hit the piñata', 'Pégale a la piñata']
};
export const drawing = {
  scene: '<i class="crepe" aria-hidden="true"></i>',
  art: `<svg class="starp" viewBox="-360 -360 720 720" aria-hidden="true"><path d="M0-900V-120" stroke="${K}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6].map(cone).join('')}<circle r="150" fill="${C[0]}"/>${Array.from({length: 40}, (_, i) => `<path d="M-13-150Q0-184 13-150z" fill="${C[i % 6]}" transform="rotate(${i * 9})"/>`).join('')}</svg>`,
  edge: ['down', 96, 104, [[C[5], 0, 62], [C[0], 0, 46], [C[2], 0, 28], [C[4], 0, 12]].map(([c, y, h]) => `<path d="M0 0h96v${h + 20}${Array.from({length: 8}, (_, i) => `h-10l-1 ${i % 2 ? 12 : 17}h-1l-0-${i % 2 ? 12 : 17}`).join('')}z" fill="${c}"/>`).join('')]
};
