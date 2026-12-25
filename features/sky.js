// Lady Bird: drag through the day and watch downtown change.
import {make, austin, clock, clamp, messageButton, rnd, slider, status, svg, $} from './kit.js';

// minute of the day, top of sky, bottom of sky
const SKY = [[390, '#2f3f86', '#ff9f8a'], [480, '#6db7f2', '#ffe0c2'], [660, '#4aa8f0', '#cfeaff'], [960, '#4aa8f0', '#d9efff'], [1110, '#5a8fd8', '#ffc37a'], [1185, '#8a4c9c', '#ff7a59'], [1245, '#33276e', '#c94f86'], [1320, '#0f1542', '#33306f']];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const blend = (a, b, t) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t))})`;

export default root => {
  const now = austin();
  let t = clamp(Math.round(now.mins / 15) * 15, 420, 1320);
  const TOWERS = [[0, 70, 92], [62, 118, 54], [118, 84, 60], [176, 168, 46], [220, 128, 66], [290, 210, 42], [334, 150, 58], [396, 98, 70], [470, 186, 50], [522, 132, 62], [590, 88, 74], [668, 156, 48], [718, 108, 82]];
  const windows = TOWERS.map(([x, h, w], b) => Array.from({length: Math.floor(w / 13) * Math.floor(h / 18)}, (_, i) => { const cols = Math.floor(w / 13), cx = x + 6 + i % cols * 13, cy = 330 - h + 10 + Math.floor(i / cols) * 18; return rnd(b * 50 + i) > .45 ? `<rect x="${cx}" y="${cy}" width="6" height="9"/>` : ''; }).join('')).join('');
  const flowers = Array.from({length: 46}, (_, i) => { const x = i * 18 + rnd(i) * 12, h = 26 + rnd(i + 9) * 34; return `<g transform="translate(${x} 400)"><path d="M0 0V${-h}" stroke="#2f6d3a" stroke-width="3"/>${[0, 1, 2, 3, 4].map(k => `<ellipse cx="${(k % 2 ? 1 : -1) * (6 - k)}" cy="${-h + 4 - k * 6 + 14}" rx="${7 - k}" ry="${6 - k * .7}" fill="${k === 4 ? '#fff' : '#3f51c8'}"/>`).join('')}</g>`; }).join('');
  const stage = make('div', {class: 'stage scene'});
  stage.innerHTML = svg('0 0 800 400', `<defs><linearGradient id="sky" x2="0" y2="1"><stop class="s0"/><stop class="s1" offset="1"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h800v400H0z"/><g class="stars" fill="#fff">${Array.from({length: 50}, (_, i) => `<circle cx="${rnd(i) * 800}" cy="${rnd(i + 60) * 190}" r="${.8 + rnd(i + 5) * 1.4}"/>`).join('')}</g><g class="sun"><circle r="58" fill="#fff3" /><circle r="38" fill="#ffd75e"/></g><g class="moon"><circle r="26" fill="#fff6d8"/><circle cx="-8" cy="-5" r="5" fill="#e9dcae"/><circle cx="7" cy="8" r="4" fill="#e9dcae"/></g><g class="bats" fill="#1a1238">${Array.from({length: 26}, (_, i) => `<path transform="translate(${430 + rnd(i) * 330} ${50 + rnd(i + 30) * 110}) scale(${.6 + rnd(i + 3) * .8})" d="M0 0q-5-7-14-4 5 1 6 5 4-2 8 2 4-4 8-2 1-4 6-5-9-3-14 4z"/>`).join('')}</g><g class="towers">${TOWERS.map(([x, h, w], i) => `<path d="M${x} 340V${330 - h}${i % 3 === 0 ? `l${w / 2}-22l${w / 2} 22` : `h${w}`}V340z"/>`).join('')}</g><g class="lit" fill="#ffe08a">${windows}</g><path d="M0 330q200-26 400 0t400-6v80H0z" fill="#2c5f38"/>${flowers}`, 'Downtown Austin');
  const out = status();
  const draw = () => {
    const i = clamp(SKY.findIndex(k => k[0] >= t), 1, SKY.length - 1), [t0, a0, b0] = SKY[i - 1], [t1, a1, b1] = SKY[i], k = clamp((t - t0) / (t1 - t0), 0, 1);
    $('.s0', stage).style.stopColor = blend(a0, a1, k); $('.s1', stage).style.stopColor = blend(b0, b1, k);
    const day = (t - 400) / 800, night = clamp((t - 1180) / 90, 0, 1);
    $('.sun', stage).setAttribute('transform', `translate(${60 + day * 680} ${300 - Math.sin(clamp(day, 0, 1) * Math.PI) * 235 + (day > 1 ? (day - 1) * 900 : 0)})`);
    $('.moon', stage).setAttribute('transform', `translate(150 ${330 - night * 235})`);
    $('.stars', stage).style.opacity = $('.lit', stage).style.opacity = night;
    $('.bats', stage).style.opacity = t >= 1155 && t <= 1245 ? 1 : 0;
    $('.towers', stage).style.fill = `color-mix(in srgb, #1b1f5e ${35 + night * 65}%, #8fa6d8)`;
    out.textContent = t < 660 ? 'Morning light. Breakfast tacos and a window seat.' : t < 900 ? 'High noon. A long lunch out of the sun.' : t < 1080 ? 'Afternoon. The first cocktail of the day.' : t < 1155 ? 'Golden hour. Dinner starts here.' : t <= 1245 ? 'Dusk, when Austin’s bats head out. Order a round.' : 'Downtown after dark. One more before bed?';
  };
  root.append(stage, make('div', {class: 'side'}, slider('What time are you coming?', {min: 420, max: 1320, step: 15, value: t, 'aria-label': 'Time of day'}, (v, o) => { t = v; o.textContent = clock(v); draw(); }), out, messageButton('Ask for this time', () => `Hi! I'd like a table around ${clock(t)}.`)));
};
