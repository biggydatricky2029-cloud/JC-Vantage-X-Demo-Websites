// Modas Ángel: wings, clouds and a ball gown that really spins.
const I = '#2b1b57', R = '#b3246b', W = '#ffffff', G = '#e6b85c';
const feather = (a, l, w, c, x = 0, y = 0) => `<path d="M0 0C${-w} ${-l * .3} ${-w} ${-l * .8} 0 ${-l} ${w} ${-l * .8} ${w} ${-l * .3} 0 0z" fill="${c}" stroke="#c9b9ee" stroke-width="2" transform="translate(${x} ${y}) rotate(${a})"/>`;
const wing = `<g>${Array.from({length: 11}, (_, i) => feather(-20 - i * 11.500, 330 - i * 13 - Math.abs(i - 3) * 8, 25, '#ffffff', 0, i * 7)).join('')}${Array.from({length: 9}, (_, i) => feather(-26 - i * 12, 224 - i * 9, 23, '#f3ecff', 0, i * 7)).join('')}${Array.from({length: 7}, (_, i) => feather(-30 - i * 13, 138 - i * 5, 21, '#ffe6ef', 0, i * 7)).join('')}</g>`;
const cloud = (x, y, s, o = 1) => `<path d="M-120 40q-44 0-44-34t44-34q4-46 54-46 30-44 82-22 54-14 66 38 48 0 48 46t-46 52z" fill="#fff" fill-opacity="${o}" transform="translate(${x} ${y}) scale(${s})"/>`;
const crown = `<path d="M-54 22L-66-26-34-4-18-44 0-14 18-44 34-4 66-26 54 22z" fill="${G}" stroke="#a87820" stroke-width="4" stroke-linejoin="round"/>${[[-66, -28], [-18, -48], [18, -48], [66, -28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${R}"/>`).join('')}<circle cy="6" r="8" fill="#fff"/><circle cx="-28" cy="10" r="5" fill="#fff"/><circle cx="28" cy="10" r="5" fill="#fff"/>`;

export const site = {
  slug: 'modas-angel', name: 'Modas Ángel', cuisine: 'Quinceañera, wedding and formal wear', type: 'Formal wear shop', area: 'North Lamar', service: true,
  tag: 'Quinceañera and wedding dresses, to rent or to keep.',
  about: 'We’re a Latino-owned shop on North Lamar, and we dress people for the days that end up in frames. Quinceañeras, weddings, baptisms, first communions, graduations. Gowns, evening dresses, suits and tuxedos. Rent it or buy it. We do alterations, too, so it fits like it was made for you.',
  es: {tag: 'Vestidos de quinceañera y de novia, en renta o venta.', about: 'Somos una tienda latina en North Lamar, y vestimos a la gente para los días que terminan en un marco. Quinceañeras, bodas, bautizos, primeras comuniones, graduaciones. Vestidos largos, vestidos de noche, trajes y esmóquines. En renta o en venta. También hacemos arreglos, para que te quede como hecho a la medida.'},
  address: [['', '10601 N Lamar Blvd, Austin, TX 78753']],
  phone: [['', '(512) 955-2892']],
  social: 'https://www.facebook.com/p/Modas-%C3%81ngel-100063787324166/',
  menu: [
    ['To rent or buy', [
      ['Quinceañera wear', '', '', '@maq', {es: ['Vestidos de quinceañera', '']}],
      ['Bridal gowns', '', '', '@mab', {es: ['Vestidos de novia', '']}],
      ['Evening dresses', '', '', '@mae', {es: ['Vestidos de noche', '']}],
      ['Suits', '', '', '@mas', {es: ['Trajes', '']}],
      ['Tuxedos', '', '', '@mat', {es: ['Esmóquines', '']}]]],
    ['For special days', [
      ['Baptism wear', '', '', '@mabp', {es: ['Bautizo', '']}],
      ['First communion wear', '', '', '@macx', {es: ['Primera comunión', '']}],
      ['Presentation outfits', '', '', '@mafl', {es: ['Presentación', '']}],
      ['Graduation wear', '', '', '@mag', {es: ['Graduación', '']}],
      ['Alterations', '', '', '@maa', {es: ['Arreglos', '']}]]]]
};
export const layout = {
  pal: ['#dfe6ff', I, R, '#ffffff', I, '#f8efff', '#ffd3e2', I], font: 'Great Vibes|Raleway',
  head: 'mid', band: 'none', menu: 'posters', about: 'split', visit: 'cards', form: 'quote', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Modas', 'Ángel'], shots: [['@mared', 'A red evening gown on a mannequin']], card: '@maq', pics: [['@map', 'A sparkling tiara']],
  feature: 'gown', title: ['Give it a twirl', 'Dale una vuelta'], lead: ['Design a dress, then spin it. That’s how you know.', 'Diseña un vestido y dale vueltas. Así es como se sabe.'], link: ['Twirl a dress', 'Dale una vuelta']
};
export const drawing = {
  scene: `<svg class="sky2" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${cloud(180, 760, 1.500, .9)}${cloud(560, 800, 1.800, .95)}${cloud(980, 770, 1.700, .9)}${cloud(1330, 730, 1.500, .95)}${cloud(1210, 160, .8, .7)}${cloud(640, 120, .6, .6)}</svg>`,
  art: `<svg class="wings" viewBox="-420 -400 840 560" aria-hidden="true"><g transform="translate(-60 20)">${wing}</g><g transform="translate(60 20) scale(-1 1)">${wing}</g></svg><svg class="crn" viewBox="-80 -60 160 90" aria-hidden="true">${crown}</svg><i class="halo"></i>`,
  seal: `<g transform="translate(100 104) scale(.72)">${crown.replace(/fill="(#?\w+)"/g, 'style="fill:$1"')}</g>`,
  edge: ['up', 140, 60, `<path d="M0 60V44a24 24 0 0 1 34-20 34 34 0 0 1 62-4 28 28 0 0 1 44 24v16z" fill="${I}"/>`]
};
