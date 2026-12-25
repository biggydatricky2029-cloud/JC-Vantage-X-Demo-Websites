// NT Muffler: a roadside giant holding a muffler, and a street that would like to sleep.
const N = '#1d2f55', R = '#d43a1a', Y = '#f6b51e', S = '#e9b48a', K = '#141a2b';
const muffler = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-250-13h90v26h-90zM160-13h110v26H160z" fill="#8f9aa6"/><path d="M-250-13h90v8h-90zM160-13h110v8H160z" fill="#c9d1d8"/><rect x="-170" y="-46" width="340" height="92" rx="44" fill="#aab4be"/><rect x="-170" y="-46" width="340" height="34" rx="17" fill="#e3e8ec"/><path d="M-120-46V46M120-46V46" stroke="#76818d" stroke-width="7"/></g>`;
const giant = `<path d="M196 640V470h62v170zM322 640V470h62v170z" fill="${N}"/><path d="M182 640h84v34h-98q-2-28 14-34zM314 640h84q16 6 14 34h-98z" fill="${K}"/><path d="M180 300h220l-10 190H190z" fill="${N}"/><path d="M190 246q100-34 200 0l14 76H176z" fill="${R}"/><path d="M190 246q100-34 200 0l6 34q-108-24-212 0z" fill="#ef5a34"/><path d="M226 300v-62h22v62zM332 300v-62h22v62z" fill="${N}"/><circle cx="237" cy="302" r="8" fill="${Y}"/><circle cx="343" cy="302" r="8" fill="${Y}"/><path d="M258 372h64v54h-64z" fill="#2c4376" stroke="${Y}" stroke-width="4"/><path d="M262 214h56v34h-56z" fill="${S}"/><path d="M226 116q-4 112 64 112t64-112z" fill="${S}"/><path d="M226 150q0 86 64 86t64-86q-14 26-64 26t-64-26z" fill="#4a2413"/><path d="M262 186q28 20 56 0-10 18-28 18t-28-18z" fill="#fff"/><circle cx="264" cy="142" r="7" fill="${K}"/><circle cx="316" cy="142" r="7" fill="${K}"/><path d="M248 124h30M302 124h30" stroke="#4a2413" stroke-width="8" stroke-linecap="round"/><path d="M284 146q-6 18 8 18" fill="none" stroke="#b97f55" stroke-width="5" stroke-linecap="round"/><path d="M212 112q4-64 78-66t78 66q20 4 34 16-60-6-112-6t-112 6q14-12 34-16z" fill="${Y}"/><path d="M268 58h44v42h-44z" fill="#fff"/><text x="290" y="90" text-anchor="middle" style="font:400 28px var(--head);fill:${R}">NT</text>${muffler(290, 366, -9, .95)}<path d="M188 254Q120 300 128 372l44 12q6-52 44-76zM392 254q68 40 62 96l-44 18q-6-50-42-62z" fill="${R}"/><path d="M124 366q22-16 48-4l6 40q-26 18-54 4zM414 340q26-14 46 2l2 40q-24 16-50 4z" fill="${S}"/><path d="M128 382h48M128 394h46M416 358h42M416 370h42" stroke="#b97f55" stroke-width="4"/>`;

export const site = {
  slug: 'nt-muffler-auto-and-tire', name: 'NT Muffler Auto and Tire', cuisine: 'Mufflers, tires and brakes', type: 'Muffler shop', area: 'Tillery Street', service: true,
  tag: 'Mufflers, tires and brakes. Your neighbors will thank you.',
  about: 'We’re a family-owned shop on Tillery Street, open seven days a week. Loud exhaust, worn tires, squealing brakes, overdue oil change. Bring it all in and we’ll take care of it in one stop. If a light came on and you’ve been ignoring it, we do diagnostics, too.',
  address: [['', '405 Tillery St, Ste 425, Austin, TX 78702']],
  phone: [['', '(737) 296-6750']],
  hours: ['Mon–Fri: 8 AM – 7 PM', 'Sat: 8 AM – 5 PM', 'Sun: 9 AM – 2 PM'],
  menu: [
    ['Exhaust', [
      ['Mufflers', '', '', '@nt1'],
      ['Exhaust repair', '', '', '@nt2']]],
    ['Tires and brakes', [
      ['Tires', '', '', '@nt3'],
      ['Brake repair', '', '', '@nt4']]],
    ['Under the hood', [
      ['Oil changes', '', '', '@nt5'],
      ['Fluids and filters', '', '', '@nt6'],
      ['Batteries', '', '', '@nt7'],
      ['Alternators', '', '', '@nt8'],
      ['Diagnostics', 'About that light', '', '@nt9'],
      ['General auto repair', '', '', '@nt10']]]]
};
export const layout = {
  pal: ['#ffe2b8', N, R, '#ffffff', N, '#ffe2b8', Y, K], font: 'Carter One|Rajdhani',
  head: 'sign', band: 'facts', menu: 'tickets', about: 'split', visit: 'board', form: 'quote', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['NT Muffler', 'Auto and Tire'], shots: [['@nt11', 'A row of shiny exhaust pipes']], card: '@nt1', pics: [['@nt3', 'Tires stacked in rows']],
  feature: 'quiet', title: ['Don’t wake the street'], lead: ['It’s 5:40 in the morning and you’ve got a hole in your muffler. Four, actually.'], link: ['Fix the muffler']
};
export const drawing = {
  scene: '<i class="sunr" aria-hidden="true"></i>',
  art: `<svg class="man" viewBox="0 20 580 660" aria-hidden="true">${giant}</svg>`,
  edge: ['up', 60, 40, `<path d="M0 0h60v40H0z" fill="${N}"/><path d="M0 0h30L-10 40h-30zM60 0h30L50 40H20z" fill="${Y}"/>`]
};
