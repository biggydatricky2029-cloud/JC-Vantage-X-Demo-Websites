// EloFrut 2: vintage fruit crate labels, and a watermelon for a page.
const R = '#ff4a5f', G = '#0c5c2e', L = '#8fd14f', K = '#fff6d8', Y = '#ffd23f', N = '#2b0710';
const seed = (x, y, a) => `<path d="M0-13C10-4 9 11 0 13-9 11-10-4 0-13z" fill="${N}" transform="translate(${x} ${y}) rotate(${a})"/>`;
const citrus = (x, y, q, rind, flesh) => `<g transform="translate(${x} ${y})"><circle r="${q}" fill="${rind}"/><circle r="${q * .88}" fill="${K}"/>${Array.from({length: 9}, (_, i) => `<path d="M0 0L${(q * .78 * Math.sin(-.29)).toFixed(1)} ${(-q * .78 * Math.cos(.29)).toFixed(1)}A${q * .8} ${q * .8} 0 0 1 ${(q * .78 * Math.sin(.29)).toFixed(1)} ${(-q * .78 * Math.cos(.29)).toFixed(1)}z" fill="${flesh}" transform="rotate(${i * 40}) translate(0 -4)"/>`).join('')}</g>`;
const corn = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-44 0q-4-120 44-190 48 70 44 190-44 40-88 0z" fill="#f3b61f"/>${Array.from({length: 9}, (_, k) => Array.from({length: 5}, (_, i) => { const w = 34 * Math.sin((k + 2) / 11 * Math.PI * .8 + .25); return `<rect x="${(-w + i * w * .42).toFixed(0)}" y="${-162 + k * 18}" width="${(w * .36).toFixed(0)}" height="14" rx="5" fill="#ffe07a"/>`; }).join('')).join('')}<path d="M0 40C-70 20-74-60-52-110-22-70-8-20 0 40z" fill="${L}"/><path d="M0 40C70 20 74-60 52-110 22-70 8-20 0 40z" fill="#5faf3a"/></g>`;

