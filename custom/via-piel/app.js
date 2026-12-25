// Shared by all five Via Piel pages: the cart, the menu, and the headlines that stretch.
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), ramp = (a, b, x) => ease(clamp((x - a) / (b - a)));
export const make = (tag, props = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in el && typeof v !== 'string' ? el[k] = v : el.setAttribute(k, v); el.append(...kids); return el; };
export const {products, root, pics} = JSON.parse($('#data').textContent), money = n => '$' + n.toFixed(2), get = id => products.find(p => p.id === id);
export const drag = (el, move, end) => el.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button,input,label,.buy')) return; el.setPointerCapture(e.pointerId); move(e, true); const go = q => move(q), up = () => { el.removeEventListener('pointermove', go); end?.(); }; el.addEventListener('pointermove', go); for (const k of ['pointerup', 'pointercancel']) el.addEventListener(k, up, {once: true}); });
export const clock = m => { m = (Math.round(m) + 1440) % 1440; const h = Math.floor(m / 60), n = m % 60; return `${h % 12 || 12}:${String(n).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
// Runs draw(time, dt) only while the element is on screen. wake() asks for another frame when motion is reduced.
export const stage = (el, draw) => { let seen = false, on = false, last = 0, once = true; const loop = t => { const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (!seen || document.hidden || (still && !once)) { on = false; return; } once = false; draw(t / 1000, dt); requestAnimationFrame(loop); }, wake = () => { once = true; if (!on && seen) { on = true; last = performance.now(); requestAnimationFrame(loop); } }; new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }, {rootMargin: '80px'}).observe(el); document.addEventListener('visibilitychange', wake); return wake; };
export const sharp = (w, h) => Math.min(devicePixelRatio || 1, w * h > 700000 ? 1.5 : 2);

/* ---- Cart: kept in the browser, checked out on the real Shopify store ---- */
const KEY = 'via-piel-cart', FREE = 75, SHIP = 5, box = $('#cart'), bag = $('.bag'); let cart = {}; try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { cart = {}; }
const total = () => Object.values(cart).reduce((a, b) => a + b, 0);
const paint = () => {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* Private browsing. The cart still works until the page closes. */ }
  const rows = products.filter(p => cart[p.id]), sum = rows.reduce((a, p) => a + p.price * cart[p.id], 0), left = FREE - sum, n = total(); $('b', bag).textContent = n; bag.setAttribute('aria-label', `Cart, ${n} ${n === 1 ? 'item' : 'items'}`);
  $('ul', box).replaceChildren(...rows.map(p => make('li', {}, make('img', {src: `${pics}pouch-${p.id}-s.webp`, alt: ''}), make('b', {}, p.name), make('span', {}, money(p.price * cart[p.id])), stepper(cart[p.id], v => { v ? cart[p.id] = v : delete cart[p.id]; paint(); }, p.name))));
  $('.ship', box).hidden = $('.cart-b', box).hidden = !n; $('.none', box).hidden = !!n; $('.ship p', box).textContent = left > 0 ? `${money(left)} away from free shipping` : 'Free shipping in the lower 48. Nice.'; $('.ship b', box).style.setProperty('--to', clamp(sum / FREE) * 100 + '%'); const [a, b] = $$('.sum b', box); a.textContent = money(sum); b.textContent = left > 0 ? money(SHIP) : 'Free'; $('.cart-b a', box).href = `https://viapiel.com/cart/${rows.map(p => `${p.variant}:${cart[p.id]}`).join(',')}`;
};
export const stepper = (value, change, name = '') => { const out = make('output', {}, String(value)), press = d => { value = clamp(value + d, name ? 0 : 1, 20); out.textContent = value; change(value); }; return make('div', {class: 'step'}, make('button', {type: 'button', 'aria-label': `One less ${name}`.trim(), onclick: () => press(-1)}, '−'), out, make('button', {type: 'button', 'aria-label': `One more ${name}`.trim(), onclick: () => press(1)}, '+')); };
let hush = 0; export const toast = t => { const b = $('.toast'); b.textContent = t; b.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => b.classList.remove('on'), 2600); };
export const put = (id, n = 1) => { cart[id] = clamp((cart[id] || 0) + n, 0, 20); paint(); bag.classList.remove('bump'); void bag.offsetWidth; bag.classList.add('bump'); toast(`${n > 1 ? `${n} packs of ` : ''}${get(id).short} in your cart`); };
paint(); addEventListener('storage', e => { if (e.key === KEY) { cart = JSON.parse(e.newValue || '{}'); paint(); } });
document.addEventListener('click', e => { const a = e.target.closest('[data-add]'), q = e.target.closest('[data-ask]'); if (a) put(a.dataset.add, +(a.dataset.n || 1)); if (e.target.closest('[data-cart]')) box.showModal(); if (e.target.closest('#cart [data-close]') || e.target === box) box.close(); if (q) try { sessionStorage.setItem('via-piel-ask', q.dataset.ask); } catch { /* The form just starts empty. */ } });

