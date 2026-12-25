// Nino's Clock Service: a Black Forest cuckoo clock that tells the real time in Austin.
const F = '#1f4a3a', B = '#e5b23c', W = '#5a2e1a', R = '#c23526', K = '#fdf0d5', D = '#0f2a20';
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
const fir = (x, y, s, c) => `<path d="M0-150L26-104H14L42-58H24L58 0H9v26H-9V0H-58L-24-58H-42L-14-104H-26z" fill="${c}" transform="translate(${x} ${y}) scale(${s})"/>`;
const lf = (x, y, a, s) => `<path d="M0 0C-26-8-40-34-34-62-14-60 4-46 8-24 14-46 30-60 52-60 56-34 36-8 0 0z" fill="#2f7d4f" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"/><path d="M0 0L6-40" stroke="#1d5936" stroke-width="4" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"/>`;
const cone = (x, y, c) => `<g class="${c}"><path d="M${x} ${y - 230}V${y}" stroke="${B}" stroke-width="5" stroke-dasharray="9 5"/><g transform="translate(${x} ${y})"><path d="M-17 0Q0-14 17 0q9 44-17 86Q-26 44-17 0z" fill="#7a4a24"/><path d="M-19 20q19 13 38 0M-21 40q21 14 42 0M-15 61q15 10 30 0" stroke="#4d2c12" stroke-width="5" fill="none"/></g></g>`;

