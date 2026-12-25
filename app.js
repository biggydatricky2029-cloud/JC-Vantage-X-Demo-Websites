// Behavior every demo page shares. The site's own feature is loaded at the end.
import {$, $$, make, still, money, austin, clock, isOpen, DAYS, tr, lang, setLang, onLang} from '/features/kit.js';
import {cart, drawer} from '/features/cart.js';

const site = JSON.parse($('#data').textContent);
const {menu, times} = site;

/* ---- Open or closed right now, in Austin time ---- */
const badge = $('.open');
if (badge && times) {
  const draw = () => {
    const now = austin(), on = isOpen(times, now.day, now.mins);
    let text;
    if (on) {
      // A place open past midnight has a second stretch at the start of tomorrow. A long one means it's open all night.
      const late = on[2] === 1440 ? times.find(([d, a]) => d === (now.day + 1) % 7 && a === 0)?.[2] : undefined;
      const end = late === undefined ? on[2] : late <= 300 ? late : 0, at = clock(end);
      text = end ? tr(`Usually open now until ${at}`, `Normalmente abierto hasta ${/^1[ :]/.test(at) ? 'la' : 'las'} ${at}`) : tr('Usually open now', 'Normalmente abierto ahora');
    }
    else {
      const next = times.map(([d, a]) => [((d - now.day + 7) % 7) * 1440 + a - now.mins, d, a]).map(x => x[0] > 0 ? x : [x[0] + 10080, x[1], x[2]]).sort((x, y) => x[0] - y[0])[0];
      text = tr(`Closed now. Usually opens ${next[1] === now.day ? 'today' : DAYS[next[1]]} at ${clock(next[2])}`, 'Cerrado ahora');
    }
    badge.textContent = text;
    badge.classList.toggle('yes', !!on);
    badge.hidden = false;
  };
  draw(); setInterval(draw, 60000); onLang(draw);
}

// The platter menu: spaces the dishes evenly around two rings, and shows the chosen one in the middle.
const platter = $('.m-wheel .list');
const spread = () => {
  if (!platter) return;
  const on = $$('.item:not([hidden])', platter);
  on.forEach((el, i) => { el.style.setProperty('--at', i / on.length); el.style.setProperty('--far', on.length > 8 && i % 2 ? 25.5 : 40); });
  if (on.length && !on.some(el => el.classList.contains('on'))) on[0].dispatchEvent(new Event('focusin'));
};
if (platter) {
  const rows = $$('.item', platter), hub = platter.appendChild(make('div', {class: 'hub', 'aria-hidden': 'true'}));
  const pick = el => {
    const m = menu[rows.indexOf(el)];
    rows.forEach(x => x.classList.toggle('on', x === el));
    const price = $('.price', el), add = $('.add', el);
    hub.classList.toggle('sells', !!add);
    hub.replaceChildren(...[make('img', {src: m.src, alt: ''}), make('b', {}, tr(m.name, m.es?.[0])), make('p', {}, tr(m.desc, m.es?.[1]) ?? ''), price?.cloneNode(true), add && make('button', {class: 'add', type: 'button', tabindex: '-1', onclick: () => add.click()}, add.textContent)].filter(Boolean));
  };
  rows.forEach(el => ['pointerenter', 'focusin'].forEach(x => el.addEventListener(x, () => pick(el))));
  pick(rows[0]);
}
// Trading cards tip toward the pointer.
if (!still) $('.m-foil .list')?.addEventListener('pointermove', e => {
  const card = e.target.closest('.item');
  if (!card || e.pointerType === 'touch') return;
  const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  for (const [k, v] of Object.entries({'--x': `${x * 100}%`, '--y': `${y * 100}%`, '--rx': `${(.5 - y) * 15}deg`, '--ry': `${(x - .5) * 17}deg`})) card.style.setProperty(k, v);
});

