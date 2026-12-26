// The drawn wraps: each one is rolled up from its real list of fillings
import {$$, data} from './kit.js';
import {draw, fill, winding} from './roll.js';

const coil = winding(3.1), coils = data.wraps.map((w, i) => fill(w.list, coil, i + 1));
const paintCoil = canvas => { const px = canvas.clientWidth, d = Math.min(2, devicePixelRatio || 1); if (!px || +canvas.dataset.px === px * d) return; canvas.dataset.px = px * d; canvas.width = canvas.height = Math.round(px * d); const c = canvas.getContext('2d'), s = px * d / 2 / (coil.radius + .05), i = +canvas.dataset.i; c.translate(px * d / 2, px * d / 2 + coil.look(coil.length).r * s); c.scale(s, s); draw(c, coils[i], {kind: data.wraps[i].kind}); };
{ const near = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) paintCoil(x.target); }), {rootMargin: '500px 0px'}); $$('.coil').forEach(c => near.observe(c)); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => $$('.coil[data-px]').forEach(paintCoil), 200); }); }
