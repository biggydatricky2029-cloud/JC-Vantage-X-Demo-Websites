// Aguilar Moran Weldings: a pair of wrought iron gates that swing open when the page loads.
const I = '#17110d', O = '#ff7a1a', P = '#ffe3c2';
const top = x => { const t = (x - 10) / 380; return 150 * (1 - t) ** 2 + 260 * t * (1 - t) + 20 * t * t; };
const scroll = (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s} ${s * f})"><path d="M0 0C0-34 42-40 44-8 45 12 18 16 18-2 18-12 30-12 30-4M0 0C0-34-42-40-44-8-45 12-18 16-18-2-18-12-30-12-30-4" fill="none" stroke="${I}" stroke-width="8" stroke-linecap="round"/><circle r="7" fill="${I}"/></g>`;
const spear = x => { const y = top(x) - 6; return `<path d="M${x} ${y - 50}l13 28-13 16-13-16z" fill="${I}"/><path d="M${x - 11} ${y - 2}h22" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`; };
const leaf = `<g stroke="${I}" fill="none"><path d="M12 640V150Q200 130 388 20V640z" stroke-width="16"/>${[60, 107, 154, 200, 246, 293, 340].map(x => `<path d="M${x} ${top(x).toFixed(0)}V640" stroke-width="9"/>`).join('')}<path d="M12 330H388M12 430H388M12 590H388" stroke-width="13"/></g>${[60, 107, 154, 200, 246, 293, 340].map(spear).join('')}${[83, 177, 270, 364].map(x => scroll(x, 384, .5) + scroll(x, 378, .5, -1)).join('')}${scroll(200, 520, 1.500)}${scroll(200, 508, 1.500, -1)}`;

export const site = {
  slug: 'aguilar-moran-weldings', name: 'Aguilar Moran Weldings', cuisine: 'Fences, gates, decks and metalwork', type: 'Welder', area: 'East Austin', service: true,
  tag: 'Gates, fences and railings, welded in East Austin.',
  about: 'We’re a local crew that builds things out of metal and wood: fences, gates, railings, decks and custom pieces. We put new ones in, and we fix the ones you’ve got, whether that means a sagging gate, a rusty post or a deck with soft boards. Hablamos español.',
  es: {tag: 'Portones, cercas y barandales soldados en el este de Austin.', about: 'Somos un equipo local y trabajamos con metal y madera: cercas, portones, barandales, terrazas y piezas a la medida. Hacemos trabajos nuevos y arreglamos lo que ya tienes, sea un portón vencido, un poste oxidado o una terraza con tablas flojas. Trabajamos unidos para que cada trabajo quede bien hecho y seguro.'},
  phone: [['', '(512) 760-2179']],
  menu: [
    ['Fences and Gates', [
      ['New fences and gates', '', '', '@awfence', {es: ['Cercas y portones nuevos', '']}],
      ['Repairs', 'Sagging, stuck or broken', '', '@awrepair', {es: ['Reparaciones', 'Vencidos, trabados o rotos']}],
      ['Painting and staining', '', '', '@awpaint', {es: ['Pintura y tinte', '']}],
      ['Weatherproofing', 'So the rust stays away', '', '@awweath', {es: ['Protección contra el clima', 'Para que no se oxide']}]]],
    ['Decks and Railings', [
      ['Deck design and building', '', '', '@awdeck', {es: ['Diseño y construcción de terrazas', '']}],
      ['Deck repair', '', '', '@awdeckr', {es: ['Reparación de terrazas', '']}],
      ['Deck replacement', '', '', '@awdeckn', {es: ['Cambio de terrazas', '']}],
      ['Railings', '', '', '@awrail', {es: ['Barandales', '']}]]],
    ['Metalwork', [
      ['Custom metalwork', 'Tell us what you have in mind', '', '@awfab', {es: ['Herrería a la medida', 'Cuéntanos qué tienes en mente']}]]]]
};
export const layout = {
  pal: ['#ffc48a', I, '#a5300c', '#ffffff', I, P, O, '#1d0b00'], font: 'Pirata One|Alegreya Sans',
  head: 'bar', band: 'none', menu: 'arched', about: 'overlap', visit: 'big', form: 'quote', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'],
  h1: ['Aguilar Moran', 'Weldings'], shots: [['@awabout', 'Iron gates in front of a garden path']], card: '@awhero', pics: [['@awhero', 'An arched iron gate against the clouds']],
  feature: 'weld', title: ['Lay a bead', 'Haz un cordón'], lead: ['Hold and drag along the gap. Too fast won’t stick, and too slow makes a mess.', 'Mantén presionado y sigue la unión. Muy rápido no pega, muy lento se chorrea.'], link: ['Try welding', 'Suelda']
};
export const drawing = {
  scene: `<i class="sun" aria-hidden="true"></i><div class="gates" aria-hidden="true"><svg class="gl" viewBox="0 -40 400 690" preserveAspectRatio="none">${leaf}</svg><svg class="gr" viewBox="0 -40 400 690" preserveAspectRatio="none"><g transform="translate(400 0) scale(-1 1)">${leaf}</g></svg></div>`,
  seal: `<g transform="translate(100 116)" style="fill:none;stroke:${O};stroke-width:7;stroke-linecap:round"><path d="M0 0C0-44 52-50 54-10 55 14 22 20 22-2 22-14 36-14 36-4M0 0C0-44-52-50-54-10-55 14-22 20-22-2-22-14-36-14-36-4M0 0V-62"/></g>`,
  // Iron fence along the top of the menu
  edge: ['up', 60, 120, `<path d="M30 0l12 27-12 15-12-15z" fill="${I}"/><path d="M30 30V120" stroke="${I}" stroke-width="9"/><path d="M0 62h60M0 100h60" stroke="${I}" stroke-width="9"/><path d="M0 81c0-14 14-14 14 0s-14 14-14 0M60 81c0-14-14-14-14 0s14 14 14 0" stroke="${I}" stroke-width="5" fill="none"/>`]
};
