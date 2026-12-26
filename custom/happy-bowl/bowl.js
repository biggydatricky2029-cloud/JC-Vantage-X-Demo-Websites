// The happy bowl: painted porcelain with a face, filled live with broth, rice, noodles and a few hundred pieces of food.
// Everything is drawn by hand-written shaders. What goes in each dish comes from recipes.js.
import {EYE, NOISE, PIECE_V, buffer, context, cube, dice, grid, indexes, lens, pose, program, quat, rgb} from '../gl.js';
import {FOOD, DISH} from './recipes.js';

/* ---- The bowl's outline, from the middle of the foot, up the outside, over the lip and down the inside ---- */
const RIM = 1.52, inner = y => { const b = Math.acos(Math.max(-1, Math.min(1, 1 - (y - .2) / .98))); return 1.45 * Math.sin(b); };
const outline = () => { const p = [[0, .03, 0], [.5, .03, 0], [.6, 0, 0], [.66, 0, 0], [.685, .05, 0]]; for (let i = 0; i <= 26; i++) { const a = i / 26 * Math.PI / 2; p.push([.655 + .865 * Math.sin(a), .1 + 1.08 * (1 - Math.cos(a)), 0]); } for (let i = 1; i < 6; i++) { const a = i / 6 * Math.PI; p.push([RIM - .035 + .035 * Math.cos(a), 1.18 + .035 * Math.sin(a), .5]); } for (let i = 0; i <= 22; i++) { const b = (1 - i / 22) * Math.PI / 2; p.push([1.45 * Math.sin(b), .2 + .98 * (1 - Math.cos(b)), 1]); } return p; };
const lathe = n => { const p = outline(), v = [], idx = []; p.forEach(([r, y, side], j) => { const a = p[Math.max(0, j - 1)], b = p[Math.min(p.length - 1, j + 1)], dr = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dr, dy) || 1; for (let i = 0; i <= n; i++) v.push(i / n * Math.PI * 2 - Math.PI, r, y, dy / l, -dr / l, side); }); for (let j = 0; j < p.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; idx.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } return [new Float32Array(v), new Uint32Array(idx)]; };

