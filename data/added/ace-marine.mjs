// Ace Marine: the name spelled out in signal flags, and a lake you can make waves on.
const B = '#0b4f9e', R = '#d2261f', Y = '#ffcf1f', W = '#ffffff', K = '#0b2036';
// International code flags, each on a 60 by 60 square
const FLAG = {
  A: `<path d="M0 0h30v60H0z" fill="${W}"/><path d="M30 0h30L46 30l14 30H30z" fill="${B}"/>`,
  C: `<path d="M0 0h60v60H0z" fill="${B}"/><path d="M0 12h60v36H0z" fill="${W}"/><path d="M0 24h60v12H0z" fill="${R}"/>`,
  E: `<path d="M0 0h60v30H0z" fill="${B}"/><path d="M0 30h60v30H0z" fill="${R}"/>`,
  M: `<path d="M0 0h60v60H0z" fill="${B}"/><path d="M0 0h13l47 47v13H47L0 13zM60 0v13L13 60H0V47L47 0z" fill="${W}"/>`,
  R: `<path d="M0 0h60v60H0z" fill="${R}"/><path d="M24 0h12v24h24v12H36v24H24V36H0V24h24z" fill="${Y}"/>`,
  I: `<path d="M0 0h60v60H0z" fill="${Y}"/><circle cx="30" cy="30" r="15" fill="${K}"/>`,
  N: `<path d="M0 0h60v60H0z" fill="${W}"/>${[0, 1, 2, 3].flatMap(y => [0, 1, 2, 3].filter(x => (x + y) % 2 === 0).map(x => `<path d="M${x * 15} ${y * 15}h15v15h-15z" fill="${B}"/>`)).join('')}`
};
const line = (word, gap = 74) => [...word].map((c, i) => c === ' ' ? '' : `<g transform="translate(${i * gap} ${(-32 + 224 * ((i * gap + 50) / 780) * (1 - (i * gap + 50) / 780)).toFixed(1)}) rotate(${((word.length / 2 - i) * 1.500).toFixed(1)})" class="fl" style="--d:${(i * -.35).toFixed(2)}s">${FLAG[c]}</g>`).join('');

export const site = {
  slug: 'ace-marine', name: 'Ace Marine', cuisine: 'Boat repair', type: 'Boat repair', area: 'Pearce Road', service: true,
  tag: 'We fix surf boats, wakeboard boats and sterndrives.',
  about: 'We’ve been keeping Austin boats on the water since 2001. Surf and wakeboard boats are what we do most, and we work on sterndrives, too. Engines, drive trains, fiberglass, vinyl, even the trailer it rides in on. The one thing we don’t touch is outboards. We’ll tell you that up front, before you hook up the truck.',
  address: [['', '2813 Pearce Rd, Austin, TX 78730']],
  phone: [['', '(512) 349-2231']],
  hours: ['Mon–Fri: 9 AM – 4 PM', 'Sat–Sun: Closed'],
  menu: [
    ['Boats we work on', [
      ['Surf boats', 'Our specialty', '', '@am1'],
      ['Wakeboard boats', 'Also our specialty', '', '@am2'],
      ['Sterndrive boats', 'No outboards, sorry', '', '@am3']]],
    ['What we do to them', [
      ['Routine maintenance', '', '', '@am4'],
      ['Engine service', '', '', '@am5'],
      ['Drive train service', '', '', '@am6'],
      ['Fiberglass repair', 'About that dock', '', '@am9'],
      ['Vinyl repair', '', '', '@am8'],
      ['Trailer repair', '', '', '@am7']]]]
};
export const layout = {
  pal: ['#f6f0df', K, R, W, B, W, Y, K], font: 'Saira Stencil One|Saira',
  head: 'bar', band: 'none', menu: 'checker', about: 'overlap', visit: 'cards', form: 'quote', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Ace', 'Marine'], shots: [['@amhero', 'A boat carving a wide turn, seen from above']], card: '@amhero', pics: [['@amab', 'Lake Austin winding between green hills']],
  feature: 'wake', title: ['Make some waves'], lead: ['Push the throttle, or poke the lake with your finger. The lake doesn’t mind.'], link: ['Make waves']
};
export const drawing = {
  scene: `<svg class="hal" viewBox="-20 -60 780 170" aria-hidden="true"><path d="M-20-34Q370 78 760-34" fill="none" stroke="${K}" stroke-width="4"/>${line('ACE MARINE')}</svg><i class="lk" aria-hidden="true"></i>`,
  art: `<svg class="buoy" viewBox="0 0 160 220" aria-hidden="true"><path d="M30 190L58 40h44l28 150z" fill="${R}"/><path d="M42 126h76l8 44H34z" fill="${W}"/><path d="M80 40V10" stroke="${K}" stroke-width="6"/><circle cx="80" cy="10" r="11" fill="${Y}"/><ellipse cx="80" cy="192" rx="66" ry="19" fill="${K}"/></svg>`,
  edge: ['up', 160, 56, `<path d="M0 56V30Q20 4 48 14 28 22 40 36 66 44 80 30 100 4 128 14 108 22 120 36 146 44 160 30V56z" fill="${B}"/>`]
};
