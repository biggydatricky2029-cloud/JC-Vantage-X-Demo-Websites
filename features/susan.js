// Wu Chow: a lazy Susan. Spin it, tap a dish, order it.
import {make, money, picture, spinDrag, status, still} from './kit.js';

export default (root, {menu, options, cart}) => {
  const dishes = [0, 4, 6, 7, 8, 9, 10, 11].map(i => ({...menu[i], i})), n = dishes.length;
  let turn = 0, at = 0, speed = 0, frame;
  const table = make('div', {class: 'table', tabindex: '0', role: 'group', 'aria-label': 'Lazy Susan. Drag to spin, or use the arrow keys.'}), stage = make('div', {class: 'stage'}, table, make('span', {class: 'pin'}));
  const zh = make('p', {class: 'zh'}), name = make('h3'), out = status(), buy = make('button', {class: 'btn', type: 'button', onclick() { const d = dishes[at]; cart.add(`${d.i}-0`, {name: d.name, option: '', price: options(d)[0][1], src: d.small}); buy.textContent = 'Added'; setTimeout(label, 1000); }});
  const label = () => { buy.textContent = `Add, ${money(options(dishes[at])[0][1])}`; };
  dishes.forEach((d, i) => table.append(make('button', {type: 'button', class: 'plate', style: `--k:${i}`, 'aria-label': d.name, onclick: () => go(i)}, picture(d, {alt: '', draggable: 'false'}))));
  table.append(make('span', {class: 'hub'}));
  const place = () => { table.style.setProperty('--turn', turn + 'deg'); };
  const show = () => {
    const d = dishes[at];
    [...table.querySelectorAll('.plate')].forEach((p, i) => p.classList.toggle('front', i === at));
    zh.textContent = d.zh; name.textContent = d.name; out.textContent = d.desc || 'Made to share.'; label();
  };
  const settle = () => { table.classList.add('ease'); turn = Math.round(turn / (360 / n)) * (360 / n); at = ((-Math.round(turn / (360 / n))) % n + n) % n; place(); show(); };
  const go = i => { let d = (i - at + n) % n; if (d > n / 2) d -= n; cancelAnimationFrame(frame); table.classList.add('ease'); turn -= d * 360 / n; at = i; place(); show(); };
  // Let go and it coasts to a stop.
  const coast = () => { speed *= .94; turn += speed; place(); if (Math.abs(speed) > .3) frame = requestAnimationFrame(coast); else settle(); };
  spinDrag(table, d => { cancelAnimationFrame(frame); table.classList.remove('ease'); speed = speed * .5 + d * .5; turn += d; place(); }, () => still ? settle() : coast());
  table.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); go((at + d + n) % n); } });
  root.append(stage, make('div', {class: 'side'}, zh, name, out, make('div', {class: 'btns'}, buy, make('button', {class: 'btn alt', type: 'button', onclick() { speed = 14 + Math.random() * 10; still ? go((at + 3) % n) : (table.classList.remove('ease'), cancelAnimationFrame(frame), coast()); }}, 'Give it a spin'))));
  place(); show();
};
