// Search and lists on the home page and its parts, and what flies around in the pictures
import {card, groups} from './card.mjs';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], city = document.body.dataset.city, root = document.documentElement;

/* ---- Search ---- */
if ($('#q')) {
  const q = $('#q'), list = $('#list'), msg = $('#msg'), chips = $('#chips'), open = []; let all = null, kind = 'All';
  // Each button and the starts of words in a site's cuisine or type that belong to it, as patterns. A button without any matches isn't shown.
  const kinds = {
    All: '', Mexican: 'mexican tex-mex', 'Latin and Caribbean': 'dominican honduran salvadoran venezuelan colombian cuban peruvian brazilian argentin puerto guatemalan jamaican caribbean haitian nicaraguan', American: '(?<!-)american steakhouse farm', Asian: 'chinese japanese vietnamese thai lao korean filipino indonesian malaysian burmese asian hibachi', Indian: 'indian nepali pakistani bangladeshi',
    'Middle Eastern': 'middle mediterranean halal turkish persian afghan greek lebanese gyro', African: 'african afro ethiopian eritrean nigerian', 'Barbecue and soul': 'barbecue soul southern cajun fried', 'Burgers and wings': 'burger wings hot', 'Pizza and Italian': 'pizza italian(?!.beef)', European: 'georgian ukrainian polish german french greek', Breakfast: 'breakfast diner', Sweets: 'ice bakery donut dessert crepe panaderia', 'Coffee and juice': 'coffee juice boba', Services: ''
  };
  // Ignore accents and apostrophes, so "salvadoreno" finds El Rinconcito Salvadoreño
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ''), plain = s => ' ' + fold(s).replace(/[^a-z0-9]+/g, ' ');
  const fits = (r, k) => { if (k === 'All') return true; if (k === 'Services') return !!r.service; if (r.service) return false; const main = fold(r.cuisine + ' ' + r.type); return kinds[k].split(' ').some(w => new RegExp('\\b' + w).test(main)); };
  // How well a site matches one word: 0 in its name, 1 in what it does or where it is, 2 on its menu, 3 inside another word ("pina" in "spinach"), 9 not at all
  const rank = (r, w) => { const l = [plain(r.name), plain([r.cuisine, r.type, r.neighborhood, r.city].join(' ')), plain(r.items)], n = l.findIndex(s => s.includes(' ' + w)); return n >= 0 ? n : l.join('').includes(w) ? 3 : 9; };
  const render = () => {
    const words = plain(q.value).trim().split(' ').filter(Boolean); root.classList.toggle('searching', !city && words.length > 0); if (!all) return;
    if (!words.length && kind === 'All') { list.innerHTML = city ? groups(all, city, open) : ''; msg.textContent = ''; return; }
    const hits = all.filter(r => fits(r, kind)).map(r => [Math.max(0, ...words.map(w => rank(r, w))), r]).filter(([n]) => n < 9).sort((a, b) => a[0] - b[0]).map(([, r]) => r);
    list.innerHTML = hits.length ? `<div class="cards"${hits.length < 9 && city ? ` data-few="${hits.length}"` : ''}>${hits.map(r => card(r, city)).join('')}</div>` : ''; msg.textContent = hits.length ? `${hits.length} ${hits.length > 1 ? 'demos' : 'demo'}` : 'No demos match your search.';
  };
  q.addEventListener('input', () => { render(); if (!city) scrollTo({top: 0}); });
  // “Show all” gives the keyboard the first card that wasn't there before
  list.addEventListener('click', e => { const b = e.target.closest('.all'); if (!b || !all) return; const was = b.previousElementSibling.children.length, k = +b.dataset.group; open.push(k); const n = $$('h2', list).indexOf(b.previousElementSibling.previousElementSibling); render(); $$('.cards', list)[n].children[was].focus({preventScroll: true}); });
  fetch('/restaurants.json').then(r => { if (!r.ok) throw r; return r.json(); }).then(d => {
    all = city ? d.filter(r => r.city === city) : d; if (q.value) render();
    if (chips && all.length > 12) for (const k of Object.keys(kinds).filter(k => all.some(r => fits(r, k)))) { const b = Object.assign(document.createElement('button'), {type: 'button', textContent: k}); b.ariaPressed = k === kind; b.addEventListener('click', () => { kind = k; [...chips.children].forEach(x => { x.ariaPressed = x === b; }); render(); }); chips.append(b); }
  }).catch(() => { msg.textContent = 'Could not load the search.'; });
}

