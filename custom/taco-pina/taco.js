// A taco you can build. The tortilla is one folded disc, and the fillings are a few hundred separate pieces that drop in.
import {EYE, NOISE, PIECE_V, buffer, context, cube, dice, indexes, lens, pose, program, quat, rgb} from '../gl.js';

const R = 1.55, C = .36, A = 1.3, LOW = C * (1 - Math.cos(A)), SIDE = C * Math.sin(A);
// Inside the fold: how wide it is at a height, and how high the tortilla reaches at a point along it
const wide = y => y < LOW ? Math.sqrt(Math.max(0, C * C - (C - y) ** 2)) : SIDE + (y - LOW) / Math.tan(A), rim = x => { const s = Math.sqrt(Math.max(0, R * R - x * x)); return s < C * A ? C * (1 - Math.cos(s / C)) : LOW + (s - C * A) * Math.sin(A); };

const SHELL_V = `#version 300 es
precision highp float; precision highp int; in vec2 aP; uniform mat4 uVP, uM; out vec3 vW, vN; out vec2 vF; out float vR;
${NOISE}
const float R = ${R}, C = ${C}, A = ${A};
vec3 fold(vec2 q) { float s = abs(q.y), g = sign(q.y), lat, up, r = length(q) / R, a = atan(q.y, q.x); if (s < C * A) { lat = C * sin(s / C); up = C * (1. - cos(s / C)); } else { lat = C * sin(A) + (s - C * A) * cos(A); up = C * (1. - cos(A)) + (s - C * A) * sin(A); }
  float w = r * r * r; lat += w * (.05 * sin(a * 7. + 1.) + .035 * sin(a * 13. + g * 2.) + .05 * (noise(q * 3.1 + 5.) - .5)); up += w * .03 * sin(a * 9.); return vec3(q.x * (1. + .015 * sin(a * 11.) * w), up, lat * g); }
void main() { vec2 q = aP; vec3 p = fold(q), n = cross(fold(q + vec2(.01, 0.)) - p, fold(q + vec2(0., .01)) - p); vN = normalize(mat3(uM) * n); vec4 W = uM * vec4(p, 1.); vW = W.xyz; vF = q; vR = length(q) / R; gl_Position = uVP * W; }`;
const LIGHT = `
const vec3 KEY = normalize(vec3(-.55, .85, .7)); vec3 done(vec3 c) { c = c / (1. + max(c.r, max(c.g, c.b)) * .12); return pow(max(c, 0.), vec3(1. / 2.2)); }`;
const SHELL_F = `#version 300 es
precision highp float; precision highp int; in vec3 vW, vN; in vec2 vF; in float vR; out vec4 frag; uniform float uFull;
${NOISE}${LIGHT}
void main() {
  vec3 v = normalize(vec3(0., 0., ${EYE}.) - vW), n = normalize(vN); bool inside = dot(n, v) > 0. ? gl_FrontFacing : !gl_FrontFacing; if (dot(n, v) < 0.) n = -n; vec2 e = vec2(.012, 0.); float b = fbm(vF * 9.), bx = fbm((vF + e) * 9.) - b, by = fbm((vF + e.yx) * 9.) - b; n = normalize(n + vec3(bx, by, 0.) * 1.4);
  // Corn, with toasted blisters where it touched the pan
  float blot = smoothstep(.56, .7, fbm(vF * 4.6 + 3.)), small = smoothstep(.7, .84, noise(vF * 13.)), rim = smoothstep(.93, 1., vR), grit = noise(vF * 90.), pale = fbm(vF * 2.2 + 9.);
  vec3 c = mix(vec3(.96, .55, .08), vec3(1., .78, .28), pale); c = mix(c, vec3(.78, .4, .08), smoothstep(.42, .62, fbm(vF * 4.6 + 3.)) * .6); c = mix(c, vec3(.4, .13, .015), clamp(blot * .7 + small * .34, 0., .78)); c = mix(c, vec3(.8, .46, .12), rim * .5) * (.92 + grit * .14);
  float d = max(dot(n, KEY), 0.), wrap = dot(n, KEY) * .5 + .5, back = max(dot(-n, KEY), 0.), sp = pow(max(dot(n, normalize(KEY + v)), 0.), 26.), fr = pow(1. - max(dot(n, v), 0.), 3.);
  float deep = inside ? mix(1., smoothstep(-.25, 1.25, vW.y + .4), .55 * uFull) : 1.; vec3 col = c * (d * .95 * vec3(1., .96, .88) + wrap * .6 * vec3(1., .97, .92) + .33) * deep + c * vec3(1.15, .7, .25) * back * .55 + vec3(1., .9, .7) * sp * .16 + vec3(.6, .85, 1.) * fr * .14; frag = vec4(done(col), 1.);
}`;
const PIECE_F = `#version 300 es
precision highp float; precision highp int; in vec3 vW, vN, vC, vL, vT; in vec2 vK; out vec4 frag; uniform float uStripe;
${NOISE}${LIGHT}
void main() {
  // Trim whatever would poke through the tortilla
  { float y = vT.y, w = y < ${LOW.toFixed(4)} ? sqrt(max(0., ${(C * C).toFixed(4)} - (${C} - y) * (${C} - y))) : ${SIDE.toFixed(4)} + (y - ${LOW.toFixed(4)}) * ${(1 / Math.tan(A)).toFixed(4)}, s = sqrt(max(0., ${(R * R).toFixed(4)} - vT.x * vT.x)), top = s < ${(C * A).toFixed(4)} ? ${C} * (1. - cos(s / ${C})) : ${LOW.toFixed(4)} + (s - ${(C * A).toFixed(4)}) * ${Math.sin(A).toFixed(4)}; float along = y < ${LOW.toFixed(4)} ? ${C} * acos(clamp(1. - y / ${C}, -1., 1.)) : ${(C * A).toFixed(4)} + (y - ${LOW.toFixed(4)}) / ${Math.sin(A).toFixed(4)}, r = length(vec2(vT.x, along)) / ${R}; if (y < top + .05 && (abs(vT.z) > w - .012 - .1 * r * r * r || y < .012)) discard; }
  vec3 v = normalize(vec3(0., 0., ${EYE}.) - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float g = fbm(vL.xy * 2.6 + vK.y * 31.) + .4 * noise(vL.zx * 9. + vK.y * 13.); vec3 c = vC * mix(.62, 1.38, g * .8); if (uStripe > .5) c = mix(c, vec3(.95, .74, .6), .55 * smoothstep(.2, .8, sin(vL.x * 9.) * .5 + .5));
  float d = max(dot(n, KEY), 0.), wrap = dot(n, KEY) * .5 + .5, sp = pow(max(dot(n, normalize(KEY + v)), 0.), mix(12., 70., vK.x)), fr = pow(1. - max(dot(n, v), 0.), 4.), ao = smoothstep(-.35, 1., vW.y + .55);
  vec3 col = c * (d * vec3(1.05, 1., .92) + wrap * .34 * vec3(.8, .92, 1.) + .15) * mix(.35, 1., ao) + vec3(1., .96, .88) * sp * vK.x * .8 + mix(c, vec3(.8, .92, 1.), .5) * fr * .3; frag = vec4(done(col), 1.);
}`;

