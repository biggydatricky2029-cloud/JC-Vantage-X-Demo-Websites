// The canal, drawn the way it would be painted on a bowl: rows of small brush strokes that never quite sit still.
export const water = canvas => {
  const g = canvas.getContext('2d'); let W = 0, H = 0, r = 1; const rings = [], rnd = i => { const x = Math.sin(i * 91.7 + 4.1) * 43758.5; return x - Math.floor(x); };
  return {
    splash(x, y, big = 1) { rings.push({x, y, t: 0, big}); if (rings.length > 14) rings.shift(); },
    draw(t, dt, bowl) {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; const q = Math.min(devicePixelRatio || 1, 2); if (w !== W || h !== H || q !== r) { W = w; H = h; r = q; canvas.width = W * r; canvas.height = H * r; } g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = 'round';
      if (bowl) { const f = g.createRadialGradient(bowl.x, bowl.y, 0, bowl.x, bowl.y, bowl.w * .62); f.addColorStop(0, '#16318f66'); f.addColorStop(1, '#16318f00'); g.save(); g.translate(0, bowl.y * .78); g.scale(1, .22); g.fillStyle = f; g.fillRect(bowl.x - bowl.w, -bowl.w, bowl.w * 2, bowl.w * 4); g.restore(); }
      for (let i = rings.length; i--;) if ((rings[i].t += dt) > 2.6) rings.splice(i, 1);
      const rows = 15; for (let i = 0; i < rows; i++) { const k = i / (rows - 1), y = 8 + Math.pow(k, 1.45) * (H - 14), len = 22 + k * 64, gap = len * (1.7 + k * .5), drift = (t * (8 + k * 26) * (i % 2 ? 1 : -.7)) % gap; g.lineWidth = 1.6 + k * 2.6; g.strokeStyle = `rgb(${63 - k * 20} ${102 - k * 20} 220 / ${.42 + k * .34})`; g.beginPath();
        for (let x = -gap * 2 + drift + (i % 2) * gap * .5, n = Math.floor(-drift / gap); x < W + gap; x += gap, n++) { if (rnd(Math.round((x - drift) / gap) * 7 + i * 31) < .22) continue; let dy = Math.sin(t * 1.3 + i + x * .01) * (1 + k * 3); for (const o of rings) { const R = o.t * 190 * o.big, dx = x + len / 2 - o.x, ey = (y - o.y) * 3.2, d = Math.abs(Math.hypot(dx, ey) - R); if (d < 60) dy -= (60 - d) * .22 * (1 - o.t / 2.6) * o.big; } const a = len * .5, b = 3 + k * 9; g.moveTo(x, y + dy); g.quadraticCurveTo(x + a * .5, y + dy - b, x + a, y + dy); g.quadraticCurveTo(x + a * 1.5, y + dy + b * .8, x + len, y + dy - 1); } g.stroke(); }
      for (const o of rings) { const R = o.t * 190 * o.big; g.strokeStyle = `rgb(255 255 255 / ${.9 * (1 - o.t / 2.6)})`; g.lineWidth = 3.5 * (1 - o.t / 2.6) + .5; for (const k of [1, .72]) { g.beginPath(); g.ellipse(o.x, o.y, R * k, R * k * .3, 0, 0, 7); g.stroke(); } }
    }
  };
};

