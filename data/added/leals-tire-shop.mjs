// Leal's Tire Shop: one enormous tire that rolls as you scroll, checkered flags and road paint.
const N = '#17181c', Y = '#ffd400', R = '#ff3b1f', W = '#ffffff';
const at = (r, a) => `${(300 + Math.cos(a) * r).toFixed(1)} ${(300 + Math.sin(a) * r).toFixed(1)}`;
export const tire = `<svg class="tire" viewBox="0 0 600 600" aria-hidden="true"><defs><path id="wall" d="M300 300m-222 0a222 222 0 1 1 444 0a222 222 0 1 1-444 0"/><linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#aeb6c2"/><stop offset=".55" stop-color="#7c8592"/><stop offset="1" stop-color="#e8ecf2"/></linearGradient></defs>${Array.from({length: 56}, (_, i) => { const a = i * Math.PI / 28; return `<path d="M${at(278, a)}L${at(298, a + .02)}L${at(298, a + .075)}L${at(278, a + .085)}z" fill="#0b0c0e"/>`; }).join('')}<circle cx="300" cy="300" r="284" fill="#202227"/><circle cx="300" cy="300" r="268" fill="none" stroke="#33363d" stroke-width="5"/><circle cx="300" cy="300" r="178" fill="#0d0e10"/><text fill="#fff" style="font:400 45px var(--head);letter-spacing:7px"><textPath href="#wall" startOffset="3%">LEAL’S TIRE SHOP</textPath><textPath href="#wall" startOffset="53%">EAST 7TH STREET</textPath></text><circle cx="300" cy="300" r="172" fill="url(#chrome)"/><circle cx="300" cy="300" r="152" fill="#17181c"/>${Array.from({length: 5}, (_, i) => `<path d="M276 296L250 160q50-22 100 0l-26 136z" fill="url(#chrome)" transform="rotate(${i * 72} 300 300)"/>`).join('')}<circle cx="300" cy="300" r="74" fill="url(#chrome)"/><circle cx="300" cy="300" r="24" fill="${R}"/></svg>`;

export const site = {
  slug: 'leals-tire-shop', name: 'Leal’s Tire Shop', cuisine: 'Tire repair and installation', type: 'Tire shop', area: 'East Austin', service: true,
  tag: 'Flat? We’re on East 7th, seven days a week.',
  about: 'Tires are what we do: repairs, installation, mounting, balancing, rotation and valve stems. We also fix wheels and tire pressure sensors, and we work on tires for 18-wheelers and other big machinery.',
  address: [['', '3502 E 7th St, Austin, TX 78702']],
  phone: [['', '(512) 477-6180']],
  hours: ['Mon–Fri: 7:30 AM – 6 PM', 'Sat: 8 AM – 7 PM', 'Sun: 8 AM – 6 PM'],
  menu: [
    ['Tires', [
      ['Tire repair', '', '', '@ltrep'],
      ['Installation', '', '', '@ltinst'],
      ['Mounting', '', '', '@ltmount'],
      ['Balancing', '', '', '@ltbal'],
      ['Rotation', '', '', '@ltrot']]],
    ['Wheels and more', [
      ['Valve stems', '', '', '@ltvalve'],
      ['Wheel repair', '', '', '@ltwheel'],
      ['Tire pressure sensors', 'TPMS repair', '', '@lttpms'],
      ['18-wheelers and machinery', '', '', '@lt18']]]]
};
export const layout = {
  pal: [N, W, Y, N, Y, N, W, N], font: 'Racing Sans One|Exo 2',
  head: 'blocks', band: 'run', menu: 'strips', about: 'overlap', visit: 'big', form: 'quote', foot: 'crop', flow: ['menu', 'try', 'about', 'visit'],
  shots: [['@lthero', 'Two new tires with deep tread']], pics: [['@ltabout', 'A wall of stacked tires']],
  feature: 'pitstop', title: ['Beat the pit crew'], lead: ['Five nuts off, a new wheel, five nuts on. Tap fast.'], link: ['Pit stop']
};
export const drawing = {
  scene: '<i class="flag" aria-hidden="true"></i>',
  art: tire,
  // Tread blocks
  edge: ['up', 96, 54, `<path d="M0 0h96v54H0z" fill="${N}"/><path d="M4 54L20 6h22L28 54zM52 54L68 6h22L76 54z" fill="${Y}"/><path d="M0 0h96v4H0z" fill="${N}"/><path d="M0 48h96v6H0z" fill="${Y}"/>`]
};
