// El Marisquero: a stacking game. Each layer of the seafood tower swings across, and a tap drops it.
import {make, money, rnd, status, still, svg} from './kit.js';

const LAYERS = [['Shrimp ceviche', '#ffd9c9', '#ff8a6b'], ['Fish ceviche', '#fff6e0', '#7ec96a'], ['Aguachile', '#b8e27a', '#ff6f55'], ['Cooked shrimp', '#ffb199', '#ff5a43'], ['Octopus', '#d9a0c4', '#7a2558']];
const H = 46, BASE = 404;
const layer = (k, w) => { const [, base, bit] = LAYERS[k]; return `<path d="M${-w / 2} ${-H / 2 + 7}q0-7 7-7h${w - 14}q7 0 7 7v${H - 14}q0 7-7 7H${-w / 2 + 7}q-7 0-7-7z" fill="${base}"/>${Array.from({length: Math.round(w / 7)}, (_, i) => { const x = -w / 2 + 11 + rnd(i + k * 40) * (w - 22), y = -H / 2 + 9 + rnd(i + k * 40 + 9) * (H - 18), r = Math.round(rnd(i + 3) * 180); return k === 4 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${bit}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.500" fill="#fff1f8"/>` : i % 4 === 3 ? `<rect x="-6" y="-3" width="12" height="6" rx="3" fill="${i % 8 === 3 ? '#c22a5c' : '#4a9a3a'}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})"/>` : `<path d="M-8 4q0-12 10-11 8 2 6 9-6-4-9 1-3 4-7 1z" fill="${bit}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})"/>`; }).join('')}`; };

export default (root, {menu, cart, options}) => {
  const i = menu.findIndex(m => m.name === 'Torre Marisquera'), m = menu[i], price = options(m)[0][1];
  const stage = make('div', {class: 'stage', role: 'img', 'aria-label': 'The tower so far'}), out = status(), drop = make('button', {class: 'btn', type: 'button'}), order = make('button', {class: 'btn alt', type: 'button', onclick() { cart.add(`${i}-0`, {name: m.name, option: '', price, src: m.small}); order.textContent = 'Added'; setTimeout(() => { order.textContent = `Order the real one, ${money(price)}`; }, 1100); }}, `Order the real one, ${money(price)}`), steps = make('ol', {}, ...LAYERS.map(([n]) => make('li', {}, n)));
  stage.innerHTML = svg('0 0 520 480', `<ellipse cx="260" cy="446" rx="170" ry="17" fill="#0002"/><path d="M120 428h280q-10 20-60 20H180q-50 0-60-20z" fill="#fff"/><path d="M112 422h296v9H112z" fill="#e7eef0"/><g class="pile"></g><g class="hang"></g><g class="top"></g>`);
  const pile = stage.querySelector('.pile'), hang = stage.querySelector('.hang'), topping = stage.querySelector('.top');
  let done, start, raf, falling, seen = false;
  const width = k => 210 - k * 13, y = k => BASE - k * H;
  const swing = now => { const t = (now - start) / 1000, k = done.length; return 260 + Math.sin(t * (1.5 + k * .28)) * 170; };
  const frame = now => {
    start ??= now;
    if (!falling && done.length < LAYERS.length) { const x = still ? 260 + ((done.length * 37) % 50 - 25) : swing(now), k = done.length; hang.setAttribute('transform', `translate(${x.toFixed(1)} ${y(k) - 118})`); hang.x = x; }
    raf = requestAnimationFrame(frame);
  };
  const show = () => { const k = done.length; hang.innerHTML = k < LAYERS.length ? `<path d="M0-400V-36" stroke="#05324a" stroke-width="4"/><path d="M-20-36h40l10 14h-60z" fill="#05324a"/>${layer(k, width(k))}` : ''; [...steps.children].forEach((li, j) => li.classList.toggle('on', j < k)); };
  const reset = () => { done = []; falling = false; pile.innerHTML = topping.innerHTML = ''; pile.style.cssText = ''; drop.textContent = 'Drop it'; out.textContent = 'Start with the shrimp ceviche.'; show(); };
  const land = () => {
    const k = done.length, x = hang.x, below = k ? done[k - 1] : 260, off = Math.abs(x - below);
    falling = true;
    const from = y(k) - 118, to = y(k), t0 = performance.now(), T = still ? 1 : 260;
    const fall = now => {
      const p = Math.min(1, (now - t0) / T); hang.setAttribute('transform', `translate(${x} ${from + (to - from) * p * p})`);
      if (p < 1) return requestAnimationFrame(fall);
      falling = false;
      if (off > width(k) * .5) { out.textContent = `Splash! The ${LAYERS[k][0].toLowerCase()} missed. Try that one again.`; show(); return; }
      done.push(x); pile.innerHTML += `<g transform="translate(${x.toFixed(1)} ${y(k)})">${layer(k, width(k))}</g>`; show();
      if (done.length < LAYERS.length) { out.textContent = `${off < 9 ? 'Dead center!' : off < 34 ? 'Nice.' : 'That’s leaning.'} Now the ${LAYERS[done.length][0].toLowerCase()}.`; return; }
      const lean = done.reduce((a, v, j) => a + (j ? Math.abs(v - done[j - 1]) : Math.abs(v - 260)), 0) / 5;
      topping.innerHTML = `<g transform="translate(${x} ${y(4) - H / 2})"><path d="M-46-2q10-40 46-40t46 40z" fill="#8ccb5a"/><path d="M-30-6q8-24 30-24t30 24z" fill="#e8f3a8"/><circle cy="-12" r="9" fill="#8a5a2a"/><path d="M52-6q-4-54 26-82" stroke="#c22a16" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
      out.textContent = lean < 12 ? 'Perfectly straight. Splash of Clamato, and it’s ready.' : lean < 34 ? 'It stands! Splash of Clamato, and it’s ready.' : 'The leaning tower of mariscos. Eat it fast.'; drop.textContent = 'Stack another';
    };
    requestAnimationFrame(fall);
  };
  const act = () => { if (falling) return; done.length === LAYERS.length ? reset() : land(); };
  drop.onclick = act; stage.addEventListener('pointerdown', act);
  // Only swing while it's on screen
  new IntersectionObserver(([e]) => { if (e.isIntersecting === seen) return; seen = e.isIntersecting; cancelAnimationFrame(raf); if (seen) raf = requestAnimationFrame(frame); }).observe(root);
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'From the bottom up'), steps, out, make('div', {class: 'btns'}, drop, order))); reset(); hang.setAttribute('transform', `translate(260 ${y(0) - 118})`); hang.x = 260;
};
