// El Marisquero: an octopus carries the plates, and the page sinks from the surface to the sea floor.
const arm = (d, w = 46) => `<path d="${d}" fill="none" stroke="#c93425" stroke-width="${w + 8}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ff5a43" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffc2ad" stroke-width="${w * .26}" stroke-linecap="round" stroke-dasharray="0 ${w * .52}"/>`;
const fish = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q30-26 66-4l24-18q6 24 0 46L66 6Q30 28 0 0z" fill="${c}"/><circle cx="18" cy="-4" r="3.500" fill="#04293d"/></g>`;
const weed = (x, h, c) => `<path d="M${x} 110q-18-${h * .3} 0-${h * .5}t0-${h * .5}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`;

export const site = {
  slug: 'el-marisquero-seafood', name: 'El Marisquero Seafood', cuisine: 'Mexican seafood', type: 'Food truck', area: 'South Austin',
  tag: 'Aguachile, ceviche and octopus tacos, every day from noon.',
  about: 'A mariscos trailer on West Stassney, open noon to 7 every day. The Infatuation says we make some of the best mariscos in Austin. Order a tostada, or go big with the Torre Marisquera, a tower of seafood you eat from the top down.',
  address: [['', '2056 W Stassney Ln, Austin, TX 78745']],
  phone: [['', '(737) 770-1067']],
  order: ['https://www.doordash.com/store/el-marisquero-seafood-austin-29447894', 'Order on DoorDash'],
  hours: ['Daily: 12 – 7 PM'],
  menu: [
    ['Aguachile and ceviche', [
      ['Shrimp aguachile', 'Lime-cured, spicy, with red onion and cucumber', 7.2, '@emag1'],
      ['Aguachile with two', 'Shrimp with scallop or octopus', 8.4, '@emag2'],
      ['Aguachile with everything', 'Shrimp, octopus and scallop', 10.8, '@emag3'],
      ['Shrimp or fish ceviche', '', 7.2, '@emcam'],
      ['Ceviche 3 Amigos', 'Fish, shrimp and octopus', 8.4, '@em3'],
      ['Ceviche mango', 'Cooked shrimp, octopus and fresh ahi tuna with mango', 22, '@emmango'],
      ['Torre Marisquera', 'Shrimp ceviche, fish ceviche, aguachile, shrimp and octopus, stacked, with a splash of Clamato', 30, '@emtorre']]],
    ['Cocktails and soup', [
      ['Coctel de camarón', 'Shrimp cocktail', 14.5, '@emcoctel'],
      ['Vuelve a la vida', 'Shrimp, squid and fresh oysters', 19.2, '@emvuelve'],
      ['Shrimp and oyster plate', '', 19.2, '@emoyster'],
      ['Caldo de pescado', 'Fish soup', 13.5, '@emcaldo']]],
    ['Tacos and quesadillas', [
      ['Baja tacos', 'Battered fish and shrimp with cabbage, pico de gallo and chipotle mayo', 6, '@embaja'],
      ['Grill tacos', 'Grilled fish and shrimp, dressed the same way', 6, '@emgrill'],
      ['Grilled octopus tacos', 'Three to an order', 25, '@emocto'],
      ['Crispy tacos', 'Shrimp or marlin, three to an order', 16.5, '@emcrisp'],
      ['Shrimp quesadilla', '', 6, '@emquesa'],
      ['Governor quesadilla', '', 6.5, '@emgob'],
      ['Smoked marlin quesadilla', '', 7.2, '@emmarq'],
      ['The Shellfish taco', 'A jumbo flour tortilla with shrimp, octopus and ranchero sauce', 16.7, '@emshell']]]]
};
export const layout = {
  pal: ['#93e7ea', '#05324a', '#ff5a43', '#2b0500', '#06415f', '#e8fbff', '#ffcf6b', '#05324a'], font: 'Oleo Script|Catamaran', weight: 700,
  head: 'dock', band: 'none', menu: 'circles', sections: true, about: 'split', visit: 'ticket', form: 'cater', foot: 'name', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['@emag2', 'A ceviche tostada'], ['@emag1', 'Aguachile in a blue bowl'], ['@emoy2', 'Oysters on ice']], pics: [['@emcoctel', 'A Mexican shrimp cocktail with avocado']],
  feature: 'tower', title: ['Stack the Torre Marisquera'], lead: ['Five layers. Tap to drop each one. Steady hands.'], link: ['Stack the tower']
};
export const drawing = {
  art: `<svg class="pulpo" viewBox="0 0 700 640" aria-hidden="true"><g class="a1">${arm('M300 520Q180 540 130 440T150 262')}</g><g class="a2">${arm('M350 470Q340 360 352 214')}</g><g class="a3">${arm('M410 520Q540 550 580 452T556 300')}</g>${arm('M290 560Q190 640 90 590T30 480', 34)}${arm('M420 560Q520 640 620 600T676 500', 34)}<path d="M236 560q-24-150 114-156 138 6 114 156-6 60-114 62-108-2-114-62z" fill="#ff5a43"/><path d="M256 500q14-70 84-78" stroke="#ff9a86" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="306" cy="524" r="27" fill="#fff"/><circle cx="396" cy="524" r="27" fill="#fff"/><circle cx="310" cy="528" r="13" fill="#05324a"/><circle cx="392" cy="528" r="13" fill="#05324a"/><path d="M322 566q28 26 58 0" stroke="#5e130b" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="270" cy="560" r="12" fill="#ff8d78"/><circle cx="432" cy="560" r="12" fill="#ff8d78"/></svg>`,
  scene: `<svg class="sea" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path class="w1" d="M-80 70q60-40 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0V260H-80z" fill="#3fbfd0"/><path class="w2" d="M-120 120q60-40 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0V260H-120z" fill="#1a86a8"/><path class="w3" d="M-80 176q60-40 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0V260H-80z" fill="#06415f"/></svg>`,
  // Below the menu: the sea floor
  edge: ['under', 640, 110, `<path d="M0 0h640v46q-80 34-160 6T320 58 160 48 0 46z" fill="var(--b)"/>${weed(60, 78, '#17a06b')}${weed(92, 56, '#2fc28a')}${weed(410, 84, '#17a06b')}${weed(446, 60, '#2fc28a')}${fish(180, 66, .7, '#ff5a43')}${fish(520, 74, .6, '#ffcf6b')}<path d="M288 110q-14-40 22-44 36 4 22 44z" fill="#ff94bb"/><path d="M300 108q-4-22 0-36M310 108V66M320 108q4-22 0-36" stroke="#d9578a" stroke-width="3" fill="none"/>`]
};