const LIGHT = `
const vec3 KEY = normalize(vec3(-.5, .95, .75));
vec3 done(vec3 c) { float m = max(c.r, max(c.g, c.b)); c /= 1. + m * .1; return pow(max(c, 0.), vec3(1. / 2.2)); }
// A bright kitchen window, a pale sky, and the blue of the water below
vec3 room(vec3 r) { float w = smoothstep(.34, .5, r.y) * smoothstep(1., .86, r.y) * smoothstep(.62, .44, abs(r.x + .2)) * smoothstep(-.3, .1, r.z), bar = smoothstep(.03, .05, abs(r.x + .2)); return mix(vec3(.16, .3, .75), vec3(.82, .9, 1.), smoothstep(-.7, .5, r.y)) * .55 + vec3(1., .98, .94) * w * bar * 2.6; }`;
const BOWL_V = `#version 300 es
precision highp float; in vec3 aA, aB; uniform mat4 uVP, uM; out vec3 vW, vN; out vec3 vP;
void main() { float a = aA.x; vec3 d = vec3(sin(a), 0., cos(a)); vec4 W = uM * vec4(d * aA.y + vec3(0., aA.z, 0.), 1.); vW = W.xyz; vN = normalize(mat3(uM) * (d * aB.x + vec3(0., aB.y, 0.))); vP = vec3(a, aA.z, aB.z); gl_Position = uVP * W; }`;
const BOWL_F = `#version 300 es
precision highp float; precision highp int; in vec3 vW, vN, vP; out vec4 frag; uniform float uTime, uBlink, uFill; uniform vec2 uLook; uniform vec4 uFace; uniform vec3 uGlow;
${NOISE}${LIGHT}
float ln(float d, float w) { float f = fwidth(d) * 1.2; return 1. - smoothstep(w - f, w + f, abs(d)); }
float fillIn(float d) { float f = fwidth(d) * 1.2; return 1. - smoothstep(-f, f, d); }
float ell(vec2 p, vec2 r) { return (length(p / r) - 1.) * min(r.x, r.y); }
float heart(vec2 p, float s) { p /= s; p.y -= .1; float a = p.x * p.x + p.y * p.y - .3; return (a * a * a - p.x * p.x * p.y * p.y * p.y * 1.6) * s; }
// Cobalt flowers and curling vines, like the bowls they serve in
float paint(vec2 q) {
  float ink = 0.; vec2 g = vec2(q.x / .88, q.y); float id = floor(g.x), k = hash(vec2(id, 3.)); vec2 p = vec2((fract(g.x) - .5) * .88, q.y - .66 - (k - .5) * .16); float a = atan(p.y, p.x), r = length(p), pet = .16 + .045 * cos(a * 6. + k * 6.);
  ink = max(ink, fillIn(abs(r - pet) - .008)); ink = max(ink, .55 * fillIn(r - pet + .02) * smoothstep(.05, .17, r)); ink = max(ink, ln(sin(a * 6. + k * 6. + 3.14159) * .05, .004) * step(r, pet - .01) * step(.06, r)); ink = max(ink, fillIn(r - .045)); ink *= (1. - .9 * fillIn(r - .022)) * step(abs(p.x), .42);
  float vine = q.y - .66 - .2 * sin(q.x * 7.14 / 1.02 + 1.2); if (r > .22) { ink = max(ink, ln(vine, .011)); vec2 l = vec2(fract(q.x * 4.6) - .5, (vine) * 4.6 - .22 * sign(sin(q.x * 14.45))); float lf = ell(l * mat2(.8, .6, -.6, .8), vec2(.26, .1)); float tip = step(abs(l.x), .46); ink = max(ink, .8 * fillIn(lf) * tip); ink *= 1. - .8 * ln(l.y - l.x * .7, .012) * step(lf, 0.) * tip; } return ink;
}
void main() {
  vec3 v = normalize(vec3(0., 0., ${EYE}.) - vW), n = normalize(vN); bool in_ = vP.z > .75; if (dot(n, v) < 0.) n = -n; float y = vP.y, a = vP.x; vec3 c = vec3(.97, .98, 1.), blue = vec3(.022, .1, .56); float ink = 0., front = smoothstep(.8, .7, abs(a));
  if (!in_) {
    vec2 q = vec2(a * 1.32, y); ink = max(ink, paint(q) * (1. - front) * smoothstep(.36, .42, y) * smoothstep(1.02, .98, y));
    float petal = fract(a / 6.28318 * 18.) - .5, top = .16 + .22 * (1. - pow(abs(petal) * 2., 2.4)); ink = max(ink, ln(y - top, .008) * step(.13, y)); ink = max(ink, .5 * fillIn(y - top + .035) * step(.14, y) * smoothstep(.1, .3, y)); ink = max(ink, ln(petal * .3, .005) * step(y, top - .08) * step(.14, y));
    ink = max(ink, ln(y - .125, .013)); ink = max(ink, ln(y - 1.045, .008)); ink = max(ink, ln(y - 1.15, .02)); float d = fract(a / 6.28318 * 46.) - .5; ink = max(ink, fillIn(length(vec2(d * .2, y - 1.093)) - .022));
    // The face. Pixels right at its edge can't measure their neighbors, so the last sliver is thrown away.
    vec3 plain = c; if (abs(a) < .8) {
      vec2 p = vec2(a * 1.3, y - .74) / 1.12; float heat = uFace.w, love = uFace.z, sq = uFace.y, op = uFace.x; vec2 e = vec2(abs(p.x) - .3, p.y - .075) - vec2(uLook.x * .028 * sign(p.x), uLook.y * .02); float open = max(.05, (1. - uBlink) * (1. - sq * .2));
      float eye = ell(e, vec2(.078, .112 * open)), smile = abs(length(vec2(e.x, e.y + .055)) - .085) - .015; smile = max(smile, -(e.y + .035)); float wince = min(abs(e.y - e.x * -.62 - .015) - .016, abs(e.y + e.x * -.62 + .015) - .016); wince = max(wince, abs(e.x) - .085); float shape = mix(eye, smile, smoothstep(.4, .6, 1. - open) * (1. - step(.5, sq))); shape = sq > .5 ? wince : shape; shape = love > .5 ? heart(e, .15) : shape;
      vec3 eyeC = love > .5 ? vec3(.86, .06, .16) : vec3(.012, .035, .2); float k = fillIn(shape); c = mix(c, eyeC, k); if (sq < .5 && love < .5 && open > .5) { c = mix(c, vec3(1.), fillIn(ell(e - vec2(-.026, .042), vec2(.027)))); c = mix(c, vec3(.45, .6, 1.), fillIn(ell(e - vec2(.026, -.045), vec2(.016)))); }
      float cheek = exp(-dot((vec2(abs(p.x) - .5, p.y + .07)) / vec2(.12, .075), (vec2(abs(p.x) - .5, p.y + .07)) / vec2(.12, .075))); c = mix(c, vec3(1., .3, .34), cheek * (.42 + heat * .4));
      vec2 m = p - vec2(uLook.x * .012, -.1); float w = .2 + op * .04, arc = m.y - .16 * m.x * m.x / (w * w) * .75 + .055, wob = heat > .75 ? sin(m.x * 46.) * .012 : 0.; float lip = max(abs(arc + wob) - .015, abs(m.x) - w); float mouth = max(max(ell(m + vec2(0., .02), vec2(w, .15 * op + .001)), m.y - .02 - .5 * m.x * m.x), -9.); if (op > .12) { c = mix(c, vec3(.05, .025, .16), fillIn(mouth)); c = mix(c, vec3(.95, .25, .3), fillIn(max(mouth, ell(m + vec2(-.02, .13 * op + .035), vec2(.115, .085 * op))))); c = mix(c, eyeC, fillIn(max(abs(m.y - .02 - .5 * m.x * m.x) - .013, abs(m.x) - w * .99)) * step(love, .5)); } else c = mix(c, vec3(.012, .035, .2), fillIn(lip));
      for (int i = 0; i < 3; i++) { float s = float(i), t = fract(uTime * (.34 + s * .07) + s * .37); vec2 d = p - vec2((s - 1.) * .3 + .13 * sign(s - .5), .3 - t * .3); float drop = ell(d * vec2(1. + max(d.y, 0.) * 7., 1.), vec2(.026, .036)); c = mix(c, vec3(.25, .6, 1.), fillIn(drop) * smoothstep(.45, .7, heat) * smoothstep(1., .7, t)); }
    } if (abs(a) > .77) c = plain;
  } else { ink = max(ink, ln(y - 1.1, .009)); ink = max(ink, ln(y - 1.06, .004)); }
  c = mix(c, blue, ink * .92); c *= .985 + .03 * noise(vec2(a * 40., y * 40.));
  // Heat climbs the bowl like a thermometer
  float h = uFace.w * smoothstep(.0, .25, uFace.w * 1.5 - y + .08 * noise(vec2(a * 3., y * 4. - uTime * .7))); if (!in_) c = mix(c, c * vec3(1., .34, .2) + vec3(.12, 0., 0.) * h, h * .8);
  float d = max(dot(n, KEY), 0.), wr = dot(n, KEY) * .5 + .5, fr = .045 + .955 * pow(1. - max(dot(n, v), 0.), 5.), sp = pow(max(dot(n, normalize(KEY + v)), 0.), 180.); float deep = in_ ? smoothstep(uFill - .1, 1.2, y) * .55 + .45 : 1.;
  vec3 col = c * (d * .56 + wr * .46 + .3 + (1. - smoothstep(-.4, .5, n.y)) * vec3(.0, .02, .07)) * deep; if (in_) col += uGlow * .22 * (1. - smoothstep(uFill, 1.15, y)); col += room(reflect(-v, n)) * fr * .75 + vec3(1.) * sp * .8; frag = vec4(done(col), 1.);
}`;

