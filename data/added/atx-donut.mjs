// ATX Donut: a donut arcade. Pixel art, a claw machine, and a donut that eats its way down the menu.
const B = '#2f49f5', D = '#160f38', P = '#ff5fa8', Y = '#ffe03a';
const SPR = ['#ffe03a', '#6ff0ff', '#ffffff', '#8dff6a'];
// A 22 by 22 pixel donut
const pixel = (s, ice = P, dark = '#d93a86') => { let out = ''; for (let y = 0; y < 22; y++) for (let x = 0; x < 22; x++) { const dx = x - 10.5, dy = y - 10.5, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx), edge = 8.6 + Math.sin(a * 7) * .9; if (r > 10.6 || r < 2.9) continue; const k = (x * 7 + y * 13) % 17; const c = r > 9.8 || r < 3.5 ? '#8a4a1a' : r > edge ? '#e9a24c' : k === 0 || k === 6 ? SPR[(x + y) % 4] : dy < -3 && dx < 0 && r > 5.4 && r < 6.6 ? '#ffd0e6' : r > edge - 1 ? dark : ice; out += `<path d="M${x * s} ${y * s}h${s + .4}v${s + .4}h-${s + .4}z" fill="${c}"/>`; } return out; };
const stick = `<g><rect x="70" y="26" width="16" height="62" rx="8" fill="#c9d2f5"/><circle class="knob" cx="78" cy="20" r="24" fill="#ff3b3b"/><circle cx="70" cy="12" r="7" fill="#ffffffa6"/><ellipse cx="78" cy="92" rx="40" ry="12" fill="${D}"/></g>`;

