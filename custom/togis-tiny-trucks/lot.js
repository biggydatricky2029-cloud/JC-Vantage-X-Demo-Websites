// The lot. Six trucks you can pick up, drop, flick and write on, on a blue lot with the name painted across it.
import {calm, clamp, store} from '../kit/kit.js';
import {all, garage, move, play, turnY, world} from './world.js';
import {GRAY, STEEL, MATTE, mesh, PAINT, RUBBER} from './shapes.js';
import {BACK, cell, sheet, write} from './ink.js';
import {pennants, tubeMan} from './tube.js';
const {sin, cos, PI, hypot, abs, min, max, random} = Math, KEY = 'togis-windshields';
export const SAYS = ['FRESH', 'TINY!', '4WD', '軽トラ', 'ASK ME', 'I FIT'];
export const marks = () => { const m = store.get(KEY); return SAYS.map((s, i) => typeof m?.[i] === 'string' ? m[i] : s); }, keep = m => store.set(KEY, m);

export const lot = (canvas, {chosen = () => {}, told = () => {}} = {}) => {
  // What's painted on the ground. The picture covers 96 by 64 feet (or a taller piece, on a phone).
  const small = canvas.clientWidth < 821, area = small ? [-24, -34, 48, 64] : [-48, -32, 96, 64], P = document.createElement('canvas'), PX = small ? 32 : 21.333; P.width = Math.round(area[2] * PX); P.height = Math.round(area[3] * PX);
  const floor = () => { const x = P.getContext('2d'); x.setTransform(PX, 0, 0, PX, -area[0] * PX, -area[1] * PX); x.fillStyle = '#000'; x.fillRect(area[0], area[1], area[2], area[3]); x.globalCompositeOperation = 'lighter'; x.fillStyle = '#f00'; x.textBaseline = 'alphabetic'; const put = (t, left, base, wide, tall) => { x.save(); x.font = '10px "Dela Gothic One", sans-serif'; const m = x.measureText(t), k = wide / m.width; x.translate(left, base); x.scale(k, k * tall); x.fillText(t, 0, 0); x.restore(); };
    if (small) { put('TINY', -13.4, -5.4, 26.6, 1.12); put('TRUCKS', -13.4, 4.2, 26.8, 1.5); } else { put('TINY', -29, -.6, 33, 1.2); put('TRUCKS', -29, 13.4, 57.5, 1.11); }
    // Parking spots
    x.fillStyle = '#0f0'; const lines = small ? [[-13, 6.8], [-6.4, 6.8], [.2, 6.8], [6.8, 6.8], [13.2, 6.8]].map(([a, b]) => [a, b, .34, 12.6]) : [[6.6, -13.2], [13.8, -13.2], [21, -13.2], [28.2, -13.2]].map(([a, b]) => [a, b, .36, 13.2]); for (const [a, b, w, h] of lines) x.fillRect(a, b, w, h);
    // Somebody has been having fun in the corner
    x.strokeStyle = '#00f'; for (const [a, b, r, s, e] of small ? [[3, 27, 7, 2.6, 5.4]] : [[-2, 25, 8, 2.4, 5.1], [26, 24, 9, 3.3, 5.2]]) for (const d of [0, 4]) { x.globalAlpha = .8; x.lineWidth = .52; x.beginPath(); x.arc(a, b, r + d, s, e); x.stroke(); } x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; return P; };
  const ink = sheet(); let says = marks(); const w = world(canvas, {paint: floor(), area, ink: write(ink, says), map: small ? 1536 : 2048}); if (!w) return null;
  const G = garage(w), still = mesh(); const pole = small ? null : [[-35.5, 10.4, -12.5], [37, 8.4, -6.4]]; pole?.forEach(([x, y, z]) => still.bar([[x, 0, z], [x, y + .2, z]], .16, STEEL, PAINT, 10)); const FAN = small ? [8.8, 0, -15.8] : [30.6, 0, -2.6]; still.at(FAN, 0, () => { still.box(0, .55, 0, 2.6, 1.1, 2.4, GRAY, RUBBER, .12); still.lathe([[1.0, 1.1, STEEL, MATTE], [.92, 1.32, STEEL, MATTE], [.86, 1.32, STEEL, MATTE]], [0, 0, 0], 'y', 20); }); const things0 = [{shape: w.model(still), at: move(0, 0, 0), low: 0}];
  const man = tubeMan(small ? 8.6 : 11), manM = w.model(man, true), flags = pole ? pennants([[...pole, 1.9]], 1.95) : null, flagM = flags && w.model(flags, true);
  // Where everybody parks: x, z, which way the nose points
  const HOME = small ? [[-9.6, 13.2, PI / 2 - .03], [-3.1, 13, PI / 2 + .04], [3.4, 13.3, PI / 2 - .02], [9.9, 13, PI / 2 + .03], [2, 24.4, PI + .16]] : [[10.2, -6.4, PI / 2 + .03], [17.4, -6.7, PI / 2 - .05], [24.6, -6.3, PI / 2 + .02], [-14.5, -16.4, .34], [7.5, 25.4, -.1], [24.5, 24.6, PI - .3]];
  const cars = HOME.map(([x, z, a], i) => ({i, x, z, a: -a + PI * 2, y: calm ? 0 : 26 + i * 9, vx: 0, vz: 0, vy: 0, va: 0, dip: 0, vd: 0, nod: 0, vn: 0, lean: 0, vl: 0, roll: 0, steer: 0, hang: 0, tip: 0, vt: 0, list: 0, vs: 0, air: !calm, held: false}));
  let cam = null, W = 1, H = 1, edge = null, held = null, picked = -1, t = 0, air = 1, gust = 6, shake = 0, lean = 0;
  const frame = () => { W = canvas.clientWidth; H = canvas.clientHeight; const asp = W / H, fov = .36, wide = small ? 29.5 : 69, far = max(wide / (2 * Math.tan(fov / 2) * asp), small ? 60 : 70), s = shake * .22; cam = w.see({at: [s * sin(t * 71), 0, (small ? 2.2 : 3.3) + s * cos(t * 83)], yaw: small ? -.06 : -.12, pitch: small ? .98 : .9, far, fov}); const a = w.onto(.03, .06), b = w.onto(.97, .06), c = w.onto(.05, .95), d = w.onto(.95, .95); edge = {far: a[2] + 3, near: c[2] - 2.4, L: [a, c], R: [b, d]}; };
  // The lot ends where the picture does, and the picture is wider at the back
  const walls = c => { const at = ([p, q]) => p[0] + (q[0] - p[0]) * clamp((c.z - p[2]) / (q[2] - p[2])); return [['x', 'vx', at(edge.L) + 3, at(edge.R) - 3], ['z', 'vz', edge.far, edge.near]]; };
  // Which truck is under this spot?
  const hit = (x, y) => { const {o, d} = w.ray(x, y); let best = null, near = 1e9; for (const c of cars) { const k = cos(c.a), s = sin(c.a), lo = [o[0] - c.x, o[1] - c.y, o[2] - c.z], O = [lo[0] * k - lo[2] * s, lo[1], lo[0] * s + lo[2] * k], D = [d[0] * k - d[2] * s, d[1], d[0] * s + d[2] * k]; let a = 0, b = 1e9; for (const [i, l, h] of [[0, -5.6, 5.8], [1, .1, 5.9], [2, -2.7, 2.7]]) { const p = (l - O[i]) / D[i], q = (h - O[i]) / D[i]; a = max(a, min(p, q)); b = min(b, max(p, q)); } if (a < b && a < near) { near = a; best = c; } } return best; };
  const thump = (c, v) => { c.vd += v * .5; c.vn += (random() - .5) * v * .05; c.vl += (random() - .5) * v * .07; shake = min(1, shake + v * .012); };
  const step = dt => {
    let busy = held ? 1 : 0; t += dt; shake *= Math.exp(-dt * 7);
    for (const c of cars) {
      const k = cos(c.a), s = -sin(c.a); if (c.held) { const ax = (c.tx - c.x) * 95 - c.vx * 15, az = (c.tz - c.z) * 95 - c.vz * 15; c.vx += ax * dt; c.vz += az * dt; c.vy += ((3.1 - c.y) * 90 - c.vy * 15) * dt; const f = ax * k + az * s, l = -ax * s + az * k; c.vt += ((clamp(-f * .0042, -.5, .5) - c.tip) * 70 - c.vt * 7) * dt; c.vs += ((clamp(l * .0042, -.5, .5) - c.list) * 70 - c.vs * 7) * dt; c.va += (l * .010 - c.va * 3) * dt; c.hang += (.24 - c.hang) * min(1, dt * 14); c.air = true; }
      else if (c.y > 0 || c.vy > 0) { c.vy -= 58 * dt; c.air = true; c.vt += (-c.tip * 40 - c.vt * 6) * dt; c.vs += (-c.list * 40 - c.vs * 6) * dt; c.hang += (.24 - c.hang) * min(1, dt * 9); }
      c.y += c.vy * dt; c.tip += c.vt * dt; c.list += c.vs * dt; if (c.y <= 0 && !c.held) { if (c.air && c.vy < -1.5) { thump(c, -c.vy); c.vy = c.vy < -13 ? -c.vy * .2 : 0; } else c.vy = 0; c.y = 0; if (!c.vy) { c.air = false; c.tip *= .5; c.list *= .5; c.vt = c.vs = 0; } }
      if (!c.air) { let f = c.vx * k + c.vz * s, l = -c.vx * s + c.vz * k; f *= Math.exp(-dt * (abs(f) < 1 ? 3 : .85)); l *= Math.exp(-dt * 8); c.vx = f * k - l * s; c.vz = f * s + l * k; c.va *= Math.exp(-dt * 5); c.va += l * .02 * dt; c.roll += f / .9 * dt; c.steer += (clamp(c.va * -.5, -.5, .5) - c.steer) * min(1, dt * 6); c.hang *= Math.exp(-dt * 14); }
      c.x += c.vx * dt; c.z += c.vz * dt; c.a += c.va * dt; c.vd += (-190 * c.dip - 10 * c.vd) * dt; c.dip = clamp(c.dip + c.vd * dt, -.2, .36); c.vn += (-150 * c.nod - 9 * c.vn) * dt; c.nod = clamp(c.nod + c.vn * dt, -.07, .07); c.vl += (-150 * c.lean - 9 * c.vl) * dt; c.lean = clamp(c.lean + c.vl * dt, -.09, .09);
      if (!c.held) for (const [q, v, lo, hi] of walls(c)) { if (c[q] < lo) { c[q] += (lo - c[q]) * min(1, dt * 12); if (c[v] < 0) c[v] *= -.45; } if (c[q] > hi) { c[q] += (hi - c[q]) * min(1, dt * 12); if (c[v] > 0) c[v] *= -.45; } }
      if (c.air || hypot(c.vx, c.vz) > .04 || abs(c.va) > .01 || abs(c.vd) > .02 || abs(c.dip) > .002 || abs(c.nod) > .0006) busy = 1;
    }
    // Bumps: each truck is three circles in a row
    for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) { const a = cars[i], b = cars[j]; if (abs(a.y - b.y) > 4.5 || (a.held && a.y > 2) || (b.held && b.y > 2)) continue; if (hypot(a.x - b.x, a.z - b.z) > 12) continue; for (const p of [-3.3, 0, 3.3]) for (const q of [-3.3, 0, 3.3]) { const ax = a.x + cos(a.a) * p, az = a.z - sin(a.a) * p, bx = b.x + cos(b.a) * q, bz = b.z - sin(b.a) * q, dx = bx - ax, dz = bz - az, d = hypot(dx, dz) || .01, o = 4.7 - d; if (o <= 0) continue; const nx = dx / d, nz = dz / d, m = o * .5 * min(1, dt * 22), rel = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz, u = max(0, rel) * .7 + o * 2.2 * dt * 10; a.x -= nx * m; a.z -= nz * m; b.x += nx * m; b.z += nz * m; a.vx -= nx * u * .5; a.vz -= nz * u * .5; b.vx += nx * u * .5; b.vz += nz * u * .5; const turn = (c, r, x, z) => { c.va += (sin(c.a) * r * x + cos(c.a) * r * z) * -.012 * u; }; turn(a, p, -nx, -nz); turn(b, q, nx, nz); if (rel > 5) { a.vl += rel * .05; b.vl -= rel * .05; } } }
    gust -= dt; if (gust < 0) { air = max(0, air - dt * 2.6); if (gust < -.75) gust = 5 + random() * 7; } else air = min(1, air + dt * 1.7); return busy || shake > .02;
  };
  const paint = () => {
    frame(); const things = [...things0]; cars.forEach((c, i) => things.push(...G.parts(c, {cell: cell(i), back: BACK, tint: i === picked ? [1.06, 1.06, .72] : i % 3 === 1 ? [.95, .97, 1] : [1, 1, 1]}))); manM.set(man.update(t, calm ? 1 : air, lean - (small ? 0 : .34))); things.push({shape: manM, at: all(move(FAN[0], 1.2, FAN[2]), turnY(small ? -.2 : -.35)), low: 0}); if (flags) { flagM.set(flags.update(t)); things.push({shape: flagM, at: move(0, 0, 0), low: 0}); } w.draw(things, [...cars.map(c => ({x: c.x, z: c.z, a: -c.a, lift: c.y})), {x: FAN[0], z: FAN[2], a: 0, body: [1.3, 1.2], lift: 0}], small ? 26 : 40);
  };
  const start = play(canvas, w, dt => { const n = Math.ceil(dt / .009); let b = 0; for (let i = 0; i < n; i++) b = step(dt / n); paint(); return b || !calm; });

  /* ---- Hands ---- */
  const at = e => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
  canvas.addEventListener('touchstart', e => { const p = at(e.touches[0]); if (cam && hit(...p)) e.preventDefault(); }, {passive: false});
  canvas.addEventListener('pointerdown', e => { if (e.button || !cam) return; const p = at(e), c = hit(...p); if (!c) return; const g = w.onto(...p, 3.1); held = {c, dx: c.x - g[0], dz: c.z - g[2], from: p, far: 0, t: performance.now()}; c.tx = c.x; c.tz = c.z; canvas.setPointerCapture(e.pointerId); canvas.classList.add('held'); start(); });
  canvas.addEventListener('pointermove', e => { const p = at(e); lean = clamp((p[0] - .5) * -.9, -.45, .45); if (!held) { if (e.pointerType === 'mouse' && cam) canvas.classList.toggle('near', !!hit(...p)); return; } held.far = max(held.far, hypot((p[0] - held.from[0]) * W, (p[1] - held.from[1]) * H)); if (held.far < 6) return; held.c.held = true; const g = w.onto(...p, 3.1); held.c.tx = g[0] + held.dx; held.c.tz = g[2] + held.dz; start(); });
  const drop = e => { if (!held) return; const {c, far} = held; if (c.held) { c.held = false; const v = hypot(c.vx, c.vz), k = min(1, 46 / (v || 1)); c.vx *= k; c.vz *= k; told('dropped'); } else if (e.type === 'pointerup' && far < 6) { api.pick(c.i); chosen(c.i); hop(c, 9); } held = null; canvas.classList.remove('held'); start(); };
  ['pointerup', 'pointercancel'].forEach(n => canvas.addEventListener(n, drop)); const hop = (c, v) => { if (!c.held && c.y < .2) { c.vy = v; c.y = .01; c.air = true; start(); } };
  new ResizeObserver(() => { frame(); start(); }).observe(canvas); frame();
  const api = {cars, world: w, pick: i => { picked = i; start(); }, get picked() { return picked; }, say: (i, text) => { says[i] = text; keep(says); w.ink(write(ink, says)); start(); }, get says() { return [...says]; }, reset: () => { says = [...SAYS]; keep(says); w.ink(write(ink, says)); start(); },
    // Everybody jumps, and lands somewhere new
    shake: () => { cars.forEach((c, i) => { if (c.held) return; setTimeout(() => { hop(c, 17 + random() * 8); c.vx += (random() - .5) * 20; c.vz += (random() - .5) * 14; c.va += (random() - .5) * 5; }, calm ? 0 : i * 60); }); }, home: () => { cars.forEach((c, i) => { [c.x, c.z] = HOME[i]; c.a = -HOME[i][2] + PI * 2; c.vx = c.vz = c.va = 0; hop(c, 7); }); }, where: i => { const [x, y] = w.spot([cars[i].x, cars[i].y + 2.4, cars[i].z]), b = canvas.getBoundingClientRect(); return [b.left + x * b.width, b.top + y * b.height]; }, redraw: () => { w.paint(floor()); w.ink(write(ink, says)); start(); }, hand: () => held};
  start(); return api;
};
