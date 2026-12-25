// El Pinolero: a coloring page of the lake. Save the picture, or print a blank one.
import {make, tr, onLang, rnd, still} from './kit.js';

const PAINT = [['#f04e37', 'Red', 'Rojo'], ['#ff9f1c', 'Orange', 'Naranja'], ['#ffd23f', 'Yellow', 'Amarillo'], ['#8bc34a', 'Light green', 'Verde claro'], ['#1c7a3e', 'Green', 'Verde'], ['#0e8c8c', 'Teal', 'Verde azulado'], ['#3fb8e0', 'Sky blue', 'Celeste'], ['#1f4fa0', 'Blue', 'Azul'], ['#7a4fc0', 'Purple', 'Morado'], ['#f58ab0', 'Pink', 'Rosa'], ['#8a4b22', 'Brown', 'Café'], ['#fff6e0', 'Cream', 'Crema']];
const wave = (a, b) => `M0 ${a}${Array.from({length: 8}, (_, i) => `q62 ${i % 2 ? -18 : 18} 125 0`).join('')}V${b}${Array.from({length: 8}, (_, i) => `q-62 ${i % 2 ? -18 : 18}-125 0`).join('')}z`;
const petals = (x, y, s) => `M${x} ${y}` + Array.from({length: 6}, (_, i) => { const a = i * Math.PI / 3, p = q => `${(x + Math.cos(a + q) * s).toFixed(0)} ${(y + Math.sin(a + q) * s).toFixed(0)}`; return `C${p(-.55)} ${p(.55)} ${x} ${y}`; }).join('') + 'z';
const dot = (x, y, q) => `M${x - q} ${y}a${q} ${q} 0 1 0 ${q * 2} 0a${q} ${q} 0 1 0-${q * 2} 0z`;
// Kind of thing, shape, and a starting color for the ones that aren't blank
const SHAPES = [
  ['sky', 'M0 0H1000V108Q760 66 500 104T0 92z'], ['sky', 'M0 92Q250 140 500 104T1000 108V214Q740 172 500 206T0 194z'], ['sky', 'M0 194Q260 238 500 206T1000 214V340H0z'], ['sun', dot(205, 176, 62), '#ff9f1c'],
  ['cloud', 'M560 92q-6-34 30-34 10-30 44-22 26-20 48 8 34-4 34 26 22 4 14 22z'], ['cloud', 'M60 92q-6-30 26-30 10-26 38-18 26-14 42 10 28-2 28 24 14 4 8 14z'],
  ['hill', 'M640 344L800 206q18-12 38 0L1000 336v12z'], ['hill', 'M300 344L480 128q26-22 54 0L730 344z'], ['snow', 'M428 190l52-62q26-22 54 0l54 62q-22 28-44 4-18 30-44 2-22 26-40-2-16 20-32-4z'],
  ['lake', wave(340, 404)], ['lake', wave(404, 462)], ['lake', wave(462, 520)], ['lake', wave(520, 600)],
  ['leaf', 'M448 404q90-34 214 0-104 22-214 0z'], ['wall', 'M500 396v-52h86v52z'], ['roof', 'M488 348l30-42h50l30 42z'], ['door', 'M534 396v-32h20v32z'], ['trunk', 'M620 398q8-40-2-74h12q8 36 4 74z'], ['leaf', 'M626 328q-50-6-54 26 24-20 48-14-26 12-20 38 14-26 30-34 18 8 28 34 8-28-18-40 26-4 44 16-4-34-58-26z'],
  ['shirt', 'M214 486v-46q0-22 28-22t28 22v46z'], ['skin', dot(242, 398, 18)], ['hat', 'M208 392q34-46 68 0z'], ['boat', 'M124 480q110 40 236 0-24 46-66 46H190q-44 0-66-46z'],
  ['leaf', 'M0 584q160-40 330-10t330-4 340-14v144H0z'], ['trunk', 'M74 600q8-60-2-114h24q-4 60 4 114z'], ['leaf', 'M84 496q-64 14-74-32-34-24-4-56-6-46 42-48 32-34 68-2 46 0 42 44 34 30-2 58-14 44-72 36z'], ['fruit', dot(56, 424, 13)], ['fruit', dot(104, 402, 13)], ['fruit', dot(92, 456, 13)],
  ['leaf', 'M898 640q-84-54-86-160 78 34 98 132z'], ['leaf', 'M910 640q-30-120 26-214 44 98 0 214z'], ['leaf', 'M924 640q22-108 76-138v116q-36 0-76 22z'],
  ['trunk', 'M640 470q180-34 360 4v24q-184-36-356-6z'],
  ['tail', 'M784 476l-10 106h34l10-100z'], ['tip', 'M790 582q-22 34 0 62 22-28 0-62z', '#3fb8e0'], ['tip', 'M824 560q-22 34 0 62 22-28 0-62z', '#3fb8e0'],
  ['breast', 'M752 338q-30 66 20 134 44 22 72-14 26-76-18-128z', '#d08a42'], ['wing', 'M812 346q62 36 46 124-46-8-68-50-8-44 22-74z', '#1c7a3e'], ['wing', 'M826 372q30 30 22 84-26-10-34-40-2-26 12-44z', '#3fb8e0'],
  ['breast', 'M738 306q8-58 68-58 54 4 58 54-4 42-62 48-56-2-64-44z', '#8bc34a'], ['tip', 'M770 270q40-20 80 14l-12 16q-30-24-68-10z', '#3fb8e0'], ['mask', 'M750 304q46-16 96 12-40 24-96-12z', '#14303a'], ['mask', 'M742 298l-70 18 68 14z', '#14303a'],
  ...[[250, 640, 34], [380, 622, 28], [500, 650, 34], [620, 626, 26]].flatMap(([x, y, s]) => [['petal', petals(x, y, s)], ['sun', dot(x, y, s * .3)]]),
  ...Array.from({length: 10}, (_, i) => ['tile', `M${i * 100} 700h100v44h-100z`]), ...Array.from({length: 10}, (_, i) => ['tile', `M${50 + i * 100} 702l42 20-42 20-42-20z`])
];
const LIKELY = {sky: [9, 6, 2, 1, 8], sun: [1, 0, 2], cloud: [11, 11, 9], hill: [7, 8, 5, 4], snow: [11, 6], lake: [5, 6, 7], leaf: [3, 4, 5, 4], wall: [11, 9, 2], roof: [0, 1], door: [7, 4, 0], trunk: [10], shirt: [0, 2, 8, 9], skin: [10], hat: [2, 11], boat: [0, 7, 1, 8], fruit: [0, 1, 2], tail: [5, 7], tip: [6], breast: [3, 1], wing: [4, 5], petal: [0, 9, 2, 8, 1], tile: [0, 1, 2, 5, 7, 9, 3]};
const LINE = '#14303a';

