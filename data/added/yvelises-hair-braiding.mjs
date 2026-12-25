// Yvelise's Hair Braiding Style: hand-painted salon poster colors. Every style picture is drawn by features/braids.js.
const link = (x, c, d) => `<path d="M${x} 38Q${x + 18} 4 ${x + 52} 14T${x + 74} 42Q${x + 52} 66 ${x + 26} 62T${x} 38z" fill="${c}"/><path d="M${x + 12} 38Q${x + 32} 18 ${x + 62} 34M${x + 18} 47Q${x + 36} 34 ${x + 58} 48" stroke="${d}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
const bead = (x, y, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fffa"/>`;

export const site = {
  slug: 'yvelises-hair-braiding', name: 'Yvelise’s Hair Braiding Style', cuisine: 'Braids, twists and locs', type: 'Hair braider', area: 'Cameron Road', service: true, drawn: true,
  tag: 'Box braids, knotless, Fulani, twists and locs on Cameron Road.',
  about: 'Come to us for box, knotless, jumbo and Fulani braids, cornrows, twists and locs. We braid kids’ hair too. Cornrows take about half an hour and a full set of locs takes most of a day, so book a spot online and bring something to watch.',
  address: [['', '7309 Cameron Rd, Ste 630, Austin, TX 78752']],
  phone: [['', '(737) 708-5874']],
  order: ['https://booksy.com/en-us/1584049_yvelises-hair-braiding-style-llc_braids-locs_134608_austin', 'Book on Booksy'],
  social: 'https://www.facebook.com/people/Yvelises-Hair-Braiding-Style/61552584941995/',
  note: 'These are starting prices. Length and thickness can change them.',
  menu: [
    ['Braids', [
      ['Box braids', 'Shoulder length and up. About 3 hours', [['From', 180]], 'box'],
      ['Knotless braids', 'About 3½ hours', [['From', 200]], 'knotless'],
      ['Small knotless braids', 'About 3 hours', [['From', 240]], 'smallknotless'],
      ['Jumbo braids', 'Knotless or box. About 1 hour 45 minutes', [['From', 120]], 'jumbo'],
      ['Fulani braids', 'About 2 hours 40 minutes', [['From', 160]], 'fulani'],
      ['Kids braids', 'About 1 hour 45 minutes', [['From', 100]], 'kids'],
      ['Crochet braids', 'Ask for a price', '', 'crochet']]],
    ['Cornrows and twists', [
      ['Cornrows', 'Two or more. About 30 minutes', [['From', 60]], 'cornrows'],
      ['Two-strand twists', 'About 1½ hours', [['From', 120]], 'twostrand'],
      ['Senegalese twists', 'Ask for a price', '', 'senegalese'],
      ['Kinky twists', 'Ask for a price', '', 'kinky']]],
    ['Locs, cut and color', [
      ['Loc retwist', 'About 1 hour 40 minutes', [['From', 100]], 'retwist'],
      ['Dreadlocks', 'About 6 hours 50 minutes', [['From', 400]], 'locs'],
      ['Haircut', '', [['From', 50]], 'cut'],
      ['Color', '', [['From', 50]], 'color']]]]
};
export const layout = {
  pal: ['#6d28d9', '#ffffff', '#ffe14a', '#1e0b3a', '#1e0b3a', '#ffffff', '#ff5fa8', '#1e0b3a'], font: 'Bagel Fat One|Plus Jakarta Sans',
  head: 'chips', band: 'none', menu: 'flow', about: 'overlap', visit: 'ticket', form: 'quote', foot: 'crop', flow: ['menu', 'try', 'about', 'visit'],
  h1: ['Yvelise’s', 'Hair Braiding Style'], shots: [['hero', 'Long box braids with gold hoops, seen from behind']], card: 'fulani', pics: [['banner', 'Drawings of six braided styles, side by side']],
  feature: 'braids', title: ['What time will I be done?'], lead: ['Pick a style and a color, then say when you’d like to sit down.'], link: ['Plan it']
};
export const drawing = {
  scene: `<svg class="rays" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({length: 18}, (_, i) => `<path d="M500 500L${(500 + Math.cos(i * Math.PI / 9) * 900).toFixed(0)} ${(500 + Math.sin(i * Math.PI / 9) * 900).toFixed(0)} ${(500 + Math.cos((i + .5) * Math.PI / 9) * 900).toFixed(0)} ${(500 + Math.sin((i + .5) * Math.PI / 9) * 900).toFixed(0)}z" fill="#7f3ff0"/>`).join('')}</svg>`,
  art: '<i class="halo" aria-hidden="true"></i>',
  // One long plait with beads
  edge: ['up', 240, 78, `<path d="M0 66h240v12H0z" fill="#1e0b3a"/>${[0, 60, 120, 180].map((x, i) => link(x - 8, i % 2 ? '#c2461f' : '#e0642c', '#ffb37a')).join('')}${bead(36, 66, '#ffe14a')}${bead(96, 66, '#2fd0c3')}${bead(156, 66, '#ff5fa8')}${bead(216, 66, '#ffffff')}`]
};
