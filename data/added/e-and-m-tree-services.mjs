// E&M Tree Services: the page has four seasons, and a tree you can prune.
export const site = {
  slug: 'e-and-m-tree-services', name: 'E&M Tree Services', cuisine: 'Tree trimming and removal', type: 'Tree service', area: 'Northwest Austin', service: true,
  tag: 'Trimming, removal and stumps. Quotes are free.',
  about: 'We’re local and family-owned, and the family member who runs it has more than 20 years in the trade. We clear branches off rooflines, lift canopies, take down trees, remove stumps and haul it all away. Call or text for a free quote.',
  phone: [['', '(512) 653-7201']],
  menu: [
    ['Trimming and care', [
      ['Tree trimming', '', '', '@emtrim'],
      ['Pruning', '', '', '@emprune'],
      ['Canopy lifting', '', '', '@emlift'],
      ['Roofline clearing', '', '', '@emroof'],
      ['Tree care', 'General upkeep', '', '@emcare']]],
    ['Removal', [
      ['Tree removal', '', '', '@emrem'],
      ['Stump removal', '', '', '@emstump'],
      ['Haul-away', '', '', '@emhaul']]]]
};
export const layout = {
  pal: ['#ffd296', '#3a1c0a', '#a83408', '#ffffff', '#5a2810', '#ffedd2', '#f0a51e', '#2c1404'], font: 'Patua One|Asap',
  head: 'bar', band: 'none', menu: 'circles', about: 'overlap', visit: 'big', form: 'quote', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@emhero', 'A wide old oak in a field']], pics: [['@emleaf', 'Orange leaves against the light']],
  feature: 'prune', title: ['Keep it off the roof'], lead: ['Click a branch to cut it. Get the roof clear without ruining the tree.'], link: ['Prune a tree']
};
export const drawing = {
  scene: `<svg class="grove" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${Array.from({length: 22}, (_, i) => { const x = i * 68 + (i * 31) % 40 - 20, h = 70 + (i * 47) % 66, w = 34 + (i * 23) % 26; return `<path d="M${x - 5} 212V${212 - h}h10v${h}z" fill="#5b3a22"/><g fill="var(--leaf${i % 3 ? '' : 2})"><ellipse cx="${x}" cy="${200 - h}" rx="${w}" ry="${w * 1.15}"/><circle cx="${x - w * .7}" cy="${214 - h}" r="${w * .62}"/><circle cx="${x + w * .7}" cy="${212 - h}" r="${w * .66}"/></g>`; }).join('')}<path d="M0 196q180-24 360-4t360 0 360 2 360-8v34H0z" fill="var(--b)"/></svg><div class="fall" aria-hidden="true">${Array.from({length: 16}, (_, i) => `<svg class="lf" viewBox="-6 -30 64 60" style="left:${(i * 37) % 100}%;--d:${-(i * 1.7) % 14}s;--t:${11 + i % 5 * 2}s;--s:${(.6 + i % 4 * .22).toFixed(2)}"><path d="M0 0C14-10 26-6 34-18 40-4 52-2 48 12 40 26 18 24 0 0z"/><path d="M0 0Q24 0 44 8" stroke="#0003" stroke-width="3" fill="none"/></svg>`).join('')}</div>`,
  art: '<i class="rings" aria-hidden="true"></i>',
  edge: ['up', 240, 90, `<path d="M0 90V58q14-30 30-4 6-34 26-24 14-26 34-2 22-14 28 14 20-26 38 4 10-32 34-12 18-10 24 14 16-12 26 10V90z" fill="var(--b)"/><path d="M40 90V60M104 90V56M176 90V62" stroke="var(--b)" stroke-width="8"/>`]
};
