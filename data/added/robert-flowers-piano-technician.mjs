// Robert Flowers: a grand piano seen from above, with flowers growing out of the strings. The services are an octave of keys.
import {bloom, COLORS, NAMES} from '../../features/blooms.js';
const G = '#2f7d4f', K = '#17131b', I = '#fffaf0';
const f = (x, y, s, i, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${bloom(NAMES[i % 3], ...COLORS[i % 8])}</g>`;
const leaf = (x, y, r, s = 1) => `<path d="M0 0C-20-14-22-46 0-66 22-46 20-14 0 0z" fill="${G}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/><path d="M0 0V-46" stroke="#1f5a38" stroke-width="3" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
const stem = (x, h, i, s, tilt) => `<path d="M${x} 130Q${x + tilt} ${130 - h / 2} ${x + tilt} ${130 - h}" stroke="${G}" stroke-width="5" fill="none"/>${leaf(x + tilt * .5, 130 - h * .3, i % 2 ? 58 : -58, .5)}<g transform="translate(${x + tilt} ${130 - h}) scale(${s})">${bloom(NAMES[i % 3], ...COLORS[i % 8])}</g>`;

export const site = {
  slug: 'robert-flowers-piano-technician', name: 'Robert Flowers Piano Technician', cuisine: 'Piano tuning and repair', type: 'Piano tuner', area: 'Austin', service: true, who: 'About me',
  tag: 'Tuning and repair for every kind of piano.',
  about: 'I tune and repair pianos of every type and size, for beginners and for pros. Some need one sticky key fixed. Some need the whole piano reconditioned. Tell me about yours, and about your budget, and we’ll work out what makes sense.',
  phone: [['', '(512) 560-2663']],
  menu: [
    ['Piano care', [
      ['Tuning', 'All types and sizes', '', '@rfstr'],
      ['Repairs', 'Big and small', '', '@rfrep'],
      ['Stuck keys', 'Even just one', '', '@rfstick'],
      ['Broken pedals', '', '', '@rfped'],
      ['Full overhaul', 'The whole piano, reconditioned', '', '@rfreco'],
      ['Rebuilds', '', '', '@rfreb'],
      ['Older pianos', 'Restored on the inside', '', '@rfold'],
      ['Appraisals', '', '', '@rfapp']]]]
};
export const layout = {
  pal: [I, K, '#6a35c9', '#ffffff', K, I, '#ffb8d9', '#2a0a1c'], font: 'Bigshot One|Newsreader',
  head: 'mid', band: 'none', menu: 'keys', about: 'split', visit: 'big', form: 'quote', foot: 'name', flow: ['menu', 'try', 'about', 'visit'],
  h1: ['Robert', 'Flowers', 'Piano Technician'], shots: [['@rfin', 'The strings and gold frame inside a grand piano']], card: '@rfstr', pics: [['@rfabout', 'An old upright piano']],
  feature: 'tune', title: ['Tune it by ear'], lead: ['Pick a note and move the lever until the wobble stops. That’s when it blooms.'], link: ['Tune a piano']
};
export const drawing = {
  art: `<svg class="lid" viewBox="0 0 600 700" aria-hidden="true"><defs><clipPath id="grand" clipPathUnits="objectBoundingBox"><path d="M0 1V.13C0 .04.06 0 .16 0 .37 0 .46.07.5.2 .56.42.98.36 1 .72V1z"/></clipPath></defs><path d="M10 700V90C10 26 54 0 106 0c118 0 176 44 204 136 40 144 280 104 280 356v208z" fill="${K}"/><path d="M34 690V94c0-48 32-70 74-70 104 0 154 36 180 120 46 154 280 112 280 350v196z" fill="none" stroke="#5b4f68" stroke-width="3"/></svg><svg class="keysv" viewBox="0 0 600 120" aria-hidden="true"><path d="M0 0h600v120H0z" fill="${K}"/>${Array.from({length: 15}, (_, i) => `<path d="M${18 + i * 37.600} 14h35v84q0 6-6 6h-23q-6 0-6-6z" fill="${I}"/>`).join('')}${Array.from({length: 15}, (_, i) => [0, 1, 3, 4, 5].includes(i % 7) && i < 14 ? `<path d="M${43 + i * 37.600} 14h21v52h-21z" fill="${K}"/>` : '').join('')}</svg><svg class="bouq" viewBox="0 0 600 700" aria-hidden="true">${leaf(150, 60, -40, 1.500)}${leaf(290, 150, 40, 1.600)}${leaf(420, 270, 10, 1.700)}${leaf(560, 380, 50, 1.500)}${leaf(330, 210, -20, 1.400)}${leaf(500, 300, 20, 1.500)}${leaf(80, 30, -10, 1.400)}${leaf(230, 70, 10, 1.500)}${f(104, 48, 1.500, 0)}${f(204, 72, 1.150, 1)}${f(272, 156, 1.700, 3)}${f(356, 232, 1.250, 2)}${f(446, 262, 1.800, 5)}${f(540, 330, 1.350, 7)}${f(588, 440, 1.500, 6)}${f(160, 14, .9, 4)}${f(326, 160, .8, 4)}${f(500, 226, .85, 1)}${f(386, 292, .9, 6)}</svg>`,
  // A flower bed growing over the keys
  edge: ['up', 520, 130, `${[[30, 74, 0, .8, 8], [92, 52, 4, .62, -8], [150, 84, 3, .9, 10], [214, 46, 1, .62, 6], [270, 78, 6, .85, -10], [336, 56, 2, .7, 8], [396, 86, 5, .9, -6], [452, 48, 7, .62, 10], [500, 70, 1, .75, -8]].map(([x, h, i, s, t]) => stem(x, h, i, s, t)).join('')}${Array.from({length: 40}, (_, i) => `<path d="M${i * 13 + 4} 130q${i % 2 ? 7 : -7}-18 ${i % 3 * 4 - 4}-${26 + i * 7 % 22}" stroke="${i % 2 ? G : '#4a9a63'}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}`]
};
