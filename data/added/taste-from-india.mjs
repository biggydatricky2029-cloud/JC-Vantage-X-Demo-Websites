// Taste From India: a painted auto-rickshaw, parked downtown after midnight.
const flower = (x, y, r, c, d = '#ffd23f', n = 8) => `<g transform="translate(${x} ${y})">${Array.from({length: n}, (_, i) => `<ellipse cy="${-r * .62}" rx="${r * .32}" ry="${r * .5}" fill="${c}" transform="rotate(${i * 360 / n})"/>`).join('')}<circle r="${r * .34}" fill="${d}"/></g>`;
const beads = (x0, x1, y, dip, n, cs) => Array.from({length: n}, (_, i) => { const t = i / (n - 1), x = x0 + (x1 - x0) * t; return `<circle cx="${x.toFixed(1)}" cy="${(y + Math.sin(t * Math.PI) * dip).toFixed(1)}" r="${i % 2 ? 9 : 12}" fill="${cs[i % cs.length]}"/>`; }).join('');
const P = '#e8246a', Y = '#ffc62e', T = '#12b8a6', N = '#21093d', K = '#fff0d2';

export const site = {
  slug: 'taste-from-india', name: 'Taste From India', cuisine: 'Indian, halal', type: 'Food truck', area: 'Downtown',
  tag: 'Butter chicken and samosas until 3:30 in the morning.',
  about: 'Our truck is on East 7th Street, and it’s open until 3:30 in the morning, Tuesday through Saturday. Everything is zabiha halal. Get a tikka masala plate, a kebab roll for the walk, or a pair of samosas with tamarind chutney.',
  address: [['', '519 E 7th St, Austin, TX 78701']],
  phone: [['', '(512) 547-6437']],
  order: ['https://www.doordash.com/store/taste-from-india-austin-1210269/', 'Order on DoorDash'],
  hours: ['Tue–Sat: 7 PM – 3:30 AM', 'Sun: 7 PM – 12 AM', 'Mon: Closed'],
  menu: [
    ['Plates and rice', [
      ['Butter chicken', '', 16, '@tibut'],
      ['Chicken tikka masala plate', '', 13.99, '@tictm'],
      ['Chicken biryani', 'Basmati rice cooked with herbs', 14.99, '@tibir'],
      ['Lamb over rice', '', 14.99, '@tilamb'],
      ['Chicken curry plate', '', 13.99, '@ticur'],
      ['Palak paneer over rice', '', 13.99, '@tipal'],
      ['Paneer tikka masala with rice', '', 12.99, '@tiptm'],
      ['Lentils and rice', 'Dal pulao', 10.99, '@tidal'],
      ['Vegan rice', '', 7.99, '@tiveg', {tags: 'vg'}]]],
    ['Rolls and wraps', [
      ['Chicken kebab roll', '', 11.99, '@tiroll'],
      ['Lamb wrap', '', 11.99, '@tilwrap'],
      ['Paneer roll', 'Paneer, salad and tamarind chutney wrapped in naan', 10.99, '@tiprol']]],
    ['Small and sweet', [
      ['Veggie samosas', 'Two, with salad, tamarind chutney and raita', 6.99, '@tisam'],
      ['Fries', '', 5.99, '@tifry'],
      ['Naan', '', [['Plain', 1.99], ['Garlic', 2.99]], '@tigarl'],
      ['Raita', '', 2, '@tiraita'],
      ['Gulab jamun', 'Four pieces', 7.99, '@tigulab'],
      ['Cold drinks', '', [['Mexican Coke or Topo Chico', 3.99], ['Canned soda or water', 2]], '@tidrink']]]]
};
export const layout = {
  pal: [N, K, '#ff4d8d', N, Y, '#2b0a2f', T, '#0d1b2a'], font: 'Modak|Hind Siliguri',
  head: 'blocks', band: 'tilt', menu: 'trail', about: 'overlap', visit: 'ticket', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@tibut', 'Butter chicken in a copper pan']], pics: [['@tirick', 'A yellow and green auto-rickshaw']],
  feature: 'rickshaw', title: ['Get there before 3:30'], lead: ['Tap to hop. Grab the samosas, miss the potholes.'], link: ['Night drive']
};
export const drawing = {
  scene: `<svg class="town" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${Array.from({length: 17}, (_, i) => { const h = 150 + (i * 97) % 210, x = i * 88 - 20; return `<path d="M${x} ${450 - h}h84v${h}h-84z" fill="${i % 2 ? '#371466' : '#2d0f55'}"/>${Array.from({length: 12}, (_, k) => (i * 7 + k * 5) % 4 ? '' : `<path d="M${x + 14 + k % 3 * 22} ${470 - h + (k / 3 | 0) * 34}h12v16h-12z" fill="${(i + k) % 3 ? Y : '#ff8db8'}"/>`).join('')}`; }).join('')}<path d="M0 450h1440v70H0z" fill="#12041f"/><path d="M0 482h1440" stroke="${Y}" stroke-width="7" stroke-dasharray="70 54"/></svg>`,
  art: `<svg class="tuk" viewBox="0 0 600 660" aria-hidden="true"><g fill="#0d0317"><rect x="72" y="560" width="62" height="84" rx="22"/><rect x="466" y="560" width="62" height="84" rx="22"/><rect x="262" y="548" width="76" height="104" rx="28"/></g><g stroke="#cfd3dd" stroke-width="8" fill="#0d0317"><path d="M98 300L42 268M502 300l56-32" fill="none"/><rect x="8" y="226" width="42" height="62" rx="14"/><rect x="550" y="226" width="42" height="62" rx="14"/></g><path fill-rule="evenodd" d="M92 150h416v242H92zM128 176h344q12 0 12 12v170q0 12-12 12H128q-12 0-12-12V188q0-12 12-12z" fill="${T}"/><path d="M78 152Q84 34 300 28t222 124z" fill="${Y}"/><path d="M160 150Q176 62 212 48M440 150q-16-88-52-102M300 150V30" stroke="${P}" stroke-width="16" fill="none"/>${Array.from({length: 12}, (_, i) => `<path d="M${72 + i * 38} 146h38q0 34-19 34t-19-34z" fill="${[P, K, T][i % 3]}"/><path d="M${91 + i * 38} 178v20" stroke="${Y}" stroke-width="7" stroke-linecap="round"/>`).join('')}<path d="M62 386h476q18 0 20 20l12 130q2 28-26 28H56q-28 0-26-28l12-130q2-20 20-20z" fill="${P}"/><path d="M50 410h500l3 26H47z" fill="${Y}"/>${Array.from({length: 17}, (_, i) => `<path d="M${54 + i * 30} 423l13-11 13 11-13 11z" fill="${i % 2 ? T : N}"/>`).join('')}${flower(300, 478, 44, K, Y, 10)}${flower(222, 480, 25, Y, T)}${flower(378, 480, 25, Y, T)}<g class="lamp"><circle cx="122" cy="484" r="74" fill="#fff3b0" opacity=".28"/><circle cx="478" cy="484" r="74" fill="#fff3b0" opacity=".28"/></g><g stroke="#cfd3dd" stroke-width="8" fill="#fff8d8"><circle cx="122" cy="484" r="40"/><circle cx="478" cy="484" r="40"/></g><rect x="212" y="528" width="176" height="42" rx="8" fill="${Y}" stroke="${N}" stroke-width="6"/><text x="300" y="559" text-anchor="middle" fill="${N}" style="font:700 29px var(--body);letter-spacing:4px">ATX 519</text>${beads(104, 496, 372, 40, 25, ['#ff9d1f', '#ffd23f', '#ff7a1a'])}</svg>`,
  // Marigold garlands
  edge: ['down', 200, 118, `<path d="M0 0h200v16H0z" fill="var(--prev)"/>${beads(0, 200, 16, 40, 13, ['#e8246a', '#ff7a1a', '#c71f58'])}<path d="M100 60v18" stroke="#1b7a4a" stroke-width="6"/><path d="M100 74q24 20 0 44-24-24 0-44z" fill="#1b7a4a"/><g transform="translate(0 14)"><path d="M0 0v34" stroke="#1b7a4a" stroke-width="6"/><circle cy="42" r="13" fill="#ff7a1a"/><circle cy="64" r="10" fill="#e8246a"/></g><g transform="translate(200 14)"><path d="M0 0v34" stroke="#1b7a4a" stroke-width="6"/><circle cy="42" r="13" fill="#ff7a1a"/><circle cy="64" r="10" fill="#e8246a"/></g>`]
};