// Paper lanterns over the mountains. Big ones carry reviews and can be tapped.
export const lanterns = (canvas, still) => {
  const g = canvas.getContext('2d'); let W = 0, H = 0, r = 1, list = [], sprite = null; const R = Math.random;
  const paint = () => { const c = document.createElement('canvas'), k = c.getContext('2d'); c.width = 220; c.height = 260; let f = k.createRadialGradient(110, 130, 6, 110, 130, 110); f.addColorStop(0, '#ffb84acc'); f.addColorStop(.5, '#ff8a2a40'); f.addColorStop(1, '#ff8a2a00'); k.fillStyle = f; k.fillRect(0, 0, 220, 260); f = k.createLinearGradient(0, 70, 0, 186); f.addColorStop(0, '#f08a34'); f.addColorStop(.6, '#ffc861'); f.addColorStop(1, '#fff3c4'); k.fillStyle = f; k.beginPath(); k.moveTo(70, 92); k.quadraticCurveTo(76, 68, 110, 66); k.quadraticCurveTo(144, 68, 150, 92); k.lineTo(140, 184); k.quadraticCurveTo(110, 192, 80, 184); k.closePath(); k.fill(); k.strokeStyle = '#d9731f'; k.lineWidth = 2; for (const x of [90, 110, 130]) { k.beginPath(); k.moveTo(110 + (x - 110) * 1.15, 72); k.lineTo(x, 187); k.stroke(); } k.fillStyle = '#fff'; k.beginPath(); k.ellipse(110, 182, 9, 6, 0, 0, 7); k.fill(); return c; };
  const add = (o = {}) => { const l = {x: R(), y: R(), s: .13 + R() ** 2.4 * .46, v: .008 + R() * .012, w: R() * 7, id: -1, ...o}; list.push(l); return l; };
  return {
    fill(n) { for (let i = 0; i < n; i++) add(); }, add, clear(id) { list = list.filter(l => id === undefined ? l.id < 0 : l.id !== id); },
    at(x, y) { let best = null, d = 1e9; for (const l of list) { if (l.id < 0) continue; const e = Math.hypot(x - l.px, y - l.py); if (e < 75 * Math.max(.7, l.s) + 14 && e < d) { d = e; best = l; } } return best; }, pick: -1,
    draw(t, dt) {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; const q = Math.min(devicePixelRatio || 1, 2); if (w !== W || h !== H) { W = w; H = h; r = q; canvas.width = W * r; canvas.height = H * r; } g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); sprite ??= paint();
      g.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { const x = (Math.sin(i * 77.7) * 43758.5) % 1, y = (Math.sin(i * 33.1) * 24634.6) % 1; g.globalAlpha = .25 + .5 * Math.abs(Math.sin(t * .8 + i)); g.fillRect(Math.abs(x) * W, Math.abs(y) * H * .7, 1.8, 1.8); } g.globalAlpha = 1;
      const ridge = (y0, k, c, seed) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) { const u = x / Math.max(W, 700); g.lineTo(x, y0 - k * (Math.abs(Math.sin(u * 5.2 + seed)) * .8 + Math.sin(u * 17 + seed * 3) * .13)); } g.lineTo(W, H); g.fill(); }; ridge(H * .9, H * .26, '#0d1c58', 1.1); list.sort((a, b) => a.s - b.s);
      let front = false; for (const l of list) { if (!front && l.s > .34) { front = true; ridge(H * .985, H * .15, '#081240', 2.6); } if (!still) { l.y -= l.v * dt * (l.rush > 0 ? 9 : 1); if (l.rush > 0) l.rush -= dt; if (l.id >= 0 && l.y < l.top && !(l.rush > 0)) l.v = -Math.abs(l.v); if (l.id >= 0 && l.y > l.top + .1) l.v = Math.abs(l.v); if (l.y < -.12) { l.y = 1.1; l.x = R(); } } const k = l.id >= 0 ? l.s * (1 + .06 * Math.sin(t * 2 + l.w)) : l.s, x = (l.x + Math.sin(t * .22 + l.w) * .018) * W, y = l.y * H; l.px = x; l.py = y; g.save(); g.translate(x, y); g.rotate(Math.sin(t * .5 + l.w) * .09); g.globalAlpha = l.id >= 0 ? 1 : .85; if (l.id === this.pick && l.id >= 0) { g.shadowColor = '#ffd98a'; g.shadowBlur = 50; } g.drawImage(sprite, -110 * k, -130 * k, 220 * k, 260 * k); g.restore(); } if (!front) ridge(H * .985, H * .15, '#081240', 2.6);
    }
  };
};
