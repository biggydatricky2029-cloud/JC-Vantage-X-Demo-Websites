// Craft Nori: lay out a handroll, then roll it.
import {make, chips, list, rnd, status, svg} from './kit.js';

const FISH = [['Salmon', '#ff9166', '#ffc3a8'], ['Tuna', '#c4283d', '#e36f7c'], ['Yellowtail', '#f6c9bd', '#fbe8e1'], ['Shrimp', '#ffb199', '#fff0ea']];
const GREEN = [['Shiso', '#3f8a4a'], ['Cucumber', '#8cc56a'], ['Avocado', '#bfd46a'], ['Scallion', '#5fae5a']];
const TOP = [['Pepitas', '#7f9a45'], ['Sesame', '#f4e7c8'], ['Salmon roe', '#ff6a2b'], ['Crisp shallot', '#c98a45']];

export default root => {
  let fish = 0, green = [0], top = 0, rolled = false;
  const stage = make('div', {class: 'stage'}), out = status(), roll = make('button', {class: 'btn', type: 'button', onclick() { rolled = !rolled; draw(); }});
  const rice = (x, y, w, h, n, seed) => Array.from({length: n}, (_, i) => `<ellipse cx="${x + rnd(i + seed) * w}" cy="${y + rnd(i + seed + 50) * h}" rx="8" ry="4.5" fill="${i % 3 ? '#fffdf6' : '#efe9da'}" transform="rotate(${rnd(i) * 180} ${x + rnd(i + seed) * w} ${y + rnd(i + seed + 50) * h})"/>`).join('');
  const bits = (x, y, w, h, n) => Array.from({length: n}, (_, i) => { const cx = x + rnd(i + 7) * w, cy = y + rnd(i + 31) * h; return top === 2 ? `<circle cx="${cx}" cy="${cy}" r="7" fill="#ff6a2b"/><circle cx="${cx - 2}" cy="${cy - 2}" r="2" fill="#ffd0b5"/>` : `<ellipse cx="${cx}" cy="${cy}" rx="${top === 0 ? 8 : 5}" ry="${top === 0 ? 5 : 3}" fill="${TOP[top][1]}" transform="rotate(${rnd(i) * 180} ${cx} ${cy})"/>`; }).join('');
  const draw = () => {
    const [, f, stripe] = FISH[fish];
    const flat = `<g class="pop"><g><path d="M60 70h280v230H60z" fill="#16261f"/><path d="M60 70h280v230H60z" fill="none" stroke="#2c4438" stroke-width="3"/>${Array.from({length: 9}, (_, i) => `<path d="M60 ${94 + i * 24}h280" stroke="#22382d" stroke-width="2"/>`).join('')}${rice(74, 92, 140, 180, 120, 1)}<path d="M92 236L190 96l34 24-98 140z" fill="${f}"/><path d="M110 232l92-130M124 246l94-132" stroke="${stripe}" stroke-width="6"/>${green.map((g, i) => g === 0 ? `<path d="M${150 + i * 34} 100q44 10 40 60-10 40-44 50-20-54 4-110" fill="${GREEN[0][1]}"/>` : `<path d="M${112 + i * 40} 262L${206 + i * 26} 92l16 8L${132 + i * 40} 272z" fill="${GREEN[g][1]}"/>`).join('')}${bits(100, 110, 100, 140, 22)}</g></g>`;
    const cone = `<g class="pop"><g><ellipse cx="206" cy="352" rx="80" ry="12" fill="#0003"/><path d="M106 118q94-54 190 0-4 26-28 30H134q-24-6-28-30" fill="#fffdf6"/>${rice(116, 96, 170, 44, 60, 9)}<path d="M150 128L168 34q22-10 40 4l-14 96z" fill="${f}"/><path d="M164 120l14-80M180 124l14-84" stroke="${stripe}" stroke-width="5"/>${green.map((g, i) => g === 0 ? `<path d="M${212 + i * 26} 128q-14-60 30-84 22 44-4 88z" fill="${GREEN[0][1]}"/>` : `<path d="M${214 + i * 24} 130L${236 + i * 22} 46l18 6-18 82z" fill="${GREEN[g][1]}"/>`).join('')}${bits(140, 84, 130, 40, 24)}<path d="M94 116q108 56 214 2-28 130-96 232-8 10-18 0Q116 244 94 116" fill="#16261f"/><path d="M306 120q-58 40-126 224" fill="none" stroke="#2f493c" stroke-width="5"/><path d="M112 138q90 44 180 2M126 178q76 34 150 0M144 220q58 24 112 0" stroke="#22382d" stroke-width="3" fill="none"/></g></g>`;
    stage.innerHTML = svg('0 0 400 370', rolled ? cone : flat, rolled ? 'A rolled handroll' : 'Nori, rice and fillings laid out');
    roll.textContent = rolled ? 'Unroll it' : 'Roll it';
    const house = fish === 0 && top === 0 && green.length === 1 && green[0] === 0;
    out.textContent = `${FISH[fish][0]}, ${list([...green.map(g => GREEN[g][0].toLowerCase()), TOP[top][0].toLowerCase()])}.${rolled ? house ? ' Just like the sake handroll from opening week. Eat it right away.' : ' Eat it right away, while the nori’s crisp.' : ''}`;
  };
  const pick = fn => x => { fn(x); rolled = false; draw(); };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'Fish'), chips(FISH.map(x => x[0]), {one: true, on: [0], label: 'Fish'}, pick(([i]) => { fish = i; })), make('h3', {}, 'Greens'), chips(GREEN.map(x => x[0]), {max: 2, on: green, label: 'Greens'}, pick(x => { green = x; })), make('h3', {}, 'Finish'), chips(TOP.map(x => x[0]), {one: true, on: [0], label: 'Finish'}, pick(([i]) => { top = i; })), roll, out));
  draw();
};
