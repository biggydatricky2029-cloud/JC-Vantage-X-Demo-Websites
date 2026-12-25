// Miller's Small Engine Works: an old owner's manual, two colors of ink, and a mower that won't start.
const K = '#1c2417', R = '#b8241b', G = '#1f4d2b', P = '#ecebd3';
export const mower = `<g fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M250 330L60 66M282 330L92 66" /><path d="M52 58q-8-16 10-20h30q18 2 12 20" stroke-width="11"/><path d="M116 142l22-14" /><path d="M170 344q10-40 52-42h250q58 4 74 52l6 34H160z" fill="${P}"/><path d="M178 372H546" stroke-width="3"/><path d="M546 368l42 20" stroke-width="9"/><path d="M286 300v-28h150v28" fill="${P}"/><path d="M300 272v-66q0-10 10-10h104q10 0 10 10v66z" fill="${P}"/><path d="M300 212H424M300 226H424M300 240H424M300 254H424" stroke-width="3.500"/><path d="M314 196v-26q48-34 96 0v26z" fill="${P}"/><path d="M330 178q32-18 64 0M338 188q24-12 48 0" stroke-width="3"/><path d="M424 214h52q14 0 14 14v36q0 10-12 10h-54" fill="${P}"/><path d="M436 230h42M436 246h42" stroke-width="3"/><path d="M300 224h-32q-10 0-10 10v28q0 8 10 8h32" fill="${P}"/><path d="M276 270v22" /></g>${[[214, 396], [506, 396]].map(([x, y]) => `<g fill="none" stroke="${K}" stroke-width="5"><circle cx="${x}" cy="${y}" r="42" fill="${K}"/><circle cx="${x}" cy="${y}" r="24" fill="${P}"/><circle cx="${x}" cy="${y}" r="7" fill="${K}"/></g>`).join('')}`;
const tag = (n, x, y, x2, y2) => `<path d="M${x} ${y}L${x2} ${y2}" stroke="${R}" stroke-width="3"/><circle cx="${x2}" cy="${y2}" r="5" fill="${R}"/><circle cx="${x}" cy="${y}" r="21" fill="${R}"/><text x="${x}" y="${y + 9}" text-anchor="middle" style="font:400 26px var(--head);fill:#fff">${n}</text>`;

export const site = {
  slug: 'millers-small-engine-works', name: 'Miller’s Small Engine Works', cuisine: 'Mower and small engine repair', type: 'Small engine repair', area: 'Northwest Austin', service: true,
  tag: 'If it has a pull cord, we can probably fix it.',
  about: 'This is a small hobby business, going since 2016. We fix lawn mowers, blowers, trimmers and just about anything else with a little gas engine. It’s by appointment, so call before you load the truck. Some chainsaws we can do and some we can’t, and we’ll tell you which over the phone.',
  phone: [['', '(936) 438-2781']],
  note: 'By appointment only. Call and we’ll give you the address.',
  menu: [
    ['Lawn and garden', [
      ['Lawn mowers', '', '', '@msm'],
      ['Riding mowers', '', '', '@msr'],
      ['Blowers', '', '', '@msb'],
      ['Trimmers', '', '', '@mst'],
      ['Edgers', '', '', '@mse']]],
    ['Other engines', [
      ['Power washers', '', '', '@msw'],
      ['Generators', 'Before the next storm, ideally', '', '@msg'],
      ['Chainsaws', 'Some models. Call first.', '', '@mssw'],
      ['Other small gas engines', 'Tell us what it is', '', '@mso']]]]
};
export const layout = {
  pal: ['#e3e6c8', K, R, '#ffffff', G, '#ecebd3', '#f0b323', K], font: 'Staatliches|Courier Prime',
  head: 'bar', band: 'none', menu: 'index', about: 'split', visit: 'big', form: 'quote', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Miller’s', 'Small Engine Works'], shots: [['@msplug', 'A spark plug']], card: '@msm', pics: [['@mseng', 'A weathered old gas engine']],
  feature: 'pullcord', title: ['Troubleshooting'], lead: ['Pull the cord. If nothing happens, tap the parts until you find what’s wrong. You know, like last Saturday.'], link: ['Pull the cord']
};
export const drawing = {
  scene: '<i class="fold" aria-hidden="true"></i>',
  art: `<svg class="mow" viewBox="20 20 620 430" aria-hidden="true">${mower}${tag(1, 40, 210, 130, 150)}${tag(2, 250, 120, 330, 172)}${tag(3, 560, 190, 480, 236)}${tag(4, 612, 330, 560, 376)}</svg><p class="cap" aria-hidden="true"><b>Fig. 1</b> <span>1. Cord.</span> <span>2. Engine.</span> <span>3. The part that broke.</span> <span>4. Grass, eventually.</span></p>`,
  edge: ['up', 40, 26, `<path d="M0 26V10L20 26 40 10V26z" fill="${G}"/><path d="M0 10L20 26 40 10" fill="none" stroke="${K}" stroke-width="3"/>`]
};
