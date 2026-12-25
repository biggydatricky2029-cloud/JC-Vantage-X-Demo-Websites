// Sam's: two meats and two sides, chosen by a slot machine. Hold the reels you like and spin the rest.
import {make, messageButton, picture, still} from './kit.js';

const MEATS = ['Brisket', 'Ribs', 'Mutton', 'Sausage', 'Chicken'], SIDES = ['Macaroni and cheese', 'Baked beans', 'Green beans', 'Potato salad'], TURNS = 6;

export default (root, {menu}) => {
  const out = make('p', {class: 'say', role: 'status'}), reels = [MEATS, MEATS, SIDES, SIDES].map((names, r) => ({names, at: [0, 2, 0, 3][r], held: false}));
  const box = make('div', {class: 'reels'});
  reels.forEach(reel => {
    const n = reel.names.length;
    reel.strip = make('div', {class: 'strip'}, ...Array.from({length: n * TURNS}, (_, i) => { const m = menu.find(x => x.name === reel.names[i % n]); return make('figure', {}, picture(m, {alt: '', src: m.small, loading: 'eager'}), make('figcaption', {}, m.name)); }));
    reel.win = make('div', {class: 'win', 'aria-hidden': 'true'}, reel.strip);
    const hold = make('button', {type: 'button', 'aria-pressed': 'false', onclick() { reel.held = !reel.held; hold.setAttribute('aria-pressed', String(reel.held)); hold.textContent = reel.held ? 'Held' : 'Hold'; }}, 'Hold');
    box.append(make('div', {class: 'reel'}, reel.win, hold));
  });
  const place = (reel, cell, time = 0) => { reel.strip.style.transition = time ? `transform ${time}ms cubic-bezier(.15,.75,.25,1.03)` : 'none'; reel.strip.style.transform = `translateY(${-cell * reel.win.clientHeight}px)`; };
  const settle = () => reels.forEach(r => { r.strip.style.setProperty('--h', `${r.win.clientHeight}px`); place(r, r.at); });
  const words = () => { const [a, b, c, d] = reels.map(r => r.names[r.at].toLowerCase()); return `${a[0].toUpperCase()}${a.slice(1)} and ${b}, with ${c} and ${d}.`.replace('macaroni and cheese and', 'mac and cheese and').replace('and macaroni and cheese', 'and mac and cheese'); };
  let busy = false;
  const spin = make('button', {class: 'btn', type: 'button', onclick() {
    if (busy) return;
    const free = reels.filter(r => !r.held);
    if (!free.length) { out.textContent = 'Everything’s held. Let one go to spin.'; return; }
    busy = true; out.textContent = 'Round and round…';
    // The two meats differ, and so do the two sides
    reels.forEach((r, i) => { if (r.held) return; const twin = reels[i ^ 1], open = r.names.map((_, k) => k).filter(k => k !== twin.at || (!twin.held && i % 2 === 0)); r.next = open[Math.floor(Math.random() * open.length)]; if (i % 2 === 0) r.at = r.next; });
    let last = 0;
    free.forEach((r, i) => { const time = still ? 0 : 1500 + i * 420, n = r.names.length; last = Math.max(last, time); place(r, (TURNS - 1) * n + r.next, time); r.at = r.next; });
    setTimeout(() => { settle(); out.textContent = words(); busy = false; }, last + 60);
  }}, 'Spin');
  root.append(box, out, make('div', {class: 'btns'}, spin, messageButton('Ask for this one', () => `Hi! I’d like a Sam’s Special: ${words()}`)));
  root.querySelector('.btns').lastChild.classList.add('alt');
  out.textContent = words(); new ResizeObserver(settle).observe(box); settle();
};
