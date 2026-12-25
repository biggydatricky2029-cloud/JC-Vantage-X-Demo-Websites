// Sammie's Shoe Repair: boot stitching, desert colors and a wall of shoes.
const T = '#1fb5a8', O = '#ff7a3c', K = '#ffe9c9', N = '#3a1a0c', Y = '#ffc94a';
const star = (x, y, s, c) => `<path d="M0-20L5-6 20-6 8 3 12 18 0 9-12 18-8 3-20-6-5-6z" fill="${c}" transform="translate(${x} ${y}) scale(${s})"/>`;

export const site = {
  slug: 'sammies-shoe-repair', name: 'Sammie’s Shoe Repair', cuisine: 'Shoe, boot and leather repair', type: 'Shoe repair', area: 'Delwood Shopping Center', service: true,
  tag: 'New soles for good shoes, and a second life for old boots.',
  about: 'We’re in the Delwood Shopping Center on I-35. Mostly we resole shoes and look after cowboy boots and leather goods, and some small repairs are done while you wait. The shop’s named for an earlier owner, Sammie Akins, and Austin Chronicle readers voted it Best Shoe Repair back in 2003.',
  address: [['', '3909 N Interstate 35, Ste E-10, Austin, TX 78722']],
  phone: [['', '(512) 451-7463']],
  hours: ['Mon: 9 AM – 5:30 PM', 'Tue: Closed', 'Wed–Fri: 9 AM – 5:30 PM', 'Sat: 9 AM – 2 PM', 'Sun: Closed'],
  menu: [
    ['Boots and shoes', [
      ['Resoling', '', '', '@sssole'],
      ['Heel repair', '', '', '@ssheel'],
      ['Cowboy boot repair', '', '', '@sscow'],
      ['Shoe repair', '', '', '@ssrepair']]],
    ['Leather and shine', [
      ['Leather goods', 'Repairs', '', '@ssgoods'],
      ['Cleaning', '', '', '@ssclean'],
      ['Shoe shine', '', '', '@ssshine'],
      ['Small repairs', 'Some done on the spot or the same day', '', '@sssmall']]]]
};
export const layout = {
  pal: ['#6b2f14', K, O, '#2b0f04', K, N, T, '#06201d'], font: 'Sancreek|Mada',
  head: 'sign', band: 'none', menu: 'shelf', about: 'split', visit: 'board', form: 'quote', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  shots: [['@sshero', 'A pair of orange leather brogue boots']], pics: [['@ssabout', 'A tall cowboy boot filled with wildflowers']],
  feature: 'shine', title: ['Shine the boot'], lead: ['Grab the brush and rub. It’s been a long year for this one.'], link: ['Shine a boot']
};
export const drawing = {
  scene: `<svg class="desert" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="1010" cy="250" r="170" fill="${Y}"/><path d="M0 300h120l24-96h170l20 70h70l16 60 180 10 20-90h40l14-50h190l22 60h44l20 80h180l26-120h140l24 90h120v106H0z" fill="#a8461c"/><path d="M144 204h170l6 20H138zM660 194h190l6 18H654zM1076 224h140l4 18h-148z" fill="#c95f2a"/><path d="M0 372q360-50 720-14t720-6v68H0z" fill="${N}"/>${[[90, 380, 1], [1350, 384, 1.150], [600, 384, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${T}"><rect x="-13" y="-140" width="26" height="150" rx="13"/><path d="M-13-50h-22q-16 0-16-16v-34q0-9 9-9t9 9v26h20zM13-74h20v-30q0-9 9-9t9 9v38q0 16-16 16H13z"/></g>`).join('')}</svg>`,
  art: `<svg class="stitch" viewBox="0 0 600 600" aria-hidden="true">${star(300, 70, 1.500, T)}${star(150, 520, 1, O)}${star(450, 520, 1, O)}</svg>`,
  seal: `<path d="M74 58h34l-2 48q2 14 20 18 16 4 16 18H78q-2-10 0-20 4-10 0-24z"/><path d="M78 142h16v8H78zM100 142h42v5h-42z"/>`,
  // Boot-top stitching
  edge: ['up', 180, 84, `<path d="M0 84V40Q45-20 90 40T180 40V84z" fill="${T}"/><g fill="none" stroke="${K}" stroke-width="4" stroke-dasharray="10 7" stroke-linecap="round"><path d="M0 56Q45-2 90 56T180 56"/><path d="M0 74Q45 18 90 74T180 74"/></g>${star(45, 62, .7, Y)}${star(135, 62, .7, Y)}`]
};
