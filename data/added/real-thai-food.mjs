// Real Thai Food: a tuk-tuk rolls past golden temple roofs as you scroll.
const roof = (x, w, h) => `<g transform="translate(${x} 0)"><path d="M0 300V${300 - h * .4}L${w / 2} ${300 - h}L${w} ${300 - h * .4}V300z" fill="#7c1f8c"/><path d="M${-w * .12} ${300 - h * .36}Q${w * .2} ${300 - h * .56} ${w / 2} ${300 - h - 14}Q${w * .8} ${300 - h * .56} ${w * 1.12} ${300 - h * .36}L${w * .94} ${300 - h * .36}Q${w * .7} ${300 - h * .5} ${w / 2} ${300 - h * .78}Q${w * .3} ${300 - h * .5} ${w * .06} ${300 - h * .36}z" fill="#ffc21f"/><path d="M${w / 2 - 4} ${300 - h - 10}q-14-26 6-44-4 22 6 44z" fill="#ffc21f"/><path d="M${w * .3} 300v-${h * .22}h${w * .12}v${h * .22}zM${w * .58} 300v-${h * .22}h${w * .12}v${h * .22}z" fill="#ffc21f" opacity=".9"/></g>`;
const petal = (x, c, d) => `<path d="M${x} 74q-22-26 0-60 22 34 0 60z" fill="${c}"/><path d="M${x} 70q-9-18 0-40 9 22 0 40z" fill="${d}"/>`;

export const site = {
  slug: 'real-thai-food', name: 'Real Thai Food', cuisine: 'Thai', type: 'Food truck', area: 'East Austin',
  tag: 'Noodles, curries and fried rice from a truck on East 12th.',
  about: 'The truck’s on East 12th, and we’re cooking six days a week, 11 to 9. People come for the pad Thai and tom yum. Noodle dishes come with your choice of chicken, beef, shrimp or tofu.',
  address: [['', '1108 E 12th St, Austin, TX 78702']],
  phone: [['', '(512) 705-6489']],
  order: ['https://www.doordash.com/store/real-thai-food-austin-25433892/', 'Order on DoorDash'],
  hours: ['Tue–Sun: 11 AM – 9 PM', 'Mon: Closed'],
  menu: [
    ['To start', [
      ['Chicken wings', '', 10, '@rtwing'],
      ['Papaya salad', '', 10, '@rtpap'],
      ['Egg rolls', 'Pork or vegetarian', 8, '@rtpegg'],
      ['Golden cheese rolls', 'Cream cheese, crab and scallion, fried in egg roll skins', 8, '@rtcheese'],
      ['Tom kha', 'Mild coconut soup with galangal, lime leaf and cilantro. Shrimp, chicken or soft tofu', 13, '@rtkha'],
      ['Tom yum', 'Spicy soup', 13, '@rtyum']]],
    ['Noodles', [
      ['Pad Thai', '', 13, '@rtpad'],
      ['Pad kee mao', 'Flat rice noodles with bell pepper, onion, broccoli, fresh chili, garlic and basil', 13, '@rtkee'],
      ['Pad see ew', 'Flat rice noodles with egg, garlic, broccoli and Chinese broccoli', 13, '@rtsee'],
      ['Pad woon sen', 'Glass noodles with egg, garlic, cabbage, broccoli, carrots, celery and green onion', 13, '@rtwoon']]],
    ['Stir-fries', [
      ['Thai kra-pow', '', 15, '@rtkrapow'],
      ['Thai kra-tiam', '', 13, '@rtkratiam'],
      ['Pad cashew', '', 13, '@rtcash'],
      ['Pad broccoli', '', 13, '@rtbroc'],
      ['Pad pak', '', 13, '@rtpak']]],
    ['Curries', [
      ['Panang curry', 'Mild, with red bell pepper, green beans and carrots', 14, '@rtpan'],
      ['Massaman curry', 'Mild, with potatoes, onion, carrots and peanuts', 14, '@rtmass'],
      ['Red curry', '', 14, '@rtred'],
      ['Yellow curry', '', 14, '@rtyel'],
      ['Green curry', '', 14, '@rtgreen']]],
    ['Fried rice', [
      ['Thai fried rice', '', 13, '@rtfr'],
      ['Basil fried rice', '', 13, '@rtbas'],
      ['Pineapple fried rice', 'With egg, onion, tomato, cashews, yellow curry and raisins', 13, '@rtpine'],
      ['Bacon fried rice', '', 13, '@rtbac'],
      ['Crab fried rice', '', 16, '@rtcrab']]],
    ['Drinks', [
      ['Thai iced tea', 'Classic or green', 6, '@rttea'],
      ['Thai iced coffee', '', 6, '@rtcof']]]]
};
export const layout = {
  pal: ['#e7adff', '#2c0a42', '#b01245', '#ffffff', '#2c0a42', '#ffeec2', '#ffc21f', '#2c0a42'], font: 'Chonburi|Sarabun',
  head: 'bar', band: 'none', menu: 'spotlight', sections: true, about: 'split', visit: 'postcard', form: 'basic', foot: 'row', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  shots: [['@rtpad', 'Pad Thai with peanuts and lime']], pics: [['@rtmkt', 'Tropical fruit piled up at a market']],
  feature: 'mortar', title: ['What are you craving?'], lead: ['Set the balance and we’ll name the dish.'], link: ['Find your dish']
};
export const drawing = {
  scene: `<svg class="wat" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="1110" cy="120" r="96" fill="#ff8f4f"/>${roof(60, 210, 170)}${roof(330, 300, 246)}${roof(720, 190, 150)}${roof(960, 270, 214)}${roof(1270, 200, 164)}<path d="M0 286h1440v14H0z" fill="#2c0a42"/></svg><svg class="tuktuk" viewBox="0 0 260 170" aria-hidden="true"><path d="M44 34h150q18 0 26 18l20 50v28H26V52q0-18 18-18z" fill="#17a86b"/><path d="M36 26h170q10 0 12 10H26q0-10 10-10z" fill="#ffc21f"/><path d="M58 48h52v36H58zM122 48h62l18 36h-80z" fill="#fff6dc"/><path d="M26 92h214v12H26z" fill="#ffc21f"/><path d="M40 112h60v12H40z" fill="#b01245"/><circle cx="232" cy="112" r="8" fill="#fff3b0"/><g class="wh"><circle cx="66" cy="136" r="24" fill="#20082f"/><circle cx="66" cy="136" r="10" fill="#e7adff"/><path d="M66 116v40M46 136h40" stroke="#e7adff" stroke-width="4"/></g><g class="wh"><circle cx="204" cy="136" r="24" fill="#20082f"/><circle cx="204" cy="136" r="10" fill="#e7adff"/><path d="M204 116v40M184 136h40" stroke="#e7adff" stroke-width="4"/></g></svg>`,
  edge: ['down', 168, 74, `<path d="M0 0h168v8H0z" fill="#ffc21f"/><g transform="rotate(180 84 41)">${petal(21, '#ff8fc0', '#ffd6e8')}${petal(63, '#b01245', '#ff7aa8')}${petal(105, '#ff8fc0', '#ffd6e8')}${petal(147, '#b01245', '#ff7aa8')}</g>`]
};
