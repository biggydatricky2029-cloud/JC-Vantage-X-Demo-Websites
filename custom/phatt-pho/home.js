// The home page: the name floats in the soup, and you can stir it
import {bowl, picture} from './soup.js';
import {$, $$, ready, still} from './kit.js';

// Links from when this was one long page still land in the right place
const OLD = {menu: 'menu/', pho: 'menu/#pho', dress: 'build/', hours: 'build/', cookies: 'cookies/', boba: 'boba/', reviews: 'reviews/', hi: 'visit/'}, was = location.hash.slice(1); if (OLD[was]) location.replace('/sites/phatt-pho/' + OLD[was]);

const el = $('.big'), rim = $('.rim'), path = $('#rimpath'), text = $('textPath'), word = 'pho  *  bun  *  banh mi  *  giant cookies  *  boba  *  '; let turn = 0, long = 1;
const ring = () => { const w = el.clientWidth, h = el.clientHeight, p = parseFloat(getComputedStyle(el).paddingLeft), f = parseFloat(getComputedStyle($('text', rim)).fontSize), a = w / 2 - p / 2 - f * .36, b = h / 2 - p / 2 - f * .36; path.setAttribute('d', `M${w / 2 - a} ${h / 2}a${a} ${b} 0 1 1 ${a * 2} 0a${a} ${b} 0 1 1 ${-a * 2} 0a${a} ${b} 0 1 1 ${a * 2} 0a${a} ${b} 0 1 1 ${-a * 2} 0`); long = path.getTotalLength() / 2; text.textContent = word; const one = text.getComputedTextLength(), n = Math.max(1, Math.round(long / one)); text.textContent = word.repeat(n).trimEnd(); text.setAttribute('textLength', long - f * 2); };
const h = bowl(el, {each: (t, spun) => { turn = (t * 9 + spun * 26) % long; text.setAttribute('startOffset', turn.toFixed(1)); }}, (W, H) => W > H * 1.15 ? [['phatt', Math.min(W * .76, H * 1.56), W / 2, H * .32], ['pho', Math.min(W * .58, H * 1.2), W / 2, H * .71]] : [['phatt', W * .84, W / 2, H * .36], ['pho', W * .76, W / 2, H * .62]]); if (!h) { picture(el); el.append($('#hero h1')); } document.fonts.ready.then(ring); new ResizeObserver(ring).observe(el);

/* ---- Four ways in. They roll on when you get to them, turning exactly as far as they travel. ---- */
if (!still) { const box = $('.doors'), wheels = $$('.doors .wheel'); new IntersectionObserver((es, me) => { if (!es.some(e => e.isIntersecting)) return; me.disconnect(); wheels.forEach((w, i) => { const far = -(innerWidth * .9 + i * 40), r = w.offsetWidth / 2; w.animate(w.closest('a').href.includes('/boba') ? [{transform: `translateX(${-far}px)`}, {transform: 'none'}] : [{transform: `translateX(${far}px) rotate(${far / r}rad)`}, {transform: 'none'}], {duration: 1200 + (3 - i) * 160, easing: 'cubic-bezier(.15,.75,.3,1)', fill: 'backwards'}); }); }, {threshold: .2}).observe(box); }
ready();
