// Lidia: pin a gown, a jacket or a pair of jeans. The garment changes as you go, over its old outline.
import {make, chips, slider, status, svg, messageButton, list} from './kit.js';

const inch = v => { const w = Math.floor(v), f = {0: '', .25: '¼', .5: '½', .75: '¾'}[v - w]; return `${w || !f ? w : ''}${f} ${v > 1 ? 'inches' : 'inch'}`; };
// Every garment is drawn from its measurements. One inch is 9 units.
const U = 9, X = 230;
const WEAR = {
  Gown: {
    pins: [['Waist in', 0, 3], ['Hem up', 0, 6], ['Straps shorter', 0, 2]], fill: '#fffaf2', line: '#b9a98a',
    draw: ([w, h, s]) => {
      const a = w * U * .6, hem = 566 - h * U * 1.6, top = 92 - s * U * .2, nx = 34, bust = 62, waist = 44 - a, wide = 176 - h * 5;
      return {d: `M${X - nx} ${top + s * 7}L${X - bust} 142Q${X - bust + 4} 190 ${X - waist} 236Q${X - waist - 30} 330 ${X - wide} ${hem}Q${X} ${hem + 34} ${X + wide} ${hem}Q${X + waist + 30} 330 ${X + waist} 236Q${X + bust - 4} 190 ${X + bust} 142L${X + nx} ${top + s * 7}L${X + 26} 142Q${X} 170 ${X - 26} 142z`,
        more: `<path d="M${X - waist} 236Q${X} 252 ${X + waist} 236" fill="none" stroke="#d8c7a4" stroke-width="5"/>${[-.62, -.3, 0, .3, .62].map(k => `<path d="M${X + waist * k * 1.4} 244Q${X + wide * k * .7} 400 ${X + wide * k * 1.35} ${hem + 14 - Math.abs(k) * 12}" fill="none" stroke="#d8c7a4" stroke-width="3"/>`).join('')}${Array.from({length: 7}, (_, i) => `<circle cx="${X}" cy="${172 + i * 11}" r="3" fill="#c9b286"/>`).join('')}`,
        at: [[[X - waist, 236, 90], [X + waist, 236, -90]], [[X - wide * .5, hem + 16, 0], [X + wide * .5, hem + 16, 0]], [[X - nx, top + s * 7 + 12, 0], [X + nx, top + s * 7 + 12, 0]]]};
    }},
  'Suit jacket': {
    pins: [['Waist in', 0, 3], ['Sleeves shorter', 0, 3], ['Body shorter', 0, 3]], fill: '#33426e', line: '#141a33',
    draw: ([w, s, h]) => {
      const a = w * U * .62, hem = 452 - h * U, cuff = 430 - s * U * 1.3, wa = 78 - a;
      return {d: `M${X - 40} 96L${X - 98} 120Q${X - 138} 150 ${X - 158} ${cuff}L${X - 116} ${cuff + 10}L${X - 90} 214Q${X - wa} 290 ${X - 94 + a * .3} ${hem}Q${X} ${hem + 18} ${X + 94 - a * .3} ${hem}Q${X + wa} 290 ${X + 90} 214L${X + 116} ${cuff + 10}L${X + 158} ${cuff}Q${X + 138} 150 ${X + 98} 120L${X + 40} 96Q${X} 116 ${X - 40} 96z`,
        more: `<path d="M${X - 40} 96L${X} 280L${X + 40} 96Q${X} 116 ${X - 40} 96z" fill="#fff"/><path d="M${X - 9} 122h18l6 90-15 46-15-46z" fill="#e0392d"/><path d="M${X - 40} 96L${X - 62} 156l24 8-14 18L${X} 280M${X + 40} 96L${X + 62} 156l-24 8 14 18L${X} 280" fill="#4a5c92" stroke="#141a33" stroke-width="3" stroke-linejoin="round"/><path d="M${X} 280V${hem + 8}" stroke="#141a33" stroke-width="3"/><circle cx="${X + 9}" cy="300" r="6" fill="#141a33"/><circle cx="${X + 9}" cy="334" r="6" fill="#141a33"/><path d="M${X - 74 + a * .5} 372h42M${X + 32 - a * .2} 372h42" stroke="#141a33" stroke-width="6"/><path d="M${X - 90} 214Q${X - 96} 150 ${X - 82} 128M${X + 90} 214Q${X + 96} 150 ${X + 82} 128" fill="none" stroke="#141a33" stroke-width="3"/>`,
        at: [[[X - wa, 290, 90], [X + wa, 290, -90]], [[X - 137, cuff + 4, 0], [X + 137, cuff + 4, 0]], [[X - 50, hem + 6, 0], [X + 50, hem + 6, 0]]]};
    }},
  Jeans: {
    pins: [['Waist in', 0, 3], ['Hem up', 0, 6], ['Legs slimmer', 0, 3]], fill: '#3f67ad', line: '#1c2f5c',
    draw: ([w, h, l]) => {
      const a = w * U * .6, hem = 560 - h * U * 1.5, k = l * U * .55, q = 82 - a;
      return {d: `M${X - q} 96H${X + q}L${X + 104 - a * .4} 210L${X + 92 - k} ${hem}H${X + 30 + k * .4}L${X} 250L${X - 30 - k * .4} ${hem}H${X - 92 + k}L${X - 104 + a * .4} 210z`,
        more: `<path d="M${X - q - 2} 122H${X + q + 2}" stroke="#1c2f5c" stroke-width="3"/><path d="M${X} 122v96q-22 6-26-14M${X - q + 8} 128q6 42 44 44M${X + q - 8} 128q-6 42-44 44" fill="none" stroke="#f0b04a" stroke-width="4" stroke-dasharray="8 5"/><circle cx="${X}" cy="109" r="7" fill="#e6b04a"/>${[-1, 1].map(m => `<path d="M${X + m * (31 + k * .4)} ${hem - 16}H${X + m * (91 - k)}" stroke="#f0b04a" stroke-width="4" stroke-dasharray="8 5"/>`).join('')}`,
        at: [[[X - q, 110, 90], [X + q, 110, -90]], [[X - 62, hem, 0], [X + 62, hem, 0]], [[X - 97 + k * .5, 390, 90], [X + 97 - k * .5, 390, -90]]]};
    }}
};
const pin = ([x, y, a], c) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0-14v44" stroke="#8d93a8" stroke-width="4" stroke-linecap="round"/><circle cy="32" r="9" fill="${c}"/></g>`;