/* ---- Menu filter ---- */
const filter = $('.filter');
if (filter) {
  const items = $$('.menu .item');
  let section = '', diet = new Set();
  const apply = () => {
    const run = () => {
      items.forEach(el => { el.hidden = !((section === '' || el.dataset.sec === section) && [...diet].every(t => el.dataset.tags.split(' ').includes(t))); });
      $$('.menu .grp').forEach((g, k) => { g.hidden = !$('.item:not([hidden])', g); if (g.tagName === 'DETAILS') g.open = section || diet.size ? !g.hidden : !k; });
      $('.menu .nohit').hidden = items.some(el => !el.hidden);
      spread();
    };
    document.startViewTransition && !still && !platter ? document.startViewTransition(run) : run();
  };
  filter.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.sec !== undefined) {
      section = b.dataset.sec;
      $$('[data-sec]', filter).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    } else {
      const t = b.dataset.diet, on = !diet.has(t);
      on ? diet.add(t) : diet.delete(t);
      b.setAttribute('aria-pressed', String(on));
    }
    apply();
  });
}

/* ---- Menus that move ---- */
const lens = $('.lens');
if (lens) {
  const rows = $$('.menu .item'), light = el => {
    if (el.classList.contains('on')) return;
    rows.forEach(x => x.classList.toggle('on', x === el));
    lens.append(make('img', {src: menu[rows.indexOf(el)].src, alt: ''}));
    while (lens.children.length > 2) lens.firstChild.remove();
  };
  rows.forEach(el => { el.addEventListener('pointerenter', () => light(el)); el.addEventListener('focusin', () => light(el)); });
  const eye = new IntersectionObserver(seen => seen.forEach(x => { if (x.isIntersecting) light(x.target); }), {rootMargin: '-46% 0px -50% 0px'});
  rows.forEach(el => eye.observe(el));
  light(rows[0]);
}
// The 3D carousel opens a couple of dishes in, so there's something on both sides.
const flow = $('.m-flow .list');
if (flow) document.fonts.ready.then(() => { flow.scrollLeft = $('.item', flow).offsetWidth * 2; });
// A stacked section taller than the window sticks by its bottom edge, so none of it is ever hidden.
const cards = $$('.m-stack .grp');
if (cards.length) {
  const fit = () => cards.forEach(c => c.style.setProperty('--top', `${Math.min(96, innerHeight - c.offsetHeight - 24)}px`));
  new ResizeObserver(fit).observe($('.m-stack .list')); addEventListener('resize', fit);
}

// The big name along the bottom fills the width exactly, whatever its length.
const mark = $('.ft-crop .mark');
if (mark) {
  const fit = () => {
    const words = document.createRange();
    mark.style.fontSize = '100px'; words.selectNodeContents(mark);
    mark.style.fontSize = `${Math.min(300, 99 * mark.clientWidth / words.getBoundingClientRect().width)}px`;
  };
  document.fonts.ready.then(fit); addEventListener('resize', fit);
}

/* ---- Ordering ---- */
const options = m => Array.isArray(m.price) ? m.price : typeof m.price === 'number' ? [['', m.price]] : [];
const add = (i, k = 0) => {
  const m = menu[i], [label, price] = options(m)[k];
  cart.add(`${i}-${k}`, {name: m.name, option: label.replace(/,? from$/, ''), price, src: m.small});
};
let bag;
if (site.cart) {
  if (site.cart === 'drawer') bag = drawer();
  const buttons = $$('[data-cart]');
  buttons.forEach(b => b.addEventListener('click', () => bag ? bag.showModal() : $('#try').scrollIntoView({behavior: still ? 'auto' : 'smooth'})));
  const draw = () => buttons.forEach(b => { b.textContent = cart.count ? `${tr('Order', 'Pedido')} (${cart.count})` : tr('Order', 'Pedido'); });
  cart.watch(draw); onLang(draw);
}