export const site = {
  slug: 'ninos-clock-service', name: 'Nino’s Clock Service', cuisine: 'Clock repair and restoration', type: 'Clock repair', area: 'South Austin', service: true,
  tag: 'Grandfather, mantel and cuckoo clocks, ticking again.',
  about: 'We’re a family business, and we’ve looked after clocks in Austin and Central Texas for more than 38 years. Grandfather, mantel, wall, anniversary and cuckoo clocks, including ones from the Black Forest. We restore old ones too, and we make house calls when they’re needed.',
  phone: [['', '(512) 694-8764']],
  note: 'By appointment. Call first, since hours vary.',
  menu: [
    ['Clocks we fix', [
      ['Cuckoo clocks', 'From the Black Forest and other makers', '', '@nccuck'],
      ['Grandfather clocks', '', '', '@ncgrand'],
      ['Mantel clocks', '', '', '@ncmant'],
      ['Wall clocks', '', '', '@ncwall'],
      ['Anniversary clocks', '', '', '@ncanni']]],
    ['And more', [
      ['Restoration', '', '', '@ncrest'],
      ['House calls', 'When they’re needed', '', '@nchouse']]]]
};
export const layout = {
  pal: [F, K, B, '#2a1708', W, K, R, '#ffffff'], font: 'Germania One|Alegreya',
  head: 'sign', band: 'none', menu: 'bento', about: 'split', visit: 'big', form: 'quote', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@ncrest', 'Brass clock gears']], card: '@nchero', pics: [['@ncbf', 'Green hills and dark woods in the Black Forest']],
  feature: 'chimes', title: ['Hear them out'], lead: ['Every clock here is set to Austin time. Tap one to hear it.'], link: ['Hear the clocks']
};
export const drawing = {
  scene: `<svg class="forest" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 250q240-120 520-40t480-50 440 60v200H0z" fill="#2c6650"/>${Array.from({length: 24}, (_, i) => fir(i * 64 - 10, 330 + (i * 37) % 30, .8 + (i * 13) % 5 * .12, '#173c2f')).join('')}${Array.from({length: 18}, (_, i) => fir(i * 88 + 20, 420 + (i * 23) % 20, 1.05 + (i * 7) % 4 * .14, D)).join('')}</svg>`,
  art: `<svg class="kuckuck" viewBox="0 0 640 900" aria-hidden="true">${cone(250, 760, 'w1')}${cone(400, 700, 'w2')}<g class="pend"><path d="M325 560V770" stroke="${B}" stroke-width="9"/><path d="M325 800c-40-10-66-44-52-76 30 0 48 14 52 36 6-24 26-38 54-36 10 34-16 68-54 76z" fill="#2f7d4f"/><circle cx="325" cy="758" r="21" fill="${B}"/></g><path fill-rule="evenodd" d="M130 220h390v372q-195 58-390 0zM325 470a62 62 0 1 0 0 124 62 62 0 1 0 0-124z" fill="${W}"/><path d="M150 240h350v14H150zM150 572q175 44 350 0" fill="none" stroke="#3b1c0d" stroke-width="7"/><circle cx="325" cy="532" r="64" fill="none" stroke="${B}" stroke-width="10"/><path d="M325 26L70 246l28 36L325 92l227 190 28-36z" fill="#7a3f20"/><path d="M325 26L70 246l28 36L325 92l227 190 28-36z" fill="none" stroke="#3b1c0d" stroke-width="8" stroke-linejoin="round"/><path d="M286 128h78v86h-78z" fill="#1a0c05"/><g class="bird"><path d="M296 206q-4-40 30-44 34 4 32 44z" fill="#e8dcc0"/><circle cx="314" cy="180" r="5" fill="#1a0c05"/><path d="M296 186l-28 6 28 8z" fill="${B}"/><path d="M322 172q26 6 30 34-24 2-30-34z" fill="#8a6a4a"/></g><path class="flap" d="M286 128h78v86h-78z" fill="${R}"/><path class="flap" d="M325 140l8 16 17 3-13 12 3 18-15-9-15 9 3-18-13-12 17-3z" fill="${K}"/><circle cx="325" cy="350" r="112" fill="#3b1c0d"/><circle cx="325" cy="350" r="101" fill="${K}"/>${ROMAN.map((t, i) => `<text x="325" y="283" text-anchor="middle" transform="rotate(${i * 30} 325 350)" fill="#3b1c0d" style="font:400 25px var(--head)">${t}</text>`).join('')}<g id="hour"><path d="M325 366v-70" stroke="#3b1c0d" stroke-width="10" stroke-linecap="round"/><path d="M325 280l11 20h-22z" fill="#3b1c0d"/></g><g id="minute"><path d="M325 372v-92" stroke="${R}" stroke-width="7" stroke-linecap="round"/></g><circle cx="325" cy="350" r="9" fill="${B}"/>${lf(110, 300, -40, 1.300)}${lf(90, 430, -80, 1.200)}${lf(120, 560, -120, 1.150)}${lf(545, 300, 40, 1.300)}${lf(560, 430, 80, 1.200)}${lf(530, 560, 120, 1.150)}${lf(240, 96, -34, 1.150)}${lf(408, 96, 34, 1.150)}${[[110, 306], [545, 306], [90, 432], [560, 432], [232, 100], [418, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${R}"/>`).join('')}</svg>`,
  seal: `<circle cx="100" cy="100" r="42" style="fill:none;stroke:#e5b23c;stroke-width:6"/><path d="M100 102V74M100 100l20 12" style="fill:none;stroke:#e5b23c;stroke-width:7;stroke-linecap:round"/>`,
  // Painted farmhouse flowers
  edge: ['up', 220, 72, `<path d="M0 0h220v72H0z" fill="${R}"/><path d="M0 0h220v6H0zM0 66h220v6H0z" fill="${B}"/><path d="M0 36q55-34 110 0t110 0" fill="none" stroke="#2f7d4f" stroke-width="6"/>${[55, 165].map((x, i) => `<g transform="translate(${x} ${i ? 50 : 22})">${Array.from({length: 6}, (_, k) => `<ellipse cy="-11" rx="6" ry="10" fill="${K}" transform="rotate(${k * 60})"/>`).join('')}<circle r="6" fill="${B}"/></g>`).join('')}${[0, 110, 220].map(x => `<path d="M${x} 48q-20-8-20-22 12-4 20 8 8-12 20-8 0 14-20 22z" fill="${K}"/>`).join('')}`]
};
