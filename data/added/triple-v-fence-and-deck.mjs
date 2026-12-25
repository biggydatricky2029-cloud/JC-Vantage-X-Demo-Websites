// Triple V Fence & Deck: a cedar fence across the whole page, with three Vs cut into it.
const r = s => { const v = Math.sin(s * 73.1 + 2.9) * 4391.3; return v - Math.floor(v); };
const CEDAR = ['#c9712f', '#b86226', '#d68341', '#ad5820', '#c27a3c'];
const board = (x, w, h, k) => `<g transform="translate(${x} ${420 - h})"><path d="M0 16L14 0H${w - 14}L${w} 16V${h}H0z" fill="${CEDAR[k % 5]}"/><path d="M${w * .3} 30q8 ${h * .3} 0 ${h * .7}M${w * .66} 20q-8 ${h * .4} 2 ${h * .8}" stroke="#7c3a10" stroke-width="2.500" fill="none" opacity=".45"/>${r(k) > .55 ? `<ellipse cx="${w * .5}" cy="${60 + r(k + 5) * (h - 130)}" rx="7" ry="11" fill="#8a4315"/>` : ''}<circle cx="${w * .3}" cy="58" r="3" fill="#5c2c0c"/><circle cx="${w * .7}" cy="58" r="3" fill="#5c2c0c"/></g>`;
const cloud = (x, y, s) => `<path d="M0 0q-4-30 28-32 10-34 48-22 28-24 54 6 40-4 38 30 20 6 10 18H8Q-10-6 0 0z" fill="#fff" transform="translate(${x} ${y}) scale(${s})"/>`;
const N = '#1f2a12', K = '#fff8e6';

export const site = {
  slug: 'triple-v-fence-and-deck', name: 'Triple V Fence & Deck', cuisine: 'Fences, decks and gazebos', type: 'Fence and deck builder', area: 'North Austin', service: true,
  tag: 'Cedar fences, decks and gazebos, built and looked after.',
  about: 'We’re a family-owned fence and deck builder, open since 2015. We design and build cedar fences, decks, gazebos and other outdoor structures. Already have a fence? We’ll repair it, paint or stain it, and weatherproof it.',
  phone: [['', '(512) 800-2349']],
  hours: ['Mon–Sat: 9 AM – 5 PM', 'Sun: Closed'],
  menu: [
    ['We build', [
      ['Cedar fences', 'Designed and built', '', '@tvfence'],
      ['Decks', 'Designed and built', '', '@tvdeck'],
      ['Gazebos', 'Designed and built', '', '@tvgaz'],
      ['Outdoor structures', 'Designed and built', '', '@tvout']]],
    ['We look after', [
      ['Installation', 'Fences and gates', '', '@tvinst'],
      ['Repairs', 'Fences and gates', '', '@tvrep'],
      ['Paint and stain', 'Fences and gates', '', '@tvstain'],
      ['Weatherproofing', 'Fences and gates', '', '@tvweather']]]]
};
export const layout = {
  pal: ['#aee3f7', N, '#a8480f', '#ffffff', '#3f7d2c', '#ffffff', '#ffd45c', N], font: 'Rowdies|Maven Pro', weight: 700,
  head: 'pill', band: 'none', menu: 'planks', about: 'overlap', visit: 'big', form: 'quote', foot: 'row', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Triple V', 'Fence & Deck'], shots: [['@tvhero', 'A new cedar fence beside a wooden deck']], pics: [['@tvabout', 'Freshly cut cedar boards']],
  feature: 'fence', title: ['Build your fence'], lead: ['Set the length and height, pick a style, and count the boards.'], link: ['Build a fence']
};
export const drawing = {
  scene: `<svg class="yard" viewBox="0 0 1440 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="drift">${cloud(150, 80, 1)}${cloud(720, 60, .7)}${cloud(1180, 110, 1.150)}</g><g fill="#5c2c0c"><path d="M0 176h1440v16H0zM0 336h1440v16H0z"/></g>${Array.from({length: 27}, (_, i) => board(i * 54 - 8, 50, 292 + Math.round(r(i + 40) * 12), i)).join('')}<path d="M0 404q90-20 180 0t180 0 180 0 180 0 180 0 180 0 180 0 180 0v96H0z" fill="#3f7d2c"/>${Array.from({length: 90}, (_, i) => `<path d="M${(i * 16.2).toFixed(0)} ${410 + r(i) * 14}l${r(i + 3) * 8 - 4}-${18 + r(i + 8) * 20} 7 ${20 + r(i + 8) * 20}z" fill="${i % 2 ? '#5aa03e' : '#4b8f34'}"/>`).join('')}</svg>`,
  art: `<svg class="vs" viewBox="0 0 600 170" aria-hidden="true">${[0, 1, 2].map(i => `<path d="M${40 + i * 180} 12h46l44 88 44-88h46L${152 + i * 180} 158h-44z" fill="#ffd45c" stroke="${N}" stroke-width="10" stroke-linejoin="round"/>`).join('')}</svg>`,
  // Grass
  edge: ['up', 160, 46, `<path d="M0 46V30l8-22 7 24 10-30 8 28 9-18 7 22 10-32 9 30 8-20 8 24 10-34 8 32 9-22 8 24 10-28 8 26 7-18 6 18 5-14 5 10V46z" fill="#3f7d2c"/>`]
};
