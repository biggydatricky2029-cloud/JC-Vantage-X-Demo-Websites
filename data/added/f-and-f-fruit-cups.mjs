// F & F Fruit Cups: glass jars of agua fresca, and a menu laid out on a slice of lime.
const INK = '#12343b', J = [['#ff4d64', '#ff8a96'], ['#a3123d', '#d8436c'], ['#ffd93b', '#fff0a0']];
const slice = (x, y, r, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${r / 50})"><circle r="50" fill="#6fbf2f"/><circle r="45" fill="#f5fbd8"/>${Array.from({length: 9}, (_, i) => `<path d="M0-5L-12-37Q0-45 12-37z" fill="#a9dc4a" transform="rotate(${i * 40})"/>`).join('')}</g>`;
const melon = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-60 0A60 60 0 0 0 60 0z" fill="#1f8a4c"/><path d="M-53 0A53 53 0 0 0 53 0z" fill="#d9f5c6"/><path d="M-47 0A47 47 0 0 0 47 0z" fill="#ff4d64"/>${[[-26, 12], [-8, 14], [10, 12], [28, 11], [-14, 29], [4, 32], [18, 26]].map(([p, q]) => `<ellipse cx="${p}" cy="${q}" rx="2.600" ry="4.600" fill="${INK}"/>`).join('')}</g>`;
const jar = (x, i, bits) => { const [c, l] = J[i]; return `<g transform="translate(${x} 0)"><clipPath id="jr${i}"><path d="M22 96q-20 22-20 62v218q0 42 44 42h108q44 0 44-42V158q0-40-20-62z"/></clipPath><g clip-path="url(#jr${i})"><rect width="200" height="430" fill="#ffffff80"/><g class="wv" style="--d:${-i * 1.3}s"><path d="M-200 176q50-18 100 0t100 0 100 0 100 0 100 0v260h-500z" fill="${l}"/></g><g class="wv" style="--d:${-i * 1.3 - 1}s"><path d="M-200 190q50 18 100 0t100 0 100 0 100 0 100 0v250h-500z" fill="${c}"/></g>${bits}</g><path d="M22 96q-20 22-20 62v218q0 42 44 42h108q44 0 44-42V158q0-40-20-62z" fill="none" stroke="#fff" stroke-width="9"/><path d="M22 150q-6 60 0 190" stroke="#ffffffb3" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="14" y="76" width="172" height="26" rx="13" fill="#fff"/><path d="M22 66h156q10 0 10 10H12q0-10 10-10z" fill="#ffd23f"/><circle cx="100" cy="56" r="13" fill="#e8274b"/></g>`; };

