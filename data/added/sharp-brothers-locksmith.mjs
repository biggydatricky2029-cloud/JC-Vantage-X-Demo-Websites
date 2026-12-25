// Sharp Brothers Locksmith, set up in 1975: a supergraphic that bends into a keyhole.
const S = ['#5a2a14', '#d4481c', '#eda71f', '#1f7f78'], K = '#3b1a0d', P = '#f8e4bb';
// One stripe of the supergraphic. d moves it outward, so four of them stay parallel all the way round.
const cx = 320, cy = 215, R = 165, rf = 150, yl = 590.4, fx = 100, fy = 440.4, ux = .6984, uy = -.7156, n = x => +x.toFixed(1);
const stripe = d => { const a = [n(fx + ux * (rf - d)), n(fy + uy * (rf - d))]; return `M-2600 ${yl - d}H${fx}A${rf - d} ${rf - d} 0 0 0 ${a}A${R + d} ${R + d} 0 1 1 ${n(2 * cx - a[0])} ${a[1]}A${rf - d} ${rf - d} 0 0 0 ${2 * cx - fx} ${yl - d}H3400`; };
const hole = (k => { const q = v => +(v / 660).toFixed(4), a = [fx + ux * (rf + 15), fy + uy * (rf + 15)]; return `M${q(fx)} ${q(yl + 15)}A${q(rf + 15)} ${q(rf + 15)} 0 0 0 ${q(a[0])} ${q(a[1])}A${q(R - 15)} ${q(R - 15)} 0 1 1 ${q(2 * cx - a[0])} ${q(a[1])}A${q(rf + 15)} ${q(rf + 15)} 0 0 0 ${q(2 * cx - fx)} ${q(yl + 15)}z`; })();

export const site = {
  slug: 'sharp-brothers-locksmith', name: 'Sharp Brothers Locksmith', cuisine: 'Locks, keys and safes', type: 'Locksmith', area: 'South Austin', service: true,
  tag: 'Locks and keys for houses, cars, boats and even airplanes. Since 1975.',
  about: 'We’re family-owned, and we’ve been doing this since 1975. We cut keys, fix locks and set up master systems for homes and businesses. We also work on cars, motorcycles, boats and airplanes. Estimates are free, and there’s a military discount.',
  address: [['', '507 W Mary St, Austin, TX 78704']],
  phone: [['', '(512) 447-1061']],
  hours: ['Mon–Fri: 8 AM – 4 PM', 'Sat–Sun: Closed'],
  menu: [
    ['Locks', [
      ['New locks', '', '', '@slinst'],
      ['Lock repair', '', '', '@slrep'],
      ['Smart locks', '', '', '@slsmart'],
      ['Master keying', '', '', '@slhole']]],
    ['Keys', [
      ['Key copies', '', '', '@slkeys'],
      ['Broken key removal', '', '', '@slold'],
      ['Key repair', '', '', '@slcar'],
      ['Chip keys and remotes', '', '', '@slremote']]],
    ['We work on', [
      ['Homes', '', '', '@slhome'],
      ['Businesses', '', '', '@slbiz'],
      ['Cars', '', '', '@slign'],
      ['Motorcycles', '', '', '@slmoto'],
      ['Boats', '', '', '@slboat'],
      ['Airplanes', '', '', '@slair'],
      ['Safes', '', '', '@slsafe']]]]
};
export const layout = {
  pal: [P, K, '#c63d14', '#ffffff', K, P, '#eda71f', K], font: 'Sonsie One|Prompt',
  head: 'sign', band: 'facts', menu: 'circles', about: 'statement', visit: 'cards', form: 'quote', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Sharp', 'Brothers', 'Locksmith'], card: '@slkeys',
  shots: [['@slhome', 'A house'], ['@slboat', 'A wooden speedboat'], ['@slair', 'A small airplane'], ['@slmoto', 'A motorcycle'], ['@slbiz', 'A small storefront'], ['@slkeys', 'A pile of old keys']], pics: [['@slsign', 'An old neon keys and locksmith sign']],
  feature: 'keyway', title: ['File a key that fits'], lead: ['Every pin has to stop right at the line. File too deep and you’ll need a new blank.'], link: ['Cut a key']
};
export const drawing = {
  art: `<svg class="super" viewBox="0 0 660 660" aria-hidden="true"><defs><clipPath id="khole" clipPathUnits="objectBoundingBox"><path d="${hole}"/></clipPath></defs>${S.map((c, i) => `<path d="${stripe(i * 30)}" fill="none" stroke="${c}" stroke-width="30.500"/>`).join('')}</svg>`,
  seal: '<path d="M100 62a22 22 0 0 0-10 41.600L82 142h36l-8-38.400A22 22 0 0 0 100 62z" style="fill:#eda71f"/>',
  // The cuts along a key
  edge: ['up', 300, 62, `<path d="M0 62V22h26l15 20h12l16-34h24l17 38h10l13-18h26l16 26h12l17-40h22l13 16h20l14 18h10l17-26V62z" fill="${K}"/><path d="M0 22h26l15 20h12l16-34h24l17 38h10l13-18h26l16 26h12l17-40h22l13 16h20l14 18h10l17-26" fill="none" stroke="#eda71f" stroke-width="6" stroke-linejoin="round"/>`]
};
