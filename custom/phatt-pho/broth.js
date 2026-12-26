// A giant bowl of pho seen from above. The broth is a small fluid simulation, and everything in it goes where the broth goes:
// the herbs, the sauce, and the letters of the name, which are fat noodles.
import {NOISE, PIECE_V, buffer, context, cube, dice, indexes, program, quat, rgb} from '../gl.js';
import {circles, trace, wide} from './letters.js';

// The broth's movement, worked out on a grid of square cells. Speeds are in bowl heights per second.
const fluid = (NX, NY) => {
  const N = NX * NY; let u = new Float32Array(N), v = new Float32Array(N), a = new Float32Array(N), b = new Float32Array(N); const p = new Float32Array(N), d = new Float32Array(N), w = new Float32Array(N), wall = new Uint8Array(N), id = (x, y) => y * NX + x;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) wall[id(i, j)] = Math.hypot((i + .5) / NX * 2 - 1, (j + .5) / NY * 2 - 1) > .985 || !i || !j || i === NX - 1 || j === NY - 1 ? 1 : 0;
  const at = (f, x, y) => { x = Math.max(0, Math.min(NX - 1.001, x)); y = Math.max(0, Math.min(NY - 1.001, y)); const i = x | 0, j = y | 0, s = x - i, t = y - j, k = id(i, j); return (f[k] * (1 - s) + f[k + 1] * s) * (1 - t) + (f[k + NX] * (1 - s) + f[k + NX + 1] * s) * t; }, each = f => { for (let j = 1; j < NY - 1; j++) for (let i = 1, q = id(1, j); i < NX - 1; i++, q++) if (!wall[q]) f(q, i, j); };
  return {
    N, NX, NY, get u() { return u; }, get v() { return v; }, flow: (x, y) => [at(u, x * NX - .5, y * NY - .5), at(v, x * NX - .5, y * NY - .5)],
    // Drags the broth along at a given speed
    drag(x, y, vx, vy, r, k) { const cx = x * NX, cy = y * NY, q = r * NY; for (let j = Math.max(1, cy - q * 2 | 0); j <= Math.min(NY - 2, cy + q * 2); j++) for (let i = Math.max(1, cx - q * 2 | 0); i <= Math.min(NX - 2, cx + q * 2); i++) { const g = Math.exp(-((i + .5 - cx) ** 2 + (j + .5 - cy) ** 2) / (q * q)) * k, n = id(i, j); u[n] += (vx - u[n]) * g; v[n] += (vy - v[n]) * g; } },
    step(dt) {
      const k = Math.exp(-dt * .42), m = dt * NY; each((q, i, j) => { const x = i - u[q] * m, y = j - v[q] * m; a[q] = at(u, x, y) * k; b[q] = at(v, x, y) * k; }); [u, a] = [a, u]; [v, b] = [b, v];
      // Keep the little curls alive
      each(q => { w[q] = v[q + 1] - v[q - 1] - u[q + NX] + u[q - NX]; }); each(q => { const gx = Math.abs(w[q + 1]) - Math.abs(w[q - 1]), gy = Math.abs(w[q + NX]) - Math.abs(w[q - NX]), l = Math.hypot(gx, gy) + 1e-4; u[q] += gy / l * w[q] * dt * 1.5; v[q] -= gx / l * w[q] * dt * 1.5; });
      for (let q = 0; q < N; q++) if (wall[q]) u[q] = v[q] = 0; each(q => { d[q] = -.5 * (u[q + 1] - u[q - 1] + v[q + NX] - v[q - NX]); p[q] *= .8; });
      for (let n = 0; n < 12; n++) each(q => { p[q] = (d[q] + p[q - 1] + p[q + 1] + p[q - NX] + p[q + NX]) * .25; }); each(q => { u[q] -= .5 * (p[q + 1] - p[q - 1]); v[q] -= .5 * (p[q + NX] - p[q - NX]); });
    }
  };
};