export default root => {
  let kind = 'Gown', v = [0, 0, 0]; const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'}), out = status();
  const changes = () => WEAR[kind].pins.map(([n], i) => v[i] ? `${n.toLowerCase()} ${inch(v[i])}` : '').filter(Boolean);
  const draw = () => {
    const g = WEAR[kind], now = g.draw(v), was = g.draw([0, 0, 0]);
    stage.innerHTML = svg('0 0 460 620', `<path d="${now.d}" fill="${g.fill}" stroke="${g.line}" stroke-width="5" stroke-linejoin="round"/>${now.more}${v.some(Boolean) ? `<path class="was" d="${was.d}"/>` : ''}${now.at.map((p, i) => v[i] ? p.map(q => pin(q, ['#e0392d', '#ffd02e', '#2ea36a'][i])).join('') : '').join('')}`, `${kind} with your changes pinned`);
    const c = changes(); out.textContent = c.length ? `${kind}: ${list(c)}.` : 'Slide anything to start pinning.';
  };
  const build = () => {
    v = [0, 0, 0];
    side.replaceChildren(chips(Object.keys(WEAR), {one: true, on: [Object.keys(WEAR).indexOf(kind)], label: 'Garment'}, ([k]) => { kind = Object.keys(WEAR)[k]; build(); }), ...WEAR[kind].pins.map(([name, min, max], i) => slider(name, {min, max, step: .25, value: 0}, (x, o) => { v[i] = x; o.textContent = x ? inch(x) : 'No change'; draw(); })), out,
      messageButton('Put this in my message', () => { const c = changes(); return `I have a ${kind.toLowerCase().replace('jeans', 'pair of jeans')} to bring in. ${c.length ? `Changes: ${list(c)}.` : 'I’d like it fitted.'}`; }));
    draw();
  };
  root.append(stage, side); build();
};
