// The magnifying glass. It follows the mouse, you can drag it with a finger, and the up and down arrow keys step it from clause to clause.
// Whatever clause it's over, it says in plain English. Until someone touches it, it reads the page by itself, once.
import {$, $$, calm, clamp} from '../kit/kit.js';
const Z = 1.9;
export const lens = root => {
  const paper = $('.paper', root), glass = $('.lens', root), big = $('.big', glass), out = $('.tell>span', glass), L = $$('li', paper), copy = paper.cloneNode(true); copy.classList.add('copy'); big.append(copy);
  let x = 0, y = 0, tx = 0, ty = 0, at = -1, raf = 0, show = 0, drag = false, box = null; out.setAttribute('aria-live', 'off');
  const measure = () => { const r = root.getBoundingClientRect(), p = paper.getBoundingClientRect(); box = {w: r.width, h: r.height, r: glass.offsetWidth / 2, px: p.left - r.left, py: p.top - r.top, li: L.map(l => { const b = l.getBoundingClientRect(); return [b.top - r.top, b.bottom - r.top]; })}; copy.style.width = p.width + 'px'; };
  const middle = i => { const [a, b] = box.li[i]; return [box.w * (i % 2 ? .62 : .42), (a + b) / 2]; };
  const say = i => { if (i === at) return; at = i; L.forEach((l, j) => l.classList.toggle('on', j === i)); const t = L[i].dataset.plain; if (calm) { out.textContent = t; return; } out.style.opacity = 0; clearTimeout(say.t); say.t = setTimeout(() => { out.textContent = t; out.style.opacity = 1; }, 110); };
  const put = () => { glass.style.transform = `translate(${x - box.r}px,${y - box.r}px)`; copy.style.transform = `translate(${box.r - (x - box.px) * Z}px,${box.r - (y - box.py) * Z}px) scale(${Z})`; let i = box.li.findIndex(([, b]) => y < b + 6); say(i < 0 ? L.length - 1 : i); };
  const step = () => { const k = drag ? .55 : .2; x += (tx - x) * k; y += (ty - y) * k; const far = Math.hypot(tx - x, ty - y) > .4; if (!far) { x = tx; y = ty; } put(); raf = far ? requestAnimationFrame(step) : 0; };
  const go = (a, b) => { tx = clamp(a, box.r * .55, box.w - box.r * .55); ty = clamp(b, box.r * .5, box.h - box.r * .35); if (calm) { x = tx; y = ty; put(); } else raf ||= requestAnimationFrame(step); };
  const stop = () => { clearInterval(show); show = 0; root.classList.add('used'); };
  const spot = e => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  measure(); [x, y] = [tx, ty] = middle(0); put(); root.classList.add('ready');
  new ResizeObserver(() => { const i = at; measure(); [x, y] = [tx, ty] = middle(i); at = -1; put(); }).observe(root);
  root.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || drag) { if (show) stop(); go(...spot(e)); } });
  glass.addEventListener('pointerdown', e => { stop(); drag = true; glass.setPointerCapture(e.pointerId); }); for (const n of ['pointerup', 'pointercancel']) glass.addEventListener(n, () => { drag = false; });
  paper.addEventListener('click', e => { stop(); go(...spot(e)); });
  glass.addEventListener('keydown', e => { const d = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[e.key]; if (!d) return; e.preventDefault(); stop(); out.setAttribute('aria-live', 'polite'); go(...middle(clamp(at + d, 0, L.length - 1))); });
  // Shows what it does, one pass, only while you can see it
  if (!calm) { let n = 0; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !show && !root.classList.contains('used')) show = setInterval(() => { n++; if (n > Math.min(L.length, 6)) { stop(); go(...middle(0)); return; } go(...middle(n % L.length)); }, 3200); else if (!e.isIntersecting) { clearInterval(show); show = 0; } }, {threshold: .5}); io.observe(root); }
};