/* ---- Broth and curry ---- */
const SOUP_V = `#version 300 es
precision highp float; in vec2 aP; uniform mat4 uVP, uM; uniform float uY, uR, uTime, uJolt; out vec3 vW, vN; out vec2 vQ;
float wave(vec2 p) { float r = length(p); return .006 * sin(p.x * 7. + uTime * 1.6) * sin(p.y * 6. - uTime * 1.3) + uJolt * .05 * sin(r * 13. - uTime * 11.) * smoothstep(1.4, .2, r); }
void main() { float a = aP.x * 3.14159265, r = (aP.y * .5 + .5) * uR; vec2 q = vec2(cos(a), sin(a)) * r; float h = wave(q), e = .02; vec4 W = uM * vec4(q.x, uY + h + .012 * smoothstep(uR - .09, uR, r), q.y, 1.); vW = W.xyz; vN = normalize(mat3(uM) * vec3(-(wave(q + vec2(e, 0.)) - h) / e, 1., -(wave(q + vec2(0., e)) - h) / e)); vQ = q; gl_Position = uVP * W; }`;
const SOUP_F = `#version 300 es
precision highp float; precision highp int; in vec3 vW, vN; in vec2 vQ; out vec4 frag; uniform vec3 uA, uB; uniform float uCream, uOil, uR, uTime;
${NOISE}${LIGHT}
void main() {
  vec3 v = normalize(vec3(0., 0., ${EYE}.) - vW), n = normalize(vN); vec2 q = vQ; float r = length(q), t = uTime * .05; vec2 w = q + .16 * vec2(noise(q * 2.2 + t), noise(q * 2.2 - t + 7.)); vec3 c = mix(uA, uB, smoothstep(.25, .75, fbm(w * 2.4 + 3.)));
  float ang = atan(w.y, w.x), sw = smoothstep(.1, .02, abs(fract(ang / 6.283 + r * 1.15 + .1 * noise(w * 3.)) - .5) - .035 * uCream) * smoothstep(1.15, .5, r) * smoothstep(.05, .2, r); c = mix(c, vec3(1., .96, .88), sw * uCream * .85);
  float oil = 0.; for (int i = 0; i < 3; i++) { vec2 g = w * (3.2 + float(i) * 2.6) + float(i) * 3.7 + t, id = floor(g), f = fract(g) - .5; vec2 o = (vec2(hash(id), hash(id + 5.)) - .5) * .5; float s = .1 + .2 * hash(id + 9.); oil += smoothstep(s, s - .05, length(f - o)) * step(.45, hash(id + 2.)); } c = mix(c, c * vec3(1.2, .55, .2) + vec3(.16, .03, 0.), min(oil, 1.) * uOil * .75); n = normalize(n + vec3(oil * uOil * .1 * sin(q.x * 40.), 0., oil * uOil * .1 * cos(q.y * 40.)));
  float d = max(dot(n, KEY), 0.), fr = .03 + .97 * pow(1. - max(dot(n, v), 0.), 5.), sp = pow(max(dot(n, normalize(KEY + v)), 0.), 90.); vec3 col = c * (d * .8 + .36) * mix(.7, 1., smoothstep(uR, uR - .3, r)) + room(reflect(-v, n)) * fr * .8 + vec3(1., .97, .9) * sp * .55; frag = vec4(done(col), 1.);
}`;

