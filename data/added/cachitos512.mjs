// Cachitos512: a food park at dusk, with string lights and a macaw keeping an eye on the plates.
const bulbs = Array.from({length: 23}, (_, i) => { const x = 20 + i * 64, y = 34 + 34 * Math.sin((x % 480) / 480 * Math.PI); return `<path d="M${x} ${y.toFixed(1)}v10" stroke="#083b46" stroke-width="5"/><circle class="bulb" style="--d:${-(i * 7 % 10) * .3}s" cx="${x}" cy="${(y + 21).toFixed(1)}" r="12" fill="${['#ffd23e', '#ff6b7f', '#ffffff'][i % 3]}"/>`; }).join('');
const macaw = `<svg class="macaw" viewBox="0 0 220 320" aria-hidden="true"><path d="M96 190L78 306q14 10 24-2l18-106z" fill="#0a4aa0"/><path d="M112 196l-4 118q12 8 22-4l6-114z" fill="#1b7fe0"/><path d="M58 112Q54 36 112 32q54 0 52 66 0 74-36 118-24 12-40-10Q60 168 58 112z" fill="#1b7fe0"/><path d="M58 114q-4-52 26-64 22 18 22 56 2 64-6 104-40-40-42-96z" fill="#ffc21f"/><g class="wing"><path d="M100 88q58-4 66 50 2 52-30 102-34-38-38-98z" fill="#0a4aa0"/><path d="M112 128q26 0 44 14M112 154q24 2 42 12M116 180q18 2 32 10M122 206q10 0 18 6" stroke="#5db0ff" stroke-width="6" fill="none" stroke-linecap="round"/></g><path d="M64 78q-4-38 30-46 18 0 26 16-24 4-28 32-14 10-28-2z" fill="#fff"/><path d="M72 58q12-5 22-1M69 68q12-4 20 0" stroke="#083b46" stroke-width="2.500" fill="none"/><circle cx="96" cy="50" r="8" fill="#ffe36b"/><circle cx="96" cy="50" r="4" fill="#111"/><path d="M68 46q-34 0-32 38 2 12 11 15-1-16 19-19z" fill="#16181c"/><path d="M80 34q18-16 46 2l-8 14q-18-14-38-8z" fill="#2f9a47"/><path d="M96 212v16M112 214v16" stroke="#3a3f46" stroke-width="7" stroke-linecap="round"/></svg>`;

export const site = {
  slug: 'cachitos512', name: 'Cachitos512', cuisine: 'Venezuelan', type: 'Food truck', area: 'East Austin',
  tag: 'Venezuelan arepas, cachapas and empanadas at Arbor Food Park.',
  about: 'Pull up a picnic bench at Arbor Food Park. We’re the Venezuelan truck, with stuffed arepas, sweet corn cachapas, empanadas and tequeños, plus mango and passion fruit drinks.',
  address: [['', '1108 E 12th St, Austin, TX 78702']],
  phone: [['', '(512) 417-4410']],
  order: ['https://www.doordash.com/store/cachitos512-austin-26711351/', 'Order on DoorDash'],
  social: 'https://www.instagram.com/cachitos512/',
  hours: ['Wed–Thu: 11 AM – 8 PM', 'Fri: 11 AM – 9 PM', 'Sat: 11 AM – 9:30 PM', 'Sun: 10:30 AM – 5 PM', 'Mon–Tue: Closed'],
  menu: [
    ['Arepas', [
      ['Pelúa', 'Shredded beef and cheese', 11.9, '@capelua'],
      ['Reina pepiada', 'Shredded chicken, avocado, cilantro and mayo', 10.95, '@careina'],
      ['Mechada', 'Shredded chicken or shredded beef', [['Chicken', 10.95], ['Beef', 11.5]], '@camech'],
      ['Vegan arepa', '', 10.95, '@cavegan', {tags: 'vg'}]]],
    ['Cachapas', [
      ['Cachapa con queso', 'Sweet corn pancake with queso de mano, cheese and nata', 13.5, '@cacach'],
      ['Cachapa with meat', '', [['Beef', 16.95], ['Pork and cheese', 16.95], ['Brisket', 18]], '@cacach2']]],
    ['Empanadas and bites', [
      ['Empanadas', '', [['Cheese or chicken', 5.2], ['Beef', 5.5]], '@caemp'],
      ['Empanada de pabellón', 'Shredded beef, black beans, sweet plantain and white cheese', 7, '@caemp2'],
      ['Tequeños', 'Venezuelan cheese sticks', [['Six', 8.95], ['Cilantro sauce trio', 1]], '@cateq'],
      ['Pastelitos', 'Three to an order', 11.95, '@capast'],
      ['Cachito', 'Our namesake, one to an order', 5.95, '@cacachito'],
      ['Churros con Nutella', '', 6.95, '@cachurro']]],
    ['Drinks', [
      ['Coffee', 'Guayoyo is regular black coffee', [['Guayoyo', 3.5], ['Marrón or con leche', 4.25]], '@cacafe'],
      ['Juice of the day', '', 5.99, '@cajuice'],
      ['Frescolita or malta', '', 4, '@casoda']]]]
};
export const layout = {
  pal: ['#2fd0bf', '#062f38', '#c8143a', '#ffffff', '#083b46', '#fff1d0', '#ffd23e', '#2a1a00'], font: 'Spicy Rice|Mukta',
  head: 'pill', band: 'none', menu: 'tickets', sections: true, about: 'split', visit: 'ticket', form: 'cater', foot: 'row', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  shots: [['@careina', 'An arepa stuffed with chicken and avocado'], ['@cacach', 'Corn cakes stacked with cheese'], ['@cachurro', 'Churros with chocolate sauce']], pics: [['@camech', 'An arepa stuffed with shredded beef']],
  feature: 'cachapa', title: ['Flip the cachapa'], lead: ['Pour it, wait for gold, flip. Timing is everything.'], link: ['Flip a cachapa']
};
export const drawing = {
  scene: `<svg class="lights" viewBox="0 0 1440 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 34q120-6 240 34T480 34 720 68 960 34t240 34 240-34" fill="none" stroke="none"/><path d="${Array.from({length: 25}, (_, i) => { const x = i * 60, y = 34 + 34 * Math.sin((x % 480) / 480 * Math.PI); return `${i ? 'L' : 'M'}${x} ${y.toFixed(1)}`; }).join('')}" fill="none" stroke="#083b46" stroke-width="4"/>${bulbs}</svg>`,
  art: macaw,
  // Ears of corn, since cachapas start there
  edge: ['up', 170, 92, `<path d="M20 92Q-8 40 40 14q34 30 14 78z" fill="#2c8a4a"/><path d="M116 92q-26-50 14-78 50 26 22 78z" fill="#2c8a4a"/><path d="M46 92V46q0-38 38-38t38 38v46z" fill="#ffb81f"/>${Array.from({length: 24}, (_, i) => `<rect x="${50 + i % 4 * 18 - (i >> 2) % 2 * 4}" y="${20 + (i >> 2) * 13}" width="14" height="10" rx="4.500" fill="#ffe07a"/>`).join('')}<path d="M10 92q12-34 44-40-2 28-14 40zM160 92q-12-34-44-40 2 28 14 40z" fill="#46b468"/><path d="M0 87h170v5H0z" fill="var(--b)"/>`]
};