/* What goes in. size: [long, high, deep], round, bend, bump, shine. lay: strand lies along the taco, chunk any way up, flat lies on its side. */
export const FILL = {
  birria: {c: ['#7a2812', '#94381a', '#5c1a0c', '#a94a24'], n: 190, s: [.3, .042, .038], r: .7, bend: 1.5, bump: .12, shine: .75, lay: 'strand'},
  barbacoa: {c: ['#5d3019', '#774022', '#46200f', '#8c5430'], n: 150, s: [.23, .06, .052], r: .65, bend: .9, bump: .2, shine: .5, lay: 'strand'},
  carnitas: {c: ['#b5793f', '#c99358', '#8f5226', '#d8a86c'], n: 120, s: [.15, .085, .09], r: .5, bend: .5, bump: .26, shine: .35, lay: 'chunk'},
  pastor: {c: ['#b8421b', '#d05f22', '#8e2a10', '#c2501f'], n: 120, s: [.17, .03, .115], r: .45, bend: .7, bump: .16, shine: .55, lay: 'flat', plus: {c: ['#f3c02c', '#ffd75a'], n: 22, s: [.085, .07, .08], r: .35, bend: 0, bump: .08, shine: .5, lay: 'chunk'}},
  steak: {c: ['#5a3220', '#74452c', '#3d2014', '#8a5636'], n: 125, s: [.115, .08, .1], r: .32, bend: 0, bump: .12, shine: .5, lay: 'chunk'},
  chicken: {c: ['#dba762', '#e9c088', '#bb7c38', '#f0cf9e'], n: 115, s: [.135, .075, .1], r: .36, bend: .15, bump: .12, shine: .32, lay: 'chunk'},
  'ground beef': {c: ['#6a4029', '#80523a', '#54301d', '#946348'], n: 270, s: [.066, .055, .06], r: .75, bend: 0, bump: .4, shine: .3, lay: 'chunk'},
  'mushroom + veggie': {c: ['#cdb48f', '#a78a62', '#8a6d48', '#dcc7a6'], n: 62, s: [.15, .026, .115], r: .75, bend: .5, bump: .1, shine: .35, lay: 'flat', plus: {c: ['#cf3420', '#3f8f36', '#f0b429', '#58a644'], n: 62, s: [.25, .03, .045], r: .4, bend: .7, bump: .04, shine: .6, lay: 'strand'}},
  shrimp: {c: ['#ee7f47', '#f49a68', '#e86a35', '#f6ab80'], n: 34, s: [.23, .082, .078], r: .95, bend: 1.75, bump: .05, shine: .7, taper: .45, stripe: 1, lay: 'flat'}
};
export const TOP = {
  onion: {c: ['#fbf7ee', '#efe9dc', '#ffffff'], n: 84, s: [.05, .017, .036], r: .35, bend: 0, bump: .05, shine: .5, lay: 'chunk'},
  cilantro: {c: ['#2f7d2b', '#469b38', '#256621', '#5cb14a'], n: 60, s: [.085, .007, .07], r: .8, bend: .5, bump: .5, shine: .2, lay: 'flat'},
  'pickled onion': {c: ['#d3287a', '#b9185f', '#ea5a9c'], n: 30, s: [.19, .02, .028], r: .6, bend: 1.5, bump: .04, shine: .65, lay: 'strand'},
  'queso fresco': {c: ['#fffdf4', '#f6efdc'], n: 96, s: [.036, .028, .033], r: .5, bend: 0, bump: .16, shine: .1, lay: 'chunk'},
  guacamole: {c: ['#7da637', '#93bb4a', '#6b9430'], n: 9, s: [.22, .085, .15], r: 1, bend: .2, bump: .22, shine: .4, lay: 'flat'},
  salsa: {c: ['#a81f0e', '#c22f15', '#8f170a'], n: 26, s: [.13, .028, .085], r: 1, bend: .4, bump: .3, shine: .95, lay: 'flat'},
  pineapple: {c: ['#f6c22e', '#ffd95e', '#e8ab1c'], n: 26, s: [.08, .065, .075], r: .35, bend: 0, bump: .08, shine: .5, lay: 'chunk'}
};