/* ---- Rice: a soft mound with grains on it ---- */
const RICE_V = `#version 300 es
precision highp float; in vec2 aP; uniform mat4 uVP, uM; uniform float uY, uR, uH; out vec3 vW, vN; out vec2 vQ;
${NOISE}
float up(vec2 q) { float r = length(q) / uR; return uY + uH * (1. - r * r) + .05 * (noise(q * 3.) - .5) + .022 * noise(q * 22.) + .012 * noise(q * 41.); }
void main() { float a = aP.x * 3.14159265, r = (aP.y * .5 + .5) * uR; vec2 q = vec2(cos(a), sin(a)) * r; float h = up(q), e = .012; vec4 W = uM * vec4(q.x, h, q.y, 1.); vW = W.xyz; vN = normalize(mat3(uM) * vec3(-(up(q + vec2(e, 0.)) - h) / e, 1., -(up(q + vec2(0., e)) - h) / e)); vQ = q; gl_Position = uVP * W; }`;
const RICE_F = `#version 300 es
precision highp float; precision highp int; in vec3 vW, vN; in vec2 vQ; out vec4 frag; uniform vec3 uA, uB;
${NOISE}${LIGHT}
void main() { vec3 v = normalize(vec3(0., 0., ${EYE}.) - vW), n = normalize(vN); float g = noise(vQ * 46.), k = noise(vQ * 19. + 4.); vec3 c = mix(uA, uB, smoothstep(.55, .8, k)) * (.7 + .42 * g); float d = max(dot(n, KEY), 0.), w = dot(n, KEY) * .5 + .5; frag = vec4(done(c * (d * .85 + w * .32 + .16) + vec3(1.) * pow(max(dot(n, normalize(KEY + v)), 0.), 22.) * .07), 1.); }`;