export default root => {
  let color = PAINT[0][0], undo = [];
  const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'});
  stage.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 744" role="img" aria-label="A lake with volcanoes, a boat and a bird to color in"><rect width="1000" height="744" fill="#fff"/>${SHAPES.map(([k, d, c], i) => `<path class="c" data-i="${i}" d="${d}" fill="${c ?? '#fff'}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"${c === LINE ? ' data-fixed="1"' : ''}/>`).join('')}<g fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round" pointer-events="none"><path d="M296 430L236 540M440 330l40-60M560 260l50 70M880 560l24 60M936 470v120M970 540l-30 60"/><circle cx="790" cy="304" r="8" fill="#f04e37" stroke="none"/></g></svg>`;
  const art = stage.firstChild, spots = [...art.querySelectorAll('.c')];
  const paint = (el, c) => { undo.push([el, el.getAttribute('fill')]); el.setAttribute('fill', c); };
  let down = false;
  art.addEventListener('pointerdown', e => { const s = e.target.closest('.c'); if (s && !s.dataset.fixed) paint(s, color); });
  const surprise = () => { undo = []; spots.forEach((s, i) => { if (s.dataset.fixed) return; const from = LIKELY[SHAPES[i][0]], c = PAINT[from[Math.floor(Math.random() * from.length)]][0]; still ? s.setAttribute('fill', c) : setTimeout(() => s.setAttribute('fill', c), i * 14); }); };
  const save = () => {
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(art)], {type: 'image/svg+xml'})), im = new Image();
    im.onload = () => { const cv = make('canvas', {width: 1500, height: 1116}); cv.getContext('2d').drawImage(im, 0, 0, 1500, 1116); URL.revokeObjectURL(url); cv.toBlob(b => { const a = make('a', {href: URL.createObjectURL(b), download: 'el-pinolero.png'}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); };
    im.src = url;
  };
  const print = () => { const was = spots.map(s => s.getAttribute('fill')); spots.forEach(s => s.setAttribute('fill', '#fff')); document.documentElement.classList.add('coloring-page'); window.print(); document.documentElement.classList.remove('coloring-page'); spots.forEach((s, i) => s.setAttribute('fill', was[i])); };
  const build = () => {
    const pots = make('div', {class: 'paints', role: 'group', 'aria-label': tr('Colors', 'Colores')}, ...PAINT.map(([c, en, es]) => make('button', {type: 'button', style: `background:${c}`, 'aria-label': tr(en, es), 'aria-pressed': String(c === color), onclick() { color = c; [...pots.children].forEach(b => b.setAttribute('aria-pressed', String(b === this))); }})));
    side.replaceChildren(pots, make('div', {class: 'btns'}, make('button', {class: 'btn', type: 'button', onclick: surprise}, tr('Color it for me', 'Píntalo tú')), make('button', {class: 'btn alt', type: 'button', onclick: save}, tr('Save it', 'Guardar'))),
      make('div', {class: 'btns'}, make('button', {class: 'link', type: 'button', onclick() { const u = undo.pop(); if (u) u[0].setAttribute('fill', u[1]); }}, tr('Undo', 'Deshacer')), make('button', {class: 'link', type: 'button', onclick() { undo = []; spots.forEach(s => { if (!s.dataset.fixed) s.setAttribute('fill', '#fff'); }); }}, tr('Start over', 'Empezar de nuevo')), make('button', {class: 'link', type: 'button', onclick: print}, tr('Print a blank one', 'Imprimir en blanco'))));
  };
  root.append(stage, side); build(); onLang(build);
};
