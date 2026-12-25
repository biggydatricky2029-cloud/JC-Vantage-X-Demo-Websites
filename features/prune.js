// E&M: a tree grown at random, hanging over a roof. Cut the right branches, in any season.
import {make, chips, status, messageButton, still} from './kit.js';

const SEASON = {
  Fall: {key: 'fall', sky: ['#ffb35c', '#ffe3b0'], grass: '#a88a35', leaf: ['#c8501a', '#e8842a', '#f0b43a', '#a83408'], thick: 1},
  Winter: {key: 'winter', sky: ['#a9c7e2', '#eef6fc'], grass: '#f4f9fd', leaf: ['#ffffff'], thick: 0},
  Spring: {key: 'spring', sky: ['#a6e0f5', '#f3fbe6'], grass: '#7cc25a', leaf: ['#ff9ec7', '#ffc2dc', '#ffe3ef', '#9ad66f'], thick: 1},
  Summer: {key: 'summer', sky: ['#5fbdf0', '#d9f3fc'], grass: '#4b9a3a', leaf: ['#2f7d33', '#4c9c3a', '#6bb84a', '#256b2c'], thick: 1.2}
};
// Numbered randomness, so a tree keeps its shape between frames
const maker = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

export default root => {
  const small = root.clientWidth < 620, W = small ? 680 : 1160, H = small ? 620 : 600, GROUND = H - 62, cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'A tree growing over the roof of a house. Click branches to cut them.'}), g = cv.getContext('2d');
  const out = status(), roofJob = make('li', {}, 'Roof clear'), liftJob = make('li', {}, 'Canopy lifted'), home = {x: small ? 420 : 730, w: small ? 236 : 350, eave: small ? 330 : 300, peak: small ? 220 : 170};
  let tree = [], falling = [], season = 'Fall', hover = null, raf = 0, last = 0, seed = 7, cuts = 0;
  const TRUNK = small ? 186 : 400;
  const grow = () => {
    const r = maker(seed * 7919 + 13); tree = []; falling = []; cuts = 0;
    const add = (x, y, a, len, w, depth, up) => { const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len, b = {x, y, x2, y2, w, depth, up, kids: [], bend: (r() - .5) * len * .22, tuft: Array.from({length: depth > 3 ? 5 : 0}, () => [(r() - .5) * 74, (r() - .5) * 60, 13 + r() * 19, Math.floor(r() * 4)])}; tree.push(b); up?.kids.push(b); if (depth < 6) { const n = depth === 0 ? 4 : r() < .35 ? 3 : 2; for (let k = 0; k < n; k++) add(x2, y2, a + (depth === 0 ? (k - 1.5) * .62 + (r() - .5) * .2 : (k - (n - 1) / 2) * (.62 + r() * .3) + (r() - .5) * .2) + (Math.cos(a) > 0 ? .05 : -.05), len * (.66 + r() * .17), w * .64, depth + 1, b); } return b; };
    add(TRUNK, GROUND, -Math.PI / 2 - .02, small ? 96 : 128, small ? 32 : 42, 0);
    // Two limbs that always need work: one over the roof, one down low
    const top = tree[0]; const lowY = GROUND - (small ? 84 : 86); const low = add(TRUNK, lowY, -Math.PI + .28, small ? 62 : 116, 13, 2, top), over = add(TRUNK + 4, GROUND - (small ? 118 : 122), -.5, small ? 150 : 215, 17, 2, top); low.low = over.over = true;
  };
  const inside = (x, y) => { const mid = home.x + home.w / 2; if (x < home.x - 26 || x > home.x + home.w + 26) return false; const line = home.peak + Math.abs(x - mid) / (home.w / 2) * (home.eave - home.peak); return y > line - 46; };
  const alive = () => tree.filter(b => !b.gone);
  const touching = () => alive().filter(b => b.depth && (inside(b.x2, b.y2) || inside((b.x + b.x2) / 2, (b.y + b.y2) / 2)));
  const drooping = () => alive().filter(b => b.depth > 1 && b.y2 > GROUND - (small ? 128 : 134) && b.y2 > b.y - 60);
  const kin = b => [b, ...b.kids.flatMap(kin)];
  const stroke = (b, c, dy = 0) => { g.strokeStyle = c; g.lineWidth = b.w; g.lineCap = 'round'; g.beginPath(); g.moveTo(b.x, b.y + dy); g.quadraticCurveTo((b.x + b.x2) / 2 + b.bend, (b.y + b.y2) / 2 + b.bend * .4 + dy, b.x2, b.y2 + dy); g.stroke(); };
  const limb = (list, sick) => { const s = SEASON[season]; list.forEach(b => stroke(b, sick ? '#d8342c' : b.depth < 2 ? '#5b3a22' : '#6d4729')); if (s.key === 'winter') list.forEach(b => { if (b.depth > 0) { g.save(); g.globalAlpha = .95; const c = {...b, w: Math.max(2.5, b.w * .4)}; stroke(c, '#fff', -b.w * .36); g.restore(); } }); if (s.thick) list.forEach(b => b.tuft.forEach(([dx, dy, q, k]) => { g.fillStyle = sick ? '#ee6a5c' : s.leaf[k]; g.globalAlpha = .93; g.beginPath(); g.ellipse(b.x2 + dx * .8, b.y2 + dy * .8, q * s.thick, q * .72 * s.thick, dx, 0, 7); g.fill(); g.globalAlpha = 1; })); };
  const house = () => {
    const {x, w, eave, peak} = home, mid = x + w / 2; g.fillStyle = '#fff3dc'; g.fillRect(x, eave, w, GROUND - eave); g.fillStyle = '#00000012'; for (let y = eave + 14; y < GROUND; y += 17) g.fillRect(x, y, w, 3); g.fillStyle = season === 'Winter' ? '#f7fbff' : '#8b3a2a'; g.beginPath(); g.moveTo(x - 30, eave + 10); g.lineTo(mid, peak); g.lineTo(x + w + 30, eave + 10); g.fill(); g.strokeStyle = season === 'Winter' ? '#cfe0ee' : '#6b2a1d'; g.lineWidth = 9; g.stroke(); g.fillStyle = '#7a4a2b'; g.fillRect(x + w * .7, peak + 8, 34, 62);
    g.fillStyle = '#2f6f86'; [[.12, .3], [.62, .3]].forEach(([k, q]) => { g.fillStyle = '#fff'; g.fillRect(x + w * k - 6, eave + 46, w * .24 + 12, 86); g.fillStyle = '#7cc3da'; g.fillRect(x + w * k, eave + 52, w * .24, 74); g.fillStyle = '#fff'; g.fillRect(x + w * k + w * .12 - 3, eave + 52, 6, 74); }); g.fillStyle = '#b5382a'; g.beginPath(); g.roundRect(mid - 26, GROUND - 110, 52, 110, [26, 26, 0, 0]); g.fill(); g.fillStyle = '#ffd45c'; g.beginPath(); g.arc(mid + 14, GROUND - 52, 5, 0, 7); g.fill();
  };
  const draw = () => {
    const s = SEASON[season], sky = g.createLinearGradient(0, 0, 0, GROUND); sky.addColorStop(0, s.sky[0]); sky.addColorStop(1, s.sky[1]); g.fillStyle = sky; g.fillRect(0, 0, W, H); g.fillStyle = s.grass; g.beginPath(); g.moveTo(0, GROUND - 6); g.quadraticCurveTo(W / 2, GROUND - 26, W, GROUND - 6); g.lineTo(W, H); g.lineTo(0, H); g.fill(); house();
    const list = alive(), hot = hover ? new Set(kin(hover)) : null; limb(list.filter(b => !hot?.has(b))); if (hot) limb(list.filter(b => hot.has(b)), true);
    g.strokeStyle = '#ffffffcc'; g.lineWidth = 3; g.setLineDash([12, 10]); const y = GROUND - (small ? 112 : 118); g.beginPath(); g.moveTo(20, y); g.lineTo(TRUNK - 34, y); g.stroke(); g.setLineDash([]); 
    g.font = `700 ${small ? 21 : 17}px Asap,system-ui,sans-serif`; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(12, H - 48, small ? 250 : 206, 34, 17); g.fill(); g.fillStyle = '#2c1404'; g.fillText('Lift to the dotted line', 25, H - (small ? 24 : 25));
    falling.forEach(f => { g.save(); g.translate(f.px, f.py + f.y); g.rotate(f.a); g.translate(-f.px, -f.py); limb(f.list); g.restore(); });
  };
  const judge = () => {
    const r = touching().length, d = drooping().length, kept = alive().length / tree.length; roofJob.classList.toggle('ok', !r); liftJob.classList.toggle('ok', !d);
    out.textContent = kept < .3 ? 'That’s more of a hat rack now. Grow another?' : !r && !d ? `Roof’s clear, canopy’s up, and the tree still looks like a tree. ${cuts} ${cuts === 1 ? 'cut' : 'cuts'}.` : !cuts ? 'It’s been a few years.' : `${r ? `${r} ${r === 1 ? 'branch' : 'branches'} still over the roof` : 'Roof’s clear'}${d ? '. Something’s still hanging low' : ''}.`;
  };
  const near = e => { const q = cv.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * W, y = (e.clientY - q.top) / q.height * H; let best = null, d0 = small ? 26 : 17; for (const b of alive()) for (let k = 0; k <= 8; k++) { const t = k / 8, d = Math.hypot(b.x + (b.x2 - b.x) * t + b.bend * 2 * t * (1 - t) - x, b.y + (b.y2 - b.y) * t - y) - b.w / 2; if (d < d0) { d0 = d; best = b; } } return best; };
  const tick = now => { const dt = Math.min(.034, (now - last) / 1000); last = now; falling.forEach(f => { f.v += 1500 * dt; f.y += f.v * dt; f.a += f.s * dt; }); falling = falling.filter(f => f.y < H + 260); draw(); raf = falling.length ? requestAnimationFrame(tick) : 0; };
  const cut = b => {
    if (!b) return; if (!b.depth) { out.textContent = 'That’s the trunk. For that one, call us about removal.'; return; }
    const list = kin(b).filter(x => !x.gone); list.forEach(x => { x.gone = true; }); b.up.kids = b.up.kids.filter(x => x !== b); cuts++; hover = null; if (!still) falling.push({list, px: b.x, py: b.y, y: 0, v: 0, a: 0, s: b.x2 > b.x ? .5 : -.5}); judge(); last = performance.now(); raf ||= requestAnimationFrame(tick);
  };
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const b = near(e), h = b?.depth ? b : null; if (h !== hover) { hover = h; if (!raf) draw(); } });
  cv.addEventListener('pointerleave', () => { hover = null; if (!raf) draw(); });
  cv.addEventListener('click', e => cut(near(e)));
  const dress = name => { season = name; document.documentElement.dataset.season = SEASON[name].key; draw(); };
  const auto = make('button', {class: 'btn', type: 'button', onclick() { const next = () => { const b = touching().concat(drooping()).sort((a, c) => a.depth - c.depth)[0]; if (b) { cut(b); setTimeout(next, still ? 0 : 420); } }; next(); }}, 'Do it for me');
  root.append(make('div', {class: 'stage', style: 'display:block'}, cv), make('div', {class: 'side'}, chips(Object.keys(SEASON), {one: true, on: [0], label: 'Season'}, ([k]) => dress(Object.keys(SEASON)[k])), make('ul', {class: 'jobs'}, roofJob, liftJob), out, make('div', {class: 'btns'}, auto, make('button', {class: 'link', type: 'button', onclick() { seed++; grow(); judge(); draw(); }}, 'Grow another'), messageButton('Get a free quote', () => 'I have a tree that needs work. The branches are over the roof, and I’d like the canopy lifted. Can you take a look?'))));
  grow(); judge(); draw();
};
