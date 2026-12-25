// Q Alterations & Cleaners: a Q made from a tape measure and a needle, and services in garment bags on a rail.
const V = '#3b2fb5', K = '#221a2e', Y = '#ffd23f', P = '#ffc9b3';
export const site = {
  slug: 'q-alterations-and-cleaners', name: 'Q Alterations & Cleaners', cuisine: 'Alterations and dry cleaning', type: 'Alterations and cleaners', area: 'Pond Springs Road', service: true,
  tag: 'Bridal gowns, suits and leather jackets, fitted to you.',
  about: 'We’re a family-owned shop on Pond Springs Road, here since 2001. The owner has been doing alterations since 1989. Bridal gowns, dresses, men’s suits and leather jackets are what we’re known for, and we mend and clean, too. We’re not connected to the other Q Cleaners around town. There’s just one of us.',
  address: [['', '13233 Pond Springs Rd, Ste 306, Austin, TX 78729']],
  phone: [['', '(512) 219-1348']],
  hours: ['Mon–Thu: 9 AM – 6:30 PM', 'Fri: 9 AM – 6 PM', 'Sat–Sun: Closed'],
  note: 'Hoping to come on a Saturday? Call first.',
  menu: [
    ['Services', [
      ['Bridal gowns', 'Bring your shoes, too', '', '@qabride'],
      ['Dresses', '', '', '@qadress'],
      ['Men’s suits', '', '', '@qasuit'],
      ['Leather jackets', '', '', '@qaleath'],
      ['Mending and repairs', 'Rips, seams, broken hearts', '', '@qamend'],
      ['Dry cleaning', '', '', '@qadry'],
      ['Laundry', '', '', '@qawash']]]]
};
export const layout = {
  pal: ['#f3e8dc', K, V, '#ffffff', K, '#f3e8dc', P, '#3a1520'], font: 'Italiana|Quattrocento Sans',
  head: 'mid', band: 'none', menu: 'rails', about: 'split', visit: 'ticket', form: 'quote', foot: 'row', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Q', 'Alterations', '& Cleaners'], shots: [['@qahero', 'Clothes on a crowded rail']], card: '@qadry', pics: [['@qairon', 'An iron and board on a wood floor']],
  feature: 'conveyor', title: ['Now serving'], lead: ['Spin the rail, stop on something, and tell us what it needs.'], link: ['Spin the rail']
};
export const drawing = {
  art: `<svg class="bigq" viewBox="0 0 620 640" aria-hidden="true"><circle cx="300" cy="290" r="236" fill="none" stroke="${Y}" stroke-width="66"/><circle cx="300" cy="290" r="268" fill="none" stroke="${K}" stroke-width="3"/><circle cx="300" cy="290" r="203" fill="none" stroke="${K}" stroke-width="3"/>${Array.from({length: 120}, (_, i) => `<path d="M300 ${290 - 268}v${i % 5 ? 14 : 26}" stroke="${K}" stroke-width="${i % 5 ? 2 : 3}" transform="rotate(${i * 3} 300 290)"/>`).join('')}${Array.from({length: 24}, (_, i) => `<text x="300" y="${290 - 218}" text-anchor="middle" transform="rotate(${i * 15} 300 290)" style="font:700 21px var(--body);fill:${K}">${i + 1}</text>`).join('')}<path d="M604 634L330 330q-9-12 1-20t21 2z" fill="#dfe3ec" stroke="${K}" stroke-width="3"/><path d="M346 334l36 40" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M360 350C300 470 210 330 150 440S260 640 420 560 560 470 616 520" fill="none" stroke="${V}" stroke-width="7" stroke-linecap="round"/></svg>`,
  edge: ['up', 200, 34, `<path d="M0 0h200v34H0z" fill="${Y}"/><path d="M0 0h200v3H0z" fill="${K}"/>${Array.from({length: 20}, (_, i) => `<path d="M${i * 10 + 1} 3v${i % 5 ? 9 : 17}" stroke="${K}" stroke-width="2"/>`).join('')}${[1, 2, 3, 4].map((n, i) => `<text x="${i * 50 + 9}" y="27" style="font:700 14px var(--body);fill:${K}">${n}</text>`).join('')}`]
};
