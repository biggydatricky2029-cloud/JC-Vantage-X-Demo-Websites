// Ridges: read them as a fingerprint, or as the contour lines of a hill
import {$, stage, watch, calm, ready} from '../kit/kit.js';
const c = $('.ridges'); let t = 0, mx = 0, my = 0;
const wave = (a, b) => Math.sin(a * 1.7 + b * .9) * .5 + Math.sin(a * 3.1 - b * 1.3 + 1.2) * .3 + Math.sin(a * 5.3 + b * 2.1 + 4.) * .2;
const s = stage(c, (g, w, h) => { const cx = w * .3 + mx * 26, cy = h * .56 + my * 20, gap = Math.max(13, w / 78), n = Math.ceil(Math.hypot(w, h) / gap); g.lineWidth = 1.5; for (let i = 1; i < n; i++) { const q = i / n; g.strokeStyle = `rgba(${i % 7 === 0 ? '255,198,26' : '143,151,255'},${(i % 7 === 0 ? .42 : .34) * (1 - q * .55)})`; g.beginPath(); for (let k = 0; k <= 150; k++) { const a = k / 150 * Math.PI * 2, tall = 1 + .34 * Math.cos(2 * a + .35), r = i * gap * tall * .8 + wave(a + i * .035, i * .17 + t) * gap * (1.2 + q * 5), x = cx + Math.cos(a) * r * .86, y = cy + Math.sin(a) * r; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.setLineDash(i % 3 === 1 ? [gap * 7, gap * .8, gap * 3, gap * .6] : []); g.stroke(); } g.setLineDash([]); });
if (!calm) { watch(c, (_, dt) => { t += dt * .16; s.now(); }); $('.her').addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }); }
ready();
