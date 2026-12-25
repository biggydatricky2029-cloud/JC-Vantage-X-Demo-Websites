// Oye Taquito: eat the taco one tap at a time, then order what you ate.
import {make, chips, money, rnd, still, svg} from './kit.js';

const TACOS = [['Mini tacos', 'Mini taco', '#ffc94d', '#ffe08f', .82, '#7a3a1a'], ['Pirata', 'Pirata', '#f4e2ba', '#fff6dd', 1, '#7a3a1a'], ['Quesa taco', 'Quesa taco', '#ffb52e', '#ffdc7a', .95, '#d5531f'], ['Gringa', 'Gringa', '#f4e2ba', '#fff6dd', 1, '#d5531f'], ['Campechano', 'Campechano', '#f4e2ba', '#fff6dd', 1.040, '#a8481f']];
const WORDS = ['¡CRUNCH!', '¡MMM!', '¡ÑAM!', '¡OYE!', '¡AY AY!', '¡QUÉ RICO!'];
// Where each bite lands, from the right side in
const BITES = [[368, 118, 62], [330, 208, 66], [262, 96, 70], [214, 214, 74], [146, 116, 78], [92, 216, 96]];

export default (root, {menu, cart, options}) => {
  let kind = 0, bites = 0; const eaten = Array(TACOS.length).fill(0);
  const hit = make('button', {type: 'button'}), stage = make('div', {class: 'stage'}, hit), count = make('p', {class: 'count'}), out = make('p', {class: 'say', role: 'status'}), buy = make('button', {class: 'btn', type: 'button'}), reset = make('button', {class: 'link', type: 'button'}, 'Start over');
  const at = k => menu.findIndex(m => m.name === TACOS[k][0]), price = k => options(menu[at(k)])[0][1];
  const draw = () => {
    const [, name, shell, light, size, meat] = TACOS[kind];
    hit.setAttribute('aria-label', `Bite the ${name.toLowerCase()}`);
    hit.innerHTML = svg('0 0 420 310', `<defs><mask id="nibble"><rect x="-40" y="-60" width="520" height="420" fill="#fff"/>${BITES.slice(0, bites).map(([x, y, r]) => [0, 1, 2, 3, 4].map(k => `<circle cx="${x + r * .62 * Math.cos(k * 1.257)}" cy="${y + r * .62 * Math.sin(k * 1.257)}" r="${r * .5}" fill="#000"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .72}" fill="#000"/>`).join('')}</mask></defs><ellipse cx="210" cy="286" rx="${170 * size}" ry="15" fill="#0003"/><g class="taco"><g mask="url(#nibble)" transform="translate(${210 - 210 * size} ${280 - 280 * size}) scale(${size})"><path d="M20 274a190 212 0 0 1 380 0z" fill="${shell}" stroke="#160410" stroke-width="9"/>${Array.from({length: 34}, (_, i) => { const a = Math.PI * (1.05 + .9 * i / 33), r = 158 + rnd(i) * 26; return `<g transform="translate(${(210 + r * Math.cos(a)).toFixed(1)} ${(274 + r * 1.1 * Math.sin(a)).toFixed(1)}) rotate(${Math.round(rnd(i + 9) * 180)})">${i % 5 === 0 ? '<path d="M-14 0q2-13 14-13 14 2 13 13-4 12-14 12-12-1-13-12z" fill="#4fae3f" stroke="#160410" stroke-width="4"/>' : i % 5 === 2 ? '<rect x="-10" y="-9" width="20" height="18" rx="4" fill="#fff" stroke="#160410" stroke-width="4"/>' : i % 5 === 4 ? '<path d="M-17 6q4-20 20-18 14 4 12 14-12 14-32 4z" fill="#b8dd6b" stroke="#160410" stroke-width="4"/>' : `<rect x="-15" y="-10" width="30" height="20" rx="6" fill="${meat}" stroke="#160410" stroke-width="4"/>`}</g>`; }).join('')}<path d="M34 278a176 178 0 0 1 352 0z" fill="${light}" stroke="#160410" stroke-width="9" stroke-linejoin="round"/><path d="M66 262q8-96 92-128" stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none"/><g fill="${shell}" stroke="#160410" stroke-width="4"><circle cx="176" cy="214" r="13"/><circle cx="262" cy="176" r="10"/><circle cx="300" cy="238" r="15"/></g></g></g>`);
  };
  const tell = () => {
    const n = eaten.reduce((a, b) => a + b, 0), cost = eaten.reduce((a, b, k) => a + b * price(k), 0);
    count.textContent = n; out.textContent = n ? `${n === 1 ? 'taco' : 'tacos'} down. ${bites ? 'Finish that one.' : 'Another?'}` : bites ? `${BITES.length - bites} bites to go.` : 'Six bites to a taco.';
    buy.hidden = reset.hidden = !n; buy.textContent = `Order ${n}, ${money(cost)}`;
  };
  hit.onclick = e => {
    bites++;
    const r = stage.getBoundingClientRect(), word = make('span', {class: 'boom', 'aria-hidden': 'true'}, WORDS[Math.floor(Math.random() * WORDS.length)]);
    word.style.cssText = `left:${e.clientX ? Math.max(0, Math.min(r.width - 190, e.clientX - r.left - 90)) : r.width * .3}px;top:${e.clientY ? e.clientY - r.top - 60 : r.height * .3}px;rotate:${Math.round(Math.random() * 30 - 15)}deg`;
    if (!still) { stage.append(word); setTimeout(() => word.remove(), 800); }
    if (bites === BITES.length) { eaten[kind]++; bites = 0; }
    draw(); tell();
  };
  buy.onclick = () => { eaten.forEach((n, k) => { for (let i = 0; i < n; i++) cart.add(`${at(k)}-0`, {name: menu[at(k)].name, option: options(menu[at(k)])[0][0], price: price(k), src: menu[at(k)].small}); }); eaten.fill(0); buy.textContent = 'Added'; setTimeout(tell, 1100); };
  reset.onclick = () => { eaten.fill(0); bites = 0; draw(); tell(); };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'Which one?'), chips(TACOS.map(t => t[1]), {one: true, on: [0], label: 'Taco'}, ([i]) => { kind = i; bites = 0; draw(); tell(); }), make('div', {}, count, out), make('div', {class: 'btns'}, buy, reset)));
  draw(); tell();
};
