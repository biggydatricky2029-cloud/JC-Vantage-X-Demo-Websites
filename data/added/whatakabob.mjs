// WhataKabob: a Persian rug, with the plate as its medallion. The blues, roses and golds are Persia's own.
const rose = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cy="-13" rx="8" ry="13" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="${d}"/></g>`;
const along = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
const corner = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0h150q-14 30-44 34-2 32-36 36-4 34-36 38-4 30-34 42z" fill="#1f3fbf"/><path d="M8 8h112q-14 20-38 22-4 26-28 30-4 26-26 30-4 18-20 28z" fill="none" stroke="#ffc22e" stroke-width="5"/>${rose(36, 36, 1, '#ff8fc0', '#ffc22e')}</g>`;

export const site = {
  slug: 'whatakabob', name: 'WhataKabob', cuisine: 'Persian, Middle Eastern', type: 'Restaurant', area: 'Southeast Austin',
  tag: 'Persian kabobs, saffron and basmati on Comsouth Drive.',
  about: 'Our koobideh is ground beef and lamb seasoned with onion and spices, then flame-grilled. Get it over basmati with grilled tomatoes, onions and fresh herbs, or in a sandwich on a roll or lavash. And there’s saffron in everything from the chicken to the lemonade.',
  address: [['', '3400 Comsouth Dr, Austin, TX 78744']],
  phone: [['', '(512) 730-1197']],
  order: ['https://www.doordash.com/store/whatakabob-3400-comsouth-dr-austin-36370847/82195157/', 'Order on DoorDash'],
  social: 'https://www.instagram.com/whatakabob.atx',
  hours: ['Mon–Sat: 11 AM – 8:30 PM'],
  menu: [
    ['Rice plates', [
      ['Mixed kabobs', 'Saffron chicken and koobideh over basmati with grilled tomatoes, onions and herbs', 18.99, '@wkmix'],
      ['Beef and lamb kabob', 'Chelo kabob, over basmati rice', 19.99, '@wkbeef'],
      ['Saffron chicken kabob', 'Chelo joojeh, over basmati rice', 18.99, '@wkchick']]],
    ['Sandwiches and bowls', [
      ['Koobideh sandwich', 'Flame-grilled ground beef and lamb', 14.49, '@wksand'],
      ['Joojeh sandwich', 'Saffron chicken', 13.99, '@wkjsand'],
      ['Golden chicken schnitzel sandwich', '', 11.99, '@wkschn'],
      ['Falafel sandwich', '', 12.99, '@wkfsand'],
      ['Loaded fries bowl', 'With grilled kabob or falafel', 6.99, '@wkfries'],
      ['Aash reshteh', 'Vegetable noodle soup, for a limited time', 4.99, '@wkaash']]],
    ['Skewers and sides', [
      ['Koobideh skewers', 'Two, beef and lamb', 7.99, '@wkskew'],
      ['Joojeh skewers', 'Two, saffron chicken', 5.99, '@wkjskew'],
      ['Falafel', 'Four pieces', 4.99, '@wkfal'],
      ['Dolma', 'Four pieces', 4.99, '@wkdol'],
      ['Salad Shirazi', '', 3.49, '@wkshir'],
      ['Mast-o-khiar', 'Yogurt with cucumber', 3.49, '@wkmast'],
      ['Basmati rice', '32 ounces', 9.49, '@wkrice'],
      ['Fries', '', 2.99, '@wkfry']]],
    ['Sweets and drinks', [
      ['Pistachio baklava', 'Four pieces', 4.99, '@wkbak'],
      ['Shole zard', 'Saffron rice pudding', 2.99, '@wkshole'],
      ['Doogh', 'Persian yogurt drink', 3.49, '@wkdoogh'],
      ['Saffron lemonade', '12 ounces', 3.49, '@wklem']]]]
};
export const layout = {
  pal: ['#1f3fbf', '#fff3dc', '#ff6fae', '#2b0517', '#3c0b22', '#ffe9cf', '#ffc22e', '#2b1405'], font: 'Lalezar|Vazirmatn',
  head: 'bar', band: 'none', menu: 'drawers', about: 'overlap', visit: 'split', form: 'cater', foot: 'row', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@wkmix', 'Koobideh and saffron chicken over basmati rice']], pics: [['@wkisf', 'A tiled mosque and minarets in Isfahan']],
  feature: 'mangal', title: ['Work the grill'], lead: ['Turn each skewer when it goes golden. You have 25 seconds.'], link: ['Work the grill']
};
export const drawing = {
  art: `<svg class="rug" viewBox="0 0 760 600" aria-hidden="true"><g stroke="#ffe9cf" stroke-width="4" stroke-linecap="round">${along(42, i => `<path d="M34 ${22 + i * 13.500}H${6 + i % 3 * 5}M726 ${22 + i * 13.500}h${28 - i % 3 * 5}"/>`)}</g><path d="M32 14h696v572H32z" fill="#3c0b22"/><path d="M44 26h672v548H44z" fill="none" stroke="#ffc22e" stroke-width="5"/>${along(13, i => rose(76 + i * 50.600, 52, .72, i % 2 ? '#ff6fae' : '#ffc22e', '#fff3dc') + rose(76 + i * 50.600, 548, .72, i % 2 ? '#ff6fae' : '#ffc22e', '#fff3dc'))}${along(9, i => rose(70, 100 + i * 50, .72, i % 2 ? '#ffc22e' : '#ff6fae', '#fff3dc') + rose(690, 100 + i * 50, .72, i % 2 ? '#ffc22e' : '#ff6fae', '#fff3dc'))}<path d="M98 80h564v440H98z" fill="#b3123f"/><path d="M106 88h548v424H106z" fill="none" stroke="#ffe9cf" stroke-width="4" stroke-dasharray="12 8"/>${corner(114, 96, 0)}${corner(646, 96, 90)}${corner(646, 504, 180)}${corner(114, 504, 270)}<g fill="none" stroke="#ff8fc0" stroke-width="5" stroke-linecap="round"><path d="M300 126q36 24 80 0 44 24 80 0M300 474q36-24 80 0 44-24 80 0M150 262q28 38 0 76M610 262q-28 38 0 76"/></g>${along(16, i => { const a = i * Math.PI / 8; return `<circle cx="${(380 + 176 * Math.cos(a)).toFixed(1)}" cy="${(300 + 176 * Math.sin(a)).toFixed(1)}" r="35" fill="#ffc22e"/>`; })}${along(16, i => { const a = i * Math.PI / 8; return `<circle cx="${(380 + 172 * Math.cos(a)).toFixed(1)}" cy="${(300 + 172 * Math.sin(a)).toFixed(1)}" r="26" fill="#1f3fbf"/>`; })}<circle cx="380" cy="300" r="172" fill="#1f3fbf"/></svg>`,
  // The fringe of the rug
  edge: ['down', 96, 74, '<path d="M0 0h96v9H0z" fill="#ffc22e"/><path d="M0 9h96v7H0z" fill="#ff6fae"/><g stroke="#ffe9cf" stroke-width="3.500" stroke-linecap="round" fill="none"><path d="M12 16l12 14 12-14M24 30v6M17 38l-4 30M24 38v34M31 38l4 30M60 16l12 14 12-14M72 30v6M65 38l-4 30M72 38v34M79 38l4 30"/></g><g fill="#ffc22e"><circle cx="24" cy="36" r="6"/><circle cx="72" cy="36" r="6"/></g>']
};
