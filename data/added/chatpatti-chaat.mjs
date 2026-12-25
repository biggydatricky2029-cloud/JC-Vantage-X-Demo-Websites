// Chatpatti Chaat: chutney splats, starbursts and a ring of paani puris.
const M = '#c2185b', T = '#6e1a35', G = '#3ecf8e', Y = '#ffc21a', K = '#fff3d6', N = '#2b0a1a';
const burst = (cx, cy, r, q, n, c) => `<path d="M${Array.from({length: n * 2}, (_, i) => { const a = i * Math.PI / n, d = i % 2 ? q : r; return `${(cx + Math.cos(a) * d).toFixed(0)} ${(cy + Math.sin(a) * d).toFixed(0)}`; }).join('L')}z" fill="${c}"/>`;
export const puri = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="40" fill="#b86a1e"/><circle cx="-3" cy="-4" r="36" fill="#eeb052"/><path d="M-26-16q14-20 40-14M-30 4q4 20 22 26" stroke="#ffd98f" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cy="-6" rx="19" ry="15" fill="#7a3d0d"/><ellipse cy="-4" rx="15" ry="10" fill="#6fae2e"/><circle cx="-5" cy="-6" r="3" fill="#c8e06a"/><circle cx="6" cy="-3" r="2.500" fill="#e0452f"/></g>`;
const splat = (x, y, s, c) => `<path d="M0-90C40-96 44-60 78-66 120-70 96-24 120 0 140 30 92 34 88 60 82 96 46 70 22 92-2 116-24 80-50 84-90 88-70 46-100 26-134 0-90-20-88-48-84-86-40-58-30-80-22-96-14-90 0-90z" fill="${c}" transform="translate(${x} ${y}) scale(${s})"/><circle cx="${x + 130 * s}" cy="${y - 80 * s}" r="${15 * s}" fill="${c}"/><circle cx="${x - 120 * s}" cy="${y + 86 * s}" r="${20 * s}" fill="${c}"/>`;

export const site = {
  slug: 'chatpatti-chaat', name: 'Chatpatti Chaat', cuisine: 'Indian street food, chaat', type: 'Food truck', area: 'Anderson Mill',
  tag: 'Crunchy, tangy, spicy, messy. Bring napkins.',
  about: 'Chatpatti is the word for food that’s tangy, spicy and hard to stop eating. That’s chaat: crisp puris and samosas under chutney, yogurt and a shower of sev. We’re at the Anderson Mill food park, with benches outside. Get the dahi puri, the samosa chaat, or a plate of pav bhaji.',
  address: [['', '9313 Anderson Mill Rd, Austin, TX 78729']],
  phone: [['', '(512) 827-1194']],
  order: ['https://www.doordash.com/store/chatpatti-chaat-23574386/', 'Order on DoorDash'],
  social: 'https://www.facebook.com/chatpattichaatatx/',
  hours: ['Wed–Sun: 4 – 9:30 PM', 'Mon–Tue: Closed'],
  menu: [
    ['Chaat', [
      ['Chatpatti special chaat', '', 14.99, '@cpspec'],
      ['Samosa chaat', '', 13.99, '@cpsam'],
      ['Dahi puri', '', 13.99, '@cppap'],
      ['Raj kachori', '', 14.99, '@cpraj'],
      ['Bhel puri', '', 13.99, '@cpbhel'],
      ['Basket chaat', '', 13.99, '@cpbask'],
      ['Hot chaat', 'Masala puri or ragda', 13.99, '@cphot'],
      ['Papdi or sev puri', 'Pick one', 13.99, '@cpsev'],
      ['Ragda patties', '', 13.99, '@cprag'],
      ['Dahi vada', '', 11.99, '@cpdv']]],
    ['Puris and pav', [
      ['Paani puri', '', 11.99, '@cppani'],
      ['Sukha puri', '', 9.49, '@cpsukha'],
      ['Pav bhaji', 'Mashed spiced vegetables with pav buns. An extra pair of buns is $2.49', [['Classic', 14.99], ['Cheese', 15.99]], '@cppav'],
      ['Dabeli', '', 10.99, '@cpdab'],
      ['Vada pav', '', 5.99, '@cpvada'],
      ['Samosas', 'Two, or one in a pav', 6.99, '@cpsamo']]],
    ['Drinks', [
      ['Mango lassi', '', 6.99, '@cplas'],
      ['Thandai', '', 6.99, '@cpthan'],
      ['Sodas', '', [['Thums Up', 2.99], ['Coke, Diet Coke or Sprite', 1.75]], '@cpcan']]]]
};
export const layout = {
  pal: [G, N, M, '#ffffff', T, K, Y, N], font: 'Gasoek One|Mukta Mahee',
  head: 'chips', band: 'tilt', menu: 'stack', about: 'split', visit: 'board', form: 'cater', foot: 'row', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@cppap', 'Dahi puri under yogurt, chutney and sev']], pics: [['@cpspice', 'A round tin of Indian spices']],
  feature: 'puri', title: ['Eat it before it’s soggy'], lead: ['A paani puri doesn’t wait. Tap each one while it’s crisp.'], link: ['Puri dash']
};
export const drawing = {
  scene: `<svg class="splats" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${splat(1330, 120, 1.500, M)}${splat(720, 800, 1.250, Y)}${splat(60, 760, 1.350, T)}${splat(660, 90, .55, '#fff3d6')}${Array.from({length: 46}, (_, i) => `<path d="M${(i * 137) % 1440} ${(i * 211) % 860}q8-9 17-2" stroke="${[Y, M, K][i % 3]}" stroke-width="6" stroke-linecap="round" fill="none" transform="rotate(${i * 47} ${(i * 137) % 1440} ${(i * 211) % 860})"/>`).join('')}</svg>`,
  art: `<svg class="boom" viewBox="0 0 600 600" aria-hidden="true">${burst(300, 300, 298, 236, 20, T)}${burst(300, 300, 270, 218, 20, Y)}</svg><svg class="orbit" viewBox="0 0 600 600" aria-hidden="true">${Array.from({length: 10}, (_, i) => { const a = i * Math.PI / 5; return puri((300 + Math.cos(a) * 246).toFixed(0), (300 + Math.sin(a) * 246).toFixed(0), i % 2 ? 1 : .8); }).join('')}</svg>`,
  // Chutney drips
  edge: ['down', 260, 104, `<path d="M0 0h260v18q-6 60-24 60t-20-44q-8-14-16 0-4 24-18 24t-16-28q-10-16-20 0 0 66-22 66T98 40q-8-14-18 0-2 38-18 38T46 38q-10-14-18 2-2 22-14 22T0 36z" fill="var(--prev)"/><path d="M116 62q6 14-2 24M20 44q4 8-1 12" stroke="#fff6" stroke-width="5" fill="none" stroke-linecap="round"/>`]
};
