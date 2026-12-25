// Ar-Mar Jewelry: the page is cut like a ruby, facet by facet.
const G = '#f3cd6b', N = '#2a0212', P = '#c9e650';
const r = s => { const v = Math.sin(s * 91.7 + 4.3) * 9301.7; return v - Math.floor(v); };
// A grid of jittered points, split into triangles, each a different depth of red
const cols = 13, rows = 8, pt = (x, y) => [x * 120 + (x && x < cols ? (r(x * 31 + y) - .5) * 84 : 0), y * 120 + (y && y < rows ? (r(x + y * 47) - .5) * 84 : 0)].map(n => n.toFixed(0)).join(' ');
const facets = Array.from({length: rows}, (_, y) => Array.from({length: cols}, (_, x) => { const c = k => ['#7a0a34', '#8f0f3e', '#a3144a', '#690829', '#b81d57', '#860c39'][Math.floor(r(x * 7 + y * 13 + k) * 6)]; return `<path d="M${pt(x, y)}L${pt(x + 1, y)}L${pt(x, y + 1)}z" fill="${c(1)}"/><path d="M${pt(x + 1, y)}L${pt(x + 1, y + 1)}L${pt(x, y + 1)}z" fill="${c(2)}"/>`; }).join('')).join('');
const brilliant = (id, cs) => { const at = (q, a) => `${(300 + Math.cos(a) * q).toFixed(1)} ${(300 + Math.sin(a) * q).toFixed(1)}`, S = Math.PI / 8; return `<g class="${id}">${Array.from({length: 16}, (_, i) => { const a = i * S, b = a + S, m = a + S / 2, c = k => cs[(i * 3 + k) % cs.length]; return `<path class="f" style="--d:${(-i * .37).toFixed(2)}s" d="M${at(290, a)}L${at(290, b)}L${at(214, m)}z" fill="${c(0)}"/><path class="f" style="--d:${(-i * .61).toFixed(2)}s" d="M${at(290, a)}L${at(214, m)}L${at(214, m - S)}z" fill="${c(1)}"/>${i % 2 ? '' : `<path class="f" style="--d:${(-i * .23).toFixed(2)}s" d="M${at(214, m)}L${at(150, a + S)}L${at(214, m + S)}z" fill="${c(2)}"/>`}<path class="f" style="--d:${(-i * .47).toFixed(2)}s" d="M${at(214, m)}L${at(214, m + S)}L${at(146, m + S / 2)}z" fill="${c(3)}"/>`; }).join('')}</g>`; };

export const site = {
  slug: 'ar-mar-jewelry', name: 'Ar-Mar Jewelry', cuisine: 'Jewelry and watch repair', type: 'Jeweler', area: 'South Austin', service: true,
  tag: 'Rings sized, stones set and watches fixed.',
  about: 'We’re a family-owned jewelry and watch repair shop on West William Cannon. We size rings, set stones, and solder gold and silver, with same-day repairs on offer. We make custom jewelry and engagement rings too. Walk-ins are welcome, and estimates on watch repairs are free.',
  address: [['', '500 W William Cannon Dr, Ste 504, Austin, TX 78745']],
  phone: [['', '(512) 443-1787']],
  hours: ['Mon–Fri: 10 AM – 6 PM', 'Sat: 10 AM – 5:30 PM', 'Sun: Closed'],
  menu: [
    ['Jewelry', [
      ['Jewelry repair', 'Same-day repairs offered', '', '@amrep'],
      ['Ring sizing', '', '', '@amsize'],
      ['Stone setting', 'Replaced and reset', '', '@amstone'],
      ['Gold soldering', '', '', '@amgold'],
      ['Silver soldering', '', '', '@amsilver'],
      ['Custom jewelry', '', '', '@amcustom'],
      ['Engagement rings', 'Custom made', '', '@ameng']]],
    ['Watches', [
      ['Watch repair', 'Free estimates', '', '@amwatch'],
      ['Watch batteries', '', '', '@ambatt']]]]
};
export const layout = {
  pal: ['#8a0f3c', '#fff4ec', G, N, N, '#fff4ec', P, N], font: 'Bodoni Moda|Montserrat', weight: 700,
  head: 'mid', band: 'none', menu: 'hex', about: 'split', visit: 'cards', form: 'quote', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'],
  shots: [['@amstone', 'A green stone ring circled in small diamonds']], card: '@ameng', pics: [['@amabout', 'A tray of old watch movements']],
  feature: 'ring', title: ['Draw up a ring'], lead: ['Metal, stone, cut and size. We can take it from there.'], link: ['Draw a ring']
};
export const drawing = {
  scene: `<svg class="facets" viewBox="0 0 1560 960" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${facets}</svg>`,
  art: `<svg class="gem" viewBox="0 0 600 600" aria-hidden="true">${brilliant('cut', ['#e8f7a0', '#a8c92f', '#c9e650', '#7f9f1c', '#f6ffd0', '#93b526'])}<circle cx="300" cy="300" r="292" fill="none" stroke="${G}" stroke-width="12"/>${Array.from({length: 8}, (_, i) => `<g transform="rotate(${i * 45} 300 300)"><path d="M284-6h32l8 46q-24 14-48 0z" fill="${G}"/></g>`).join('')}</svg>`,
  seal: '<path d="M66 84l16-20h36l16 20-34 52z"/><path d="M66 84h68M82 64l18 20 18-20M100 84v52" stroke="#2a0212" stroke-width="4" fill="none" style="fill:none"/>',
  edge: ['up', 120, 60, `<path d="M0 60L30 8 60 60z" fill="#c9345f"/><path d="M60 60L90 8 120 60z" fill="#c9345f"/><path d="M0 60L30 8V60z" fill="#e5688c"/><path d="M60 60L90 8V60z" fill="#e5688c"/><path d="M30 60L60 26 90 60z" fill="${G}"/><path d="M60 26V60H30z" fill="#ffe7a8"/><path d="M0 60V26L30 60zM120 60V26L90 60z" fill="${G}"/><path d="M0 56h120v4H0z" fill="${N}"/>`]
};
