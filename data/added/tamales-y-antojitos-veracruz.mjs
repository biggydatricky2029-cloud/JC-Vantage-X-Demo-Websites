// Tamales y Antojitos Veracruz: the Voladores de Papantla circle the plate, above the harbor.
const G = '#0f7a52', D = '#12443f', Y = '#ffd23f', R = '#d8342c', K = '#fff4e0', N = '#2a1030';
const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0Q6-90-4-190h15Q24-90 13 0z" fill="#7a4a24"/>${[-160, -128, -96, -60, -26, 4].map((a, i) => `<path d="M2-190q60-26 116 22-58-14-112 0z" fill="${i % 2 ? '#1c8f5e' : G}" transform="rotate(${a + 30} 2 -190)"/>`).join('')}</g>`;

export const site = {
  slug: 'tamales-y-antojitos-veracruz', name: 'Tamales y Antojitos Veracruz', cuisine: 'Mexican, Veracruz-style', type: 'Food truck', area: 'East Riverside',
  tag: 'Tamales in banana leaves, picaditas and entomatadas.',
  about: 'Cooking from the Gulf coast, out of a truck near East Riverside. The tamales de masa come with chicken or pork. We make picaditas, empanadas and shrimp ceviche tostadas too, and entomatadas, which are enchiladas the Veracruz way. We’re open every day from 8 in the morning until 10 at night.',
  es: {tag: 'Tamales en hoja de plátano, picaditas y entomatadas.', about: 'Sabor del Golfo en una troca cerca de East Riverside. Los tamales de masa son de pollo o de puerco. También hacemos picaditas, empanadas y tostadas de ceviche de camarón, y entomatadas, las enchiladas al estilo Veracruz. Abrimos todos los días de 8 de la mañana a 10 de la noche.'},
  address: [['', '2005 Thrasher Ln, Austin, TX 78741']],
  phone: [['', '(512) 215-2036']],
  order: ['https://www.doordash.com/store/tamales-y-antojitos-veracruz-austin-31664079', 'Order on DoorDash', 'Pedir en DoorDash'],
  hours: ['Daily: 8 AM – 10 PM'],
  menu: [
    ['Antojitos', [
      ['Tamal de masa', 'Chicken or pork', 3.5, '@tytam', {es: ['Tamal de masa', 'Pollo o puerco']}],
      ['Picadita', 'Chicken or ground beef with lettuce, cream, cheese and tomato', 5, '@typic', {es: ['Picadita', 'Pollo o carne molida, con lechuga, crema, queso y tomate']}],
      ['Empanada', 'Chicken, ground beef or cheese, topped with lettuce, cream and cheese', 4, '@tyemp', {es: ['Empanada', 'Pollo, carne molida o queso, con lechuga, crema y queso']}],
      ['Tacos dorados', 'Three flautas with lettuce, cream and cheese', 12, '@tydor', {es: ['Tacos dorados', 'Tres flautas con lechuga, crema y queso']}],
      ['Shrimp ceviche tostada', '', 6, '@tycev', {es: ['Tostada de ceviche de camarón', '']}]]],
    ['Tacos', [
      ['Tacos', '', [['Asada, pastor, carnitas, barbacoa or tripa', 3.75], ['Birria', 4]], '@tytaco', {es: ['Tacos', 'Asada, pastor, carnitas, barbacoa, tripa o birria']}],
      ['Mini tacos', 'Five, asada or pastor', 10, '@tymini', {es: ['Mini tacos', 'Cinco, de asada o pastor']}],
      ['More tacos', 'Chicharrón, egg, chicken or chorizo. Ask for the price', '', '@tymore', {es: ['Más tacos', 'Chicharrón, huevo, pollo o chorizo. Pregunta el precio']}]]],
    ['Plates', [
      ['Entomatadas', 'Three, with chicken, ground beef or cheese, avocado and cream', 13, '@tyent', {es: ['Entomatadas', 'Tres, de pollo, carne molida o queso, con aguacate y crema']}],
      ['Quesabirrias', 'Three, with beans, rice and consomé', 15, '@tyqb', {es: ['Quesabirrias', 'Tres, con frijoles, arroz y consomé']}],
      ['Chilaquiles', 'With asada or chicken, cream and cheese', 13, '@tychi', {es: ['Chilaquiles', 'Con asada o pollo, crema y queso']}],
      ['Torta', 'Milanesa or grilled pork', 12, '@tytor', {es: ['Torta', 'Milanesa o puerco asado']}]]],
    ['Drinks', [
      ['Agua fresca', 'Pineapple, horchata or hibiscus', 5, '@tyagua', {es: ['Agua fresca', 'Piña, horchata o jamaica']}],
      ['Coffee', '', 2, '@tycaf', {es: ['Café', '']}],
      ['Cold drinks', '', [['Mexican Coke', 4], ['Jarritos', 3], ['Canned Coke', 2], ['Water', 1.5]], '@tycoke', {es: ['Bebidas frías', 'Coca mexicana, Jarritos, Coca de lata o agua']}]]]]
};
export const layout = {
  pal: ['#ffb99a', N, G, '#ffffff', D, K, Y, N], font: 'Chicle|Encode Sans',
  head: 'sign', band: 'run', menu: 'boats', about: 'collage', visit: 'postcard', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Tamales y Antojitos', 'Veracruz'], shots: [['@tytam', 'A tamal opened on its banana leaf']], pics: [['@tyver', 'A lighthouse on the shore at Veracruz'], ['@tyleaf', 'A banana leaf up close'], ['@tyarc', 'An orange building with arches in Veracruz']],
  feature: 'unwrap', title: ['Unwrap one', 'Desenvuelve uno'], lead: ['Pull the string, then open the leaf.', 'Jala el hilo y abre la hoja.'], link: ['Unwrap a tamal', 'Desenvuelve un tamal']
};
export const drawing = {
  scene: `<svg class="port" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="330" cy="250" r="120" fill="#ff7d55"/><path d="M0 250h1440v170H0z" fill="#1d9aa6"/><path d="M0 300q90-18 180 0t180 0 180 0 180 0 180 0 180 0 180 0 180 0v120H0z" fill="#15808c"/><g transform="translate(640 76)"><path d="M-26 190L-16 34h52l10 156z" fill="${K}"/><path d="M-20 100h60l3 34h-66zM-15 44h50l1 24h-53z" fill="${R}"/><path d="M-20 14h60v22h-60z" fill="${N}"/><path d="M-10-14h40v28h-40z" fill="${Y}"/><path d="M-16-14L10-38 36-14z" fill="${R}"/><path class="ray" d="M30-8L420-70V60z" fill="#fff6c9" opacity=".5"/></g><path d="M560 270q90-22 200 0v20H560z" fill="#e0b07a"/>${palm(60, 392, 1.250)}${palm(190, 406, .95)}${palm(1390, 398, 1.200)}<path d="M0 384q200-34 420 0t520 0 500-6v42H0z" fill="${D}"/></svg>`,
  art: `<div class="vol" aria-hidden="true"><i></i><i></i><i></i><i></i></div><b class="pole" aria-hidden="true"></b>`,
  edge: ['up', 240, 76, `<path d="M0 0h240v76H0z" fill="${K}"/>${[0, 1, 2, 3].map(i => `<g transform="translate(${30 + i * 60} 38)"><path d="M0-32L26 0 0 32-26 0z" fill="${[R, G, '#1d9aa6', '#e07a1c'][i]}"/><path d="M0-18L14 0 0 18-14 0z" fill="${Y}"/><circle r="5" fill="${N}"/></g>`).join('')}${[0, 60, 120, 180, 240].map(x => `<path d="M${x} 24l9 14-9 14-9-14z" fill="${N}"/>`).join('')}<path d="M0 0h240v5H0zM0 71h240v5H0z" fill="${R}"/>`]
};