export const site = {
  slug: 'elofrut-2', name: 'EloFrut 2', cuisine: 'Fruit cups, licuados, elotes', type: 'Juice bar', area: 'Cameron Road',
  tag: 'Licuados, mangonadas and elotes in front of the Spinzone.',
  about: 'Cut fruit, fresh juice and corn in a cup, every day from 10 to 9. A licuado is 24 ounces and a fruit drink is 32. The bionico is sliced fruit with granola and our special sauce. We’re on Cameron Road, in front of the Spinzone.',
  es: {tag: 'Licuados, mangonadas y elotes frente al Spinzone.', about: 'Fruta picada, jugos naturales y elote en vaso, todos los días de 10 a 9. El licuado es de 24 onzas y la bebida de fruta de 32. El bionico lleva fruta, granola y nuestra salsa especial. Estamos en Cameron Road, frente al Spinzone.'},
  address: [['', '6303 Cameron Rd, Austin, TX 78723']],
  phone: [['', '(512) 831-8274']],
  order: ['https://www.doordash.com/store/elofrut-2-austin-24078150/', 'Order on DoorDash', 'Pedir en DoorDash'],
  social: 'https://www.facebook.com/people/Elofrut-2-Tx-Cameron/100076336538648/',
  hours: ['Daily: 10 AM – 9 PM'],
  menu: [
    ['Fruit', [
      ['Fruit cocktail', 'Watermelon, mango, cantaloupe and strawberry in a cup', 8, '@efcup', {es: ['Fruta en vaso', 'Sandía, mango, melón y fresa']}],
      ['Bionico', 'Sliced fruit, granola and a special sauce', 8.5, '@efbio', {es: ['Bionico', 'Fruta picada, granola y salsa especial']}],
      ['Fruit with yogurt', '', 8.5, '@efyog', {es: ['Fruta con yogur', '']}],
      ['Fruit box', 'Pick three, like watermelon, jicama and papaya', 8, '@efbox', {es: ['Caja de fruta', 'Escoge tres, como sandía, jícama y papaya']}],
      ['Strawberries and cream', '', 9.5, '@efstr', {es: ['Fresas con crema', '']}]]],
    ['Juice and licuados', [
      ['Natural juice', '', 8, '@efjug', {es: ['Jugo natural', '']}],
      ['Licuado', 'A 24-ounce smoothie', 8, '@eflic', {es: ['Licuado', 'De 24 onzas']}],
      ['Fruit drink', '32 ounces', 6.5, '@efdrk', {es: ['Bebida de fruta', 'De 32 onzas']}]]],
    ['Ice and spice', [
      ['Mangonada', 'Mango with chamoy and chile powder', 8, '@efmang', {es: ['Mangonada', 'Mango con chamoy y chile en polvo']}],
      ['Chamoyada', '', 5.5, '@efcham', {es: ['Chamoyada', '']}],
      ['Shaved ice', '', 6, '@efshav', {es: ['Raspado', '']}],
      ['Slushie', '', 8, '@efslu', {es: ['Slushie', '']}],
      ['Little Devil', '', 5.5, '@efdev', {es: ['Diablito', '']}],
      ['Rusa', '', 8, '@efrusa', {es: ['Rusa', '']}],
      ['Virgin michelada', '', 8, '@efmich', {es: ['Michelada sin alcohol', '']}]]],
    ['Corn and snacks', [
      ['Corn in a cup', '', 7, '@efvaso', {es: ['Elote en vaso', '']}],
      ['Whole corn special', '', 6, '@efelote', {es: ['Elote entero especial', '']}],
      ['Special Cheetos', '', 8, '@efcheet', {es: ['Cheetos preparados', '']}],
      ['Chicharrón preparado', '', 8, '@efrind', {es: ['Chicharrón preparado', '']}],
      ['Pork rinds', '', 8, '@efchich', {es: ['Chicharrones', '']}]]]]
};
export const layout = {
  pal: [R, N, G, '#ffffff', K, N, Y, N], font: 'Ranchers|Red Hat Text',
  head: 'chips', band: 'run', menu: 'labels', about: 'statement', visit: 'board', form: 'basic', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@efcup', 'Chopped melon, mango and berries']], card: '@efcup', pics: [['@efmkt', 'A market stall piled with fruit']],
  feature: 'slice', title: ['Slice a 24-ounce licuado', 'Corta un licuado de 24 onzas'], lead: ['Swipe through the fruit until the cup’s full.', 'Pasa el dedo por la fruta hasta llenar el vaso.'], link: ['Slice fruit', 'Corta fruta']
};
export const drawing = {
  art: `<svg class="crate" viewBox="0 0 1200 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({length: 24}, (_, i) => `<path d="M600 350L${(600 + Math.cos(i * Math.PI / 12) * 1000).toFixed(0)} ${(350 + Math.sin(i * Math.PI / 12) * 1000).toFixed(0)} ${(600 + Math.cos((i + .5) * Math.PI / 12) * 1000).toFixed(0)} ${(350 + Math.sin((i + .5) * Math.PI / 12) * 1000).toFixed(0)}z" fill="#ffe98f"/>`).join('')}<path d="M0 520q220-90 470-30t420-14 310 10v174H0z" fill="${L}"/><path d="M0 576q300-70 620-16t580-14v114H0z" fill="${G}"/>${corn(150, 560, 1.32, -13)}${corn(250, 590, 1.080, 12)}${corn(1062, 562, 1.300, 13)}${corn(958, 592, 1.060, -10)}${citrus(392, 566, 74, '#ff9d1f', '#ffb347')}${citrus(820, 572, 68, '#e4433a', '#ff7a5c')}${citrus(64, 610, 56, '#7ab832', '#b8dd6a')}${citrus(1146, 608, 58, '#ff9d1f', '#ffc65c')}</svg><svg class="slab" viewBox="0 0 560 330" aria-hidden="true"><path d="M8 20h544q8 0 6 12Q526 322 280 322T2 32Q0 20 8 20z" fill="${G}"/><path d="M26 20h508Q500 296 280 296T26 20z" fill="${K}"/><path d="M40 20h480Q488 280 280 280T40 20z" fill="#ff3d55"/>${[[96, 78, 20], [142, 156, 24], [212, 228, 10], [346, 230, -8], [418, 158, -24], [464, 78, -20]].map(a => seed(...a)).join('')}</svg>`,
  // Watermelon rind
  edge: ['up', 150, 74, `<path d="M0 0h150v74H0z" fill="${G}"/><path d="M0 0h150v12H0z" fill="${K}"/><path d="M0 12h150v8H0z" fill="${L}"/><path d="M18 20q14 14 4 28t6 26h16q-12-12-2-26t-6-28zM70 20q-10 16 2 28t-4 26h20q8-12-2-26t4-28zM118 20q14 14 2 28t8 26h16q-10-14-2-26t-6-28z" fill="${L}"/>`]
};
