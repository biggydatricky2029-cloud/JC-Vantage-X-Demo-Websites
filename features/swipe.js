// Los Galanes: a dating app for tacos. Swipe right on anything you'd take home.
import {make, status, money, list, tr, onLang, still} from './kit.js';

// What each one says about himself, all of it true on the menu
const BIO = [
  ['Quesabirria', 'Toasted outside, four cheeses inside. Cooked for 7 hours. Brings his own consomé.', 'Tostado por fuera, cuatro quesos por dentro. Siete horas de cocción. Trae su consomé.'],
  ['Birria Tacos', 'Always shows up in pairs. Beef or chicken, whatever you’re into.', 'Siempre llega en pareja. De res o de pollo, como te guste.'],
  ['Birria Melt', 'Golden and toasted. Looks tough, melts right away.', 'Doradito y tostado. Se ve rudo, pero se derrite luego luego.'],
  ['Birria Nachos', 'Great in groups. Chips, black beans, birria and something to dip in.', 'Buenísimo en grupo. Totopos, frijoles negros, birria y dónde mojar.'],
  ['Birria Burrito', 'The whole package. Rice, black beans and birria, all wrapped up.', 'El paquete completo. Arroz, frijoles negros y birria, bien envueltos.'],
  ['Cheese Crust Taco', 'My shell is four melted cheeses. I’m crispy and a little dramatic.', 'Mi costra es de cuatro quesos. Crujiente y un poco dramático.'],
  ['Street Corn', 'Lime, mayo, cream, cotija, chili powder. A mess on the first date.', 'Limón, mayonesa, crema, cotija y chile. Un desastre en la primera cita.'],
  ['Chewy Churros', 'Four of us, rolled in brown sugar. We brought goat milk caramel.', 'Somos cuatro, con azúcar morena. Trajimos cajeta.']
];
const HEART = '<path d="M16 29C6 21 1 15 1 9.500 1 5 4.500 2 8.500 2 11.500 2 14.500 3.800 16 6.800 17.500 3.800 20.500 2 23.500 2 27.500 2 31 5 31 9.500 31 15 26 21 16 29z"/>';