export const site = {
  slug: 'f-and-f-fruit-cups', name: 'F & F Fruit Cups', cuisine: 'Fruit cups, elotes and aguas frescas', type: 'Fruit and juice shop', area: 'Cameron Road',
  tag: 'Fresh fruit, elotes and ten kinds of agua fresca.',
  about: 'Fruit cut to order, corn on the cob or in a cup, and big jars of agua fresca. An energético is a fruit cup loaded with granola, pecans and honey. Feeding the family? Get the big container, with watermelon, cantaloupe, orange, cucumber, pineapple and coconut. We’ve got two shops, on Cameron Road and on Highway 183.',
  es: {tag: 'Fruta fresca, elotes y diez sabores de agua fresca.', about: 'Fruta cortada al momento, elote entero o en vaso, y vitroleros llenos de agua fresca. Un energético es un vaso de fruta con granola, nuez y miel. ¿Viene toda la familia? Pide el contenedor grande, con sandía, melón, naranja, pepino, piña y coco. Tenemos dos locales, en Cameron Road y en la 183.'},
  address: [['Cameron Road', '7110 Cameron Rd, Austin, TX 78752'], ['Highway 183', '9914 S Hwy 183, Austin, TX']],
  phone: [['Cameron Road', '(512) 452-1940'], ['Highway 183', '(512) 243-9520']],
  hours: ['Daily: 9 AM – 9 PM'],
  note: 'Those are the Cameron Road hours. The Highway 183 shop is open 11 AM to 11 PM.',
  social: 'https://www.facebook.com/fruitcupsaustin/',
  order: ['https://www.doordash.com/store/f-&-f-fruit-cups-austin-868738/', 'Order on DoorDash', 'Pedir en DoorDash'],
  menu: [
    ['Fruit', [
      ['Fruit Cocktail', 'Watermelon, cantaloupe, pineapple, cucumber, orange and coconut', 5.5, '@ffcock', {es: ['Coctel de frutas', 'Sandía, melón, piña, pepino, naranja y coco']}],
      ['Energético', 'Fruit with granola, pecans and honey', 8.5, '@ffener', {tags: 'n', es: ['Energético', 'Fruta con granola, nuez y miel']}],
      ['Strawberries and Cream', '', 7.48, '@ffcream', {es: ['Fresas con crema', '']}],
      ['Fruit Container', 'The big one, for sharing', 30, '@ffbox', {es: ['Contenedor de fruta', 'El grande, para compartir']}],
      ['Watermelon', '', 4.5, '@ffmelon', {es: ['Sandía', '']}],
      ['Kiwi', '', 7, '@ffkiwi', {es: ['Kiwi', '']}],
      ['Whole Mango', '', 6.18, '@ffmango', {es: ['Mango entero', '']}]]],
    ['Corn and snacks', [
      ['Corn in a Cup', '', 5, '@efvaso', {es: ['Elote en vaso', '']}],
      ['Corn on the Cob', '', 5, '@ffcob', {es: ['Elote entero', '']}],
      ['Fruity Raspa', 'Shaved ice', 7.48, '@ffraspa', {es: ['Raspa de frutas', '']}],
      ['Candy Watermelon', '', 18, '@ffcandy', {es: ['Sandía loca', '']}]]],
    ['Drinks', [
      ['Agua Fresca', 'Watermelon, cantaloupe, pineapple, lime, strawberry, horchata, tamarindo, alfalfa, guayaba or jamaica', 4.23, '@oyagua', {es: ['Agua fresca', 'Sandía, melón, piña, limón, fresa, horchata, tamarindo, alfalfa, guayaba o jamaica']}],
      ['Coconut or Piña Colada', 'Agua fresca, the creamy kind', 4.55, '@ffpina', {es: ['Coco o piña colada', 'Agua fresca, de las cremosas']}],
      ['Smoothie', '', 6.5, '@tcstraw', {es: ['Smoothie', '']}],
      ['Milkshake', 'Vanilla, cinnamon and sugar', 5.2, '@ffshake', {es: ['Malteada', 'Vainilla, canela y azúcar']}]]],
    ['Ice Cream', [
      ['Scoop', 'Strawberry, chocolate, vanilla, butter pecan, or cookies and cream', 4.75, '@ffscoop', {es: ['Bola de helado', 'Fresa, chocolate, vainilla, nuez o galleta']}],
      ['Malt', '', 6.5, '@ffmalt', {es: ['Malta', '']}],
      ['Coke Float', '', 7.48, '@fffl', {es: ['Coca con helado', '']}]]]]
};
export const layout = {
  pal: ['#b9f3e4', INK, '#d81e41', '#ffffff', '#fff6d6', INK, '#ffd23f', INK], font: 'Cherry Bomb One|Nunito',
  head: 'dock', band: 'awning', menu: 'wheel', about: 'collage', visit: 'cards', form: 'basic', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['F & F', 'Fruit Cups'], shots: [['@ffcock', 'A bowl of cut fruit']], pics: [['@ffmelon', 'Slices of watermelon'], ['@ffcob', 'Corn on the cob in paper'], ['@ffmango', 'A mango cut into cubes']],
  feature: 'vitrolero', title: ['Mix your own agua fresca', 'Mezcla tu agua fresca'], lead: ['Tap the jars. Four ladles fill a cup.', 'Toca los vitroleros. Con cuatro cucharones se llena el vaso.'], link: ['Mix a drink', 'Mezcla']
};
export const drawing = {
  scene: `<svg class="bits" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${slice(90, 120, 62, 10)}${melon(330, 60, 1.200, 200)}${slice(620, 700, 84, 30)}${melon(120, 680, 1.600, -24)}${slice(1370, 90, 74, 0)}${melon(700, 110, .9, 160)}${slice(1400, 700, 60, 50)}${slice(420, 760, 44, 80)}</svg>`,
  art: `<svg class="jars" viewBox="-20 30 660 410" aria-hidden="true">${jar(0, 0, melon(60, 250, .7, 30) + melon(140, 330, .7, -40) + melon(110, 210, .5, 150))}${jar(210, 1, slice(60, 230, 30, 0) + slice(140, 300, 34, 30) + slice(80, 360, 26, 60))}${jar(420, 2, slice(70, 260, 34, 20) + melon(150, 220, .5, 40) + slice(130, 350, 30, 0))}</svg>`,
  edge: ['up', 150, 84, `<path d="M0 84A75 75 0 0 1 150 84z" fill="#1f8a4c"/><path d="M9 84a66 66 0 0 1 132 0z" fill="#d9f5c6"/><path d="M17 84a58 58 0 0 1 116 0z" fill="#ff4d64"/>${[[46, 62], [66, 44], [88, 46], [106, 62], [76, 68]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="5" fill="${INK}"/>`).join('')}`]
};
