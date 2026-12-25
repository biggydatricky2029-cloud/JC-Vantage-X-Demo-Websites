// Cafe Americano: slide a tray down the hot lunch line.
// These are the cafe's regular dishes. The real line changes every day, so the last step is asking what's on.
import {$$, make, chips, list, messageButton, rnd, status, still, svg} from './kit.js';

/* ---- The food, drawn from above ----
   Every dish is drawn around its own center, about 100 wide and 70 tall. */
const put = (x, y, turn, size, drawing) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${drawing}</g>`;
// Small pieces spread over a box, each nudged and turned so they don't line up.
const scatter = (cols, rows, w, h, seed, piece) => Array.from({length: cols * rows}, (_, i) => put(
  (((i % cols + .5) / cols - .5) * w + (rnd(i + seed) - .5) * w / cols).toFixed(1),
  (((Math.floor(i / cols) + .5) / rows - .5) * h + (rnd(i + seed + 90) - .5) * h / rows).toFixed(1),
  Math.round(rnd(i + seed + 40) * 360), 1, piece(i))).join('');
const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Loose food: a pan is filled edge to edge, a plate gets a scoop.
const loose = (base, piece, cols, rows) => ({
  pan: `<path d="M-100-65h200V65h-200z" fill="${base}"/>${scatter(cols, rows, 206, 136, 3, piece)}`,
  one: `<path d="M-46 4Q-50-30-12-34 34-38 46-8 52 24 18 34-38 38-46 4z" fill="${base}"/>${scatter(Math.ceil(cols * .5), Math.ceil(rows * .62), 80, 56, 21, piece)}`
});
// Whole pieces: a pan shows a few side by side.
const whole = (one, spots = [[-56, -12, -12, .95], [54, -18, 10, .95], [2, 26, 3, .95]], base = '#6f7b85') => ({one, pan: `<path d="M-100-65h200V65h-200z" fill="${base}"/>${spots.map(s => put(...s, one)).join('')}`});

const SANDWICH = line('M-39 9q-9 8 1 15M-22 28q4 11 15 6M14 30q11 7 17-2M37 9q11 4 5 15M-41-9q-9-1-9 8M6-35q9-7 16 0', '#7e3418', 8) + '<circle cy="2" r="37" fill="#a9632a"/><circle cy="-2" r="35" fill="#dd9b4d"/>' + line('M-20-19q17-13 38-4', '#f6cf96', 6);
const POTATO = '<ellipse cy="3" rx="47" ry="31" fill="#7a4d27"/><ellipse cy="-1" rx="45" ry="29" fill="#a8713f"/><path d="M-36-2Q0-29 36-2 0 26-36-2z" fill="#fff3cd"/>' + line('M-20-4q8-7 15 0M0 5q8-7 15 0M-7-12q7 5 13 0M-14 7q6-5 12-1', '#8a3c1c', 5.5) + line('M-24 2l8 5M4-6l9 4M14-9l5 6M-6 1l8-4', '#ffa21f', 4) + '<g fill="#4f9a3a"><circle cx="-12" cy="0" r="3"/><circle cx="8" cy="-13" r="3"/><circle cx="20" cy="1" r="3"/><circle cx="-2" cy="12" r="3"/></g>';
const ROTISSERIE = line('M30 18l19 21', '#f6e9cf', 10) + '<circle cx="47" cy="43" r="6.500" fill="#f6e9cf"/><circle cx="54" cy="36" r="6.500" fill="#f6e9cf"/><path d="M-46-3C-46-31-12-38 12-27 38-16 44 6 29 20 8 38-46 27-46-3z" fill="#7d3d12"/><path d="M-42-6C-42-29-11-34 11-24 34-14 39 4 26 16 8 31-42 22-42-6z" fill="#c26c25"/>' + line('M-29-13q13-14 36-7', '#f0b26a', 7) + '<g fill="#84420f" opacity=".7"><ellipse cx="-20" cy="9" rx="9" ry="5"/><ellipse cx="14" cy="3" rx="8" ry="5"/><ellipse cx="-2" cy="17" rx="7" ry="4"/></g><g fill="#4c7a2c"><circle cx="-8" cy="-3" r="2.200"/><circle cx="6" cy="12" r="2.200"/><circle cx="-28" cy="2" r="2.200"/><circle cx="22" cy="-8" r="2.200"/></g>';
const FRIED = line('M30 12l21 11', '#f6e9cf', 10) + '<circle cx="55" cy="20" r="6.500" fill="#f6e9cf"/><circle cx="51" cy="28" r="6.500" fill="#f6e9cf"/><g fill="#b3661a">' + Array.from({length: 13}, (_, i) => `<circle cx="${(Math.cos(i / 13 * 6.283) * 34).toFixed(1)}" cy="${(Math.sin(i / 13 * 6.283) * 24).toFixed(1)}" r="${(8 + rnd(i) * 5).toFixed(1)}"/>`).join('') + '</g><ellipse rx="35" ry="26" fill="#dc9030"/>' + scatter(6, 4, 70, 50, 7, i => `<circle r="${(3.2 + rnd(i) * 3.2).toFixed(1)}" fill="${['#f5bd60', '#c67b22', '#eaa745', '#f9d08a'][i % 4]}"/>`);
const MUSHROOM = '<path d="M0-9c9 0 13 6 12 10H4v8h-8V1h-8C-13-3-9-9 0-9z" fill="#f1e0c0" stroke="#a98a5c" stroke-width="1.500"/>';
const SALISBURY = '<path d="M-52 8q-6-31 26-38 42-10 70 8 20 18 4 40-32 22-74 12-22-6-26-22z" fill="#8a4d25"/><ellipse cy="1" rx="38" ry="25" fill="#4f2712"/><ellipse cy="-2" rx="36" ry="22" fill="#78421f"/>' + line('M-22-11q18-9 38-2', '#bd8453', 5) + put(-16, 3, -20, 1, MUSHROOM) + put(10, 8, 30, .95, MUSHROOM) + put(16, -9, 100, .85, MUSHROOM) + '<g fill="#4c8a38"><circle cx="-4" cy="-8" r="2.400"/><circle cx="-26" cy="8" r="2.400"/><circle cx="28" cy="4" r="2.400"/></g>';
const CHOP = line('M26 8l22 17', '#f6e9cf', 11) + '<circle cx="51" cy="24" r="6.500" fill="#f6e9cf"/><circle cx="46" cy="31" r="6.500" fill="#f6e9cf"/><path d="M-44 2C-46-26-16-36 9-32 38-26 46-4 32 15 14 36-40 38-44 2z" fill="#ecc998"/><path d="M-36 3C-38-17-12-27 9-23 30-19 36-4 26 10 11 27-32 28-36 3z" fill="#bf7c45"/>' + line('M-23-14L-7 19M-4-21L14 15M15-18L27 3', '#643113', 6.5);
const PIECES = {
  fajitas: i => line('M-14 0q14-8 28 0', ['#5a2b15', '#d3302a', '#74401f', '#3f9440', '#f0b429', '#fbf1de'][i % 6], i % 6 === 5 ? 5 : 8.5),
  mac: i => line('M-8 4a8.500 8.500 0 0 1 16 0', ['#ffcb45', '#ffd968', '#ffc22e'][i % 3], 7.5) + line('M-8 4a8.500 8.500 0 0 1 16 0', '#fff3c4', 1.6),
  slaw: i => line('M-14 0q7-7 14 0t14 0', ['#f8fce9', '#cfe493', '#ffffff', '#ff9440', '#e9f4c6', '#a46bb8'][i % 6], 4.6),
  beans: i => `<ellipse rx="9.500" ry="6.500" fill="${['#ad461d', '#8f3415', '#c4582c'][i % 3]}"/><ellipse cx="-2.500" cy="-2" rx="3.600" ry="1.800" fill="#f3b893" opacity=".7"/>`,
  rice: i => i % 9 === 4 ? '<circle r="2.800" fill="#4f9a3a"/>' : `<ellipse rx="5" ry="2.100" fill="${['#ffd08a', '#f7b765', '#ffe0ac'][i % 3]}"/>`,
  cobbler: i => i % 3 === 1 ? '<circle r="14" fill="#c08040"/><circle cx="-1" cy="-2" r="12.500" fill="#efc689"/><circle cx="-4" cy="-6" r="2" fill="#fff6e2"/><circle cx="4" cy="-1" r="2" fill="#fff6e2"/>' : '<path d="M-16 6Q0-18 16 6 0-3-16 6z" fill="#ffb73f" stroke="#e2661f" stroke-width="2.200"/>'
};
const RICE = loose('#e08d36', PIECES.rice, 14, 10).one, BEANS = loose('#641f08', PIECES.beans, 11, 8).one;
const MOLE = '<path d="M-52 6q-4-34 34-38 46-8 66 14 14 26-10 42-36 18-70 8-18-8-20-26z" fill="#2c120a"/><path d="M-34 0C-34-20-8-26 10-19 28-12 32 3 22 13 6 24-34 20-34 0z" fill="#b06f3e"/><path d="M-36-4C-30-24-6-28 12-20 26-13 32-4 27 5 14-2 6 8-6 3-16-2-26 8-36-4z" fill="#451c10"/>' + line('M-20-14q12-7 26-3', '#7a3d25', 4.5) + scatter(7, 4, 76, 46, 15, () => '<ellipse rx="2.600" ry="1.500" fill="#f8e8c6"/>');
const COOKIE = '<circle cy="2" r="28" fill="#9c5d25"/><circle cy="-1" r="27" fill="#d49e58"/>' + line('M-14-13l7 5M8 12l8-3M-8 14l-5 4', '#b67f3f', 2.5) + '<g fill="#46200f"><circle cx="-11" cy="-4" r="4.500"/><circle cx="6" cy="-13" r="4.500"/><circle cx="14" cy="2" r="4.500"/><circle cx="-1" cy="5" r="4.500"/><circle cx="-12" cy="11" r="4"/><circle cx="9" cy="15" r="4"/></g>';
const loaf = (crust, crumb, flecks) => `<path d="M-32 30V-3C-45-10-41-34-15-36q15-4 30 0C41-34 45-10 32-3V30q0 5-5 5H-27q-5 0-5-5z" fill="${crust}"/><path d="M-27 28V-6C-38-12-35-30-13-31q13-4 26 0C35-30 38-12 27-6V28q0 3-3 3H-24q-3 0-3-3z" fill="${crumb}"/>${scatter(5, 5, 46, 50, flecks.length, i => `<ellipse rx="3.600" ry="1.900" fill="${flecks[i % flecks.length]}"/>`)}`;
const ZUCCHINI = loaf('#8a5426', '#cf9550', ['#4f8a35', '#4f8a35', '#8f5a2a', '#6ea544']), PUMPKIN = loaf('#9b4817', '#e78e38', ['#f9c983', '#b85c1d', '#f9c983']);
const mug = (outside, inside, top) => `${line('M30-12h12q13 0 13 12T42 12H30', outside, 9)}<circle cy="2" r="38" fill="#0002"/><circle r="37" fill="${outside}"/><circle r="30" fill="${inside}"/>${top}`;
const COFFEE = mug('#ffffff', '#3a1a0d', '<circle r="26" fill="none" stroke="#8a5129" stroke-width="3.500"/>' + line('M-15-11q10-10 24-6', '#a06a3d', 4)), COCOA = mug('#ffb02e', '#6b3a22', [[-9, -8, 20], [10, -6, -15], [-3, 11, 40], [14, 11, 5], [-16, 6, -30]].map(([x, y, r]) => put(x, y, r, 1, '<rect x="-7" y="-7" width="14" height="14" rx="4" fill="#fffaf0"/><path d="M-7 3h14v1q0 3-4 3h-6q-4 0-4-3z" fill="#e8d8c2"/>')).join(''));
const BOTTLE = '<rect x="-46" y="-16" width="68" height="32" rx="10" fill="#ff8a2b"/><path d="M20-10h16v20H20z" fill="#ff8a2b"/><rect x="34" y="-11" width="13" height="22" rx="4" fill="#fff"/><rect x="-32" y="-16" width="36" height="32" fill="#fff6e2"/><circle cx="-14" r="9" fill="#ff8a2b"/><path d="M-14-6v-6" stroke="#4f9a3a" stroke-width="3.500"/>' + line('M-38-9h52', '#ffffff80', 4);
const ICE = Array.from({length: 26}, (_, i) => put(Math.round(rnd(i) * 210 - 105), Math.round(rnd(i + 30) * 136 - 68), Math.round(rnd(i + 9) * 90), 1, `<rect x="-14" y="-14" width="28" height="28" rx="6" fill="${i % 2 ? '#ffffff' : '#c9ecfa'}" opacity=".75"/>`)).join('');

/* ---- The line ----
   pick: how many fit on the tray. In each dish, plate places the drawing in its part of the tray. */
const two = one => put(-62, -4, -10, 1.5, one) + put(60, 8, 14, 1.42, one);
const texmex = one => put(-66, 0, 0, 1.62, one) + put(44, -4, 0, 1.12, RICE) + put(108, 14, 0, .95, BEANS);
const LINE = [
  {name: 'Mains', part: 'Main', pick: 1, hot: true, dishes: [
    ['Crispy fried chicken', whole(FRIED), two], ['Rotisserie chicken', whole(ROTISSERIE), two], ['Salisbury steak', whole(SALISBURY, undefined, '#8a4d25'), two], ['Grilled pork chops', whole(CHOP), two],
    ['Pulled pork sandwich', whole(SANDWICH), one => put(0, 0, 0, 1.75, one)], ['Pulled pork loaded potato', whole(POTATO), one => put(0, 0, -6, 1.85, one)],
    ['Beef fajitas', loose('#4a2110', PIECES.fajitas, 9, 6), texmex], ['Chicken mole', whole(MOLE, undefined, '#2c120a'), texmex]]},
  {name: 'Sides', part: 'Side', pick: 2, hot: true, dishes: [
    ['Mac and cheese', loose('#ea971a', PIECES.mac, 11, 7)], ['Coleslaw', loose('#d6e7a6', PIECES.slaw, 11, 8)], ['Baked beans', loose('#641f08', PIECES.beans, 11, 8)]]},
  {name: 'Sweets', part: 'Sweet', pick: 1, dishes: [
    ['Peach cobbler', loose('#f08c2e', PIECES.cobbler, 7, 5), one => put(0, 0, 0, 1.5, one)],
    ['Chocolate chip cookies', whole(COOKIE, [[-64, -22, 0, 1], [0, -26, 80, 1], [64, -20, 160, 1], [-34, 28, 40, 1], [32, 30, 200, 1]], '#f4e3cf'), one => put(-34, 6, 0, 1.45, one) + put(36, -4, 110, 1.45, one)],
    ['Zucchini bread', whole(ZUCCHINI, [[-58, 0, -6, 1.2], [0, 0, 3, 1.2], [58, 0, 8, 1.2]], '#f4e3cf'), one => put(0, 0, -8, 1.4, one)],
    ['Pumpkin bread', whole(PUMPKIN, [[-58, 0, -6, 1.2], [0, 0, 3, 1.2], [58, 0, 8, 1.2]], '#f4e3cf'), one => put(0, 0, -8, 1.4, one)]]},
  {name: 'Drinks', part: 'Drink', pick: 1, dishes: [
    ['Fresh coffee', whole(COFFEE, [[-46, 0, 0, 1.15], [48, 0, 0, 1.15]], '#8d5a34'), one => put(-6, 0, -20, 1.32, one)],
    ['Hot chocolate', whole(COCOA, [[-46, 0, 0, 1.15], [48, 0, 0, 1.15]], '#8d5a34'), one => put(-6, 0, -20, 1.32, one)],
    ['Bottled drink', {one: BOTTLE, pan: `<path d="M-100-65h200V65h-200z" fill="#8fd3ee"/>${ICE}${put(-30, -30, -6, 1.1, BOTTLE)}${put(26, 6, 5, 1.1, BOTTLE)}${put(-26, 40, -3, 1.1, BOTTLE)}`}, one => put(0, 0, -68, 1.12, one)]]}
];
// Where each part sits on the tray: center x, center y, then the drawing of the empty well.
const box = (x, y, w, h) => [x + w / 2, y + h / 2, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" class="deep"/><rect x="${x}" y="${y + 6}" width="${w}" height="${h - 6}" rx="28" class="floor"/>`];
const WELLS = [box(24, 136, 322, 170), box(24, 24, 154, 100), box(192, 24, 154, 100), box(360, 24, 216, 132), [468, 238, '<circle cx="468" cy="238" r="68" class="deep"/><circle cx="468" cy="241" r="64" class="floor"/>']];
const STEAM = '<g class="steam" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"><path d="M-46-20q-12-16 0-32"/><path d="M2-26q-12-16 0-32"/><path d="M50-20q-12-16 0-32"/></g>';