const QUAD = '#version 300 es\nin vec2 aP; out vec2 vU; void main() { vU = aP * .5 + .5; gl_Position = vec4(aP, 0., 1.); }';
// Remembers how far each bit of the surface has drifted, and carries the sauces: x and y are the drift, z hoisin, w sriracha
const DRIFT = `#version 300 es
precision highp float; in vec2 vU; out vec4 frag; uniform sampler2D uOld, uVel; uniform float uDt, uAsp; uniform vec4 uDrop;
void main() { vec2 v = texture(uVel, vU).xy; vec4 o = texture(uOld, vU - v * uDt / vec2(uAsp, 1.)); o.xy = (o.xy + v * uDt) * (1. - uDt * .1); o.zw *= 1. - uDt * .012; if (uDrop.w > .5) { float d = length((vU - uDrop.xy) * vec2(uAsp, 1.)), s = smoothstep(uDrop.z, uDrop.z * .55, d); if (uDrop.w < 1.5) o.z = max(o.z, s); else o.w = max(o.w, s); } frag = o; }`;
const SURFACE = `#version 300 es
precision highp float; precision highp int; in vec2 vU; out vec4 frag; uniform sampler2D uOff, uVel; uniform vec2 uRes; uniform float uTime; uniform vec4 uRip[4];
${NOISE}
float strand(vec2 p, float s) { float y = p.y + .09 * sin(p.x * 7. + s * 3.) + .05 * sin(p.x * 17. + s * 9.), k = 15., id = floor(y * k + hash(vec2(s, 1.))); float w = abs(fract(y * k + hash(vec2(s, 1.))) - .5 + .28 * sin(p.x * 9. + id * 2.7)); return smoothstep(.17, .05, w) * step(.34, hash(vec2(id, s))); }
void main() {
  float asp = uRes.x / uRes.y; vec4 o = texture(uOff, vU); vec2 s = vU * vec2(asp, 1.), q = s - o.xy * .9; vec2 v = texture(uVel, vU).xy; float t = uTime * .02;
  vec2 w = q * 1.7 + .5 * vec2(noise(q * 2.2 + t), noise(q * 2.2 + 9. - t)); float deep = fbm(w * 1.5 + 2.), rim = length((vU - .5) / vec2(.5)); vec3 c = mix(vec3(.3, .095, .012), vec3(.6, .245, .045), smoothstep(.22, .78, deep)); c = mix(c, vec3(.74, .36, .085), smoothstep(.75, 1.05, rim) * .5);
  // Noodles down below
  float n1 = strand(q * mat2(.8, .6, -.6, .8) * 1.15 + .1 * o.xy, 1.), n2 = strand(q * mat2(.5, -.87, .87, .5) * 1.05, 4.), hide = smoothstep(.36, .64, fbm(q * 1.3 + 11.)); c = mix(c, vec3(.93, .72, .42), max(n1, n2 * .8) * hide * .5); c *= 1. - .16 * smoothstep(.0, .6, max(n1, n2)) * (1. - hide);
  // Gold fat on top: big slow rings and lots of tiny beads
  float bead = 0., ring = 0.; vec2 tilt = vec2(0.); for (int i = 0; i < 4; i++) { float f = 3.6 * pow(1.85, float(i)); vec2 g = q * f + float(i) * 5.3 + vec2(t * 1.5, -t), id = floor(g), r = fract(g) - .5; float h = hash(id + float(i) * 3.); vec2 e = (vec2(hash(id + 4.), hash(id + 8.)) - .5) * .52; float R = .1 + .3 * hash(id + 2.) * h, d = length(r - e); R = min(R, .47 - max(abs(e.x), abs(e.y))); float on = step(.42, h); bead += smoothstep(R, R - .035, d) * on; ring += smoothstep(.035, .0, abs(d - R)) * on; tilt += (r - e) * smoothstep(R, R * .55, d) * on * 1.6; }
  c = mix(c, vec3(.95, .56, .13), min(bead, 1.) * .5); c += vec3(1., .72, .3) * min(ring, 1.) * .23;
  // Sauces sit on top, thick and shiny
  float ho = smoothstep(.1, .5, o.z), sr = smoothstep(.1, .5, o.w); c = mix(c, vec3(.045, .008, .004), ho * .95); c = mix(c, vec3(.72, .025, .006), sr * .95); vec2 thick = (vec2(dFdx(o.z), dFdy(o.z)) * (1. - sr) + vec2(dFdx(o.w), dFdy(o.w))) * uRes.y * .03; tilt *= 1. - max(ho, sr); tilt -= clamp(thick, -1.2, 1.2);
  for (int i = 0; i < 4; i++) { vec2 d = s - uRip[i].xy * vec2(asp, 1.); float l = length(d), a = uRip[i].z; tilt += d / (l + .001) * sin((l - a * .55) * 70.) * exp(-pow((l - a * .5) * 9., 2.)) * uRip[i].w * exp(-a * 2.2) * 1.4; }
  float e = .012; float h0 = fbm(q * 3. + t * 3.), hx = fbm((q + vec2(e, 0.)) * 3. + t * 3.), hy = fbm((q + vec2(0., e)) * 3. + t * 3.); vec3 nrm = normalize(vec3(-(hx - h0) / e * .045 - v.x * .22 + tilt.x * .55, -(hy - h0) / e * .045 - v.y * .22 + tilt.y * .55, 1.)); vec3 r = reflect(vec3(0., 0., -1.), nrm);
  float win = smoothstep(.05, .13, r.y) * smoothstep(.36, .25, r.y) * smoothstep(.42, .28, abs(r.x + .1)) * smoothstep(.012, .03, abs(r.x + .1)), sp = pow(max(dot(nrm, normalize(vec3(-.35, .5, 1.))), 0.), 160.); c += vec3(1., .93, .8) * (win * .09 + sp * .32); c += vec3(1., .85, .6) * min(length(v) * .16, .1);
  c *= mix(1.06, .74, smoothstep(.55, 1.02, rim)); frag = vec4(pow(c / (1. + max(c.r, max(c.g, c.b)) * .08), vec3(1. / 2.2)), 1.);
}`;
// The letters: puffy, glossy rice noodle. How puffy comes from how full each spot's surroundings are.
const LETTER_V = '#version 300 es\nin vec2 aP; out vec2 vU; uniform vec2 uAt, uRot; uniform float uAsp, uHalf; void main() { vU = aP * .5 + .5; vec2 q = aP * uHalf; q = vec2(q.x * uRot.x - q.y * uRot.y, q.x * uRot.y + q.y * uRot.x); gl_Position = vec4(uAt + q / vec2(uAsp, 1.), 0., 1.); }';
const LETTER_F = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DArray; in vec2 vU; out vec4 frag; uniform sampler2DArray uGlyph; uniform float uLayer, uPass; uniform vec2 uRot;
float A(vec2 p, float l) { return textureLod(uGlyph, vec3(p, uLayer), l).r; }
void main() {
  if (uPass < .5) { float s = 0.; for (int i = 0; i < 10; i++) { float t = float(i) * .628; s += A(vU + vec2(cos(t), sin(t)) * .026, 3.) + A(vU + vec2(cos(t + .3), sin(t + .3)) * .012, 2.); } frag = vec4(.1, .022, .0, smoothstep(.0, 1., s / 20.) * .62); return; }
  float a = A(vU, 0.), w = fwidth(a) * .7 + .02, on = smoothstep(.5 - w, .5 + w, a); if (on < .004) discard; vec2 g = vec2(0.); float full = 0.;
  for (int k = 0; k < 4; k++) { float r = k == 0 ? .012 : k == 1 ? .03 : k == 2 ? .055 : .09, m = k == 0 ? .5 : k == 1 ? .95 : k == 2 ? 1.15 : 1.25, l = k == 0 ? 1. : k == 1 ? 1.7 : k == 2 ? 2.2 : 2.6; for (int i = 0; i < 12; i++) { float t = float(i) * .5236 + float(k) * .26; vec2 d = vec2(cos(t), sin(t)); float s = A(vU + d * r, l); g += d * s * m / 12.; full += s / 48.; } }
  vec2 e = -g * 1.55; e = vec2(e.x * uRot.x - e.y * uRot.y, e.x * uRot.y + e.y * uRot.x); vec3 n = normalize(vec3(e, 1.)), v = vec3(0., 0., 1.), L = normalize(vec3(-.5, .72, .75)); float d = max(dot(n, L), 0.), rim = 1. - n.z, wrap = dot(n, L) * .5 + .5;
  vec3 c = mix(vec3(.97, .77, .44), vec3(1., .935, .77), smoothstep(.45, .95, full)); c *= d * .72 + wrap * .3 + .12; c += vec3(.62, .25, .04) * pow(rim, 1.6) * .75 * (1. - d); float sp = pow(max(dot(n, normalize(L + v)), 0.), 90.), wide = pow(max(dot(n, normalize(L + v)), 0.), 14.); c += vec3(1., .98, .94) * (sp * .75 + wide * .13);
  vec3 r = reflect(-v, n); c += vec3(1., .97, .9) * smoothstep(.55, .62, r.y) * smoothstep(.86, .78, r.y) * smoothstep(.5, .4, abs(r.x + .15)) * .16; frag = vec4(pow(c / (1. + max(c.r, max(c.g, c.b)) * .07), vec3(1. / 2.2)), on);
}`;
const FLOAT_F = `#version 300 es
precision highp float; precision highp int; in vec3 vW, vN, vC, vL, vT; in vec2 vK; out vec4 frag; uniform float uShade;
${NOISE}
void main() {
  if (uShade > .5) { frag = vec4(0., 0., 0., .3); return; }
  vec3 v = vec3(0., 0., 1.), n = normalize(vN); if (n.z < 0.) n = -n; vec3 L = normalize(vec3(-.45, .6, .8)); float g = fbm(vL.xz * 2.6 + vK.y * 31.) + .3 * noise(vL.zx * 9. + vK.y * 13.); vec3 c = vC * mix(.7, 1.3, g * .8); float d = max(dot(n, L), 0.), w = dot(n, L) * .5 + .5, sp = pow(max(dot(n, normalize(L + v)), 0.), mix(16., 80., vK.x));
  vec3 col = c * (d * .86 + w * .3 + .2) + vec3(1., .96, .88) * sp * vK.x * .6 + vec3(.5, .22, .05) * pow(1. - n.z, 2.) * .35; frag = vec4(pow(col / (1. + max(col.r, max(col.g, col.b)) * .1), vec3(1. / 2.2)), 1.); }`;

const disc = (c, r, h, y, more = {}) => ({c, s: [r, h, r], off: [0, y, 0], fixed: 1, r: .93, bump: .03, shine: .6, ...more}), wedge = (c, a, r, s, y) => ({c, s, off: [Math.cos(a) * r, y, Math.sin(a) * r], fixed: 1, r: .8, bump: .06, shine: .6, spin: -a});
const GARNISH = {
  lime: [disc(['#5da832'], .3, .035, 0), disc(['#f3fbd4'], .272, .037, .006), ...Array.from({length: 8}, (_, i) => wedge(['#b4dd45', '#c3e65c'], i / 8 * 6.283, .148, [.116, .036, .06], .022))],
  jalapeno: [disc(['#2f7d26', '#3a8f2e'], .22, .034, 0, {shine: .9}), disc(['#a9d66b'], .175, .037, .006), ...[0, 2.1, 4.2].map(a => wedge(['#dff2b0'], a, .08, [.062, .036, .05], .012)), ...[.6, 1.5, 2.7, 3.6, 4.8, 5.7].map(a => wedge(['#fdf6d8'], a, .1, [.022, .036, .015], .02))],
  basil: [{c: ['#2c7a35', '#3f9c48', '#1f622b'], s: [.36, .014, .2], fixed: 1, r: 1, bend: .35, bump: .09, taper: .4, shine: .6}, {c: ['#a9d98a'], s: [.32, .012, .009], off: [0, .022, 0], fixed: 1, r: .8, bend: .3, bump: 0, shine: .3}], sprout: [{c: ['#fdfaf0', '#f4edd2'], s: [.33, .026, .026], fixed: 1, r: .9, bend: .9, bump: .02, shine: .6}, {c: ['#f3dc7c'], s: [.055, .036, .042], off: [.33, .02, .1], fixed: 1, r: 1, bump: .05, shine: .5}],
  onion: [{c: ['#fbeef6', '#e7c4dd'], s: [.3, .022, .026], fixed: 1, r: .7, bend: 2.3, bump: .02, shine: .7}], scallion: [disc(['#63b34c', '#8ccc68'], .075, .026, 0), disc(['#e6f5cf'], .042, .029, .004)], chili: [disc(['#dc261c', '#ef3f28'], .1, .026, 0, {shine: .9}), disc(['#ffd9b0'], .052, .029, .004)], cilantro: [0, 2.1, 4.2].map(a => ({c: ['#2f7d2b', '#469b38', '#5cb14a'], s: [.12, .012, .1], off: [Math.cos(a) * .1, .004 * a, Math.sin(a) * .1], fixed: 1, r: .9, bump: .4, shine: .25, bend: .3})),
  beef: [{c: ['#9a5b48', '#b0705b', '#844838'], s: [.42, .03, .27], fixed: 1, r: .8, bend: .3, bump: .12, shine: .5}], ball: [{c: ['#a2735d', '#b5866f'], s: [.21, .2, .21], fixed: 1, r: 1, bump: .05, shine: .55}]
}, SIZE = {lime: .3, jalapeno: .22, basil: .3, sprout: .2, onion: .2, scallion: .08, chili: .1, cilantro: .16, beef: .36, ball: .22};
export const LOADED = [['lime', 3], ['jalapeno', 6], ['basil', 7], ['sprout', 13], ['onion', 9], ['scallion', 24], ['chili', 9], ['cilantro', 9], ['beef', 4], ['ball', 4]], PLAIN = [['beef', 7], ['onion', 9], ['scallion', 20]];

const CELL = 512, SPAN = 1.25, MIDDLE = .27, MOST = 700, FAST = 2.4;
export function makeBroth(canvas, {seed = 3, list = LOADED, size = 1} = {}) {
  const gl = context(canvas); if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;
  let W = 1, H = 1, sim = null, speeds = null, vel = null; const d = dice(seed), A = program(gl, QUAD, DRIFT), B = program(gl, QUAD, SURFACE), G = program(gl, LETTER_V, LETTER_F), P = program(gl, PIECE_V, FLOAT_F), quad = (p, pts) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); buffer(gl, p, new Float32Array(pts), [['aP', 2]]); gl.bindVertexArray(null); return v; }, qa = quad(A.p, [-1, -1, 3, -1, -1, 3]), qb = quad(B.p, [-1, -1, 3, -1, -1, 3]), qg = quad(G.p, [-1, -1, 1, -1, -1, 1, 1, 1]);
  const soft = (kind, min = gl.LINEAR) => { for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, min], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(kind, k, x); };
  const ping = [0, 1].map(() => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 480, 320, 0, gl.RGBA, gl.HALF_FLOAT, null); soft(gl.TEXTURE_2D); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return {t, f}; }), wash = () => { ping.forEach(q => { gl.bindFramebuffer(gl.FRAMEBUFFER, q.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }; wash();
  // Everything that floats
  let items = []; const born = (k, x, y, up = 0) => { const it = {k, x, y, up, vx: 0, vy: 0, vu: 0, a: d() * 6.283, w: 0, R: SIZE[k], z: d(), s: (.85 + d() * .35) * size, c: d(), tip: [d() - .5, d() - .5], parts: GARNISH[k].map(f => ({f, col: rgb(f.c[d() * f.c.length | 0]), sd: d()}))}; items.push(it); items.sort((p, q) => p.R - q.R); return it; }, spot = (most = .46) => { const a = d() * 6.283, q = Math.sqrt(d()) * most; return [.5 + Math.cos(a) * q, .5 + Math.sin(a) * q]; }, fill = l => { items = []; l.forEach(([k, n]) => { for (let i = 0; i < n; i++) born(k, ...spot()); }); }; fill(list);
  const data = new Float32Array(MOST * 20), va = gl.createVertexArray(); gl.bindVertexArray(va); const [cv, ci] = cube(6); buffer(gl, P.p, cv, [['aP', 3], ['aN', 3]]); const ib = buffer(gl, P.p, data, [['iP', 4], ['iQ', 4], ['iS', 4], ['iC', 4], ['iF', 4]], 1, gl.DYNAMIC_DRAW), cn = indexes(gl, ci); gl.bindVertexArray(null);
  const mulq = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], face = quat(Math.PI / 2, 0, 0), swing = ([x, y, z, w], [a, b, c]) => { const p = y * c - z * b + w * a, q = z * a - x * c + w * b, r = x * b - y * a + w * c; return [a + 2 * (y * r - z * q), b + 2 * (z * p - x * r), c + 2 * (x * q - y * p)]; };
  // The letters
  let letters = [], glyphs = null; const pen = document.createElement('canvas'); pen.width = pen.height = CELL; const ink = pen.getContext('2d');
  const press = (l, i) => { if (Math.abs(l.fat - l.drawn) < .004) return false; l.drawn = l.fat; const em = CELL / SPAN; ink.fillStyle = '#000'; ink.fillRect(0, 0, CELL, CELL); ink.fillStyle = '#fff'; trace(ink, l.ch, l.fat, CELL / 2 - wide(l.ch, l.fat) * em / 2, CELL / 2 + MIDDLE * em, em); ink.fill(); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, CELL, CELL, 1, gl.RGBA, gl.UNSIGNED_BYTE, pen); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); return true; };
  const ripples = Array.from({length: 4}, () => [0, 0, 9, 0]), slow = v => Math.max(-FAST, Math.min(FAST, v)); let rip = 0, pour = [];
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const ripple = (x, y, k = 1) => { ripples[rip++ % 4] = [x, 1 - y, 0, k]; };
  return {
    gl, ripple, get items() { return items; }, get letters() { return letters; }, get pouring() { return pour.length > 0; },
    resize(w, h, q) { W = w; H = h; canvas.width = Math.round(w * q); canvas.height = Math.round(h * q); const asp = w / h, NY = Math.max(24, Math.min(76, Math.round(Math.sqrt(3000 / asp)))), NX = Math.round(NY * asp); if (sim?.NX === NX && sim?.NY === NY) return; sim = fluid(NX, NY); speeds = new Float32Array(sim.N * 4); if (vel) gl.deleteTexture(vel); vel = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, vel); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, NX, NY, 0, gl.RGBA, gl.FLOAT, speeds); soft(gl.TEXTURE_2D); },
    // lines: [word, width in pixels, middle x, middle y]. A letter remembers how fat it was.
    write(lines, fat = 0) { const old = letters; letters = lines.flatMap(([word, width, cx, cy]) => { const em = width / [...word].reduce((n, c) => n + wide(c), 0); let x = cx - width / 2; return [...word].map(ch => { const w = wide(ch) * em, l = {ch, em, hx: x + w / 2, hy: cy}; x += w; return l; }); }).map((l, i) => ({fat: old[i]?.fat ?? fat, want: old[i]?.want ?? fat, vf: 0, a: 0, va: 0, dx: 0, dy: 0, vx: 0, vy: 0, ...l, drawn: -9, i, c: circles(l.ch).map(([x, y, r]) => [(x / 1000 - wide(l.ch) / 2) * l.em, -(y / 1000 - MIDDLE) * l.em, r / 1000 * l.em])})); if (!old.length) { const unit = Math.min(W, H * 1.5) / 9.5, set = []; for (const it of [...items].reverse()) { const R = it.R * unit * .9, big = it.R > .19; let best = null; for (let n = big ? 90 : 5; n--;) { const [x, y] = spot(.45), px = x * W, py = (1 - y) * H; let bad = 0; for (const l of letters) for (const [cx, cy, r] of l.c) bad += Math.max(0, r + R - Math.hypot(px - l.hx - cx, py - l.hy - cy)); if (big) for (const [qx, qy, qr] of set) bad += Math.max(0, qr + R - Math.hypot(px - qx, py - qy)) * 1.5; if (!best || bad < best[0]) best = [bad, x, y, px, py]; } [, it.x, it.y] = best; if (big) set.push([best[3], best[4], R]); } }
      if (!glyphs) { glyphs = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, glyphs); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 6, gl.RGBA8, CELL, CELL, letters.length); soft(gl.TEXTURE_2D_ARRAY, gl.LINEAR_MIPMAP_LINEAR); } },
    // Which letter is under a spot, in pixels
    hit: (x, y) => letters.findIndex(l => l.c.some(([cx, cy, r]) => Math.hypot(x - l.hx - l.dx - cx, y - l.hy - l.dy - cy) < r * 1.08)),
    // Spots are fractions of the bowl from its top left corner. Speeds are in bowl heights per second.
    stir(x, y, vx, vy, r = .1, k = .5) { sim.drag(x, 1 - y, slow(vx), slow(-vy), r, k); }, add(k, x, y) { const [sx, sy] = x === undefined ? spot(.3) : [x, 1 - y]; return items.length < 170 ? born(k, sx, sy, 1 + d() * .3) : null; },
    sauce(k, x, y) { const n = k === 'hoisin' ? 1 : 2, a0 = d() * 6; for (let i = 0; i < 46; i++) pour.push([x + Math.cos(a0 + i * .3) * i * .0042 * H / W, 1 - y + Math.sin(a0 + i * .3) * i * .0042, .016 + .006 * Math.sin(i), n]); }, fresh(l = list) { fill(l); wash(); pour = []; sim.u.fill(0); sim.v.fill(0); },
    step(dt) {
      sim.step(dt); const asp = W / H, unit = Math.min(W, H * 1.5) / 9.5, solid = []; for (const r of ripples) r[2] += dt;
      for (const l of letters) { const x = (l.hx + l.dx) / W, y = 1 - (l.hy + l.dy) / H, e = l.em * .3, [u, v] = sim.flow(x, y), [u1] = sim.flow(x, y + e / H), [u2] = sim.flow(x, y - e / H), [, v1] = sim.flow(x + e / W, y), [, v2] = sim.flow(x - e / W, y), k = Math.min(1, dt * 3); l.vx += (u * H * .8 - l.vx) * k - l.dx * 7 * dt; l.vy += (-v * H * .8 - l.vy) * k - l.dy * 7 * dt; l.dx += l.vx * dt; l.dy += l.vy * dt; const most = l.em * .32, m = Math.hypot(l.dx, l.dy); if (m > most) { l.dx *= most / m; l.dy *= most / m; } l.va += ((v1 - v2 - u1 + u2) * H / e * .16 - l.va) * k - l.a * 9 * dt; l.a = Math.max(-.7, Math.min(.7, l.a + l.va * dt)); l.vf += ((l.want - l.fat) * 60 - l.vf * 7.5) * dt; l.fat = Math.max(.02, Math.min(1.13, l.fat + l.vf * dt)); const c = Math.cos(l.a), s = Math.sin(l.a); for (const [cx, cy, r] of l.c) solid.push([l.hx + l.dx + cx * c + cy * s, l.hy + l.dy - cx * s + cy * c, r * (.35 + .65 * l.fat)]); }
      for (const it of items) {
        if (it.up > 0) { it.vu += dt * 5; it.up -= it.vu * dt; if (it.up <= 0) { it.up = 0; ripple(it.x, 1 - it.y, .5 + it.R); const a = it.c * 6.283; sim.drag(it.x, it.y, Math.cos(a) * .5, Math.sin(a) * .5, .07, .6); } continue; }
        const [u, v] = sim.flow(it.x, it.y), k = Math.min(1, dt * 3.4), [u2] = sim.flow(it.x, it.y + .04), [, v2] = sim.flow(it.x + .04 / asp, it.y); it.vx += (u - it.vx) * k; it.vy += (v - it.vy) * k; it.w += ((v2 - v - u2 + u) * 9 - it.w) * k; const ex = (it.x - .5) / .46, ey = (it.y - .5) / .45, e = Math.hypot(ex, ey), R = it.R * unit * .62 * it.s; if (e > 1) { const f = (e - 1) * dt * 26; it.vx -= ex / e * f; it.vy -= ey / e * f; } const px = it.x * W, py = (1 - it.y) * H; for (const [sx, sy, sr] of solid) { const dx = px - sx, dy = py - sy, m = sr + R; if (dx > m || dx < -m || dy > m || dy < -m) continue; const l = Math.hypot(dx, dy) || 1; if (l < m) { const f = (m - l) / H * dt * 14; it.vx += dx / l * f; it.vy -= dy / l * f; } } it.x += it.vx / asp * dt; it.y += it.vy * dt; it.a += (it.w + Math.sin(it.c * 40) * .03) * dt;
      }
    },
    draw(t, dt) {
      const {u, v, N, NX, NY} = sim, asp = W / H; for (let i = 0; i < N; i++) { speeds[i * 4] = u[i]; speeds[i * 4 + 1] = v[i]; } gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, vel); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NY, gl.RGBA, gl.FLOAT, speeds); gl.activeTexture(gl.TEXTURE0); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
      for (let n = Math.max(1, Math.min(3, pour.length)); n--;) { const q = pour.shift() ?? [0, 0, 0, 0]; gl.useProgram(A.p); gl.bindFramebuffer(gl.FRAMEBUFFER, ping[1].f); gl.viewport(0, 0, 480, 320); gl.bindTexture(gl.TEXTURE_2D, ping[0].t); gl.uniform1i(A.u.uOld, 0); gl.uniform1i(A.u.uVel, 1); gl.uniform1f(A.u.uDt, n ? 0 : dt); gl.uniform1f(A.u.uAsp, asp); gl.uniform4f(A.u.uDrop, ...q); gl.bindVertexArray(qa); gl.drawArrays(gl.TRIANGLES, 0, 3); ping.reverse(); } gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(B.p); gl.bindTexture(gl.TEXTURE_2D, ping[0].t); gl.uniform1i(B.u.uOff, 0); gl.uniform1i(B.u.uVel, 1); gl.uniform2f(B.u.uRes, canvas.width, canvas.height); gl.uniform1f(B.u.uTime, t); gl.uniform4fv(B.u.uRip ?? B.u['uRip[0]'], ripples.flat()); gl.bindVertexArray(qb); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (letters.length) {
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, glyphs); let n = 0; letters.forEach((l, i) => { if (press(l, i)) n++; }); if (n) gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.enable(gl.BLEND); gl.useProgram(G.p); gl.uniform1i(G.u.uGlyph, 0); gl.uniform1f(G.u.uAsp, asp); gl.bindVertexArray(qg);
        for (const pass of [0, 1]) for (const l of letters) { const o = pass ? 0 : l.em * .035, bob = Math.sin(t * 1.3 + l.i * 1.7) * l.em * .008, a = l.a + Math.sin(t * .9 + l.i * 2.1) * .016; gl.uniform1f(G.u.uPass, pass); gl.uniform1f(G.u.uLayer, l.i); gl.uniform2f(G.u.uAt, (l.hx + l.dx + o * .6) / W * 2 - 1, 1 - (l.hy + l.dy + o + bob) / H * 2); gl.uniform1f(G.u.uHalf, l.em * SPAN / H); gl.uniform2f(G.u.uRot, Math.cos(a), Math.sin(a)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      }
      const unit = Math.min(W, H * 1.5) / 9.5, X = 2 * unit / W, Y = 2 * unit / H; let n = 0; for (const it of items) { const bob = Math.sin(t * 1.2 + it.c * 20), tip = quat(it.tip[0] * .3 + bob * .06 + it.up * 2, 0, it.tip[1] * .3 + it.up), s = it.s * (1 + it.up * .9), base = mulq(face, tip), flat = mulq(base, quat(0, it.a, 0)); for (const {f, col, sd} of it.parts) { if (n >= MOST) break; const off = f.off ? swing(flat, f.off) : [0, 0, 0]; data.set([(it.x - .5) * W / unit + off[0] * s, (it.y - .5) * H / unit + it.up * 1.4 + off[1] * s, it.z * .6 + off[2] * s + it.up * 2, 0, ...mulq(base, quat(0, it.a + (f.spin ?? 0), 0)), f.s[0] * s, f.s[1] * s, f.s[2] * s, f.taper ?? 0, ...col, sd, f.r ?? .5, f.bend ?? 0, f.bump ?? .1, f.shine ?? .4], n++ * 20); } }
      if (!n) return; gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, n * 20)); gl.useProgram(P.p); gl.uniform1f(P.u.uIn, 99); gl.uniform1f(P.u.uOut, 0); gl.uniform1f(P.u.uFall, .1); gl.uniformMatrix4fv(P.u.uM, false, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); const vp = (dx, dy) => [X, 0, 0, 0, 0, Y, 0, 0, 0, 0, -.2, 0, dx, dy, 0, 1];
      // A soft shadow on the broth, then the thing itself
      gl.enable(gl.BLEND); gl.uniform1f(P.u.uShade, 1); gl.uniformMatrix4fv(P.u.uVP, false, vp(.05 * X, -.07 * Y)); gl.drawElementsInstanced(gl.TRIANGLES, cn, gl.UNSIGNED_SHORT, 0, n); gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.uniform1f(P.u.uShade, 0); gl.uniformMatrix4fv(P.u.uVP, false, vp(0, 0)); gl.drawElementsInstanced(gl.TRIANGLES, cn, gl.UNSIGNED_SHORT, 0, n); gl.disable(gl.DEPTH_TEST);
    }
  };
}
