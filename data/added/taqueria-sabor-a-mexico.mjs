// Taqueria Sabor a México: papel picado in every color. The flags in the hero are the ones visitors cut themselves.
import {sheet, FIRST} from '../../features/papel-cuts.js';
const flag = (c, y, r, d) => `<span class="fl" style="color:${c};--y:${y}px;--r:${r}deg;--d:${d}s"><svg viewBox="0 0 300 330" aria-hidden="true"><rect width="300" height="330" fill="currentColor" mask="url(#papel)"/></svg></span>`;
const C = ['#ffd000', '#00c2ae', '#ffffff', '#ff8a1f', '#a45cff', '#7ddc3c'];
const B = '#0f4fa8', Y = '#f6b51e';

export const site = {
  slug: 'taqueria-sabor-a-mexico', name: 'Taqueria Sabor a México', cuisine: 'Mexican', type: 'Food truck', area: 'Anderson Mill',
  tag: 'Homemade corn tortillas and tacos on Anderson Mill Road.',
  about: 'Come early for breakfast tacos on homemade corn tortillas, or come late for street tacos, five to an order, with onion, cilantro and cotija. There’s a Mexican hot dog, and one with Hot Cheetos for the brave. Monday to Thursday we close after lunch and open again at 5:30.',
  es: {tag: 'Tortillas de maíz hechas en casa y tacos en Anderson Mill Road.', about: 'Ven temprano por tacos de desayuno en tortillas de maíz hechas en casa, o más tarde por tacos callejeros, cinco por orden, con cebolla, cilantro y cotija. Hay hot dog mexicano, y uno con Hot Cheetos para valientes. De lunes a jueves cerramos después del almuerzo y abrimos otra vez a las 5:30.'},
  address: [['', '9313 Anderson Mill Rd, Austin, TX 78729']],
  phone: [['', '(512) 638-5682']],
  hours: ['Mon–Thu: 9:30 AM – 1:30 PM', 'Mon–Thu: 5:30 – 9:30 PM', 'Fri: 9:30 AM – 10 PM', 'Sat: 8:30 AM – 10 PM', 'Sun: 9:30 AM – 9:30 PM'],
  social: 'https://www.facebook.com/p/Taqueria-Sabor-a-M%C3%A9xico-61558539980626/',
  order: ['https://www.ubereats.com/store/taqueria-sabor-a-mexico-anderson-mill/SltRpOo_UuiIhZPZeIzmbQ', 'Order on Uber Eats', 'Pedir en Uber Eats'],
  menu: [
    ['Breakfast', [
      ['Breakfast Taco', 'Bean and cheese, chorizo and egg, bacon and egg, or potato and egg', 3.25, '@smbre', {es: ['Taco de desayuno', 'Frijol con queso, chorizo con huevo, tocino con huevo o papa con huevo']}],
      ['The Works Taco', 'Bacon, potato, egg and cheese', 3.75, '@smbre2', {es: ['Taco con todo', 'Tocino, papa, huevo y queso']}],
      ['Breakfast Burrito', 'Refried beans, cheese and any breakfast taco filling', 10.25, '@piburr', {es: ['Burrito de desayuno', 'Frijoles refritos, queso y el relleno que quieras']}]]],
    ['Tacos', [
      ['Street Tacos', 'Five, with onion, cilantro and cotija', 14.75, '@smst', {es: ['Tacos callejeros', 'Cinco, con cebolla, cilantro y cotija']}],
      ['Single Taco', '', 3.25, '@smone', {es: ['Un taco', '']}]]],
    ['Bigger things', [
      ['Burrito Manjar', 'The large one', 14.75, '@smbur', {es: ['Burrito Manjar', 'El grande']}],
      ['Quesadilla', 'Chicken, beef fajita or pastor', 10.99, '@emquesa', {es: ['Quesadilla', 'Pollo, fajita de res o pastor']}],
      ['Torta Mexicana', 'Pastor, beef or chicken on grilled bread', 14.75, '@smtor', {es: ['Torta mexicana', 'Pastor, res o pollo en pan tostado']}],
      ['Mexican Hot Dog', '', 11.99, '@smhd', {es: ['Hot dog mexicano', '']}],
      ['Hot Cheetos Hot Dog', '', 12.38, '@smhd2', {es: ['Hot dog con Hot Cheetos', '']}]]],
    ['Sides', [
      ['Corn in a Cup', '', 4, '@smcup', {es: ['Elote en vaso', '']}],
      ['French Fries', '', 4.5, '@fries', {es: ['Papas fritas', '']}],
      ['Refried Beans', '', 1.25, '@oyesp', {es: ['Frijoles refritos', '']}]]],
    ['Desserts', [
      ['Tres Leches', '', 8.5, '@smtres', {es: ['Tres leches', '']}],
      ['Flan', '', 8.5, '@smflan', {es: ['Flan', '']}]]],
    ['Drinks', [
      ['Horchata', '', 5, '@tyagua', {es: ['Horchata', '']}],
      ['Mexican Coke', '', 4, '@tycoke', {es: ['Coca mexicana', '']}],
      ['Jarritos', '', 4, '@bljar', {es: ['Jarritos', '']}],
      ['Topo Chico', '', 3, '@tidrink', {es: ['Topo Chico', '']}],
      ['Small Coffee', '', 2, '@tycaf', {es: ['Café chico', '']}]]]]
};
export const layout = {
  pal: ['#d6006f', '#ffffff', '#ffd000', '#3a0020', '#fff4dc', '#3a0020', '#00c2ae', '#00231f'], font: 'Barrio|Nunito Sans',
  head: 'tabs', band: 'none', menu: 'flags', about: 'overlap', visit: 'cards', form: 'basic', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Taqueria', 'Sabor a', 'México'], shots: [['@smst', 'Street tacos with onion and cilantro']], pics: [['@smpap', 'Paper flags strung across a blue sky']],
  feature: 'papel', title: ['Cut your own papel picado', 'Haz tu papel picado'], lead: ['The paper’s folded, so every cut multiplies. Your flag hangs at the top of the page.', 'El papel está doblado, así que cada corte se repite. Tu bandera se cuelga arriba.'], link: ['Cut paper', 'Papel picado']
};
export const drawing = {
  scene: `<svg width="0" height="0" class="defs" aria-hidden="true"><mask id="papel" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="330">${sheet(FIRST, 8)}</mask></svg><div class="strung s1" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 4Q720 130 1440 4" fill="none" stroke="#fff" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>${Array.from({length: 11}, (_, i) => { const t = (i + .5) / 11; return flag(C[i % 6], Math.round(4 * t * (1 - t) * 62), Math.round((.5 - t) * 12), -(i * .7) % 4); }).join('')}</div>`,
  art: `<svg class="lace" viewBox="-300 -300 600 600" aria-hidden="true">${Array.from({length: 16}, (_, i) => `<g transform="rotate(${i * 22.5})"><circle cy="-238" r="52" fill="#ffd000"/><circle cy="-250" r="15" fill="#d6006f"/><path d="M-10-214l10-14 10 14-10 14z" fill="#d6006f"/></g>`).join('')}<circle r="222" fill="#ffd000"/></svg>`,
  seal: `<g>${Array.from({length: 8}, (_, i) => `<path d="M100 100q-15-24 0-46 15 22 0 46z" transform="rotate(${i * 45} 100 100)"/>`).join('')}</g>`,
  // Talavera tiles
  edge: ['up', 92, 92, `<path d="M0 0h92v92H0z" fill="#fffaf0"/><path d="M0 0h92v4H0zM0 88h92v4H0zM0 0h4v92H0zM88 0h4v92h-4z" fill="${B}"/>${[0, 90, 180, 270].map(r => `<g transform="rotate(${r} 46 46)"><path d="M46 46q-17-16 0-36 17 20 0 36z" fill="${B}"/><path d="M4 4h24Q26 26 4 28z" fill="${Y}"/><path d="M4 28Q28 28 28 4" fill="none" stroke="${B}" stroke-width="4"/><circle cx="26" cy="26" r="0"/></g>`).join('')}<circle cx="46" cy="46" r="9" fill="${Y}" stroke="${B}" stroke-width="3"/>`]
};
