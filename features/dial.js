// 24 Diner: drag the hand around all 24 hours to see if they're open and what sounds good.
import {make, austin, chips, clock, isOpen, picture, spinDrag, status, svg, DAYS} from './kit.js';

// The clock on the breakfast plate at the top of the page keeps Austin time too.
const heroClock = () => {
  const hands = document.querySelector('.hands');
  if (!hands) return;
  const [h, m, s] = ['.hh', '.mm', '.ss'].map(q => hands.querySelector(q));
  const tick = () => { const n = austin(); h.style.transform = `rotate(${n.h % 12 * 30 + n.m / 2}deg)`; m.style.transform = `rotate(${n.m * 6}deg)`; s.style.transform = `rotate(${n.s * 6}deg)`; };
  tick(); setInterval(tick, 1000);
};

export default (root, {times, menu}) => {
  heroClock();
  const n = austin();
  let day = n.day, mins = Math.round(n.mins / 15) * 15 % 1440;
  // until this minute, menu item, suggestion
  const PICK = [[300, 0, 'Late, late night. Chicken and a waffle.'], [660, 1, 'Good morning. The waffle breakfast.'], [840, 5, 'Lunch. Go for the burger.'], [1020, 7, 'Late lunch. Split the corn fritters.'], [1260, 6, 'Dinner. The meatloaf.'], [1441, 8, 'Before bed? A milkshake.']];
  const wheel = make('div', {class: 'stage dial24', tabindex: '0', role: 'slider', 'aria-label': 'Time of day', 'aria-valuemin': 0, 'aria-valuemax': 1425}), big = make('p', {class: 'count'}), state = make('p', {class: 'open'}), pic = make('div', {class: 'pickme'}), out = status();
  const pt = (m, r) => { const a = m / 1440 * 2 * Math.PI - Math.PI; return [200 + r * Math.sin(a), 200 - r * Math.cos(a)]; };
  const arc = (a, b, r) => { const [x0, y0] = pt(a, r), [x1, y1] = pt(b - .01, r); return `M${x0} ${y0}A${r} ${r} 0 ${b - a > 720 ? 1 : 0} 1 ${x1} ${y1}`; };
  const draw = () => {
    const open = times.filter(([d]) => d === day), [hx, hy] = pt(mins, 132);
    wheel.innerHTML = svg('0 0 400 400', `<circle cx="200" cy="200" r="194" fill="var(--ona)"/><circle cx="200" cy="200" r="170" fill="none" stroke="#fff3" stroke-width="30"/>${open.map(([, a, b]) => `<path d="${arc(a, b, 170)}" fill="none" stroke="var(--c)" stroke-width="30"/>`).join('')}<circle cx="200" cy="200" r="148" fill="#fff"/>${Array.from({length: 24}, (_, h) => { const [x, y] = pt(h * 60, h % 6 ? 136 : 122); return h % 6 ? `<circle cx="${x}" cy="${y}" r="3" fill="var(--bg)"/>` : `<text x="${x}" y="${y + 8}" text-anchor="middle" font-size="23" font-weight="700" fill="var(--bg)">${['12 AM', '6 AM', '12 PM', '6 PM'][h / 6].split(' ')[0]}</text>`; }).join('')}<g font-size="17" font-weight="700" text-anchor="middle" fill="var(--bg)"><text x="200" y="108">noon</text><text x="200" y="304">midnight</text></g><path d="M200 200L${hx} ${hy}" stroke="var(--a)" stroke-width="9" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="17" fill="var(--a)" stroke="#fff" stroke-width="5"/><circle cx="200" cy="200" r="14" fill="var(--bg)"/>`, 'A 24-hour dial');
    const yes = isOpen(times, day, mins), [, dish, line] = PICK.find(([m]) => mins < m);
    big.textContent = clock(mins); wheel.setAttribute('aria-valuenow', mins); wheel.setAttribute('aria-valuetext', `${DAYS[day]} ${clock(mins)}`);
    state.classList.toggle('yes', !!yes); state.textContent = `${DAYS[day]}: usually ${yes ? 'open' : 'closed'}`;
    out.textContent = yes ? line : `Doors usually open at ${clock((open.find(([, a]) => a > mins) ?? times.find(([d]) => d === (day + 1) % 7))[1])}.`;
    pic.replaceChildren(yes ? picture(menu[dish]) : make('span', {class: 'shut'}, 'Zzz'));
  };
  let loose = mins;
  spinDrag(wheel, d => { loose += d * 4; mins = ((Math.round(loose / 15) * 15) % 1440 + 1440) % 1440; draw(); });
  wheel.addEventListener('keydown', e => { const d = {ArrowRight: 15, ArrowUp: 60, ArrowLeft: -15, ArrowDown: -60}[e.key]; if (d) { e.preventDefault(); loose = mins = (mins + d + 1440) % 1440; draw(); } });
  root.append(wheel, make('div', {class: 'side'}, chips(DAYS.map(d => d.slice(0, 3)), {one: true, on: [day], label: 'Day'}, ([i]) => { day = i; draw(); }), make('div', {class: 'now'}, pic, make('div', {}, big, state)), out));
  draw();
};
