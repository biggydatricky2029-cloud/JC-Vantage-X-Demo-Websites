// WhataKabob: six skewers, one grill. Turn each one while it's golden.
import {make, money, rnd, status} from './kit.js';

const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const TIME = 25, KINDS = [['Koobideh', '#d98a86', '#8a3f1c'], ['Joojeh', '#f7dfa8', '#eda022']];
const cooked = (k, t) => t < 1 ? mix(KINDS[k][1], KINDS[k][2], Math.min(1, t / .7)) : mix(KINDS[k][2], '#1d0d08', Math.min(1, (t - 1) / .35));
// Koobideh is one long ridged kabob. Joojeh is chunks with peppers between them.
const meat = k => k ? Array.from({length: 11}, (_, i) => i % 4 === 3 ? `<rect class="pepper" x="${150 + i * 62}" y="14" width="34" height="52" rx="9" fill="${i % 8 === 3 ? '#e0402f' : '#4c9a3a'}"/>` : `<rect class="m" x="${146 + i * 62}" y="${10 + rnd(i) * 6}" width="54" height="56" rx="15"/>`).join('') : `<path class="m" d="M146 40q0-26 30-26 14 0 20 7 8-9 24-8 14 0 22 8 10-9 26-8 14 0 22 8 10-9 26-8 14 0 22 8 10-9 26-8 14 0 22 8 10-9 26-8 14 0 22 8 10-9 26-8 14 0 22 8 10-9 26-8 14 0 22 8 10-9 26-8 14 0 22 8 10-9 26-8 34 0 34 27t-34 27H176q-30 0-30-28z"/>`;

export default (root, {menu, cart, options}) => {
  const coals = make('div', {class: 'coals'}), out = status(), go = make('button', {class: 'btn', type: 'button'}, 'Light the coals'), buy = make('button', {class: 'btn alt', type: 'button'});
  const skewers = Array.from({length: 6}, (_, i) => {
    const k = i % 2, b = make('button', {type: 'button', 'aria-label': `Turn ${KINDS[k][0].toLowerCase()} skewer ${i + 1}`});
    b.innerHTML = `<svg viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path d="M20 38h940l22 2-22 4H20z" fill="#c9ccd6"/><path d="M0 26h92q12 14 0 28H0z" fill="#8a4a1c"/><g class="meat">${meat(k)}</g></svg>`;
    return {b, k, t: .15 + rnd(i) * .3, speed: .22 + rnd(i + 5) * .16, group: b.querySelector('.meat'), bits: [...b.querySelectorAll('.m')], up: false};
  });
  let left = 0, good, burnt, last, raf;
  const paint = s => { const c = cooked(s.k, s.t); s.bits.forEach(m => m.setAttribute('fill', c)); s.b.style.filter = s.t > .7 && s.t < 1 ? 'drop-shadow(0 0 7px #ffd24a)' : ''; };
  const wrap = [menu.findIndex(m => m.name === 'Koobideh skewers'), menu.findIndex(m => m.name === 'Joojeh skewers')], price = wrap.reduce((a, i) => a + options(menu[i])[0][1], 0);
  const turn = s => {
    if (left <= 0) return;
    if (s.t < .7) { out.textContent = 'Not yet. Wait for the glow.'; return; }
    good++; s.t = 0; s.speed = Math.min(.62, s.speed * 1.16); s.up = !s.up; s.group.classList.toggle('flip', s.up); out.textContent = `${good} golden. ${Math.ceil(left)} seconds left.`; paint(s);
  };
  const tick = now => {
    const dt = Math.min(.1, (now - last) / 1000); last = now; left -= dt;
    skewers.forEach(s => { s.t += s.speed * dt; if (s.t > 1.35) { burnt++; s.t = 0; s.up = !s.up; s.group.classList.toggle('flip', s.up); out.textContent = 'That one caught! Watch the others.'; } paint(s); });
    if (left > 0) { raf = requestAnimationFrame(tick); return; }
    out.textContent = `${good} golden turns, ${burnt || 'none'} burnt. ${good > 22 ? 'Grill master.' : good > 13 ? 'You could work here.' : 'We’ll handle the grill.'}`; go.textContent = 'Go again'; go.disabled = false;
  };
  go.onclick = () => { left = TIME; good = burnt = 0; last = performance.now(); skewers.forEach((s, i) => { s.t = rnd(i + 3) * .35; s.speed = .22 + rnd(i + 5) * .16; }); go.disabled = true; go.textContent = 'Grilling…'; out.textContent = 'Turn them when they glow.'; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
  const label = () => { buy.textContent = `Order two of each, ${money(price)}`; };
  buy.onclick = () => { wrap.forEach(i => cart.add(`${i}-0`, {name: menu[i].name, option: '', price: options(menu[i])[0][1], src: menu[i].small})); buy.textContent = 'Added'; setTimeout(label, 1100); };
  skewers.forEach((s, i) => { s.t = [.75, .5, .85, .72, .4, .8][i]; paint(s); s.b.addEventListener('pointerdown', () => turn(s)); s.b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(s); } }); coals.append(s.b); });
  out.textContent = 'Koobideh and joojeh, three of each.'; label();
  root.append(coals, make('div', {class: 'row'}, out, make('div', {class: 'btns'}, go, buy)));
};