export default (root, {menu, cart, options}) => {
  const all = BIO.map(([n, en, es]) => { const m = menu.find(x => x.name === n), o = options(m)[0]; return {m, en, es, o}; }), name = c => tr(c.m.name, c.m.es?.[0]);
  const deck = make('div', {class: 'deck'}), matches = make('div', {class: 'match'}), out = status(), head = make('h3', {class: 'big'}), acts = make('div', {class: 'btns'});
  let at = 0, liked = [], word = () => '';
  const say = f => { word = f; out.textContent = f(); };
  const burst = () => { if (still) return; for (let i = 0; i < 12; i++) { const h = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); h.setAttribute('viewBox', '0 0 32 32'); h.setAttribute('class', 'heart'); h.innerHTML = HEART; h.style.cssText = `--x:${Math.random() * 320 - 160}px;--y:${-120 - Math.random() * 230}px;--r:${Math.random() * 80 - 40}deg`; deck.append(h); setTimeout(() => h.remove(), 1150); } };
  const choose = yes => {
    const card = deck.querySelector('.card.top'); if (!card) return; const c = all[at]; card.classList.remove('drag', 'top'); card.style.transform = `translate(${yes ? 130 : -130}%,-6%) rotate(${yes ? 26 : -26}deg)`; card.style.opacity = 0; setTimeout(() => card.remove(), 360); at++;
    if (yes) { liked.push(c); matches.append(make('img', {src: c.m.small, alt: name(c)})); burst(); say(() => tr(`It’s a match! ${name(c)} liked you back.`, `¡Hicieron match! A ${name(c)} también le gustaste.`)); } else say(() => tr(`Ouch. ${name(c)} will be fine.`, `Uy. ${name(c)} lo va a superar.`));
    front(); if (at === all.length) done();
  };
  const front = () => { const cards = [...deck.querySelectorAll('.card:not([style*="opacity: 0"])')]; cards.forEach(c => { const k = +c.dataset.k - at; c.classList.toggle('top', !k); c.toggleAttribute('inert', !!k); c.style.zIndex = 20 - k; if (k >= 0) c.style.transform = `translateY(${Math.min(k, 3) * 12}px) scale(${1 - Math.min(k, 3) * .045})`; }); };
  const drag = (el, sy, sn) => {
    let from = null, dx = 0; const move = x => { dx = x; el.style.transform = `translate(${dx}px,${Math.abs(dx) * .06}px) rotate(${dx * .07}deg)`; sy.style.opacity = Math.max(0, Math.min(1, dx / 90)); sn.style.opacity = Math.max(0, Math.min(1, -dx / 90)); };
    el.addEventListener('pointerdown', e => { if (!el.classList.contains('top')) return; from = e.clientX; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
    el.addEventListener('pointermove', e => { if (from !== null) move(e.clientX - from); });
    ['pointerup', 'pointercancel'].forEach(k => el.addEventListener(k, () => { if (from === null) return; from = null; el.classList.remove('drag'); if (Math.abs(dx) > 90) choose(dx > 0); else { move(0); front(); } }));
  };
  const deal = () => {
    at = 0; liked = []; matches.replaceChildren(); deck.replaceChildren(...all.map((c, k) => { const sy = make('b', {class: 'mark2 yes', 'aria-hidden': 'true'}, tr('YES', 'SÍ')), sn = make('b', {class: 'mark2 no', 'aria-hidden': 'true'}, 'NO'), el = make('div', {class: 'card', 'data-k': k}, make('img', {src: c.m.src, alt: '', draggable: 'false'}), sy, sn, make('div', {class: 'bio'}, make('h3', {}, make('b', {}, name(c)), make('span', {}, money(c.o[1]))), make('p', {}, tr(c.en, c.es)))); drag(el, sy, sn); return el; })); front(); text();
  };
  const done = () => {
    const sum = liked.reduce((s, c) => s + c.o[1], 0); deck.append(make('div', {class: 'card end pop', style: 'display:grid;place-items:center;text-align:center;padding:30px;background:#c4123a;cursor:default'}, make('h3', {class: 'big'}, liked.length ? tr(liked.length === 1 ? 'You’re picky. We like that.' : `${liked.length} dates tonight`, liked.length === 1 ? 'Qué exigente. Nos gusta.' : `${liked.length} citas esta noche`) : tr('Nobody? Really?', '¿Nadie? ¿En serio?'))));
    say(() => liked.length ? tr(`You’re going out with ${list(liked.map(name))}.`, `Vas a salir con ${list(liked.map(name))}.`) : tr('Give the quesabirria another chance.', 'Dale otra oportunidad a la quesabirria.'));
    acts.replaceChildren(...[liked.length && make('button', {class: 'btn', type: 'button', onclick() { liked.forEach(c => cart.add(c.m.name + c.o[0], {name: c.m.name, option: c.o[0], price: c.o[1], src: c.m.small})); }}, tr(`Take ${liked.length > 1 ? 'them all' : 'him'} home, ${money(+sum.toFixed(2))}`, `Llévatelo${liked.length > 1 ? 's' : ''}, ${money(+sum.toFixed(2))}`)), make('button', {class: liked.length ? 'link' : 'btn', type: 'button', onclick: deal}, tr('Start over', 'Empezar de nuevo'))].filter(Boolean));
  };
  const text = () => { head.textContent = tr('Your matches', 'Tus matches'); acts.replaceChildren(); say(() => at ? '' : tr('Eight single tacos and friends, all in South Austin.', 'Ocho solteros, todos en el sur de Austin.')); };
  const btn = (label, es, yes, inner) => { const b = make('button', {type: 'button', 'aria-label': label, onclick: () => choose(yes)}); b.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true">${inner}</svg>`; return b; };
  root.append(make('div', {}, deck, make('div', {class: 'pick'}, btn('Pass', 'Paso', false, '<path d="M6 6l20 20M26 6L6 26" stroke="#2a0a12" stroke-width="5" stroke-linecap="round"/>'), btn('Yes, please', 'Sí', true, `<g fill="#e0254b">${HEART}</g>`))), make('div', {class: 'side'}, head, matches, out, acts)); deal(); onLang(deal);
};