/* ---- Noodles: long ribbons that coil around the bowl. uGrow slides them in. ---- */
const NOOD_V = `#version 300 es
precision highp float; in vec2 aP; in vec4 iA, iB, iC; uniform mat4 uVP, uM; uniform float uY, uH, uR, uGrow, uOut; out vec3 vW, vN, vC; out float vS;
${NOISE}
vec3 path(float s) { // Loops of different sizes that wander around the middle and drape over whatever is below
  float a = iA.x + s * iB.w * 6.2832, k = iA.w * 40.; vec2 c = vec2(cos(iA.x * 3.), sin(iA.x * 3.)) * iA.y, q = c + vec2(cos(a), sin(a)) * iA.z * (1. + .24 * sin(a * 1.7 + k) + .12 * sin(a * 3.1 + k * 2.)); float r = length(q), m = uR * .93; if (r > m) q *= m / r; r = min(r, m) / uR;
  return vec3(q.x, uY + uH * (1. - r * r) + iB.z + .035 * sin(a * 2.3 + k) + .03 * sin(a * 5.1 + k), q.y); }
void main() {
  float s = min(aP.y * .5 + .5, uGrow), a = aP.x * 3.14159265, e = .004; vec3 p = path(s), t = normalize(path(s + e) - path(s - e)), side = normalize(cross(t, vec3(0., 1., 0.))), up = cross(side, t); float tw = .5 * sin(s * 19. + iA.w * 50.); vec3 S = side * cos(tw) + up * sin(tw), U = up * cos(tw) - side * sin(tw);
  float cap = smoothstep(0., .012, s) * smoothstep(uGrow, uGrow - .012, s); vec3 o = S * cos(a) * iB.x + U * sin(a) * iB.y; p += o * cap; if (uOut > 0.) p += vec3((fract(iA.w * 7.) - .5) * 4., 5. + iA.w * 3., (fract(iA.w * 3.) - .3) * 3.) * uOut - vec3(0., 8. * uOut * uOut, 0.); vec4 W = uM * vec4(p, 1.); vW = W.xyz; vN = normalize(mat3(uM) * (S * cos(a) / iB.x + U * sin(a) / iB.y)); vC = iC.rgb; vS = s; gl_Position = uVP * W;
}`;
const NOOD_F = `#version 300 es
precision highp float; precision highp int; in vec3 vW, vN, vC; in float vS; out vec4 frag; uniform float uDeep;
${NOISE}${LIGHT}
void main() { vec3 v = normalize(vec3(0., 0., ${EYE}.) - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float d = max(dot(n, KEY), 0.), w = dot(n, KEY) * .5 + .5, sp = pow(max(dot(n, normalize(KEY + v)), 0.), 46.), fr = pow(1. - max(dot(n, v), 0.), 3.); vec3 c = vC * (.86 + .26 * noise(vec2(vS * 60., 2.))); frag = vec4(done(c * (d * .8 + w * .3 + .16 + fr * .22) * mix(.62, 1., smoothstep(-.12, .2, n.y)) + vec3(1., .97, .9) * sp * .42), 1.); }`;

const PIECE_F = `#version 300 es
precision highp float; precision highp int; in vec3 vW, vN, vC, vL, vT; in vec2 vK; out vec4 frag; uniform float uFade;
${NOISE}${LIGHT}
void main() { vec3 v = normalize(vec3(0., 0., ${EYE}.) - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float g = fbm(vL.xy * 2.4 + vK.y * 31.) + .35 * noise(vL.zx * 8. + vK.y * 13.); vec3 c = vC * mix(.68, 1.32, g * .8); float d = max(dot(n, KEY), 0.), w = dot(n, KEY) * .5 + .5, sp = pow(max(dot(n, normalize(KEY + v)), 0.), mix(14., 90., vK.x)), fr = pow(1. - max(dot(n, v), 0.), 4.);
  vec3 col = c * (d * .9 + w * .32 + .15) + vec3(1., .97, .9) * sp * vK.x * .75 + mix(c, vec3(.8, .9, 1.), .5) * fr * .25; frag = vec4(done(col), 1.); }`;