export const site = {
  slug: 'atx-donut', name: 'ATX Donut', cuisine: 'Donuts, kolaches and breakfast tacos', type: 'Donut shop', area: 'Wells Branch',
  tag: 'Donuts, kolaches and croissants, from 6 in the morning.',
  about: 'We open at 6 AM and we’re done by 1. There are glazed, iced, sprinkled and cake donuts by the piece or by the dozen, and kolaches with cheese, jalapeño or boudin. Get your croissant with egg, cheese and bacon, sausage or ham. We also do breakfast tacos and Vietnamese iced coffee, in case today’s that kind of day.',
  address: [['', '2113 Wells Branch Pkwy, Ste 700, Austin, TX 78728']],
  phone: [['', '(737) 300-1024']],
  hours: ['Mon: 6 AM – 1 PM', 'Tue: Closed', 'Wed–Sun: 6 AM – 1 PM'],
  order: ['https://www.doordash.com/store/atx-donut-austin-2340181/', 'Order on DoorDash'],
  menu: [
    ['Donuts', [
      ['Mixed Dozen', '', 14, '@dndozen'],
      ['Glazed Donut', '', 1.4, '@dnglaze'],
      ['Iced Donut', '', 1.4, '@dniced'],
      ['Sprinkle Donut', '', 1.4, '@dnspri'],
      ['Cake Donut', '', 1.6, '@dncake'],
      ['Cinnamon Roll', '', 2.19, '@dncinn'],
      ['Apple Fritter', '', 2.19, '@dnfrit'],
      ['Cinnamon Donut Holes', 'One dozen', 4.1, '@dnhole'],
      ['Glazed Donut Holes', 'One dozen', 2.65, '@shhole']]],
    ['Kolaches', [
      ['Small Cheese Kolache', '', 1.79, '@dnkolc'],
      ['Jumbo Cheese Kolache', '', 2.89, '@dnkolj'],
      ['Jumbo Jalapeño Kolache', '', 2.89, '@dnkolh'],
      ['Boudin Kolache', '', 3.3, '@dnkolb']]],
    ['Croissants', [
      ['Bacon and Sausage', 'With egg and cheese', 4.99, '@dncroi'],
      ['Bacon', 'With egg and cheese', 4.79, '@dncrois'],
      ['Sausage', 'With egg and cheese', 4.79, '@shcroi'],
      ['Ham', 'With egg and cheese', 4.19, '@dncroih'],
      ['Plain Croissant', '', 2.6, '@dncroip'],
      ['Strawberry Cheesecake Danish', '', 2.79, '@dndan']]],
    ['Breakfast tacos', [
      ['Potato Taco', 'On a flour tortilla', 2.99, '@dntacp'],
      ['Bacon Taco', 'On a flour tortilla', 2.99, '@dntacb'],
      ['Sausage Taco', 'On a flour tortilla', 2.99, '@dntacs']]],
    ['Drinks', [
      ['Vietnamese Iced Coffee', '', 4.75, '@dncoff'],
      ['Chocolate Milk', 'Nesquik', 2.69, '@cocoa'],
      ['Gatorade', '', 2.49, '@htgat'],
      ['Coke or Dr Pepper', '', 1.99, '@tycoke']]]]
};
export const layout = {
  pal: [B, '#ffffff', Y, D, D, '#ffffff', P, '#2b0518'], font: 'Press Start 2P|Chakra Petch',
  head: 'bar', band: 'run', menu: 'trail', about: 'statement', visit: 'cards', form: 'basic', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['ATX', 'Donut'], shots: [['@dndozen', 'A box of a dozen mixed donuts']], pics: [['@dnclaw', 'A claw machine full of toys']],
  feature: 'claw', title: ['Beat the claw'], lead: ['Line it up, hit grab, and hope. It’s donuts, not plush toys.'], link: ['Claw machine']
};
export const drawing = {
  scene: `<div class="bitsy" aria-hidden="true">${Array.from({length: 60}, (_, i) => (i * 29) % 100 < 47 && (i * 47) % 96 > 16 && (i * 47) % 96 < 84 ? '' : `<i style="left:${(i * 29) % 100}%;top:${(i * 47) % 96}%;--c:${SPR.concat(P)[i % 5]};--r:${(i * 41) % 180}deg"></i>`).join('')}</div>`,
  art: `<svg class="cab" viewBox="0 0 620 760" aria-hidden="true"><path d="M60 20h500q26 0 28 26l26 700H6L32 46Q34 20 60 20z" fill="${D}"/><path d="M34 40L8 746h44L74 40zM586 40l26 706h-44L546 40z" fill="${P}"/><rect x="74" y="34" width="472" height="104" rx="16" fill="${Y}"/><rect x="86" y="46" width="448" height="80" rx="8" fill="${D}"/><text x="310" y="103" text-anchor="middle" style="font:400 40px var(--head);fill:${Y}">DONUTS</text><rect x="74" y="150" width="472" height="358" rx="14" fill="#0b0724"/><path d="M52 540h516l22 92H30z" fill="${P}"/><path d="M30 632h560v26H30z" fill="#c23a7d"/><g transform="translate(90 520)">${stick}</g><circle cx="330" cy="582" r="27" fill="#c9a800"/><circle class="btn1" cx="330" cy="576" r="27" fill="${Y}"/><circle cx="420" cy="582" r="27" fill="#1fa0b5"/><circle class="btn2" cx="420" cy="576" r="27" fill="#6ff0ff"/><rect x="200" y="676" width="220" height="70" rx="8" fill="#0b0724"/><text x="310" y="722" text-anchor="middle" style="font:400 17px var(--head);fill:#6ff0ff">PRIZES</text></svg><svg class="clawh" viewBox="0 0 120 220" aria-hidden="true"><path d="M60 0v120" stroke="#c9d2f5" stroke-width="9"/><rect x="38" y="112" width="44" height="28" rx="8" fill="#c9d2f5"/><path d="M46 138C10 150 8 184 30 206M74 138c36 12 38 46 16 68M60 140v52" fill="none" stroke="#eef1ff" stroke-width="10" stroke-linecap="round"/></svg><svg class="pix" viewBox="0 0 220 220" shape-rendering="crispEdges" aria-hidden="true">${pixel(10)}</svg>`,
  edge: ['up', 160, 60, Array.from({length: 10}, (_, i) => { const h = [2, 4, 3, 5, 2, 3, 5, 4, 2, 3][i] * 10; return `<path d="M${i * 16} ${60 - h}h16.500v${h}h-16.500z" fill="${D}"/>`; }).join('') + [[24, 8], [72, 18], [120, 6]].map(([x, y], i) => `<path d="M${x} ${y}h8v8h-8z" fill="${SPR[i]}"/>`).join('')]
};
