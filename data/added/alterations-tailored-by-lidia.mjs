// Alterations Tailored by Lidia: a sheet of sewing pattern paper, with a tape measure running through it.
const BL = '#2747a3', R = '#d22d20', Y = '#ffd02e', N = '#1b1f3b';
const label = (x, y, a, t, s = 20) => `<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" style="font:700 ${s}px var(--body);letter-spacing:.16em" fill="${BL}">${t}</text>`;
const pin = (x, y, a, c) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0v58" stroke="#8d93a8" stroke-width="4" stroke-linecap="round"/><circle r="10" fill="${c}"/><circle cx="-3" cy="-3" r="3" fill="#fff9"/></g>`;
const ticks = Array.from({length: 25}, (_, i) => `<path d="M${i * 10} 0v${i % 8 ? i % 4 ? i % 2 ? 9 : 15 : 23 : 34}" stroke="${N}" stroke-width="3"/>`).join('');

export const site = {
  slug: 'alterations-tailored-by-lidia', name: 'Alterations Tailored by Lidia', cuisine: 'Tailor and alterations', type: 'Tailor', area: 'Highland', service: true,
  tag: 'From a simple mend to a full re-cut.',
  about: 'Lidia opened this shop in 2001, after working at several other Austin tailors, and she’s worked on samples for designer collections. Bring in jeans, a suit, a uniform, a leather jacket or a wedding gown. She makes custom pieces too, from clothes to drapery.',
  address: [['', '209 W Saint Johns Ave, Austin, TX 78752']],
  phone: [['', '(512) 345-3000']],
  hours: ['Mon–Fri: 9:30 AM – 5:30 PM', 'Sat: 10 AM – 2 PM', 'Sun: Closed'],
  menu: [
    ['Everyday', [
      ['Pants', '', '', '@alpants'],
      ['Jeans and denim', '', '', '@aljeans'],
      ['Dress shirts and blouses', '', '', '@alshirt'],
      ['Mending and repair', 'From simple mending up', '', '@almend'],
      ['Uniforms', '', '', '@aluni']]],
    ['Dressy', [
      ['Wedding dresses', '', '', '@algown'],
      ['Suits', '', '', '@alsuit'],
      ['Outerwear', '', '', '@alcoat'],
      ['Leather', '', '', '@alleath']]],
    ['Custom work', [
      ['Custom tailoring', 'Including original designs', '', '@alcustom'],
      ['Full re-cut', 'The whole garment, reshaped', '', '@alrecut'],
      ['Clothing reproduction', '', '', '@alrepro'],
      ['Custom drapery', '', '', '@aldrape']]]]
};
export const layout = {
  pal: ['#f6e7c8', N, R, '#ffffff', BL, '#ffffff', Y, N], font: 'Elsie Swash Caps|Kumbh Sans', weight: 900,
  head: 'bar', band: 'run', menu: 'polaroid', about: 'split', visit: 'ticket', form: 'quote', foot: 'name', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Alterations', 'Tailored by Lidia'], shots: [['@alhero', 'A vintage sewing machine']], pics: [['@alneedle', 'A sewing machine needle, up close']],
  feature: 'fitting', title: ['Pin it before you bring it'], lead: ['Mark the changes you want and send them over.'], link: ['Try a fitting']
};
export const drawing = {
  scene: `<svg class="sheet" viewBox="0 0 1440 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="${BL}" stroke-width="3"><path d="M-20 700C260 640 320 420 300 210 296 120 350 40 420-20"/><path d="M-20 730C290 670 350 430 330 210 326 130 376 60 450-20" stroke-dasharray="16 12"/><path d="M860 800C840 560 700 470 720 260 730 120 880 60 900-20"/><path d="M890 800C870 550 734 470 752 264 762 134 908 74 930-20" stroke-dasharray="16 12"/><path d="M1460 560Q1220 520 1190 330T1330-20"/><path d="M1460 590Q1192 548 1160 332T1300-20" stroke-dasharray="16 12"/><path d="M560 90v470M560 90l-14 26M560 90l14 26M560 560l-14-26M560 560l14-26" stroke-width="4"/><path d="M300 330l26-8M720 330l-26 8M1192 380l28-6M1230 470l26-12" stroke-width="6"/></g>${label(585, 420, -90, 'GRAINLINE')}${label(470, 690, -8, 'CUT 2 ON FOLD')}${label(1230, 690, 6, 'SEAM ALLOWANCE 5/8')}</svg>`,
  art: `<svg class="cutout" viewBox="0 0 560 600" aria-hidden="true"><path d="M150 14Q190 74 280 78T410 14L548 96Q500 190 516 300T540 586H20Q30 420 44 300T12 96z" fill="none" stroke="${BL}" stroke-width="5" stroke-dasharray="17 12"/>${pin(150, 24, 30, R)}${pin(410, 22, -28, Y)}${pin(34, 560, 60, '#2ea36a')}${pin(528, 556, -58, R)}<g class="scis" transform="translate(470 470) rotate(-34)"><circle cx="-26" cy="66" r="26" fill="none" stroke="${R}" stroke-width="13"/><circle cx="28" cy="66" r="26" fill="none" stroke="${R}" stroke-width="13"/><path class="bl" d="M-14 46L18-92Q22-108 30-90L22 46z" fill="#c9cede"/><path class="br" d="M16 46L-16-92Q-20-108-28-90L-20 46z" fill="#e7eaf3"/><circle cy="22" r="6" fill="${N}"/></g></svg>`,
  // Pinking shears
  edge: ['up', 48, 30, `<path d="M0 30V22L12 4 24 22 36 4 48 22V30z" fill="${BL}"/>`]
};