const STEAM_V = `#version 300 es
precision highp float; in vec2 aP; uniform mat4 uVP, uM; uniform vec4 uS; uniform float uTime; out vec2 vQ; out float vT;
void main() { float t = fract(uTime * uS.w + uS.z); vec4 c = uM * vec4(uS.x + sin(t * 5. + uS.z * 20.) * .16, .95 + t * 1.75, uS.y, 1.); c.xy += aP * vec2(.42 + t * .5, .62 + t * .5); vQ = aP; vT = t; gl_Position = uVP * c; }`;
const STEAM_F = `#version 300 es
precision highp float; in vec2 vQ; in float vT; out vec4 frag; uniform float uTime, uAmt; uniform vec3 uTint; uniform vec4 uS;
${NOISE}
void main() { float n = fbm(vQ * 1.7 + vec2(uS.z * 9., -uTime * .5)), a = smoothstep(1., .1, length(vQ)) * smoothstep(.3, .75, n) * smoothstep(0., .22, vT) * smoothstep(1., .45, vT) * uAmt; frag = vec4(uTint * a, a); }`;

/* ---- Where each piece lands ---- */
const heap = (d, x, z) => { const R = inner(d.y), r = Math.hypot(x, z) / R; return d.y + (d.h ?? 0) * (1 - r * r); };
const place = (d, seed) => {
  const out = []; let k = 0; const total = d.add.length; d.add.forEach(([name, n, o = {}], j) => {
    const list = Array.isArray(FOOD[name]) ? FOOD[name] : [FOOD[name]], rnd = dice(seed + j * 101), R = inner(d.y) * (o.wide ?? .82);
    for (let i = 0; i < n; i++) {
      let x, z; if (o.at) { const a = o.at[0] + (rnd() - .5) * (o.fan ?? .9) + (o.step ?? 0) * i, r = o.at[1] * R + (rnd() - .5) * (o.loose ?? .3); x = Math.sin(a) * r; z = Math.cos(a) * r; } else { const a = i * 2.39996 + rnd() * 1.4 + j, r = Math.sqrt((i + .5) / n) * R * (.92 + rnd() * .1); x = Math.sin(a) * r; z = Math.cos(a) * r; }
      const y = heap(d, x, z) + (o.up ?? .02) + rnd() * (o.pile ?? .06), turn = rnd() * 6.283, tip = [rnd() - .5, rnd() - .5], delay = .15 + j / total * .55 + rnd() * .22, sz = .85 + rnd() * .3, big = o.big ?? 1;
      list.forEach(f => { // Things like broccoli are a few pieces that move together
        const c = rgb(f.c[rnd() * f.c.length | 0]), lay = o.lay ?? f.lay ?? 'any', q = f.fixed ? quat(tip[0] * .8, turn, tip[1] * .8) : lay === 'flat' ? quat((rnd() - .5) * .7, rnd() * 6.283, (rnd() - .5) * .7) : lay === 'stand' ? quat(1.1 + rnd() * .6, rnd() * 6.283, rnd() * .5) : quat(rnd() * 6.283, rnd() * 6.283, rnd() * 6.283), off = f.off ? turnV(q, f.off.map(v => v * sz * big)) : [0, 0, 0], b = (f.bend ?? 0) * (f.fixed ? 1 : (.65 + rnd() * .7) * (rnd() > .5 ? 1 : -1));
        out.push(x + off[0], y + off[1] + (f.lift ?? 0) * big, z + off[2], delay, ...q, ...f.s.map(s => s * sz * big * (f.fixed ? 1 : .88 + rnd() * .24)), f.taper ?? 0, ...c, f.fixed ? (k % 97) / 97 : rnd(), f.r ?? .5, b, f.bump ?? .1, f.shine ?? .35);
      }); k++;
    }
  }); return new Float32Array(out);
};
const turnV = (q, v) => { const [x, y, z, w] = q, c = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], t = c([x, y, z], v).map((n, i) => n + w * v[i]), r = c([x, y, z], t); return v.map((n, i) => n + 2 * r[i]); };

