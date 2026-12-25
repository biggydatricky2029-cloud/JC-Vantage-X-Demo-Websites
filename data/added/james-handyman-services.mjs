// James' Handyman Services: a blueprint. The house has ten things wrong with it, and you can fix them all.
const B = '#1b4a94', O = '#ffb238', W = '#ffffff';
const dim = (x1, y, x2, t) => `<path d="M${x1} ${y}H${x2}M${x1} ${y - 9}v18M${x2} ${y - 9}v18" /><text x="${(x1 + x2) / 2}" y="${y - 9}" text-anchor="middle" stroke="none" fill="${W}" style="font:400 19px var(--head)">${t}</text>`;

export const site = {
  slug: 'james-handyman-services', name: 'James’ Handyman Services', cuisine: 'Home repairs, painting and installs', type: 'Handyman', area: 'Northwest Austin', service: true,
  tag: 'That thing you’ve been meaning to fix? We’ll fix it.',
  about: 'We’ve been doing the small jobs since 2012, the ones that sit on your list for months. Leaky sinks, garbage disposals, light fixtures and ceiling fans. Blinds, cabinets and shelves that need to go up straight. Painting, too, inside and out. We work every day of the week.',
  phone: [['', '(512) 745-2585']],
  hours: ['Daily: 8 AM – 5 PM'],
  menu: [
    ['Fixing', [
      ['Leaky sinks', '', '', '@jhsink'],
      ['Garbage disposals', '', '', '@jhdisp'],
      ['Toilets', '', '', '@jhtoil'],
      ['Light fixtures', '', '', '@jhlight'],
      ['Ceiling fans', '', '', '@jhfan']]],
    ['Hanging', [
      ['Blinds', '', '', '@jhblind'],
      ['Cabinets', '', '', '@jhcabin'],
      ['Shelves', 'Level. We check.', '', '@jhshelf']]],
    ['Painting', [
      ['Inside', '', '', '@jhpaint'],
      ['Outside', '', '', '@jhext']]]]
};
export const layout = {
  pal: [B, W, O, '#2a1600', W, '#17366b', '#ffe3a8', '#17366b'], font: 'Architects Daughter|Overlock',
  head: 'bar', band: 'none', menu: 'hex', about: 'statement', visit: 'big', form: 'quote', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['James’', 'Handyman Services'], shots: [['@jhbox', 'A metal toolbox']], pics: [['@jhham', 'A ball-peen hammer']],
  feature: 'honeydo', title: ['The honey-do list'], lead: ['Ten things are wrong with this house. Tap each one to fix it.'], link: ['Fix the house']
};
export const drawing = {
  scene: '<i class="gridp" aria-hidden="true"></i>',
  art: `<svg class="plan" viewBox="0 0 640 620" aria-hidden="true" fill="none" stroke="${W}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path class="dr" d="M60 270L320 60 580 270V560H60z"/><path class="dr" d="M30 294L320 58l290 236" stroke-width="7"/><path d="M150 560V420h90v140M168 490h6"/><path d="M400 380h110v100H400zM455 380v100M400 430h110"/><path d="M470 178V96h50v122"/>${dim(60, 596, 580, 'Your house')}<path d="M604 270V560M595 270h18M595 560h18"/><path d="M40 560H610" stroke-dasharray="10 10"/></svg><svg class="notec" viewBox="0 0 300 200" aria-hidden="true"><path d="M8 100C60 20 220 6 268 60s10 120-110 126S-6 160 12 96" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/></svg>`,
  // A tape-measure ruler in white
  edge: ['up', 160, 40, `<path d="M0 0h160v40H0z" fill="${W}"/>${Array.from({length: 16}, (_, i) => `<path d="M${i * 10 + 1} 0v${i % 8 === 0 ? 24 : i % 4 === 0 ? 17 : 10}" stroke="#17366b" stroke-width="2"/>`).join('')}`]
};