/* ---- Dish viewer ---- */
const dlg = $('#dish');
let at = 0;
const TAGS = {v: ['Vegetarian', 'Vegetariano'], vg: ['Vegan', 'Vegano'], gf: ['Gluten free', 'Sin gluten'], n: ['Contains nuts', 'Contiene nueces']};
const show = i => {
  at = i;
  const m = menu[i], opts = options(m);
  const shown = $$('.menu .item').map((el, k) => el.hidden ? -1 : k).filter(k => k >= 0);
  $('img', dlg).src = m.src; $('img', dlg).alt = m.name;
  $('.zh', dlg).textContent = m.zh ?? '';
  $('h3', dlg).textContent = tr(m.name, m.es?.[0]);
  $('.about-dish', dlg).textContent = tr(m.desc, m.es?.[1]);
  $('.tags', dlg).replaceChildren(...m.tags.map(t => make('li', {}, tr(...TAGS[t]))));
  $('.buy', dlg).replaceChildren(...(site.cart && opts.length ? opts.map(([label, price], k) => {
    const size = label.replace(/,? from$/, ''), caption = `${tr('Add', 'Agregar')} ${size ? size.toLowerCase() + ', ' : ''}${money(price)}`;
    return make('button', {class: 'btn', type: 'button', onclick() { add(i, k); this.textContent = tr('Added', 'Agregado'); setTimeout(() => { this.textContent = caption; }, 1100); }}, caption);
  }) : [make('b', {}, opts.length ? opts.map(([l, p]) => `${l} ${money(p)}`.trim()).join(' / ') : m.price)]));
  $('small', dlg).textContent = m.stock ? tr('Illustrative photo', 'Foto ilustrativa') : '';
  dlg.next = d => show(shown[(shown.indexOf(at) + d + shown.length) % shown.length]);
  if (!dlg.open) dlg.showModal();
};
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') dlg.next(1); if (e.key === 'ArrowLeft') dlg.next(-1); });

document.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('[data-dish],[data-step],[data-close],[data-move],[data-add],[data-map]');
  if (!b) return;
  const d = b.dataset;
  if (d.dish) show(+d.dish);
  else if (d.step) dlg.next(+d.step);
  else if ('close' in d) dlg.close();
  else if (d.move) { const l = $('.menu .list'); l.scrollBy({left: d.move * l.clientWidth * .8, behavior: still ? 'auto' : 'smooth'}); }
  else if (d.add) {
    // Dishes with sizes open the viewer so the visitor can choose one.
    if (options(menu[d.add]).length > 1) return show(+d.add);
    add(+d.add);
    b.textContent = tr('Added', 'Agregado');
    setTimeout(() => { b.textContent = tr('Add', 'Agregar'); }, 1100);
  } else if (d.map) b.replaceWith(make('iframe', {class: 'map', title: `Map of ${d.map}`, loading: 'lazy', referrerpolicy: 'no-referrer-when-downgrade', src: `https://www.google.com/maps?q=${encodeURIComponent(d.map)}&output=embed`}));
});

/* ---- Contact form. This is a demo, so nothing leaves the page. ---- */
const form = $('#msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  form.reset();
  $('.say', form).textContent = tr('This is a demo, so nothing was sent.', 'Es una demostración, así que no se envió nada.');
});
$$('input[type=date]', form).forEach(el => { const n = austin(); el.min = `${n.year}-${String(n.month + 1).padStart(2, '0')}-${String(n.date).padStart(2, '0')}`; });

/* ---- English and Spanish ---- */
const flip = $('.lang');
if (flip) {
  const words = $$('[data-es]').map(el => [el, el.textContent, el.dataset.es]);
  onLang(() => {
    words.forEach(([el, en, es]) => { el.textContent = tr(en, es); });
    document.documentElement.lang = lang();
    flip.textContent = tr('Español', 'English');
  });
  flip.addEventListener('click', () => {
    setLang(lang() === 'en' ? 'es' : 'en');
    try { localStorage.setItem('lang', lang()); } catch {}
  });
}

/* ---- Hero photos drift a little with the pointer ---- */
const art = $('.art');
if (art && !still && matchMedia('(pointer: fine)').matches) $('.hero').addEventListener('pointermove', e => {
  art.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3));
  art.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3));
});

/* ---- The site's own feature ---- */
const {default: feature} = await import(`/features/${site.feature}.js`);
feature($('#feature'), {...site, cart, options});
let saved; try { saved = localStorage.getItem('lang'); } catch {}
if (flip && saved === 'es') setLang('es');
document.documentElement.dataset.ready = '';