// Everything it takes to fill bowls and draw them on one canvas. The bowl below uses it, and so does the tower in tower.js.
export const kitchen = gl => {
  const mk = (v, f) => program(gl, v, f), B = mk(BOWL_V, BOWL_F), S = mk(SOUP_V, SOUP_F), I = mk(RICE_V, RICE_F), N = mk(NOOD_V, NOOD_F), P = mk(PIECE_V, PIECE_F), T = mk(STEAM_V, STEAM_F);
  const array = f => { const a = gl.createVertexArray(); gl.bindVertexArray(a); const n = f(); gl.bindVertexArray(null); return [a, n]; }, [bv, bi] = lathe(128), [dv, di] = grid(72, 22), [nv, ni] = grid(7, 76), [cv, ci] = cube(5), [fv, fi] = cube(14), [gv, gi] = cube(3);
  const bowl = array(() => { buffer(gl, B.p, bv, [['aA', 3], ['aB', 3]]); return indexes(gl, bi); }), soup = array(() => { buffer(gl, S.p, dv, [['aP', 2]]); return indexes(gl, di); }), rice = array(() => { buffer(gl, I.p, dv, [['aP', 2]]); return indexes(gl, di); }), steam = array(() => { buffer(gl, T.p, new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), [['aP', 2]]); return indexes(gl, new Uint32Array([0, 1, 2, 0, 2, 3])); });
  const FIVE = [['iP', 4], ['iQ', 4], ['iS', 4], ['iC', 4], ['iF', 4]], pieces = (data, v, i) => { let b; const [a, n] = array(() => { buffer(gl, P.p, v, [['aP', 3], ['aN', 3]]); b = buffer(gl, P.p, data, FIVE, 1); return indexes(gl, i); }); return {a, n, b, k: data.length / 20}; };
  const strands = d => { const o = d.noodles, r = dice(o.n * 7 + 3), out = []; for (let i = 0; i < o.n; i++) { const c = rgb(o.c[r() * o.c.length | 0]), loop = .22 + r() * .62; out.push(r() * 6.283, (.08 + r() * .62) * (1.15 - loop), loop, r(), o.w * (.85 + r() * .3), o.t, .01 + (i / o.n) * (o.pile ?? .16), 1.1 + r() * 1.1, ...c, 0); } let b; const [a, n] = array(() => { buffer(gl, N.p, nv, [['aP', 2]]); b = buffer(gl, N.p, new Float32Array(out), [['iA', 4], ['iB', 4], ['iC', 4]], 1); return indexes(gl, ni); }); return {a, n, b, k: o.n}; };
  const grains = d => { const r = dice(5), out = [], R = inner(d.y) * .96; for (let i = 0; i < 460; i++) { const a = i * 2.39996, q = Math.sqrt((i + .5) / 460) * R, x = Math.sin(a) * q, z = Math.cos(a) * q, c = rgb(d.rice.c[r() * d.rice.c.length | 0]); out.push(x, heap(d, x, z) + .012 + r() * .02, z, .05 + r() * .3, ...quat((r() - .5) * .9, r() * 6.283, (r() - .5) * .9), .05, .0135, .0135, 0, ...c, r(), .85, 0, .02, .35); } return new Float32Array(out); };
  const free = m => m && [m.food, m.nood, m.grain].forEach(x => { if (x) { gl.deleteBuffer(x.b); gl.deleteVertexArray(x.a); } });
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
  return {B, S, I, N, P, T, bowl, soup, rice, steam, free, stock: name => { const d = DISH[name]; return {name, d, food: pieces(place(d, name.length * 17 + name.charCodeAt(1)), d.fine ? fv : cv, d.fine ? fi : ci), nood: d.noodles ? strands(d) : null, grain: d.rice ? pieces(grains(d), gv, gi) : null}; }};
};