// Scatter one kind of piece through the fold, or over the top of what's already there
const scatter = (k, seed, top, n = k.n) => {
  const d = dice(seed), out = []; for (let i = 0; i < n; i++) {
    const f = (i + .5) / n, x = (d() + d() - 1) * (top ? 1.08 : 1.3), edge = rim(x), y = top ? edge + .06 + d() * .1 - Math.abs(x) * .03 : .08 + (edge + .1 - .08) * Math.pow(f, .72), z = (d() * 2 - 1) * wide(Math.min(y, edge)) * (top ? .62 : .8), b = k.bend * (.6 + d() * .8) * (d() > .5 ? 1 : -1), j = () => .75 + d() * .5;
    const q = k.lay === 'strand' ? quat((d() - .5) * 1.6, (d() - .5) * 1.9, (d() - .5) * .8) : k.lay === 'flat' ? quat((d() - .5) * 1.3 + (top ? 0 : 1.2 * (d() > .5 ? 1 : -1)), d() * 6.28, (d() - .5) * .9) : quat(d() * 6.28, d() * 6.28, d() * 6.28), c = rgb(k.c[d() * k.c.length | 0]);
    out.push(x, y + (top ? 0 : -.02), z, f * (top ? .5 : .75) + d() * .1, ...q, k.s[0] * j(), k.s[1] * j(), k.s[2] * j(), k.taper ?? 0, ...c, d(), k.r, b, k.bump, k.shine);
  } return out;
};

