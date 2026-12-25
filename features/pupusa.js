// El Rinconcito: choose a filling, griddle it, pull it apart. English or Spanish.
import {make, chips, list, rnd, status, svg, tr, onLang} from './kit.js';

const FILL = [['Cheese', 'Queso'], ['Beans', 'Frijoles'], ['Chicharrón', 'Chicharrón'], ['Loroco', 'Loroco'], ['Squash', 'Ayote']];

export default root => {
  let on = [0, 1, 2], step = 0;
  const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'}), out = status(), go = make('button', {class: 'btn', type: 'button', onclick() { step = (step + 1) % 3; draw(); }});
  const has = k => on.includes(k);
  const name = () => {
    if (!on.length) return tr('Pick a filling first.', 'Primero escoge un relleno.');
    if (on.length === 3 && has(0) && has(1) && has(2)) return tr('That’s a revuelta: cheese, beans and chicharrón.', 'Es una revuelta: queso, frijoles y chicharrón.');
    return `${tr('Pupusa with', 'Pupusa de')} ${list(on.map(k => tr(FILL[k][0], FILL[k][1]).toLowerCase()))}.`;
  };
  // Bits of each filling, drawn around a point
  const BIT = [
    (x, y, i) => `<path d="M${x - 13} ${y}q13 ${rnd(i) * 18 - 9} 26 0" stroke="#fff3c4" stroke-width="7" stroke-linecap="round" fill="none"/>`,
    (x, y, i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="${rnd(i) > .5 ? '#6e3120' : '#8a4530'}" transform="rotate(${rnd(i) * 180} ${x} ${y})"/>`,
    (x, y, i) => `<path d="M${x - 10} ${y + 4}l4-12 11-2 6 10-5 8z" fill="${rnd(i) > .5 ? '#b0562c' : '#cf7a44'}"/>`,
    (x, y, i) => `<path d="M${x} ${y - 13}q10 9 0 25-10-16 0-25z" fill="${rnd(i) > .5 ? '#4f9140' : '#79b356'}" transform="rotate(${rnd(i) * 180} ${x} ${y})"/>`,
    (x, y, i) => `<path d="M${x - 12} ${y}q12-10 25 2" stroke="${rnd(i) > .5 ? '#a5d267' : '#d9efa0'}" stroke-width="6" stroke-linecap="round" fill="none"/>`
  ];
  const heap = (n, cx, cy, rx, ry, seed = 0) => on.length ? Array.from({length: n}, (_, i) => { const a = rnd(i + seed) * 6.283, r = Math.sqrt(rnd(i + seed + 40)); return BIT[on[i % on.length]](cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry, i + seed); }).join('') : '';
  const disc = (edge, face, extra = '') => `<path d="M44 190q6-112 158-120 146 6 154 122-8 112-160 118-146-6-152-120" fill="${edge}"/><path d="M56 186q8-98 146-106 132 6 140 106-10 98-146 104-134-6-140-104" fill="${face}"/>${extra}`;
  const char = Array.from({length: 17}, (_, i) => { const a = rnd(i) * 6.28, r = 16 + rnd(i + 20) * 104, x = 200 + r * Math.cos(a), y = 186 + r * Math.sin(a) * .76; return `<ellipse cx="${x}" cy="${y}" rx="${8 + rnd(i + 5) * 17}" ry="${6 + rnd(i + 3) * 9}" fill="#8a4f1f" opacity="${.35 + rnd(i) * .45}" transform="rotate(${rnd(i) * 90} ${x} ${y})"/>`; }).join('');
  const done = disc('#d9a24d', '#efc67a', char);
  const strands = Array.from({length: 7}, (_, i) => { const y = 112 + i * 26; return `<path class="pull" d="M160 ${y}q40 ${16 + rnd(i) * 20} 82 ${rnd(i + 4) * 12 - 6}" fill="none" stroke="#fff3c4" stroke-width="${6 + rnd(i) * 6}" stroke-linecap="round"/>`; }).join('');
  const BOARD = '<rect x="6" y="52" width="388" height="272" rx="60" fill="#7a3f1c"/><rect x="6" y="44" width="388" height="272" rx="60" fill="#b36a35"/><g fill="none" stroke="#95542a" stroke-width="4" stroke-linecap="round"><path d="M40 92h110M270 70h84M30 276h70M300 292h60M26 180h14M366 176h14"/></g>';
  const COMAL = '<ellipse cx="200" cy="204" rx="196" ry="150" fill="#14171f"/><ellipse cx="200" cy="194" rx="196" ry="150" fill="#3a404d"/><ellipse cx="200" cy="194" rx="176" ry="132" fill="#262b35"/>';
  const PLATE = '<ellipse cx="200" cy="202" rx="198" ry="154" fill="#0002"/><ellipse cx="200" cy="192" rx="198" ry="154" fill="#fff"/><ellipse cx="200" cy="192" rx="180" ry="138" fill="none" stroke="var(--bg)" stroke-width="7"/>';
  const curtido = Array.from({length: 26}, (_, i) => `<path d="M${288 + rnd(i) * 44} ${78 + rnd(i + 9) * 30}q12 ${rnd(i + 2) * 20 - 10} 26 ${rnd(i + 7) * 8}" stroke="${['#f3f7e2', '#dcebb8', '#ff8f3f', '#c9e39a'][i % 4]}" stroke-width="5" stroke-linecap="round" fill="none"/>`).join('');
  const draw = () => {
    if (!on.length) step = 0;
    const raw = BOARD + disc('#dcc183', '#f7e6b6', `<ellipse cx="200" cy="188" rx="106" ry="74" fill="#dcc183"/><ellipse cx="200" cy="194" rx="100" ry="66" fill="#ecd59b"/><g class="pop">${heap(on.length > 1 ? 64 : 46, 200, 188, 84, 50)}</g>`);
    const cooked = `${COMAL}<g class="pop"><g>${done}</g></g><g class="steam" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"><path d="M150 66q-14-18 0-36"/><path d="M200 56q-14-18 0-36"/><path d="M250 66q-14-18 0-36"/></g>`;
    const halves = `<defs><clipPath id="l"><path d="M0 40h178l-12 40 16 36-14 38 14 34-16 36 14 36-8 60H0z"/></clipPath><clipPath id="r"><path d="M222 40h180v290H222l10-60-14-36 14-36-14-34 14-38-14-36z"/></clipPath></defs>${PLATE}${has(0) ? strands : ''}<g class="half left">${heap(30, 158, 188, 24, 88, 3)}<g clip-path="url(#l)">${done}</g></g><g class="half right">${heap(30, 242, 188, 24, 88, 60)}<g clip-path="url(#r)">${done}</g></g><g class="pop"><g>${curtido}<path d="M42 268q6-26 34-22t30 24-34 22-30-24z" fill="#d3271f"/><path d="M56 262q10-10 24-4" stroke="#ff8f7a" stroke-width="5" stroke-linecap="round" fill="none"/></g></g>`;
    stage.innerHTML = svg('0 0 400 350', [raw, cooked, halves][step], 'Your pupusa');
    go.textContent = [tr('Put it on the griddle', 'A la plancha'), tr('Pull it apart', 'Ábrela'), tr('Make another', 'Haz otra')][step];
    go.disabled = !on.length;
    out.textContent = name() + (step === 1 ? tr(' Golden on both sides.', ' Doradita por los dos lados.') : step === 2 ? tr(' Now add curtido and salsa.', ' Ahora ponle curtido y salsa.') : '');
  };
  const build = () => {
    side.replaceChildren(chips(FILL.map(f => tr(f[0], f[1])), {max: 3, on, label: tr('Fillings', 'Rellenos')}, x => { on = x; step = 0; draw(); }), out, go);
    draw();
  };
  root.append(stage, side);
  build(); onLang(build);
};
