// Tony's Jamaican Food: a sound system, with the jerk chicken in the big speaker.
const cone = (x, y, r, c = '#1b1b18') => `<g class="cone" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#0b0b0a"/><circle cx="${x}" cy="${y}" r="${r * .88}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * .66}" fill="#2b2b27"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="none" stroke="#45453e" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .3}" fill="#0b0b0a"/><path d="M${x - r * .16} ${y - r * .12}a${r * .2} ${r * .2} 0 0 1 ${r * .22}-${r * .08}" stroke="#77776c" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}"/><rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${h - 14}" rx="8" fill="none" stroke="#0003" stroke-width="4"/>${[[12, 12], [w - 12, 12], [12, h - 12], [w - 12, h - 12]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="4" fill="#fff8"/>`).join('')}`;
const bars = [54, 78, 40, 90, 66, 30, 72, 86, 48, 62, 36, 80];

export const site = {
  slug: 'tonys-jamaican-food', name: 'Tony’s Jamaican Food', cuisine: 'Jamaican', type: 'Food truck', area: 'East Austin',
  tag: 'Jerk chicken, curry goat and oxtail on East 11th.',
  about: 'Since 2012 we’ve been handing traditional Jamaican food out of the window: jerk chicken with rice and peas, curry goat, oxtail and fried plantains. Eat outside, or take it home.',
  address: [['', '1124 E 11th St, Austin, TX 78702']],
  phone: [['', '(512) 945-5090']],
  order: ['https://www.ubereats.com/store/tonys-jamaican-food-downtowns/upk5HM8FVc6Y60V9oUtVmQ', 'Order on Uber Eats'],
  social: ['https://www.instagram.com/tonyjamaicanfood/', 'https://www.facebook.com/p/Tonys-Jamaican-Food-100080135721620/'],
  hours: ['Thu: 12:30 – 9 PM', 'Fri–Sat: 2 – 9 PM', 'Sun: 12:30 – 8 PM', 'Mon–Wed: Closed'],
  menu: [
    ['Meals', [
      ['Jerk chicken meal', 'Spicy jerk chicken with rice and peas, steamed cabbage and fried sweet plantains', 16, '@tojerk'],
      ['Curry chicken meal', 'Chicken and carrots in yellow curry gravy', 16, '@tocurry'],
      ['Brown stew chicken meal', 'Chicken and carrots in brown stew gravy', 16, '@tostew'],
      ['Jerk pork meal', 'Diced pork in jerk seasoning, with more jerk sauce on top', 16, '@topork'],
      ['Oxtail meal', '', [['Regular', 21], ['Large', 28]], '@toox'],
      ['Curry goat meal', '', [['Regular', 21], ['Large', 28]], '@togoat'],
      ['Veggie meal', '', 15, '@toveg'],
      ['Combo', 'Two meats on one plate', [['Jerk and curry chicken', 18], ['Oxtail and jerk chicken', 24], ['Curry goat and jerk chicken', 25], ['Curry goat and oxtail', 28]], '@tocombo']]],
    ['Sides', [
      ['Rice and peas', '', 6, '@torice'],
      ['Fried plantains', 'Seven pieces', 5, '@toplan'],
      ['Roti', '', 6, '@toroti'],
      ['Jamaican beef patty', '', 5, '@topatty'],
      ['Coco bread', '', 3, '@tococo'],
      ['Steamed veggies', '', 5, '@tosteam'],
      ['Oxtail or curry goat', 'By the pound', 20, '@tolb'],
      ['Jamaican soda', '', 3, '@tosoda']]]]
};
export const layout = {
  pal: ['#11110e', '#fff3c4', '#ffcb05', '#161200', '#0a7036', '#ffffff', '#d3241d', '#ffffff'], font: 'Rammetto One|Asap Condensed',
  head: 'bar', band: 'duo', menu: 'stack', about: 'split', visit: 'split', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer', card: '@tojerk',
  shots: [['@tohero', 'Jerk chicken on a grill over open flames']], pics: [['@tojerk', 'Jerk chicken with rice and peas, corn and lime']],
  feature: 'riddim', title: ['Build a plate, build a riddim'], lead: ['Every dish plays a part. Tap a speaker and turn it up.'], link: ['Play']
};
export const drawing = {
  art: `<svg class="system" viewBox="0 0 600 620" aria-hidden="true">${box(6, 214, 104, 396, '#d3241d')}${box(490, 214, 104, 396, '#d3241d')}${box(120, 60, 360, 128, '#ffcb05')}${box(116, 198, 368, 412, '#0a7036')}${[276, 402, 536].map(y => cone(58, y, 44)).join('')}${[276, 402, 536].map(y => cone(542, y, 44)).join('')}${cone(190, 124, 46)}${cone(410, 124, 46)}<path d="M250 90h100l-16 68h-68z" fill="#0b0b0a"/><path d="M264 102h72l-10 44h-52z" fill="#2b2b27"/><circle cx="300" cy="404" r="176" fill="#0b0b0a"/><circle cx="300" cy="404" r="166" fill="none" stroke="#3a3a34" stroke-width="7"/></svg>`,
  // Levels on the mixing desk
  edge: ['up', 264, 96, `${bars.map((h, i) => { const n = Math.floor(h / 12); return Array.from({length: n}, (_, k) => `<rect x="${i * 22 + 3}" y="${96 - (k + 1) * 12}" width="16" height="9" rx="2" fill="${k > 5 ? '#e0332c' : k > 3 ? '#ffcb05' : '#19a653'}"/>`).join(''); }).join('')}`]
};
