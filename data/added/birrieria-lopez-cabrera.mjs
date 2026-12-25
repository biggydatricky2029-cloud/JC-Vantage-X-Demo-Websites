// Birrieria Lopez Cabrera: a lucha libre fight poster, with the quesabirrias wearing the title belt.
const R = '#d9152a', Y = '#ffd21f', B = '#2439c9', N = '#1a0f33', K = '#fff6df';
const star = (x, y, s, c) => `<path d="M0-20L5-6 20-6 8 3 12 18 0 9-12 18-8 3-20-6-5-6z" fill="${c}" transform="translate(${x} ${y}) scale(${s})"/>`;
const mask = (x, y, s, a, b, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-130C88-130 112-60 104 20 98 92 60 140 0 144-60 140-98 92-104 20-112-60-88-130 0-130z" fill="${a}"/><path d="M0-130L22-60 0-24-22-60z" fill="${b}"/><path d="M-96-20Q-70-66-14-34-10 6-44 18-86 18-96-20zM96-20Q70-66 14-34 10 6 44 18 86 18 96-20z" fill="${b}"/><path d="M-82-16Q-62-44-26-26-26-2-48 4-74 2-82-16zM82-16Q62-44 26-26 26-2 48 4 74 2 82-16z" fill="${N}"/><circle cx="-50" cy="-14" r="8" fill="#fff"/><circle cx="50" cy="-14" r="8" fill="#fff"/><path d="M-46 74Q0 44 46 74 34 112 0 112-34 112-46 74z" fill="${b}"/><path d="M-32 80Q0 62 32 80 22 100 0 100-22 100-32 80z" fill="#7a1a10"/><path d="M-22 78h44v8h-44z" fill="#fff"/><path d="M-14 24h28l8 26h-44z" fill="${c}"/>${star(0, -92, .9, c)}</g>`;

export const site = {
  slug: 'birrieria-lopez-cabrera', name: 'Birrieria Lopez Cabrera', cuisine: 'Mexican, birria', type: 'Food truck', area: 'East Ben White',
  tag: 'Quesabirrias, tortas and a burrito called King Kong.',
  about: 'Birria from eight in the morning. We put it in quesabirrias with consomé, in tortas, flautas and chilaquiles, and inside a pizza. There’s a burrito named King Kong, and you can take birria home by the pound. Look for the truck in the Shell lot on East Ben White.',
  es: {tag: 'Quesabirrias, tortas y un burrito llamado King Kong.', about: 'Birria desde las ocho de la mañana. La servimos en quesabirrias con consomé, en tortas, flautas y chilaquiles, y hasta dentro de una pizza. Hay un burrito que se llama King Kong, y también vendemos birria por libra. Busca la troca en el estacionamiento de la Shell en East Ben White.'},
  address: [['', '2250 E Ben White Blvd, Austin, TX 78741']],
  phone: [['', '(737) 292-7435']],
  order: ['https://www.doordash.com/store/birrieria-lopez-cabrera-austin-23093945/', 'Order on DoorDash', 'Pedir en DoorDash'],
  social: 'https://www.instagram.com/birrieria_lopez_cabrera/',
  hours: ['Mon–Thu: 8 AM – 9:30 PM', 'Fri–Sat: 8 AM – 10:30 PM', 'Sun: 10 AM – 5 PM'],
  menu: [
    ['Birria', [
      ['Quesabirrias', 'Three with consomé, or just one', [['Three', 17.5], ['One', 5.25]], '@blqb', {es: ['Quesabirrias', 'Tres con consomé, o una sola']}],
      ['Quesabirrias and ramen', 'Two quesabirrias and a small birria ramen', 13.99, '@blram', {es: ['Quesabirrias y ramen', 'Dos quesabirrias y un ramen chico']}],
      ['Burrito King Kong', '', 23.99, '@blkong', {es: ['Burrito King Kong', '']}],
      ['Birria pizza', '', [['Medium', 26], ['Large, stuffed', 36.99]], '@blpiz', {es: ['Pizza de birria', 'Mediana, o grande y rellena']}],
      ['Birria torta', 'With consomé', 13, '@bltb', {es: ['Torta de birria', 'Con consomé']}],
      ['Birria chilaquiles', '', 15.95, '@blchi', {es: ['Chilaquiles de birria', '']}],
      ['Birria flauta', '', 14, '@blfl', {es: ['Flauta de birria', '']}],
      ['Birria by the pound', '', 30, '@bllb', {es: ['Birria por libra', '']}]]],
    ['Tacos and tortas', [
      ['Taco', '', 4.25, '@bltaco', {es: ['Taco', '']}],
      ['Turf and surf', 'Three tacos with cheese, meat, shrimp and lime', 17.25, '@blsurf', {es: ['Mar y tierra', 'Tres tacos con queso, carne, camarón y limón']}],
      ['Breakfast taco', 'Egg with potato, chorizo, ham, bacon or sausage, or beans and cheese', 3, '@blbt', {es: ['Taco de desayuno', 'Huevo con papa, chorizo, jamón, tocino o salchicha, o frijoles con queso']}],
      ['Gorditas', '', 11.5, '@blgor', {es: ['Gorditas', '']}],
      ['Torta', '', [['Classic', 12.25], ['Cubana or Hawaiian', 13]], '@bltor', {es: ['Torta', 'Clásica, cubana o hawaiana']}]]],
    ['Drinks', [
      ['Agua fresca', 'Horchata or jamaica', 7.5, '@blagua', {es: ['Agua fresca', 'Horchata o jamaica']}],
      ['Fresh fruit drink', 'Watermelon or pineapple', 7.5, '@blsan', {es: ['Agua de fruta', 'Sandía o piña']}],
      ['Sodas', '', [['Mexican Coke', 4.5], ['Pineapple Jarritos', 3.5]], '@bljar', {es: ['Refrescos', 'Coca mexicana o Jarritos de piña']}]]]]
};
export const layout = {
  pal: [B, K, R, '#ffffff', Y, N, R, '#ffffff'], font: 'Passion One|Cabin Condensed', weight: 900,
  head: 'bar', band: 'duo', menu: 'tickets', sections: true, about: 'statement', visit: 'split', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Birrieria', 'Lopez Cabrera'], shots: [['@blqb', 'Tacos stuffed with beef and topped with cream']], pics: [['@bllb', 'Birria simmering in red broth']],
  feature: 'bracket', title: ['Who takes the belt?', '¿Quién se lleva el cinturón?'], lead: ['Eight dishes, three rounds. You’re the referee.', 'Ocho platillos, tres rondas. Tú eres el réferi.'], link: ['The fight', 'La pelea']
};
export const drawing = {
  scene: `<svg class="ring" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="6" fill="#1a2aa3"/></pattern><radialGradient id="spot"><stop offset="0" stop-color="#4a63ff"/><stop offset="1" stop-color="${B}" stop-opacity="0"/></radialGradient></defs><path d="M0 0h1440v860H0z" fill="url(#dots)"/><ellipse cx="1060" cy="380" rx="560" ry="460" fill="url(#spot)"/>${mask(800, 170, .62, '#0f9d58', Y, R)}${mask(1330, 170, .62, R, K, Y)}<path d="M0 764h1440v96H0z" fill="${K}"/><path d="M0 764h1440v14H0z" fill="#c9bd9c"/>${[[640, R], [690, K], [740, Y]].map(([y, c]) => `<path d="M-10 ${y}Q720 ${y + 22} 1450 ${y}" stroke="${c}" stroke-width="13" fill="none"/>`).join('')}<path d="M36 580h50v230H36zM1354 580h50v230h-50z" fill="${R}"/><path d="M28 566h66v26H28zM1346 566h66v26h-66z" fill="${Y}"/></svg>`,
  art: `<svg class="belt" viewBox="0 0 640 520" aria-hidden="true"><path d="M0 214q110-26 200-28v148q-90-2-200-28zM640 214q-110-26-200-28v148q90-2 200-28z" fill="${N}"/><path d="M12 226q90-22 176-24M12 294q90 22 176 24M628 226q-90-22-176-24M628 294q-90 22-176 24" stroke="${Y}" stroke-width="4" stroke-dasharray="11 7" fill="none"/><g fill="#e2a80f"><circle cx="92" cy="260" r="38"/><circle cx="548" cy="260" r="38"/></g>${star(92, 262, 1.350, K)}${star(548, 262, 1.350, K)}<path fill-rule="evenodd" d="M320 8l46 34 56-14 18 54 58 12-4 58 48 32-28 50 28 52-48 32 4 56-58 14-18 54-56-14-46 34-46-34-56 14-18-54-58-14 4-56-48-32 28-52-28-50 48-32-4-58 58-12 18-54 56 14zM320 112a148 148 0 1 0 0 296 148 148 0 1 0 0-296z" fill="url(#gold)"/><defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".4" stop-color="#f0b51e"/><stop offset=".6" stop-color="#b87a08"/><stop offset="1" stop-color="#ffe27a"/></linearGradient><path id="arcA" d="M150 260a170 170 0 0 1 340 0"/><path id="arcB" d="M134 260a186 186 0 0 0 372 0"/></defs><circle cx="320" cy="260" r="150" fill="none" stroke="${N}" stroke-width="7"/><text fill="${N}" style="font:900 41px var(--head);letter-spacing:5px"><textPath href="#arcA" startOffset="50%" text-anchor="middle">CAMPEÓN</textPath></text><text fill="${N}" style="font:900 34px var(--head);letter-spacing:4px"><textPath href="#arcB" startOffset="50%" text-anchor="middle">DE LA BIRRIA</textPath></text></svg>`,
  edge: ['up', 160, 58, `<path d="M0 0h160v58H0z" fill="${R}"/>${star(40, 31, 1.200, Y)}${star(120, 31, 1.200, K)}<path d="M0 0h160v6H0z" fill="${N}"/>`]
};
