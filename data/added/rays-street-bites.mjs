// Ray's Street Bites: a neon sign at 2 AM and a baked potato in sunglasses.
const N = '#1a0e33', O = '#ff7a2f', Y = '#ffd45c', P = '#ff4fa0', C = '#5ff0ff';
const dome = (x, r) => `<path d="M${x - r} 300V${220 - r * .2}a${r} ${r} 0 0 1 ${r * 2} 0V300z"/><path d="M${x - 2} ${218 - r * 1.200 - 14}h4v18h-4z"/>`;
const tower = (x, h, w = 9) => `<path d="M${x} 300V${300 - h}l${w / 2}-26 ${w / 2} 26V300z"/><path d="M${x - 5} ${300 - h * .72}h${w + 10}v7h-${w + 10}z"/>`;

export const site = {
  slug: 'rays-street-bites', name: 'Ray’s Street Bites', cuisine: 'Turkish street food', type: 'Food truck', area: 'East Cesar Chavez',
  tag: 'Loaded potatoes, charcoal kebabs. Lights on until 3 AM.',
  about: 'We’re a food truck that cooks Turkish street food, late. Start with kumpir, a baked potato loaded until it can’t take any more. The Adana kebab is hand-minced lamb with chili and sumac, grilled over charcoal. The lamb liver wrap has fans. The cig kofte has no meat at all. Wash it down with fermented purple carrot juice, or a raspberry pop if you’re not ready for that.',
  address: [['', '2902 E Cesar Chavez St, Austin, TX 78702']],
  phone: [['', '(774) 383-1514']],
  hours: ['Mon: 4 PM – 2 AM', 'Wed–Thu: 4 PM – 2 AM', 'Fri–Sun: 1:30 PM – 3 AM'],
  note: 'Coming on a Tuesday? Call first.',
  order: ['https://www.ubereats.com/store/rays-street-bites-2902-cesar-chavez-st-e-food-truck-park/BehSy8xTRFWF5JrC1dGN_g', 'Order on Uber Eats'],
  menu: [
    ['Kumpir', [
      ['Istanbul Loaded', 'The baked potato, fully loaded', 15.99, '@rbik'],
      ['Philly Steak', '', 15.99, '@rbps'],
      ['Mega Mash Bowl', 'Pick your own toppings', 8.99, '@rbmb']]],
    ['Toasts and sandwiches', [
      ['Adana Kebab Sandwich', 'Toasted ciabatta, melted cheese, roasted eggplant, red pepper and onion salad', 15.99, '@rbas'],
      ['Egean Mix (Ayvalik)', 'Beef sujuk, salami, sausage, kashkaval cheese and Russian salad', 15.49, '@rbeg'],
      ['Signature Street Toast', '', 13.99, '@rbst']]],
    ['Wraps', [
      ['Lamb Liver Wrap', 'Grilled over charcoal with cumin and paprika', 15.99, '@rblw'],
      ['Adana Kebab Wrap', 'Hand-minced lamb with chili and sumac', 14.99, '@rbaw'],
      ['Vegan Cig Kofte Wrap', 'Made with bulgur', 12.99, '@rbcw', {tags: 'vg'}]]],
    ['Plates', [
      ['Half-Pound Adana Plate', 'With lavash, Turkish rice, onion salad, pickles, charred pepper and roasted eggplant', 22.99, '@rbap'],
      ['Adana Plate', '', 19.99, '@rbap2'],
      ['Beyti Kebab Plate', 'Grilled ground lamb or beef, rolled in lavash', 20.99, '@rbbey'],
      ['Double Beyti Kebap', 'Two Adana skewers in lavash, sliced, with yogurt and tomato sauce', 24.99, '@rbdb'],
      ['Lamb Liver Plate', 'Over charcoal, with cumin and paprika', 19.99, '@rblp'],
      ['Vegan Cig Kofte Plate', 'Made with bulgur', [['For 2', 18.99], ['For 3', 24.99], ['For 4', 29.99]], '@rbcp', {tags: 'vg'}]]],
    ['Ribeye burgers', [
      ['Ray’s Classic', '', 10.99, '@rbb1'],
      ['Ray’s Cheeseburger', '', 11.99, '@rbb2'],
      ['Pastirma BBQ', '', 14.99, '@rbb3'],
      ['Double Grilled Halloumi', '', 14.99, '@rbb4']]],
    ['Desserts', [
      ['Kunefe', '', 9.99, '@rbku'],
      ['Katmer', '', 9.99, '@rbkat'],
      ['Pistachio Baklava', '', 9.99, '@rbbk']]],
    ['Drinks', [
      ['Black Mulberry Refresher', '', 4.99, '@rbmul'],
      ['Ayran', '', 3.99, '@rbay'],
      ['Nigde Raspberry Pop', '', 3.49, '@rbrp'],
      ['Fermented Purple Carrot Juice', 'Trust us', 3.29, '@rbpc']]]]
};
export const layout = {
  pal: [N, '#fff1dc', O, N, '#2a1750', '#fff1dc', Y, N], font: 'Tilt Neon|Rubik',
  head: 'chips', band: 'none', menu: 'sticky', about: 'overlap', visit: 'ticket', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Ray’s', 'Street Bites'], shots: [['@rbhero', 'A baked potato piled with toppings']], card: '@rbhero', pics: [['@rbab', 'Flatbreads puffing up over open flames']],
  feature: 'kumpir', title: ['How much can it hold?'], lead: ['Mash the potato first. Then keep going until something falls off.'], link: ['Load a potato']
};
export const drawing = {
  scene: `<svg class="skyl" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#0f0722">${dome(300, 60)}${dome(210, 34)}${dome(390, 34)}${tower(130, 210)}${tower(462, 210)}${dome(1010, 74)}${dome(900, 40)}${dome(1120, 40)}${tower(820, 236)}${tower(1194, 236)}<path d="M640 300V150h46V120l24-40 24 40v30h46v150z"/><path d="M0 262h1440v38H0z"/></g></svg><svg class="bulbs" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q240 130 480 30T960 30T1440 8" fill="none" stroke="#0f0722" stroke-width="4"/></svg><div class="lamps" aria-hidden="true">${Array.from({length: 19}, (_, i) => { const u = i / 18, y = Math.abs(Math.sin(u * Math.PI * 3)) * 62 + 14; return `<i style="left:${(u * 100).toFixed(1)}%;top:${y.toFixed(0)}px;--c:${[O, Y, P, C][i % 4]};--d:${(i % 5) * .3}s"></i>`; }).join('')}</div>`,
  art: `<svg class="tater" viewBox="0 0 600 560" aria-hidden="true"><path d="M50 300C30 190 120 90 300 92S580 190 552 320 440 530 292 528 66 420 50 300z" fill="#b87333"/><path d="M50 300C66 420 150 526 292 528S538 440 552 320C520 420 420 470 292 470S90 420 50 300z" fill="#9a5a24"/>${[[120, 400], [180, 450], [420, 440], [480, 380], [340, 490], [92, 340]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#7a4318"/>`).join('')}</svg><svg class="shade2" viewBox="0 0 600 560" aria-hidden="true"><path d="M96 318Q300 296 508 318" fill="none" stroke="#0f0722" stroke-width="13"/><path d="M128 312h150q10 0 8 14-6 70-72 72-72 2-84-64-4-22-2-22zM322 312h150q2 0-2 22-12 66-84 64-66-2-72-72-2-14 8-14z" fill="#0f0722"/><path d="M154 330l34 0-26 44M348 330l34 0-26 44" fill="none" stroke="#ffffff70" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M236 440q64 44 128 0" fill="none" stroke="#5a2e10" stroke-width="13" stroke-linecap="round"/></svg>`,
  edge: ['up', 60, 24, `<path d="M0 4h60v20H0z" fill="#2a1750"/><path d="M0 4h60" stroke="${P}" stroke-width="5"/><circle cx="15" cy="13" r="4" fill="${Y}"/><circle cx="45" cy="13" r="4" fill="${O}"/>`]
};