export function makeBowl(canvas) {
  const gl = context(canvas); if (!gl) return null; const {B, S, I, N, P, T, bowl, soup, rice, steam, free, stock} = kitchen(gl); let W = 1, H = 1, cur = null, old = null;
  const mixv = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  return {
    gl, resize(w, h, r) { W = w; H = h; canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); },
    // Serve a dish. The old one jumps out while the new one drops in.
    serve(name, now, fast) { const d = DISH[name]; if (!d || cur?.name === name) return false; free(old); old = cur; if (old) old.off = now; cur = {...stock(name), on: now - (fast ? 9 : 0)}; return true; },
    // Finish everything
    clear(now) { free(old); old = cur; if (old) old.off = now; cur = null; },
    draw(s, now) {
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.depthMask(true); const VP = lens(W / H), M = pose(s), use = (p, more = {}) => { gl.useProgram(p.p); gl.uniformMatrix4fv(p.u.uVP, false, VP); gl.uniformMatrix4fv(p.u.uM, false, M); for (const k in more) { const v = more[k], l = p.u[k]; if (l === undefined) continue; if (typeof v === 'number') gl.uniform1f(l, v); else gl[`uniform${v.length}f`](l, ...v); } }, tri = ([a, n], k) => { gl.bindVertexArray(a); k ? gl.drawElementsInstanced(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0, k) : gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0); };
      if (old && now - old.off > .8) { free(old); old = null; } const age = cur ? now - cur.on : 0, d = cur?.d, was = old?.d ?? null, wet = x => x?.liq ? x.y : .22, t = ease((age - .08) / .5), y = d ? (d.liq || was?.liq ? wet(was ?? d) + (wet(d) - wet(was ?? d)) * t : .22) : .22, glow = d?.liq ? rgb(d.liq.a) : d ? [.5, .35, .12] : [0, 0, 0], F = s.face ?? {};
      use(B, {uTime: now, uBlink: F.blink ?? 0, uFill: d ? d.y : .3, uLook: F.look ?? [0, 0], uFace: [F.open ?? 0, F.squint ?? 0, F.love ?? 0, F.heat ?? 0], uGlow: glow}); tri(bowl);
      if (y > .24) { const a = d.liq ?? was?.liq, b = was?.liq ?? a, A = mixv(rgb(b.a), rgb(a.a), t), C = mixv(rgb(b.b), rgb(a.b), t); use(S, {uY: y, uR: inner(y) - .004, uTime: now, uJolt: Math.max(0, 1 - age / 1.5) * (s.settled ? 0 : 1), uA: A, uB: C, uCream: a.cream ?? 0, uOil: a.oil ?? 0}); tri(soup); }
      const rise = ease((age - .1) / .4); const bed = d?.rice?.c ?? d?.bed ?? (d?.noodles && !d.liq ? d.noodles.c : null); if (bed) { const low = d.rice ? 0 : .07; use(I, {uY: d.y - low - .25 * (1 - rise), uR: inner(d.y - low), uH: d.h * rise, uA: rgb(bed[0]), uB: rgb(bed[1] ?? bed[0])}); tri(rice); }
      const noods = (m, grow, out) => { if (!m?.nood) return; use(N, {uY: m.d.y - (m.d.liq ? .1 : .02), uH: m.d.h ?? .1, uR: inner(m.d.y), uGrow: grow, uOut: out}); tri([m.nood.a, m.nood.n], m.nood.k); }; noods(old, 1, old ? now - old.off + .001 : 0); noods(cur, s.settled ? 1 : ease((age - .1) / .8), 0);
      const bits = (m, x, inT, out) => { if (!m || !x) return; gl.uniform1f(P.u.uIn, inT); gl.uniform1f(P.u.uOut, out); gl.bindVertexArray(x.a); gl.drawElementsInstanced(gl.TRIANGLES, x.n, gl.UNSIGNED_SHORT, 0, x.k); }; use(P, {uFall: .4}); for (const m of [old, cur]) { if (!m) continue; const out = m === old ? now - m.off + .001 : 0, inn = m === old || s.settled ? 99 : age; bits(m, m.grain, inn, out); bits(m, m.food, inn, out); }
      const hot = (d?.steam ?? 0) * (s.steam ?? 1) + (F.heat > .8 ? 1.1 : 0); if (hot > .01) { gl.depthMask(false); use(T, {uTime: now, uAmt: hot * .34 * Math.min(1, age), uTint: F.heat > .8 ? [1, .8, .76] : [1, 1, 1]}); for (let i = 0; i < 7; i++) { gl.uniform4f(T.u.uS, Math.sin(i * 2.4) * .8, Math.cos(i * 2.4) * .6, i / 7, .16 + (i % 3) * .03); tri(steam); } gl.depthMask(true); }
    },
    get name() { return cur?.name; }, get busy() { return !!old; }
  };
}
export {inner};