export function makeTaco(canvas) {
  const gl = context(canvas); if (!gl) return null; const S = program(gl, SHELL_V, SHELL_F), P = program(gl, PIECE_V, PIECE_F); let W = 1, H = 1;
  // The tortilla: rings of points, closer together near the edge
  const ring = 34, spoke = 110, v = [0, 0], idx = []; for (let r = 1; r <= ring; r++) for (let a = 0; a < spoke; a++) { const t = a / spoke * Math.PI * 2; v.push(Math.cos(t) * R * r / ring, Math.sin(t) * R * r / ring); } for (let a = 0; a < spoke; a++) idx.push(0, 1 + a, 1 + (a + 1) % spoke); for (let r = 1; r < ring; r++) for (let a = 0; a < spoke; a++) { const o = 1 + (r - 1) * spoke, b = (a + 1) % spoke; idx.push(o + a, o + spoke + a, o + spoke + b, o + a, o + spoke + b, o + b); }
  const shell = gl.createVertexArray(); gl.bindVertexArray(shell); buffer(gl, S.p, new Float32Array(v), [['aP', 2]]); const shellN = indexes(gl, new Uint32Array(idx)), [cv, ci] = cube(6), cb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, cb); gl.bufferData(gl.ARRAY_BUFFER, cv, gl.STATIC_DRAW); const ib = gl.createBuffer();
  const group = (kinds, seed, top) => { const data = []; let stripe = 0; kinds.forEach((k, i) => { data.push(...scatter(k, seed + i * 77, top)); stripe ||= k.stripe ?? 0; }); const va = gl.createVertexArray(); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, cb); for (const [n, at] of [['aP', 0], ['aN', 12]]) { const l = gl.getAttribLocation(P.p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, at); } const b = buffer(gl, P.p, new Float32Array(data), [['iP', 4], ['iQ', 4], ['iS', 4], ['iC', 4], ['iF', 4]], 1); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ci, gl.STATIC_DRAW); gl.bindVertexArray(null); return {va, b, n: data.length / 20, stripe, on: -1, off: 0}; };
  const live = new Map(); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
  return {
    gl, resize(w, h, r) { W = w; H = h; canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); },
    // Drop something in, or toss it out. `now` is in seconds.
    add(key, now) { const k = FILL[key] ?? TOP[key], top = !FILL[key]; if (live.has(key)) { const old = live.get(key); if (!old.off) return; gl.deleteBuffer(old.b); gl.deleteVertexArray(old.va); } const g = group(k.plus ? [k, k.plus] : [k], key.length * 131 + key.charCodeAt(0), top); g.on = now; live.set(key, g); },
    drop(key, now) { const g = live.get(key); if (g && !g.off) g.off = now; },
    draw(s, now) {
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const VP = lens(W / H), M = pose(s); gl.useProgram(S.p); gl.uniformMatrix4fv(S.u.uVP, false, VP); gl.uniformMatrix4fv(S.u.uM, false, M); gl.uniform1f(S.u.uFull, live.size ? 1 : .3); gl.bindVertexArray(shell); gl.drawElements(gl.TRIANGLES, shellN, gl.UNSIGNED_INT, 0);
      gl.useProgram(P.p); gl.uniformMatrix4fv(P.u.uVP, false, VP); gl.uniformMatrix4fv(P.u.uM, false, M); gl.uniform1f(P.u.uFall, .42);
      for (const [key, g] of live) { if (g.off && (s.settled || now - g.off > .75)) { gl.deleteBuffer(g.b); gl.deleteVertexArray(g.va); live.delete(key); continue; } gl.uniform1f(P.u.uIn, s.settled ? 99 : now - g.on); gl.uniform1f(P.u.uOut, g.off ? now - g.off + .001 : 0); gl.uniform1f(P.u.uStripe, g.stripe); gl.bindVertexArray(g.va); gl.drawElementsInstanced(gl.TRIANGLES, ci.length, gl.UNSIGNED_SHORT, 0, g.n); }
    },
    get busy() { return [...live.values()].some(g => g.off); }
  };
}
