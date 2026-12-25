// Cachitos512: pour, watch it brown, flip at the right moment, then choose what goes inside.
import {make, chips, money, rnd, status, svg} from './kit.js';

const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
// Raw batter, golden, too dark
const brown = t => t < .6 ? mix('#fff0ae', '#f2a82c', t / .6) : mix('#f2a82c', '#3f1c0b', Math.min(1, (t - .6) / .4));
const verdict = t => t < .45 ? ['Too soon. Still pale and soft.', 0] : t < .78 ? ['Perfect. Golden all over.', 2] : ['A little dark. Some people like it that way.', 1];
const TOP = {'': '', Beef: '#6b2c14', 'Pork and cheese': '#c8743c', Brisket: '#4a2114'};

export default (root, {menu, cart, options}) => {
  const plain = menu.findIndex(m => m.name === 'Cachapa con queso'), meat = menu.findIndex(m => m.name === 'Cachapa with meat');
  const picks = [['Just cheese', plain, 0, '']].concat(options(menu[meat]).map(([l], k) => [l, meat, k, l]));
  const stage = make('div', {class: 'stage'}), side = make('div', {class: 'side'}), out = status(), go = make('button', {class: 'btn', type: 'button'}), needle = make('i'), meter = make('div', {class: 'meter', 'aria-hidden': 'true'}, needle), more = make('div', {class: 'side'});
  stage.innerHTML = svg('0 0 460 330', `<ellipse cx="230" cy="236" rx="222" ry="82" fill="#02181d"/><ellipse cx="230" cy="224" rx="216" ry="78" fill="#33454b"/><ellipse cx="230" cy="220" rx="200" ry="68" fill="#1c2b30"/><g class="hot" opacity="0"><g class="steam" stroke="#fff" stroke-opacity=".5" stroke-width="7" fill="none" stroke-linecap="round"><path d="M160 120q-12-18 0-34t0-34"/><path d="M230 108q-12-18 0-34t0-34"/><path d="M300 120q-12-18 0-34t0-34"/></g></g><g class="cake"></g>`, 'Cachapa on the griddle');
  const cake = stage.querySelector('.cake'), hot = stage.querySelector('.hot');
  let step = 0, since = 0, side1 = 0, side2 = 0, raf, pick = 0;
  const disc = (t, size = 1) => `<g transform="translate(230 214) scale(${size})"><ellipse cy="9" rx="158" ry="50" fill="${brown(Math.max(0, t - .25))}"/><ellipse rx="158" ry="50" fill="${brown(t)}"/>${Array.from({length: 26}, (_, i) => { const a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 30)); return `<ellipse cx="${(140 * r * Math.cos(a)).toFixed(1)}" cy="${(42 * r * Math.sin(a)).toFixed(1)}" rx="${4 + rnd(i + 60) * 8}" ry="${2 + rnd(i + 60) * 3.500}" fill="${i % 3 ? brown(Math.min(1, t + .2)) : '#ffe88a'}" opacity=".8"/>`; }).join('')}</g>`;
  const folded = () => { const c = TOP[picks[pick][3]], bit = i => c && i % 3 ? `<path d="M-13-3q8 7 14 1t12 3" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>` : '<path d="M-13 0q7-8 14 0t12 0" fill="none" stroke="#fffbe8" stroke-width="8" stroke-linecap="round"/>'; return `<path d="M74 244q0 22 156 22t156-22l-10-26H84z" fill="${brown(side1 * .85)}"/><path d="M80 232q150 26 300 0l-10-32H90z" fill="#fffbe8"/>${Array.from({length: 30}, (_, i) => `<g transform="translate(${86 + i * 9.900} ${236 + Math.sin(i / 29 * Math.PI) * 12 - rnd(i) * 26}) rotate(${Math.round(rnd(i + 8) * 50 - 25)})">${bit(i)}</g>`).join('')}<path d="M70 214q0-96 160-96t160 96q-30 24-160 24T70 214z" fill="${brown(side1)}"/>${Array.from({length: 18}, (_, i) => `<ellipse cx="${110 + rnd(i) * 240}" cy="${150 + rnd(i + 20) * 58}" rx="${5 + rnd(i + 40) * 9}" ry="${3 + rnd(i + 40) * 4}" fill="${i % 3 ? brown(Math.min(1, side1 + .2)) : '#ffe88a'}" opacity=".8"/>`).join('')}<path d="M104 176q26-40 90-44" stroke="#fff6cf" stroke-width="8" fill="none" stroke-linecap="round"/>`; };
  const SPEED = 6500;
  const tick = now => {
    since ||= now;
    const t = Math.min(1, (now - since) / SPEED);
    needle.style.left = `${t * 100}%`; cake.innerHTML = disc(t, step === 1 ? Math.min(1, .3 + (now - since) / 500) : 1);
    if (step === 1) side1 = t; else side2 = t;
    if (t < 1) raf = requestAnimationFrame(tick);
  };
  const cook = () => { since = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
  const label = () => { const [, i, k] = picks[pick]; buy.textContent = `Add, ${money(options(menu[i])[k][1])}`; };
  const buy = make('button', {class: 'btn', type: 'button', onclick() { const [, i, k] = picks[pick]; cart.add(`${i}-${k}`, {name: menu[i].name, option: options(menu[i])[k][0], price: options(menu[i])[k][1], src: menu[i].small}); buy.textContent = 'Added'; setTimeout(label, 1100); }});
  const start = () => { step = 0; cancelAnimationFrame(raf); side1 = .62; cake.innerHTML = folded(); hot.setAttribute('opacity', 0); needle.style.left = '0%'; label(); more.hidden = true; meter.hidden = false; go.hidden = false; go.textContent = 'Pour the batter'; out.textContent = 'The griddle’s hot.'; };
  go.onclick = () => {
    if (!step) { step = 1; go.textContent = 'Flip'; out.textContent = 'Wait for golden…'; hot.setAttribute('opacity', 1); return cook(); }
    cancelAnimationFrame(raf);
    if (step === 1) {
      out.textContent = verdict(side1)[0] + ' Now the other side.'; go.textContent = 'Take it off'; go.disabled = true; cake.classList.add('toss');
      setTimeout(() => { cake.classList.remove('toss'); step = 2; go.disabled = false; cook(); }, 450);
    } else {
      const score = verdict(side1)[1] + verdict(side2)[1];
      out.textContent = score === 4 ? 'Golden on both sides. You’re hired.' : score > 1 ? 'Good cachapa. Now fill it.' : 'We’ll call it rustic. Now fill it.';
      step = 3; go.hidden = true; meter.hidden = true; more.hidden = false; hot.setAttribute('opacity', 0); cake.innerHTML = folded(); label();
    }
  };
  more.append(chips(picks.map(p => p[0]), {one: true, on: [0], label: 'Filling'}, ([i]) => { pick = i; cake.innerHTML = folded(); label(); }), make('div', {class: 'btns'}, buy, make('button', {class: 'link', type: 'button', onclick: start}, 'Make another')));
  side.append(out, meter, go, more); root.append(stage, side); start();
};
