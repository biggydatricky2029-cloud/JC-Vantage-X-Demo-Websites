// Los Galanes: "the heartthrobs". Roses, gold script and film posters, like a telenovela.
const R = '#c4123a', G = '#ffd98a', K = '#17090d', P = '#ffe6e1';

export const site = {
  slug: 'los-galanes-birrias-and-tacos', name: 'Los Galanes Birrias & Tacos', cuisine: 'Mexican, birria', type: 'Food truck', area: 'South 1st Street',
  tag: 'Birria, slow-cooked for 7 hours. Try not to fall in love.',
  about: 'Our birria cooks low and slow for 7 hours. It goes into tacos, melts, nachos and burritos, and into a quesabirria with four cheeses. Almost everything comes with a cup of hot consomé, and yes, you’re supposed to dip.',
  es: {tag: 'Birria, siete horas a fuego lento. Cuidado, que enamora.', about: 'Nuestra birria se cocina siete horas a fuego lento. Va en tacos, melts, nachos y burritos, y en una quesabirria de cuatro quesos. Casi todo trae su consomé caliente, y sí, hay que mojar.'},
  address: [['', '1311 S 1st St, Austin, TX 78704']],
  phone: [['', '(512) 574-3441']],
  note: 'Closed Mondays. Call to check how late we’re open tonight.',
  order: ['https://www.doordash.com/store/los-galanes-birrias-&-tacos-austin-26313420/', 'Order on DoorDash', 'Pedir en DoorDash'],
  menu: [
    ['Birria', [
      ['Quesabirria', 'Four cheeses, red onion, cilantro, consomé and avocado sauce', 16.9, '@quesabirria2', {es: ['Quesabirria', 'Cuatro quesos, cebolla morada, cilantro, consomé y salsa de aguacate']}],
      ['Birria Tacos', 'Beef or chicken', [['2 tacos', 14.5], ['3 tacos', 18.5], ['5 tacos', 24.99], ['Family pack of 15', 68.99]], '@lgbtac', {es: ['Tacos de birria', 'De res o pollo']}],
      ['Birria Melt', 'On toasted bread, with consomé', 17.9, '@lgmelt', {es: ['Birria melt', 'En pan tostado, con consomé']}],
      ['Birria Nachos', 'Chips, black beans and birria, with consomé', 16.9, '@lgnac', {es: ['Nachos de birria', 'Totopos, frijoles negros y birria, con consomé']}],
      ['Birria Burrito', 'Mexican rice, black beans and birria, with consomé', 15.5, '@lgbur', {es: ['Burrito de birria', 'Arroz, frijoles negros y birria, con consomé']}]]],
    ['Tacos and Bowls', [
      ['Cheese Crust Taco', 'The shell is four melted cheeses', 5.4, '@lgcrust', {es: ['Taco con costra', 'Costra de cuatro quesos']}],
      ['Taco Keto', 'On a four-cheese tortilla', 5.4, '@lgketo', {es: ['Taco keto', 'En tortilla de cuatro quesos']}],
      ['Mayan Taco Bowl', 'Rice, black beans, your protein and cream', 16.2, '@lgbowl', {es: ['Tazón maya', 'Arroz, frijoles negros, proteína y crema']}],
      ['Street Corn', 'Lime, mayo, cream, cotija, chili powder and avocado sauce', 9.75, '@lgcorn', {es: ['Elote', 'Limón, mayonesa, crema, cotija, chile en polvo y salsa de aguacate']}],
      ['Kid Quesadilla', '', 5, '@smque', {es: ['Quesadilla para niños', '']}]]],
    ['Desserts', [
      ['Chewy Churros', 'Four, with goat milk caramel and brown sugar', 9.75, '@lgchu', {es: ['Churros', 'Cuatro, con cajeta y azúcar morena']}],
      ['Sweet Nachos', '', 9.75, '@lgsn', {es: ['Nachos dulces', '']}]]],
    ['Drinks', [
      ['Mexican Coke', '', 4, '@pidrink', {es: ['Coca mexicana', '']}],
      ['Jarritos', 'Mandarin, pineapple, guava or lime', 4, '@bljar', {es: ['Jarritos', 'Mandarina, piña, guayaba o limón']}],
      ['Topo Chico', '', 4, '@resoda', {es: ['Topo Chico', '']}],
      ['Canned Soda', 'Dr Pepper, Diet Coke or Sprite', 3, '@bvsoda', {es: ['Refresco de lata', 'Dr Pepper, Coca Light o Sprite']}]]]]
};
export const layout = {
  pal: [K, P, '#ff4d6d', '#25040b', P, '#2a0a12', R, '#ffffff'], font: 'Berkshire Swash|Karla',
  head: 'mid', band: 'tilt', menu: 'posters', about: 'statement', visit: 'ticket', form: 'cater', foot: 'row', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Los', 'Galanes', 'Birrias & Tacos'], card: '@lgbtac',
  shots: [['@lgroses', 'A red rose'], ['@quesabirria2', 'Quesabirria with a cup of consomé']], pics: [['@lgrose', 'A red rose in the sun']],
  feature: 'swipe', title: ['Find your type', 'Encuentra tu galán'], lead: ['Swipe right on anything you’d take home.', 'Desliza a la derecha si te lo llevarías a casa.'], link: ['Swipe', 'Desliza']
};
export const drawing = {
  scene: '',
  art: `<svg width="0" height="0" aria-hidden="true"><clipPath id="hrt" clipPathUnits="objectBoundingBox"><path d="M.5 1C.42.9 0 .68 0 .32 0 .1 .15 0 .27 0 .39 0 .47.08 .5.17 .53.08 .61 0 .73 0 .85 0 1 .1 1 .32 1 .68 .58.9 .5 1z"/></clipPath></svg><svg class="arrow" viewBox="0 0 640 260" aria-hidden="true"><path d="M20 226L620 44" stroke="${G}" stroke-width="9" stroke-linecap="round"/><path d="M636 38l-52-6 24 46z" fill="${G}"/><path d="M20 226l-14-40 38-12 14 40zM58 214l-14-40 38-12 14 40z" fill="${R}" stroke="${G}" stroke-width="4"/></svg>`,
  // A velvet curtain with gold fringe
  edge: ['down', 220, 96, `<path d="M0 0h220v34q-40 40-110 40T0 34z" fill="${R}"/><path d="M0 0h220v14H0z" fill="#8a0c28"/>${[24, 60, 96, 124, 160, 196].map((x, i) => `<path d="M${x} 14Q${x + (i < 3 ? 10 : -10)} 40 ${x + (i < 3 ? 30 : -30)} ${i === 0 || i === 5 ? 54 : 68}" stroke="#8a0c28" stroke-width="7" fill="none"/>`).join('')}<path d="M0 34q40 40 110 40t110-40" fill="none" stroke="${G}" stroke-width="6"/>${Array.from({length: 21}, (_, i) => { const x = 5 + i * 10.5, y = 34 + 40 * Math.sin(Math.PI * x / 220) ** .8; return `<path d="M${x} ${y}v17" stroke="${G}" stroke-width="4" stroke-linecap="round"/>`; }).join('')}`]
};
