// Selam: the rings of a mesob, the woven basket table Ethiopian food is served on, and tibeb cloth borders.
const STRAW = '#ecd29a', G = '#1f8a4a', Y = '#ffc629', R = '#d13030', N = '#2a1512', P = '#6a2f8f', K = '#fff8e8';
const at = (q, a) => `${(300 + Math.cos(a) * q).toFixed(1)} ${(300 + Math.sin(a) * q).toFixed(1)}`;
const cell = (r0, r1, i, n, c) => { const a = i / n * Math.PI * 2 - Math.PI / 2, b = (i + 1) / n * Math.PI * 2 - Math.PI / 2; return `<path d="M${at(r0, a)}L${at(r1, a)}A${r1} ${r1} 0 0 1 ${at(r1, b)}L${at(r0, b)}A${r0} ${r0} 0 0 0 ${at(r0, a)}z" fill="${c}"/>`; };
const RINGS = [i => i % 2 ? N : Y, i => i % 6 < 1 ? R : STRAW, i => i % 6 < 2 || i % 6 > 4 ? R : STRAW, i => i % 6 === 3 ? G : R, i => i % 6 < 2 || i % 6 > 4 ? P : G, i => i % 6 < 1 ? P : G, i => i % 2 ? N : Y];
const cross = (x, y, s, c) => `<path d="M0-12L5-5 12 0 5 5 0 12-5 5-12 0-5-5z" fill="${c}" transform="translate(${x} ${y}) scale(${s})"/>`;

export const site = {
  slug: 'selam-mart-and-cafe', name: 'Selam International Mart & Cafe', cuisine: 'Ethiopian', type: 'Cafe and grocery store', area: 'North Lamar',
  tag: 'Injera, tibs and kitfo, with a grocery store attached.',
  about: 'We’re a small Ethiopian cafe with a grocery store attached and just a few tables. Mornings are for ful, ferfer and tegabino from a clay pot. After that it’s tibs, kitfo done raw, medium or well, and a veggie combo with around eight dishes. Stay for a macchiato.',
  address: [['', '10009 N Lamar Blvd, Ste B, Austin, TX 78753']],
  phone: [['', '(512) 215-8184']],
  order: ['https://www.doordash.com/store/selam-int-mart-and-cafe-austin-572489/', 'Order on DoorDash'],
  hours: ['Mon–Fri: 10 AM – 8 PM', 'Sat: 10:30 AM – 9 PM', 'Sun: 11 AM – 9 PM'],
  note: 'Not every dish is ready every day. Call for today’s dishes and prices.',
  menu: [
    ['Lunch and dinner', [
      ['Ultimate veggie combo', 'Around eight vegetarian dishes, like spiced lentils, kale and cabbage', '', '@seveg', {tags: 'v'}],
      ['Beef tibs', 'Tender beef with green pepper, onion, garlic, tomato and rosemary, on injera', '', '@setibs'],
      ['Awaze tibs', 'Beef cubes with tomato, jalapeño, garlic and berbere', '', '@seawaze'],
      ['Kitfo', 'Beef tartare with mitmita, cardamom and spiced butter. Raw, medium or well done', '', '@sekitfo'],
      ['Gored gored', 'Beef cubes with mitmita, cardamom and Ethiopian butter, cooked how you like it', '', '@segored'],
      ['Misir wot', '', '', '@semisir']]],
    ['Breakfast', [
      ['Ful', 'Beans with red onion, green pepper and olive oil, served with bread', '', '@seful'],
      ['Ful special', 'Ful with ricotta and a boiled egg', '', '@sefulsp'],
      ['Tegabino', 'Chickpeas simmered with onion and garlic, in a clay pot', '', '@seteg'],
      ['Injera ferfer', 'Injera with tomato salsa and onion, cooked in Ethiopian butter or olive oil', '', '@seinj'],
      ['Quanta ferfer', 'Dried beef in berbere and spices, mixed with injera', '', '@sequanta'],
      ['Scrambled eggs', '', '', '@sescr']]],
    ['Coffee and tea', [
      ['Coffee latte', 'Ethiopian coffee with milk', '', '@selatte'],
      ['Macchiato', '', '', '@semacch'],
      ['Espresso', '', '', '@seesp'],
      ['Tea', '', '', '@setea']]]]
};
export const layout = {
  pal: ['#0d6b3c', K, Y, N, '#6b1419', K, Y, N], font: 'Modern Antiqua|Sen',
  head: 'bar', band: 'facts', menu: 'wheel', about: 'collage', visit: 'ticket', form: 'basic', foot: 'seal', flow: ['menu', 'about', 'try', 'visit'],
  h1: ['Selam', 'International Mart & Cafe'], shots: [['@seveg', 'A platter of lentils, greens and cabbage on injera']], pics: [['@sebean', 'Roasted coffee beans'], ['@sespice', 'Sacks of grains and spices'], ['@sebasket', 'A woven basket with bright stripes']],
  feature: 'mesob', title: ['Weave your own basket'], lead: ['Drag across the rings. The pattern repeats all the way around.'], link: ['Weave a basket']
};
export const drawing = {
  art: `<svg class="rim" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="298" fill="${N}"/>${RINGS.map((f, k) => Array.from({length: 48}, (_, i) => cell(196 + k * 14, 210 + k * 14, i, 48, f(i))).join('')).join('')}<g fill="none" stroke="#2a151233" stroke-width="2">${RINGS.map((_, k) => `<circle cx="300" cy="300" r="${210 + k * 14}"/>`).join('')}</g><circle cx="300" cy="300" r="196" fill="none" stroke="${N}" stroke-width="6"/></svg>`,
  scene: '<b class="geez" lang="am" aria-hidden="true">ሰላም</b>',
  seal: `<path style="fill:#6b1419" d="M100 62l10 14 18-2-2 18 14 8-14 8 2 18-18-2-10 14-10-14-18 2 2-18-14-8 14-8-2-18 18 2z"/><circle cx="100" cy="100" r="12" style="fill:#0d6b3c"/>`,
  // Tibeb, the woven border on Ethiopian cloth
  edge: ['up', 240, 92, `<path d="M0 0h240v92H0z" fill="${K}"/><path d="M0 0h240v9H0zM0 83h240v9H0z" fill="${G}"/><path d="M0 12h240v5H0zM0 75h240v5H0z" fill="${Y}"/>${[40, 120, 200].map((x, i) => `<path d="M${x} 20l30 26-30 26-30-26z" fill="${[R, G, P][i]}"/><path d="M${x} 28l20 18-20 18-20-18z" fill="${Y}"/><path d="M${x} 36l11 10-11 10-11-10z" fill="${N}"/>`).join('')}${[0, 80, 160, 240].map(x => cross(x, 46, 1, N) + cross(x, 27, .5, R) + cross(x, 65, .5, R)).join('')}`]
};
