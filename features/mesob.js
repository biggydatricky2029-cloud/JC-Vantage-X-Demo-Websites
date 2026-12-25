// Selam: weave a mesob. One stitch repeats around the ring, so any scribble turns into a pattern.
import {make, chips, clamp, rnd} from './kit.js';

const S = 48, R = 13, SIZE = 960, MID = SIZE / 2, HOLE = 176, EDGE = 470, TALL = (EDGE - HOLE) / R;
const THREAD = [['#ecd29a', 'Straw'], ['#1f8a4a', 'Green'], ['#ffc629', 'Gold'], ['#d13030', 'Red'], ['#6a2f8f', 'Purple'], ['#1a0f0d', 'Black'], ['#f07a2a', 'Orange'], ['#1a8fa0', 'Teal']];
const FOLDS = [6, 8, 12];

export default (root, {menu}) => {
  let color = 3, fold = 1, cells = new Uint8Array(S * R), plate = null;
  const cv = make('canvas', {width: SIZE, height: SIZE, role: 'img', 'aria-label': 'A woven basket seen from above. Drag to add colored stitches.'}), g = cv.getContext('2d');
  const shade = (hex, k) => `rgb(${[1, 3, 5].map(i => clamp(Math.round(parseInt(hex.slice(i, i + 2), 16) * k), 0, 255)).join()})`;
  // Each stitch is a few slanted strands, so it reads as basketry rather than flat color
  const stitch = (r, s) => {
    const c = THREAD[cells[r * S + s]][0], q0 = HOLE + r * TALL, q1 = q0 + TALL, wide = Math.PI * 2 / S;
    for (let k = 0; k < 4; k++) {
      const a = (s + k / 4) * wide - Math.PI / 2, b = a + wide / 4;
      g.fillStyle = shade(c, .86 + rnd(r * 60 + s * 4 + k) * .26); g.beginPath(); g.moveTo(MID + Math.cos(a - .012) * q0, MID + Math.sin(a - .012) * q0); g.lineTo(MID + Math.cos(a + .012) * q1, MID + Math.sin(a + .012) * q1); g.lineTo(MID + Math.cos(b + .014) * q1, MID + Math.sin(b + .014) * q1); g.lineTo(MID + Math.cos(b - .01) * q0, MID + Math.sin(b - .01) * q0); g.fill();
    }
  };
  const draw = () => {
    g.clearRect(0, 0, SIZE, SIZE); g.fillStyle = '#1a0f0d'; g.beginPath(); g.arc(MID, MID, EDGE + 9, 0, 7); g.fill();
    for (let r = 0; r < R; r++) for (let s = 0; s < S; s++) stitch(r, s);
    g.strokeStyle = '#1a0f0d55'; g.lineWidth = 3; for (let r = 0; r <= R; r++) { g.beginPath(); g.arc(MID, MID, HOLE + r * TALL, 0, 7); g.stroke(); }
    g.save(); g.beginPath(); g.arc(MID, MID, HOLE - 5, 0, 7); g.clip(); g.fillStyle = '#e0bd85'; g.fillRect(0, 0, SIZE, SIZE); if (plate) { const k = Math.max(HOLE * 2 / plate.width, HOLE * 2 / plate.height); g.drawImage(plate, MID - plate.width * k / 2, MID - plate.height * k / 2, plate.width * k, plate.height * k); } g.restore();
  };
  const set = (r, s, c) => { const step = S / FOLDS[fold], base = ((s % step) + step) % step; for (let k = 0; k < FOLDS[fold]; k++) for (const b of [base, step - 1 - base]) cells[r * S + (b + k * step) % S] = c; };
  // Bands of zigzags, diamonds and checks, the way real ones are built up
  const invent = seed => {
    const pick = k => Math.floor(rnd(seed + k) * 1e6), step = S / FOLDS[fold]; let r = 0, band = 0;
    while (r < R) {
      const tall = Math.min(R - r, [1, 4, 3, 4, 2, 1, 4][band % 7]), a = 1 + pick(band * 5) % 7, b = [0, 0, 2, 3][pick(band * 5 + 1) % 4], kind = pick(band * 5 + 2) % 3, up = pick(band * 5 + 3) % 2;
      for (let k = 0; k < tall; k++) for (let s = 0; s < S; s++) {
        const d = Math.abs((s % step) - (step - 1) / 2) / (step / 2), t = tall === 1 ? .5 : (up ? k : tall - 1 - k) / (tall - 1);
        const on = tall === 1 ? s % 2 : kind === 0 ? d < 1 - t * .85 : kind === 1 ? Math.abs(d - t) < .34 : (Math.floor(s / 2) + k) % 2;
        cells[(r + k) * S + s] = on ? a : a === b ? 5 : b;
      }
      r += tall; band++;
    }
    draw();
  };
  const weave = e => {
    const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * SIZE - MID, y = (e.clientY - b.top) / b.height * SIZE - MID, r = Math.floor((Math.hypot(x, y) - HOLE) / TALL);
    if (r < 0 || r >= R) return; const s = Math.floor(((Math.atan2(y, x) + Math.PI / 2 + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2) * S) % S; set(r, s, color); draw();
  };
  let down = false;
  cv.addEventListener('pointerdown', e => { down = true; cv.setPointerCapture(e.pointerId); weave(e); });
  cv.addEventListener('pointermove', e => { if (down) weave(e); });
  ['pointerup', 'pointercancel'].forEach(x => cv.addEventListener(x, () => { down = false; }));
  const pots = make('div', {class: 'threads', role: 'group', 'aria-label': 'Thread color'}, ...THREAD.map(([c, name], k) => make('button', {type: 'button', style: `--m:${c}`, 'aria-label': name, 'aria-pressed': String(k === color), onclick() { color = k; [...pots.children].forEach(b => b.setAttribute('aria-pressed', String(b === this))); }})));
  const save = () => cv.toBlob(b => { const a = make('a', {href: URL.createObjectURL(b), download: 'my-mesob.png'}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, make('h3', {}, 'Thread'), pots, make('h3', {}, 'Repeats'), chips(FOLDS.map(n => `${n} times`), {one: true, on: [fold], label: 'Repeats around the basket'}, ([k]) => { fold = k; }),
    make('div', {class: 'btns'}, make('button', {class: 'btn', type: 'button', onclick: () => invent(Math.random() * 1000)}, 'Weave one for me'), make('button', {class: 'btn alt', type: 'button', onclick: save}, 'Save it')), make('button', {class: 'link', type: 'button', onclick() { cells.fill(0); draw(); }}, 'Start over')));
  invent(21); const im = new Image(); im.onload = () => { plate = im; draw(); }; im.src = menu[0].src;
};