/* ---- Menu on phones ---- */
const burger = $('.burger'), menu = $('#menu'), toggle = on => { menu.hidden = !on; burger.setAttribute('aria-expanded', String(on)); document.documentElement.style.overflow = on ? 'hidden' : ''; if (on) snap(); }; burger.addEventListener('click', () => toggle(menu.hidden)); addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { toggle(false); burger.focus(); } });

/* ---- Elastic headlines. Each line is measured at three widths, then stretched until it fills its column. ---- */
export const measure = el => { const at = w => { el.style.setProperty('--w', w); return el.getBoundingClientRect().width; }; el.style.fontSize = ''; const w = [at(50), at(100), at(150)]; return w; };
export const fitTo = (w, target) => target <= w[0] ? 50 : target >= w[2] ? 150 : target < w[1] ? 50 + 50 * (target - w[0]) / (w[1] - w[0]) : 100 + 50 * (target - w[1]) / (w[2] - w[1]);
const room = l => l.box.clientWidth, fit = l => { const r = room(l), w = measure(l.el); if (!r) return; if (w[0] > r) { l.el.style.fontSize = `${(r / w[0]).toFixed(3)}em`; w.forEach((x, i) => { w[i] = x * r / w[0]; }); } l.max = fitTo(w, r); l.el.style.setProperty('--w', l.max.toFixed(1)); };
// The phone menu: words start narrow and stretch out as it opens
function snap() { const words = $$('span', menu).map(el => ({el, box: el.parentElement.parentElement})); words.forEach(l => { l.el.style.transition = 'none'; fit(l); l.el.style.setProperty('--w', still ? l.max : 50); }); void menu.offsetWidth; words.forEach((l, i) => { l.el.style.transition = ''; l.el.style.transitionDelay = `${i * 45}ms`; l.el.style.setProperty('--w', l.max); }); }
const lines = $$('[data-stretch]').flatMap(h => $$('span', h).map(el => ({el, box: h})));
const refit = () => { lines.forEach(fit); pull(); };
const pull = () => { const H = innerHeight; lines.forEach((l, i) => { if (l.max === undefined) return; const r = l.el.getBoundingClientRect(); if (r.bottom < -200 || r.top > H + 300) return; const t = still ? 1 : 1 - (1 - clamp((H * 1.02 - r.top) / (H * .5))) ** 3; l.el.style.setProperty('--w', mix(50, l.max, t).toFixed(1)); }); };
document.fonts.load('800 80px Anybody').then(() => document.fonts.ready).then(refit); addEventListener('scroll', pull, {passive: true}); let rs = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(refit, 80); });
$$('input[type=range]').forEach(r => { const v = () => r.style.setProperty('--v', (r.value - r.min) / (r.max - r.min) * 100 + '%'); r.addEventListener('input', v); r.fill = v; v(); });