export default root => {
  // One list per station, with a gap for every part of the tray still empty
  const picked = [[0], [0, null], [null], [null]];
  const tray = make('div', {class: 'tray'}), rows = make('ul', {class: 'on-tray'}), said = status(), counter = make('div', {class: 'counter', role: 'group', 'aria-label': 'The lunch line'}), next = make('button', {class: 'btn', type: 'button'});
  tray.innerHTML = svg('0 0 600 330', `<rect y="10" width="600" height="320" rx="50" class="under"/><rect width="600" height="320" rx="50" class="body"/><rect x="7" y="7" width="586" height="306" rx="44" class="lip"/>${WELLS.map(w => w[2]).join('')}${WELLS.map(([x, y]) => `<g class="well-food" transform="translate(${x} ${y})"></g>`).join('')}`, 'Your lunch tray');
  const wells = $$('.well-food', tray), shown = [];
  let station = 0;

  const draw = () => {
    let n = 0;
    LINE.forEach((stop, s) => picked[s].forEach(d => {
      const key = String(d), k = n++;
      if (shown[k] === key) return;
      shown[k] = key;
      if (d === null) { wells[k].innerHTML = `<text text-anchor="middle" y="8">${stop.part}</text>`; return; }
      const [, food, plate = one => put(0, 0, 0, 1.36, one)] = stop.dishes[d];
      wells[k].innerHTML = `<g class="pop"><g>${plate(food.one)}</g></g>`;
    }));
    $$('.pan', counter).forEach(p => p.setAttribute('aria-pressed', String(picked[p.dataset.s].includes(+p.dataset.d))));
    rows.replaceChildren(...LINE.map((stop, s) => {
      const names = picked[s].filter(d => d !== null).map(d => stop.dishes[d][0]);
      return make('li', {class: names.length ? '' : 'todo'}, make('b', {}, stop.name), make('span', {}, names.join(', ') || (stop.pick > 1 ? 'Pick two' : 'Pick one')));
    }));
  };
  const toggle = (s, d) => {
    const p = picked[s], had = p.indexOf(d), free = p.indexOf(null), name = LINE[s].dishes[d][0];
    if (had >= 0) p[had] = null;
    else if (free >= 0) p[free] = d;
    else { p.shift(); p.push(d); }
    said.textContent = had >= 0 ? `${name} is off your tray.` : `${name} is on your tray.`;
    draw();
  };

  LINE.forEach((stop, s) => counter.append(make('div', {class: 'stop', role: 'group', 'aria-label': stop.name}, ...stop.dishes.map(([name, food], d) => {
    const well = make('span', {class: 'well'});
    well.innerHTML = svg('-100 -65 200 130', food.pan + (stop.hot && name !== 'Coleslaw' ? STEAM : ''));
    return make('button', {class: 'pan', type: 'button', 'data-s': s, 'data-d': d, onclick: () => toggle(s, d)}, well, make('b', {}, name));
  }))));

  /* Moving along: tap a stop, use the button, or swipe the counter. The rail under the tray moves with it. */
  const go = s => counter.scrollTo({left: s * counter.clientWidth, behavior: still ? 'auto' : 'smooth'});
  const tabs = chips(LINE.map(l => l.name), {one: true, on: [0], label: 'Stops on the line'}, ([s]) => go(s));
  const arrive = () => {
    station = Math.round(counter.scrollLeft / counter.clientWidth);
    $$('button', tabs).forEach((b, i) => b.setAttribute('aria-pressed', String(i === station)));
    next.textContent = station < LINE.length - 1 ? `Next: ${LINE[station + 1].name.toLowerCase()}` : 'Back to the start';
    rail.style.setProperty('--slid', `${-counter.scrollLeft}px`);
  };
  next.onclick = () => go((station + 1) % LINE.length);
  counter.addEventListener('scroll', arrive, {passive: true});
  addEventListener('resize', () => { counter.scrollLeft = station * counter.clientWidth; });

  const ask = messageButton('Ask if it’s on today', () => {
    const main = picked[0][0], sides = picked[1].filter(d => d !== null).map(d => LINE[1].dishes[d][0].toLowerCase());
    if (main === null) return 'Hi! What’s on the hot lunch line today?';
    const dish = LINE[0].dishes[main][0].toLowerCase();
    return `Hi! ${/s$/.test(dish) ? 'Are' : 'Is'} the ${dish} on the lunch line today?${sides.length ? ` I’d like ${list(sides)} on the side.` : ''}`;
  });
  ask.classList.add('alt');
  const rail = make('div', {class: 'rail'}, tray, make('div', {class: 'side'}, make('h3', {}, 'On your tray'), rows, make('div', {class: 'btns'}, next, ask), said));
  root.append(make('div', {class: 'wall'}, tabs), counter, rail);
  draw(); arrive();
};
