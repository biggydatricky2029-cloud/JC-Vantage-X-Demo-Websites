// Nohas Painting: fresh stripes rolling down a bare wall, and services shown as paint chips.
const K = '#20303a', C = ['#0d7a74', '#f2683c', '#ffb84d', '#2f5da8', '#d94f70'];
const stripe = (x, h, c, i) => `<g class="st" style="--d:${(i * .55).toFixed(2)}s"><path d="M${x} 0h118v${h}q-6 26-14 0-6-10-12 0v${22 + i * 9 % 30}q-7 16-14 0v-${20 + i * 9 % 30}q-8-10-16 0-8 34-18 0-8-12-18 0-8 22-14 0-6-8-12 0z" fill="${c}"/><path d="M${x + 14} 0v${h - 30}M${x + 60} 0v${h - 50}M${x + 96} 0v${h - 20}" stroke="#ffffff1f" stroke-width="7"/></g>`;

export const site = {
  slug: 'nohas-painting-and-home-repairs', name: 'Nohas Painting and Home Repairs', cuisine: 'House painting, drywall and small repairs', type: 'House painter', area: 'North Austin', service: true,
  tag: 'Painting inside and out, plus the drywall behind it.',
  about: 'We’re a small family-owned business in North Austin. We paint houses inside and out, and we fix the walls first: patching holes, repairing drywall, and matching the finish and texture. We also do power washing and light carpentry around the house.',
  phone: [['', '(512) 825-6408']],
  menu: [
    ['Painting', [
      ['Inside', 'Walls, ceilings and trim', '', '@npinter'],
      ['Outside', '', '', '@npexter']]],
    ['Drywall', [
      ['New drywall', 'Installed or replaced', '', '@npwall'],
      ['Drywall repair', '', '', '@nprepair'],
      ['Patching holes', '', '', '@nppatch'],
      ['Finishing', '', '', '@npfin'],
      ['Texture', 'So the patch disappears', '', '@nptext']]],
    ['Around the house', [
      ['Power washing', '', '', '@nppower'],
      ['Light carpentry', '', '', '@npcarp']]]]
};
export const layout = {
  pal: ['#f4eee3', K, C[0], '#ffffff', K, '#f4eee3', C[2], '#2a1800'], font: 'Dela Gothic One|Work Sans',
  head: 'blocks', band: 'none', menu: 'polaroid', about: 'overlap', visit: 'big', form: 'quote', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Nohas', 'Painting and Home Repairs'], shots: [['@npcans', 'Shelves of old paint cans']], card: '@npexter', pics: [['@npabout', 'A brick wall painted pink and turquoise']],
  feature: 'roller', title: ['Try a color on'], lead: ['Patch the holes, pick a color, then tap a wall to roll it on.'], link: ['Paint a room']
};
export const drawing = {
  scene: `<svg class="stripes" viewBox="0 0 760 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${C.map((c, i) => stripe(30 + i * 142, [520, 610, 470, 640, 540][i], c, i)).join('')}</svg>`,
  art: `<svg class="rol" viewBox="0 0 300 420" aria-hidden="true"><path d="M250 74h28v84H150v70" fill="none" stroke="#7d8b95" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><rect x="26" y="34" width="224" height="82" rx="20" fill="${C[4]}"/><rect x="26" y="34" width="224" height="26" rx="13" fill="#ffffff40"/><rect x="132" y="222" width="36" height="170" rx="16" fill="${K}"/><rect x="140" y="236" width="8" height="136" rx="4" fill="#ffffff40"/></svg>`,
  edge: ['up', 300, 70, `<path d="M0 26q36-24 75-10t75 4 75 8 75-2v62H0z" fill="${K}"/><path d="M0 26q36-24 75-10t75 4 75 8 75-2" fill="none" stroke="${C[2]}" stroke-width="6"/>`]
};
