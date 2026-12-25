// El Pinolero: a lake scene in the style of Nicaragua's Solentiname painters, every leaf dabbed on by hand.
const r = s => { const v = Math.sin(s * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const tree = (id, dark, greens, fruit) => `<symbol id="${id}" viewBox="-70 -170 140 176" overflow="visible"><path d="M-7 4q6-44-4-80h20q-8 38 2 80z" fill="#6b3d22"/><ellipse cy="-106" rx="60" ry="55" fill="${dark}"/>${Array.from({length: 44}, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + .5) / 44) * 57; return `<path d="M${(Math.cos(a) * q - 9).toFixed(0)} ${(-106 + Math.sin(a) * q * .92).toFixed(0)}q9-10 19 0-10 9-19 0z" fill="${greens[i % greens.length]}"/>`; }).join('')}${fruit ? Array.from({length: 9}, (_, i) => `<circle cx="${(Math.cos(i * 2.1) * (18 + i * 3.6)).toFixed(0)}" cy="${(-106 + Math.sin(i * 2.1) * (16 + i * 3.4)).toFixed(0)}" r="5" fill="${fruit}"/>`).join('') : ''}</symbol>`;
const put = (id, x, y, w) => `<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${w * 1.257}"/>`;
const egret = (x, y, s) => `<path d="M0 0q16-20 34-5 18-15 34 5-18-6-34 9Q18-6 0 0z" fill="#fff" transform="translate(${x} ${y}) scale(${s})"/>`;
const boat = (x, y, s, hull, shirt, hat) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bob"><path d="M52-4v-30q0-14 16-14t16 14v30z" fill="${shirt}"/><circle cx="68" cy="-58" r="11" fill="#8a5430"/><path d="M50-62q18-24 36 0z" fill="${hat}"/><path d="M92-40L58 26" stroke="#6b3d22" stroke-width="5" stroke-linecap="round"/><path d="M0-6q66 22 136 0-14 30-40 30H40Q12 24 0-6z" fill="${hull}"/><path d="M8 2q60 18 120 0" stroke="#fff6e0" stroke-width="3" fill="none"/></g></g>`;
const hut = (x, y, s, wall, door) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-46h74V0z" fill="${wall}"/><path d="M-10-42L18-76h42l24 34z" fill="#c8482c"/><path d="M-2-52h78M6-62h62" stroke="#8f2c17" stroke-width="3"/><path d="M28 0v-28h18V0z" fill="${door}"/></g>`;
const fish = (x, y, c, d) => `<g transform="translate(${x} ${y})"><path d="M0 0q26-24 58-4l18-14q-4 16 0 36L58 6Q26 24 0 0z" fill="${c}"/><circle cx="15" cy="-3" r="3.500" fill="#14303a"/><path d="M28-9q6 9 0 19M40-9q6 9 0 18" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;

export const site = {
  slug: 'el-pinolero', name: 'El Pinolero', cuisine: 'Nicaraguan, Mexican', type: 'Food truck', area: 'South Austin',
  tag: 'Gallo pinto, asados and cacao on Brodie Lane.',
  about: 'Pinolero is what Nicaraguans call themselves, after pinol, a drink made from toasted corn. Our truck serves ranch-style eggs with gallo pinto and queso fresco, asados with fried cheese and coleslaw, and beef soup with a homemade tortilla. We’ve got Mexican plates too.',
  es: {tag: 'Gallo pinto, asados y cacao en Brodie Lane.', about: 'Pinolero es como nos decimos los nicaragüenses, por el pinol, la bebida de maíz tostado. En nuestra troca servimos huevos rancheros con gallo pinto y queso fresco, asados con queso frito y ensalada de repollo, y sopa de res con tortilla hecha a mano. También hay platos mexicanos.'},
  address: [['', '6903 Brodie Ln, Austin, TX 78745']],
  phone: [['', '(737) 389-7141']],
  order: ['https://www.doordash.com/en/store/el-pinolero-austin-32099659/', 'Order on DoorDash', 'Pedir en DoorDash'],
  hours: ['Wed–Mon: 8 AM – 7 PM', 'Tue: 9 AM – 7 PM'],
  menu: [
    ['Breakfast', [
      ['Desayuno ranchero', 'Ranch-style eggs with gallo pinto, queso fresco, cream and a side', 12.12, '@piranch', {es: ['Desayuno ranchero', 'Huevos rancheros con gallo pinto, queso fresco, crema y un acompañante']}],
      ['Desayuno chontaleño', 'Fried eggs, avocado, sausage, gallo pinto and a side', 15.15, '@pichon', {es: ['Desayuno chontaleño', 'Huevos fritos, aguacate, salchicha, gallo pinto y un acompañante']}],
      ['Migas', 'Eggs with jalapeños, onions, tomatoes and cheese, plus fries, gallo pinto and tortillas', 13.13, '@pimig', {es: ['Migas', 'Huevos con jalapeño, cebolla, tomate y queso, con papas, gallo pinto y tortillas']}],
      ['ChoriMigas', '', 13.13, '@pichor', {es: ['ChoriMigas', '']}],
      ['Chilaquiles', '', 13, '@pichil', {es: ['Chilaquiles', '']}],
      ['Breakfast taco', 'Pick any two items. Extras are 50 cents each', 3.5, '@pibt', {es: ['Taco de desayuno', 'Escoge dos ingredientes. Cada extra cuesta 50 centavos']}]]],
    ['Plates', [
      ['Asados', 'Grilled beef, chicken or pork with rice and beans, fried cheese, coleslaw, pico de gallo and a side', 16.16, '@piasa', {es: ['Asados', 'Res, pollo o cerdo asado con arroz y frijoles, queso frito, ensalada, pico de gallo y un acompañante']}],
      ['Repochetas', 'Mashed beans with coleslaw, pico de gallo, fresh cheese, cream and tomato sauce', 10.1, '@pirep', {es: ['Repochetas', 'Frijoles molidos con ensalada, pico de gallo, queso fresco, crema y salsa de tomate']}],
      ['Beef enchiladas', 'Topped with coleslaw, pico de gallo, cream and tomato sauce', 12.12, '@pienc', {es: ['Enchiladas de res', 'Con ensalada, pico de gallo, crema y salsa de tomate']}],
      ['Chuleta ranchera', '', 16.16, '@pichu', {es: ['Chuleta ranchera', '']}],
      ['Beef tacos', '', 12.12, '@pitaco', {es: ['Tacos de res', '']}],
      ['Mini tacos plate', '', 15, '@pimini', {es: ['Plato de mini tacos', '']}],
      ['Gordita plate', '', 14, '@pigord', {es: ['Plato de gordita', '']}],
      ['Quesadilla plate', '', 14, '@piquesa', {es: ['Plato de quesadilla', '']}],
      ['Burritos', '', [['Nica', 12.12], ['Walti', 10.1], ['Anni', 8.08]], '@piburr', {es: ['Burritos', '']}]]],
    ['Soups', [
      ['Beef soup', 'With rice, lemon and a homemade tortilla', 13.13, '@pisoup', {es: ['Sopa de res', 'Con arroz, limón y tortilla hecha a mano']}],
      ['Caldo de pollo', 'Chicken soup', 14, '@picaldo', {es: ['Caldo de pollo', '']}],
      ['Menudo', 'Weekends only', 14, '@pimenudo', {es: ['Menudo', 'Solo fines de semana']}]]],
    ['Sides, sweets and drinks', [
      ['Gallo pinto', 'Rice and beans, mixed', 3.03, '@pigallo', {es: ['Gallo pinto', 'Arroz y frijoles revueltos']}],
      ['Fried plantains', '', 3.03, '@piplan', {es: ['Plátano frito', '']}],
      ['More sides', '', [['Fried cheese, fries or salad', 3.03], ['Refried beans', 2.02]], '@piside', {es: ['Más acompañantes', 'Queso frito, papas, ensalada o frijoles refritos']}],
      ['Homemade tortillas', '', 3, '@pitort', {es: ['Tortillas hechas a mano', '']}],
      ['Manuelitas', 'Rolled Nicaraguan crepes with cheese, sugar and cinnamon', 3.03, '@pimanu', {es: ['Manuelitas', 'Crepas nicas enrolladas con queso, azúcar y canela']}],
      ['Cacao', '', 4.04, '@picacao', {es: ['Cacao', '']}],
      ['Horchata', '', 4.04, '@pihor', {es: ['Horchata', '']}],
      ['Cold drinks', '', [['Lemonade', 4.62], ['Coke, glass bottle', 4.5], ['Topo Chico', 3]], '@pidrink', {es: ['Bebidas frías', 'Limonada, Coca en vidrio o Topo Chico']}]]]]
};
export const layout = {
  pal: ['#ffd9b0', '#14303a', '#b3271a', '#ffffff', '#1c5a35', '#fff6e0', '#ffcc3f', '#14303a'], font: 'Kavoon|Ubuntu',
  head: 'mid', band: 'none', menu: 'rails', about: 'collage', visit: 'postcard', form: 'cater', foot: 'name', flow: ['menu', 'about', 'try', 'visit'], cart: 'drawer',
  shots: [['@piranch', 'Ranch-style eggs']], pics: [['@pivol', 'A volcano rising over green fields'], ['@pigran', 'The yellow and white cathedral in Granada, Nicaragua'], ['@pilake', 'A small boat on a lake at dusk']],
  feature: 'coloring', title: ['Color the lake', 'Pinta el lago'], lead: ['Pick a color, then tap the picture. Save it when it’s done.', 'Escoge un color y toca el dibujo. Guárdalo al terminar.'], link: ['Color the lake', 'Pinta el lago']
};
export const drawing = {
  scene: `<svg class="lake" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffbfa0"/><stop offset=".6" stop-color="#ffe9b4"/></linearGradient><pattern id="ripple" width="86" height="30" patternUnits="userSpaceOnUse"><path d="M4 10q10-9 20 0t20 0M46 24q10-9 20 0t20 0" fill="none" stroke="#d8f6f2" stroke-width="3" stroke-linecap="round"/><path d="M50 9q8-7 16 0M8 25q8-7 16 0" fill="none" stroke="#0a6d86" stroke-width="3" stroke-linecap="round"/></pattern>${tree('ta', '#1c5a35', ['#2f8a4b', '#56b35c', '#1f7a43', '#8fcf5f'])}${tree('tb', '#0f4d46', ['#1d7d6a', '#2fa58a', '#146153', '#7cc9a0'], '#ff7a45')}${tree('tc', '#4a6b1c', ['#79a42a', '#a9c93f', '#5c8420', '#d7de62'], '#e23a2c')}</defs><path d="M0 0h1440v860H0z" fill="url(#dawn)"/><circle cx="1010" cy="210" r="92" fill="#ff7a4d"/><circle cx="1010" cy="210" r="72" fill="#ff9a5c"/>
<path d="M430 520L690 226q26-22 54 0L1010 520z" fill="#4a7fa6"/><path d="M690 226q26-22 54 0l56 62q-26 30-48 6-18 34-46 4-22 26-50-10-18 26-32 0z" fill="#b9d3e2"/><path d="M560 480l90-110M640 500l60-130M770 500l-20-140M860 500l-70-120" stroke="#365f84" stroke-width="7" stroke-linecap="round"/><path d="M930 520l170-186q18-14 38 0L1330 520z" fill="#5f8f6b"/><path d="M1020 500l66-90M1110 500V390M1220 500l-60-90" stroke="#406b4c" stroke-width="7" stroke-linecap="round"/><g fill="#fffaf0"><path d="M596 330q0-26 28-26 12-24 40-14 28-16 46 8 34-4 34 24 26 12 10 28H602q-24-6-6-20z"/><path d="M120 92q0-24 26-24 14-24 42-12 30-14 46 12 30 0 30 24 18 14 4 26H128q-22-10-8-26z"/></g>
<path d="M0 500h1440v360H0z" fill="#2aa3b0"/><path d="M0 500h1440v360H0z" fill="url(#ripple)"/>${egret(470, 150, .9)}${egret(560, 116, .62)}${egret(420, 214, .5)}${egret(1240, 120, .8)}
<ellipse cx="300" cy="560" rx="210" ry="26" fill="#3f8a3c"/>${put('ta', 110, 452, 86)}${put('tc', 176, 436, 98)}${put('tb', 380, 450, 84)}${hut(270, 566, .9, '#fff6e0', '#1f6fb0')}<ellipse cx="1130" cy="566" rx="190" ry="24" fill="#3f8a3c"/>${put('tb', 970, 456, 88)}${put('ta', 1210, 448, 96)}${hut(1080, 572, .84, '#ffd7e0', '#1c7a3e')}
${boat(520, 640, 1.050, '#b3271a', '#ffcc3f', '#fff0c4')}${boat(820, 602, .72, '#1f4fa0', '#ff8a5c', '#ffe9b4')}${boat(900, 716, 1.250, '#ffb52e', '#7a4fc0', '#fff0c4')}
<path d="M0 760q170-44 330-8t360 8 380-14 370 6v112H0z" fill="#1c5a35"/>${[[-40, 610, 170, 'ta'], [70, 646, 140, 'tc'], [170, 676, 118, 'tb'], [262, 696, 100, 'ta'], [1290, 604, 176, 'tb'], [1200, 650, 140, 'ta'], [1106, 684, 112, 'tc'], [1016, 706, 92, 'ta']].map(([x, y, w, id]) => put(id, x, y, w)).join('')}${Array.from({length: 46}, (_, i) => { const x = r(i) * 1440, y = 800 + r(i + 60) * 54; return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path d="M0 20V2" stroke="#7cc95a" stroke-width="4"/><circle r="8" fill="${['#ff5a44', '#ffcc3f', '#ff9ec2', '#fff6e0'][i % 4]}"/><circle r="3" fill="#14303a"/></g>`; }).join('')}</svg>`,
  art: `<svg class="bird" viewBox="0 0 220 420" aria-hidden="true"><path d="M97 190q-4 90-8 156M113 190q4 96 4 176" stroke="#1d8a86" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="88" cy="352" rx="11" ry="25" fill="#18b5c4"/><path d="M78 358q10 30 21 0z" fill="#101418"/><ellipse cx="118" cy="374" rx="11" ry="25" fill="#18b5c4"/><path d="M108 380q10 30 21 0z" fill="#101418"/><path d="M84 110q36 14 40 98l-30 10q-26-52-10-108z" fill="#1d8a86"/><path d="M60 84q-16 72 28 122 44-14 46-72-6-50-38-66z" fill="#d08a42"/><path d="M96 84q48 26 38 112-32-10-44-52-6-36 6-60z" fill="#2e8f5b"/><path d="M106 102q26 26 20 84" stroke="#18b5c4" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M46 62q6-40 44-40 38 4 38 38-6 30-42 32-38 0-40-30z" fill="#3f9a63"/><path d="M64 42q30-18 60 10l-9 12q-20-16-46-8z" fill="#37d3df"/><path d="M52 62q34-12 72 8-30 20-72-8z" fill="#101418"/><circle cx="78" cy="61" r="7" fill="#e2502f"/><circle cx="78" cy="61" r="3.500" fill="#101418"/><path d="M50 56L2 69l48 10z" fill="#101418"/><path d="M84 200v20M102 200v20" stroke="#54402e" stroke-width="5" stroke-linecap="round"/></svg>`,
  // A shoal of painted fish
  edge: ['up', 380, 78, `<path d="M0 0h380v78H0z" fill="#0e6f86"/><path d="M0 0h380v7H0zM0 71h380v7H0z" fill="#ffcc3f"/>${fish(16, 40, '#ff7a4d', '#fff6e0')}${fish(112, 40, '#ffcc3f', '#b3271a')}${fish(208, 40, '#ff9ec2', '#b3271a')}${fish(302, 40, '#8fdc7a', '#1c5a35')}`]
};