/* ---- Bats over Austin, snow over Aspen, fireflies on the lawns ---- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, {sin, cos, PI, random, min, hypot, atan2} = Math;
const DRAW = {
  // They leave from under the bridge at sundown, a ribbon of them, on their way to somewhere else
  bats: () => {
    const B = Array.from({length: 150}, () => ({t: random(), v: .7 + random() * .6, a: random() * 7, o: random() - .5, s: .6 + random() * .9, f: 9 + random() * 7})), curve = (t, p) => { const u = 1 - t; return u * u * u * p[0] + 3 * u * u * t * p[1] + 3 * u * t * t * p[2] + t * t * t * p[3]; };
    return (g, w, h, now, dt, fast) => {
      const wide = w > h * 1.6, X = wide ? [.44, .8, .46, 1.06].map(k => k * w) : [.1, .82, .16, 1.1].map(k => k * w), Y = (wide ? [.78, .74, .52, .3] : [.84, .75, .57, .44]).map(k => k * h), size = min(15, w * .016 + 4); g.fillStyle = '#17122b';
      for (const b of B) {
        b.t = (b.t + dt * b.v * .045 * fast) % 1; const t = b.t, x0 = curve(t, X), y0 = curve(t, Y), dx = curve(t + .01, X) - x0, dy = curve(t + .01, Y) - y0, l = hypot(dx, dy) || 1, off = b.o * h * (.03 + t * .17) + sin(now * 1.7 + b.a) * h * .012, x = x0 - dy / l * off, y = y0 + dx / l * off, s = size * b.s * (.35 + t * .75), f = sin(now * b.f + b.a), up = .25 + f * .75;
        g.save(); g.translate(x, y); g.rotate(atan2(dy, dx) * .35); g.scale(s, s); g.beginPath(); g.moveTo(0, -.2); for (const k of [1, -1]) { if (k < 0) g.lineTo(0, -.2); g.lineTo(k * .09, -.36); g.lineTo(k * .14, -.14); g.quadraticCurveTo(k * .5, -.2 - .5 * up, k * 1.15, -.55 * up); g.quadraticCurveTo(k * .92, .02 - .2 * up, k * .78, .2 - .12 * up); g.quadraticCurveTo(k * .58, .02, k * .42, .26); g.quadraticCurveTo(k * .24, .1, 0, .38); } g.fill(); g.restore();
      }
    };
  },
  // They stay low, over the grass and in the trees, and each one blinks in its own time
  fireflies: () => {
    const F = Array.from({length: 74}, () => ({x: random(), y: random(), a: random() * 7, b: random() * 7, v: .5 + random(), r: 1.5 + random() * 1.7}));
    return (g, w, h, now, dt, fast) => { for (const f of F) { f.x += Math.cos(now * .35 * f.v + f.a) * dt * .012 * fast; f.y += sin(now * .5 * f.v + f.b) * dt * .02 * fast; f.x = (f.x + 1) % 1; f.y = min(1, Math.max(0, f.y)); const x = f.x * w, y = h * (.66 + f.y * .27), k = Math.max(0, sin(now * 1.15 * f.v + f.a * 3)) ** 3; if (k < .03) continue; g.globalAlpha = k * .22; g.fillStyle = '#ffe58a'; g.beginPath(); g.arc(x, y, f.r * 4.4, 0, 2 * PI); g.fill(); g.globalAlpha = k; g.fillStyle = '#fff7cf'; g.beginPath(); g.arc(x, y, f.r, 0, 2 * PI); g.fill(); } g.globalAlpha = 1; };
  },
  snow: () => {
    const F = Array.from({length: 190}, () => ({x: random(), y: random(), r: .7 + random() ** 2 * 2.6, a: random() * 7}));
    return (g, w, h, now, dt, fast) => { g.fillStyle = '#fff'; const n = min(F.length, w * h / 2600 | 0); g.beginPath(); for (let i = 0; i < n; i++) { const f = F[i]; f.y += dt * (14 + f.r * 15) / h * fast; f.x += dt * (sin(now * .6 + f.a) * 9 + 7 * fast) / w; if (f.y > 1.02) { f.y = -.02; f.x = random(); } if (f.x > 1.02) f.x = -.02; const x = f.x * w, y = f.y * h; g.moveTo(x + f.r, y); g.arc(x, y, f.r, 0, 2 * PI); } g.globalAlpha = .9; g.fill(); g.globalAlpha = 1; };
  }
};
const skies = $$('canvas[data-draw]').map(c => { const s = {c, g: c.getContext('2d'), draw: DRAW[c.dataset.draw](), box: c.closest('.town,.banner'), seen: false, fast: 1}; new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; wake(); }).observe(c); return s; });
let on = false, last = 0, paused = false;
const paint = (s, now, dt) => { const {c, g} = s, w = c.clientWidth, h = c.clientHeight, r = min(devicePixelRatio || 1, 1.6); if (!w || !h) return; if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); } g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); s.fast += ((s.box.matches('.town:hover') ? 2.2 : 1) - s.fast) * min(1, dt * 3); s.draw(g, w, h, now, dt, s.fast); };
const loop = t => { const dt = min(.05, (t - last) / 1000 || .016); last = t; if (paused || document.hidden || !skies.some(s => s.seen)) { on = false; return; } skies.forEach(s => { if (s.seen) paint(s, t / 1000, dt); }); requestAnimationFrame(loop); };
const wake = () => { if (calm || paused) { requestAnimationFrame(t => skies.forEach(s => paint(s, t / 1000, 0))); return; } if (on) return; on = true; last = performance.now(); requestAnimationFrame(loop); };
document.addEventListener('visibilitychange', wake); addEventListener('resize', wake);

/* ---- Pause ---- */
{ const b = $('.still'), KEY = 'demos-still', set = yes => { paused = yes; root.classList.toggle('paused', yes); b.setAttribute('aria-pressed', String(yes)); b.setAttribute('aria-label', yes ? 'Play the moving pictures' : 'Pause the moving pictures'); try { sessionStorage.setItem(KEY, yes ? '1' : ''); } catch { /* It just won't be remembered. */ } wake(); }; b.addEventListener('click', () => set(!paused)); let was = ''; try { was = sessionStorage.getItem(KEY); } catch { was = ''; } if (was) set(true); }
root.dataset.ready = '';
