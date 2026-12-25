// Southpaw Bladeworks: a left-handed page. Everything's on the other side, over layered damascus steel.
const O = '#ff8a2b', D = '#16232c', K = '#eef3f5', T = '#2ec4b6';
const wave = (i, seed) => { const y = i * 15; let d = `M-20 ${y}`; for (let k = 0; k < 13; k++) { const a = Math.sin(i * .37 + k * 1.3 + seed) * 26 + Math.sin(i * .11 + k * .7) * 20; d += `q30 ${a.toFixed(0)} 60 0t60 0`; } return `<path d="${d}" stroke="${['#3b5160', '#5d7686', '#2a3c48', '#7f97a5'][i % 4]}" stroke-width="${2 + i % 3 * 2}" fill="none"/>`; };

export const site = {
  slug: 'southpaw-bladeworks', name: 'Southpaw Bladeworks', cuisine: 'Knife sharpening and repair', type: 'Knife sharpener', area: 'Northwest Austin', service: true,
  tag: 'Sharpened by hand and by eye, one blade at a time.',
  about: 'This is a one-person shop, set up in 2014. Every blade is sharpened by hand and by eye, with good tools and no automated machines. On weekdays the home shop is open by appointment. On weekends you’ll find the booth at Austin farmers markets, where your knives get done while you shop.',
  phone: [['', '(512) 422-6575']],
  social: 'https://www.instagram.com/southpaw_bladeworks/',
  note: 'Call to ask which farmers market is next, or to set up a weekday visit.',
  menu: [
    ['Sharpening', [
      ['Kitchen knives', '5 to 10 inches', 10, '@sbknife'],
      ['Small knives', 'Under 5 inches', 5, '@sbpar'],
      ['Bread knives', '', 12, '@sbbread'],
      ['Scissors', '', [['From', 15]], '@sbsci'],
      ['Lawn and garden tools', 'Priced when we see them', '', '@sbgard'],
      ['Hatchets and plane blades', 'Ask for a price', '', '@sbhat']]],
    ['Repair and custom', [
      ['Knife repair', 'Ask for a price', '', '@sbrep'],
      ['New handles', 'Knives re-handled', '', '@sbhand'],
      ['Custom blades', 'Made by hand', '', '@sbcust']]]]
};
export const layout = {
  pal: [D, K, O, D, K, D, T, '#04211e'], font: 'Big Shoulders Display|Red Hat Display', weight: 900,
  head: 'bar', band: 'facts', menu: 'spotlight', about: 'split', visit: 'big', form: 'quote', foot: 'row', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Southpaw', 'Bladeworks'], shots: [['@sbstone', 'A kitchen knife drawn across a sharpening stone']], pics: [['@sbmark', 'A busy farmers market stall']],
  feature: 'sharpen', title: ['Put an edge on it'], lead: ['Drag the knife along the stone, then try it on a tomato.'], link: ['Sharpen one']
};
export const drawing = {
  scene: `<svg class="steel" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({length: 60}, (_, i) => wave(i, 1)).join('')}</svg><button class="flip" type="button">Right-handed? Flip the page</button>`,
  art: `<svg class="edgek" viewBox="0 0 700 170" aria-hidden="true"><defs><linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb2bd"/><stop offset=".5" stop-color="#eef4f7"/><stop offset=".78" stop-color="#b9c8d1"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><path d="M20 128Q120 20 330 14H470v114z" fill="url(#st)"/><path d="M20 128Q170 92 470 96" stroke="#7f97a5" stroke-width="3" fill="none"/><path d="M470 14h22v114h-22z" fill="#5d7686"/><path d="M492 22h160q34 0 34 32 0 40-40 40-40 0-60 22H492z" fill="#7a3f1a"/><path d="M492 22h160q34 0 34 32H492z" fill="#9a5526"/><circle cx="528" cy="64" r="8" fill="#dfe7eb"/><circle cx="586" cy="60" r="8" fill="#dfe7eb"/><circle cx="642" cy="58" r="8" fill="#dfe7eb"/></svg>`,
  edge: ['up', 90, 44, `<path d="M0 44L90 0v44z" fill="${K}"/><path d="M0 44L90 0v9L18 44z" fill="${O}"/>`]
};
