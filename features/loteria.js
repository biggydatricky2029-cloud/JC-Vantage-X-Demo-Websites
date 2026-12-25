// Suerte means luck, so draw from a lotería deck and let it pick dinner.
import {make, status, svg, still} from './kit.js';

const SUN = '<circle cx="100" cy="100" r="34" fill="#f9d65c"/>' + Array.from({length: 12}, (_, i) => `<path d="M100 52l9-26h-18z" fill="#f77f4f" transform="rotate(${i * 30} 100 100)"/>`).join('');
const ART = {
  corn: '<path d="M100 20q34 36 34 82t-34 74q-34-28-34-74t34-82" fill="#f9c22e"/><g fill="#e39a12">' + Array.from({length: 40}, (_, i) => `<circle cx="${76 + i % 5 * 12}" cy="${52 + Math.floor(i / 5) * 14}" r="4"/>`).join('') + '</g><path d="M100 180q-60-10-56-92 34 26 56 92 22-66 56-92 4 82-56 92" fill="#3f9150"/>',
  chile: '<path d="M62 50q60-16 84 44 14 44-30 82 10-52-22-78-18-16-32-48" fill="#d3271f"/><path d="M62 52q-8-22-26-24 14-12 34 10" fill="none" stroke="#3f9150" stroke-width="10" stroke-linecap="round"/><path d="M84 62q34 10 44 50" fill="none" stroke="#ff8f7a" stroke-width="6" stroke-linecap="round"/>',
  lime: '<circle cx="100" cy="100" r="62" fill="#5fa832"/><circle cx="100" cy="100" r="52" fill="#eef7c9"/>' + Array.from({length: 8}, (_, i) => `<path d="M100 96L84 56q16-10 32 0z" fill="#b4d84d" transform="rotate(${i * 45} 100 100)"/>`).join(''),
  moon: '<circle cx="100" cy="100" r="60" fill="#f7e7a6"/><circle cx="124" cy="86" r="50" fill="#4a0d67"/><circle cx="40" cy="44" r="5" fill="#f7e7a6"/><circle cx="164" cy="150" r="6" fill="#f7e7a6"/><circle cx="156" cy="40" r="4" fill="#f7e7a6"/>',
  sun: SUN
};
const EXTRAS = [['El Maíz', 'Everything starts with corn. Order something with masa.', 'corn'], ['El Chile', 'Tonight has some heat in it. Say yes to the salsa.', 'chile'], ['El Limón', 'Something bright. The ceviche is calling.', 'lime'], ['La Luna', 'It’s a late one. Ask the bar what’s pouring.', 'moon'], ['El Sol', 'Come back for weekend brunch.', 'sun']];
const NAMES = {'Suadero tacos': 'El Suadero', 'Tlayuda': 'La Tlayuda', 'Ceviche': 'El Ceviche', 'Chilaquiles verdes': 'Los Chilaquiles'};

export default (root, {menu}) => {
  const deck = [...menu.map(m => [NAMES[m.name] ?? m.name, `${m.name}. ${m.desc}.`, null, m.src]), ...EXTRAS].map((c, i) => [i + 1, ...c]);
  const hand = make('div', {class: 'hand'}), out = status(), draw = make('button', {class: 'btn', type: 'button'}, 'Draw a card'), again = make('button', {class: 'btn alt', type: 'button'}, 'Shuffle');
  let left;
  const card = ([n, name, , art, src]) => make('div', {class: 'card'}, (() => {
    const inner = make('div', {class: 'flip'}, make('div', {class: 'back'}), make('div', {class: 'front'}, make('b', {class: 'n'}, String(n)), src ? make('img', {src, alt: ''}) : (() => { const d = make('span', {class: 'art-' + art}); d.innerHTML = svg('0 0 200 200', ART[art]); return d; })(), make('b', {class: 'name'}, name)));
    return inner;
  })());
  const deal = () => {
    const c = left.pop(), el = card(c);
    if (hand.children.length > 3) hand.firstChild.remove();
    hand.append(el);
    requestAnimationFrame(() => setTimeout(() => el.classList.add('up'), still ? 0 : 60));
    out.replaceChildren(make('b', {}, `¡${c[1]}! `), c[2]);
    draw.disabled = !left.length;
  };
  const shuffle = () => {
    left = [...deck].sort(() => Math.random() - .5);
    // Three cards are dealt to start, and the last of them is always a dish.
    const i = left.findIndex(c => c[4]), [dish] = left.splice(i, 1); left.splice(left.length - 2, 0, dish);
    hand.replaceChildren();
    for (let k = 0; k < 3; k++) deal();
  };
  draw.onclick = deal; again.onclick = shuffle;
  root.append(make('div', {class: 'stage table'}, hand), make('div', {class: 'side'}, out, make('div', {class: 'btns'}, draw, again)));
  shuffle();
};
