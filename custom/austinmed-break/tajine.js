// A hand-painted tajine in 3D. Drag the lid up to lift it, or sideways to turn it. No libraries: the shapes are turned like pots on a wheel, and the glaze is painted by the shader.
import {context, program, buffer, indexes, NOISE} from '../gl.js';
import {clamp, calm, phone, watch} from '../kit/kit.js';
const {PI, sin, cos, sqrt} = Math;
// Smooth curve through the points of a profile: [distance from the middle, height]
const curve = (P, n = 7) => { const out = []; for (let i = 0; i < P.length - 1; i++) { const [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]]; for (let k = 0; k < n; k++) { const t = k / n, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); out.push([Math.max(0, f(0)), f(1)]); } } out.push(P.at(-1)); return out; };
const turned = (P, seg = 96) => { let s = 0; const L = P.map(([r, y], i) => { if (i) s += Math.hypot(r - P[i - 1][0], y - P[i - 1][1]); return s; }), v = [], idx = []; P.forEach(([r, y], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dr = b[0] - a[0], dy = b[1] - a[1], q = Math.hypot(dr, dy) || 1; for (let j = 0; j <= seg; j++) { const t = j / seg * 2 * PI; v.push(r * cos(t), y, r * sin(t), dy / q * cos(t), -dr / q, dy / q * sin(t), t, L[i] / s, r); } }); for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j; idx.push(a, a + seg + 1, a + 1, a + 1, a + seg + 1, a + seg + 2); } return [new Float32Array(v), new Uint32Array(idx), s]; };
const LID = curve([[1.84, .70], [1.93, .74], [1.93, .84], [1.80, .93], [1.55, 1.16], [1.22, 1.55], [.90, 2.06], [.62, 2.62], [.43, 3.08], [.34, 3.32], [.36, 3.42], [.50, 3.52], [.575, 3.66], [.52, 3.82], [.33, 3.93], [0, 3.96]]);
const DISH = curve([[0, 0], [1.0, 0], [1.10, .03], [1.08, .12], [1.26, .22], [1.66, .40], [1.98, .60], [2.10, .74], [2.10, .82], [2.02, .85], [1.95, .80], [1.86, .66], [1.55, .52], [0, .50]]);
const BALLS = [[.60, -.30, .27], [-.26, -.63, .25], [-.02, .10, .26], [.06, .74, .24], [-.80, .24, .22], [.50, -.70, .22], [.84, .06, .22]], SAUCE = .69;
const VERT = `#version 300 es
in vec3 aP, aN, aU; uniform mat4 uV, uM; out vec3 vW, vN, vU, vO; void main() { vec4 w = uM * vec4(aP, 1.); vW = w.xyz; vN = mat3(uM) * aN; vU = aU; vO = aP; gl_Position = uV * w; }`;
const FRAG = `#version 300 es
precision highp float; in vec3 vW, vN, vU, vO; out vec4 o; uniform int uK; uniform vec3 uEye, uSky, uKey; uniform float uT, uLen, uOpen; uniform sampler2D uTex;
${NOISE}
const float TAU = 6.2831853; const vec3 CREAM = vec3(.86, .79, .64), COBALT = vec3(.022, .06, .36), SAFFRON = vec3(.92, .47, .025), GREEN = vec3(.025, .25, .17), CLAY = vec3(.46, .155, .07);
float ink(float d) { float w = fwidth(d) + .0025; return smoothstep(w, -w, d); }
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float box(vec2 p, vec2 b) { p = abs(p) - b; return max(p.x, p.y); }
float star8(vec2 p, float r) { return min(box(p, vec2(r)), box(rot(.7853982) * p, vec2(r))); }
// One picture in a band that goes round n times. y runs -1 to 1 up the band; x is stretched to match, so nothing looks squashed.
vec2 cell(float a, float n, float v, float lo, float hi, float R) { float y = (v - lo) / (hi - lo) * 2. - 1., h = (hi - lo) * uLen * .5; return vec2((fract(a / TAU * n) - .5) * TAU * R / n / h, y); }
vec3 glaze(float a, float v, float R) {
  vec3 c = CREAM; float wob = (noise(vec2(a * 9., v * 60.)) - .5) * .004; v += wob; a += (noise(vec2(v * 70., a * 11.)) - .5) * .012; vec2 p;
  if (v < .055) c = COBALT; else if (v < .068) c = CREAM;
  else if (v < .150) { p = cell(a, 34., v, .068, .150, R); float t = abs(p.x) * 1.5 + p.y * .92; c = mix(CREAM, COBALT, ink(t - .62)); c = mix(c, SAFFRON, ink(length(p - vec2(0., -.42)) - .24)); }
  else if (v < .162) c = COBALT; else if (v < .176) c = SAFFRON; else if (v < .188) c = COBALT;
  else if (v < .400) { p = cell(a, 11., v, .188, .400, R); vec2 q = p; q.x = abs(q.x); float half_ = .5 * TAU * R / 11. / ((.400 - .188) * uLen * .5); c = COBALT; vec2 e = q - vec2(half_, 0.); c = mix(c, GREEN, ink(abs(e.x) * 1.15 + abs(e.y) * .62 - .52)); c = mix(c, CREAM, ink(abs(e.x) * 1.15 + abs(e.y) * .62 - .34)); c = mix(c, CREAM, ink(star8(p, .60))); c = mix(c, SAFFRON, ink(star8(p, .44))); c = mix(c, COBALT, ink(star8(p, .27))); c = mix(c, CREAM, ink(length(p) - .13)); }
  else if (v < .412) c = CREAM; else if (v < .424) c = COBALT;
  else if (v < .492) { p = cell(a, 22., v, .424, .492, R); float z = abs(fract(p.y * .5 + abs(p.x) * .62) - .5); c = mix(CREAM, GREEN, ink(z - .235)); }
  else if (v < .504) c = COBALT; else if (v < .516) c = SAFFRON;
  else if (v < .745) { p = cell(a, 11., v, .516, .745, R); float g = .34 * sqrt(max(0., 1. - pow(abs(p.y + .12) / .92, 2.2))) * (1. - .35 * p.y); c = mix(CREAM, COBALT, ink(abs(p.x) - g)); c = mix(c, CREAM, ink(abs(p.x) - g * .62)); c = mix(c, SAFFRON, ink(abs(p.x) - g * .36)); c = mix(c, COBALT, ink(length(p - vec2(0., -.55)) - .09)); }
  else if (v < .762) c = COBALT; else if (v < .780) c = SAFFRON; else { p = cell(a, 12., v, .835, .905, R); c = COBALT; c = mix(c, CREAM, ink(length(p) - .52)); if (v > .955) c = SAFFRON; }
  return c;
}
vec3 skirt(float a, float v, float R) { vec3 c = CREAM; vec2 p; if (v < .295) return CLAY * 1.15; if (v < .318) return COBALT; if (v < .455) { p = cell(a, 26., v, .318, .455, R); c = mix(CREAM, COBALT, ink(abs(p.x) * 1.2 + abs(p.y) - .86)); c = mix(c, SAFFRON, ink(abs(p.x) * 1.2 + abs(p.y) - .40)); } else if (v < .475) c = COBALT; else if (v < .530) c = CREAM; else c = CLAY * 1.3; return c; }
// What the glaze reflects: a bright window up to the left, sky above, table below
vec3 room(vec3 r) { vec3 c = mix(vec3(.10, .055, .03), uSky * .85, smoothstep(-.25, .55, r.y)); vec2 w = vec2(dot(r, normalize(vec3(.75, 0., .66))) + .30, r.y - .46); float win = smoothstep(.17, .13, abs(w.x)) * smoothstep(.25, .20, abs(w.y)) * step(0., r.z + .35); win *= 1. - .75 * (smoothstep(.022, .012, abs(w.x)) + smoothstep(.022, .012, abs(w.y))); return c + uKey * win * 2.1; }
void main() {
  vec3 N = normalize(vN), V = normalize(uEye - vW), K = normalize(vec3(-.62, .92, .72)), col, spec = vec3(0.); bool inside = !gl_FrontFacing; if (inside) N = -N; float gloss = 1., ao = 1.;
  if (uK == 0) { if (inside) { col = CLAY * (.62 + .3 * fbm(vU.xy * vec2(8., 40.))); gloss = .12; } else { col = glaze(vU.x, vU.y, vU.z); ao = mix(.55, 1., smoothstep(0., .10, vU.y)) * mix(.72, 1., smoothstep(.0, .05, abs(vU.y - .77))); } }
  else if (uK == 1) { col = skirt(vU.x, vU.y, vU.z); if (vU.y > .56) { gloss = .55; ao = .55 + .45 * uOpen; } ao *= mix(.42, 1., smoothstep(.0, .42, vW.y)); }
  else if (uK == 2) { vec2 q = vO.xz / 1.9; float r = length(q); vec2 uv = q * .5 + .5 + .0035 * vec2(sin(uT * 1.7 + q.y * 11.), cos(uT * 1.3 + q.x * 12.)); vec3 t = texture(uTex, uv).rgb; col = pow(t, vec3(2.05)) * 1.32; float h = dot(t, vec3(.3, .6, .1)); vec2 g = vec2(dFdx(h), dFdy(h)); N = normalize(vec3(-g.x * 2.2 + (noise(q * 26. + uT * .35) - .5) * .32, 1., g.y * 2.2 + (noise(q * 24. - uT * .3) - .5) * .32)); gloss = .62; ao = (1. - .42 * smoothstep(.80, 1., r)) * (.30 + .70 * uOpen); }
  else { float n = fbm(vO.xz * 7. + vO.y * 9.), m = fbm(vO.xy * 15. + 3.); col = mix(vec3(.10, .032, .012), vec3(.27, .095, .032), n); col = mix(col, vec3(.40, .035, .010), smoothstep(.38, .70, m + (1. - vU.y) * .5 - .12) * .85); N = normalize(N + (vec3(fbm(vO.xy * 8.), fbm(vO.yz * 8.), fbm(vO.zx * 8.)) - .5) * .85); gloss = .55; ao = (.30 + .70 * uOpen) * smoothstep(-.55, .5, vU.y); }
  float mott = .90 + .2 * fbm(vec2(vU.x * 5., vU.y * 26.)); if (uK < 2) { col *= mott; N = normalize(N + .035 * (vec3(noise(vU.xy * vec2(14., 60.)), noise(vU.xy * vec2(17., 55.) + 9.), noise(vU.xy * vec2(12., 70.) + 4.)) - .5)); }
  float d = max(dot(N, K), 0.), wrap = max((dot(N, K) + .35) / 1.35, 0.); vec3 amb = mix(vec3(.20, .11, .06), uSky * .62, N.y * .5 + .5), L = uKey * (d * .82 + wrap * .22) + amb; vec3 H = normalize(K + V); float F = .035 + .965 * pow(1. - max(dot(N, V), 0.), 5.);
  spec = room(reflect(-V, N)) * F * 1.5 * gloss + uKey * pow(max(dot(N, H), 0.), 260.) * .9 * gloss + uKey * pow(max(dot(N, H), 0.), 30.) * .055 * gloss;
  vec3 c = col * L * ao + spec * ao; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); o = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.);
}`;
const STEAM_V = `#version 300 es
in vec4 aQ; uniform mat4 uV; uniform float uT; uniform vec2 uGo; out vec2 vQ; out float vA; void main() { float k = fract(uT * (.085 + aQ.w * .03) + aQ.z), a = aQ.z * 47.; vec3 at = vec3(sin(a) * 1.15 * (1. - k * .35) + sin(uT * .5 + a) * .16, .85 + k * 3.6, cos(a) * .9); float s = .55 + k * 1.45; vQ = aQ.xy; vA = smoothstep(0., .16, k) * (1. - k) * (1. - k); vec4 p = uV * vec4(at, 1.); p.xy += aQ.xy * s * vec2(uGo.x, uGo.y); gl_Position = p; }`;
const STEAM_F = `#version 300 es
precision highp float; in vec2 vQ; in float vA; out vec4 o; uniform float uT, uS; ${NOISE} void main() { float r = 1. - smoothstep(.1, 1., length(vQ)), n = fbm(vQ * 1.7 + vec2(0., -uT * .5) + vA * 5.); float a = r * r * smoothstep(.22, .85, n) * vA * uS; o = vec4(vec3(1., .985, .95) * a, a); }`;
const persp = (f, asp, n, r) => [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0], mult = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const look = (e, t) => { const n = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, x3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], z = n(e.map((v, i) => v - t[i])), x = n(x3([0, 1, 0], z)), y = x3(z, x), d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -d(x, e), -d(y, e), -d(z, e), 1]; };
const place = ({x = 0, y = 0, z = 0, spin = 0, lean = 0, s = 1}) => { const [a, b, c, d] = [cos(spin), sin(spin), cos(lean), sin(lean)]; return new Float32Array([c * a * s, d * a * s, -b * s, 0, -d * s, c * s, 0, 0, c * b * s, d * b * s, a * s, 0, x, y, z, 1]); };

// Puts a tajine on a canvas. opts: {texture, light(): {sky, key}, changed(open)}. Returns {lift(to), get open}
export const tajine = (canvas, {texture, light, changed = () => {}}) => {
  const gl = context(canvas); if (!gl) return null; let A, S; try { A = program(gl, VERT, FRAG); S = program(gl, STEAM_V, STEAM_F); } catch (e) { console.warn(e.message); return null; }
  const mesh = ([v, i, len]) => { const vao = gl.createVertexArray(); gl.bindVertexArray(vao); buffer(gl, A.p, v, [['aP', 3], ['aN', 3], ['aU', 3]]); return {vao, n: indexes(gl, i), len}; };
  const lid = mesh(turned(LID)), dish = mesh(turned(DISH)), sauce = mesh(turned([[0, SAUCE], [.6, SAUCE], [1.2, SAUCE], [1.89, SAUCE]].reverse().map(([r, y]) => [r, y]), 72)), ball = mesh(turned(Array.from({length: 17}, (_, i) => { const a = -PI / 2 + PI * i / 16; return [Math.max(0, cos(a)), sin(a)]; }), 28));
  const fog = gl.createVertexArray(), puffs = []; gl.bindVertexArray(fog); for (let i = 0; i < 16; i++) for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) puffs.push(x, y, i / 16, (i * 7 % 16) / 16); buffer(gl, S.p, new Float32Array(puffs), [['aQ', 4]]); gl.bindVertexArray(null);
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([170, 40, 20, 255])); const im = new Image(); im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); wake(); }; im.src = texture;
  let open = 0, to = 0, spin = .35, vs = 0, held = null, idle = true, was = false, W = 0, H = 0;
  // On a slow machine the picture gets a little coarser rather than jerky
  let fine = 1, late = 0; const fit = () => { const d = Math.min(phone() ? 2 : 1.75, devicePixelRatio || 1) * fine, w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; W = canvas.width = Math.round(w * d); H = canvas.height = Math.round(h * d); wake(); }; new ResizeObserver(fit).observe(canvas);
  const draw = (t, dt) => {
    if (!W) return; late = dt > .029 ? late + 1 : Math.max(0, late - 1); if (late > 22 && fine > .5) { fine *= .8; late = 0; fit(); } if (!held) { open += (to - open) * (calm ? 1 : 1 - Math.exp(-dt * 5)); if (Math.abs(to - open) < .0008) open = to; } spin += vs * dt + (idle && !calm && !held ? dt * .16 : 0); vs *= Math.exp(-dt * 2.6);
    const now = open > .5; if (now !== was) { was = now; changed(now); }
    // Far enough back that the lid stays in the picture once it's up
    const asp = W / H, f = 1 / Math.tan(.27), high = 6.9, wide = 6.3, back = Math.max(high * f / 2, wide * f / 2 / asp) * 1.02, tilt = .47, eye = [0, 2.95 + sin(tilt) * back, cos(tilt) * back], at = [0, 2.95, 0], V = mult(persp(f, asp, 1, 60), look(eye, at)), {sky, key} = light();
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(A.p); gl.uniformMatrix4fv(A.u.uV, false, V); gl.uniform3fv(A.u.uEye, eye); gl.uniform3fv(A.u.uSky, sky); gl.uniform3fv(A.u.uKey, key); gl.uniform1f(A.u.uT, t); gl.uniform1f(A.u.uOpen, clamp(open * 1.6)); gl.uniform1i(A.u.uTex, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    const put = (m, k, M) => { gl.bindVertexArray(m.vao); gl.uniform1i(A.u.uK, k); gl.uniform1f(A.u.uLen, m.len ?? 1); gl.uniformMatrix4fv(A.u.uM, false, M); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0); };
    put(dish, 1, place({spin})); if (open > .004) { put(sauce, 2, place({spin})); for (const [x, z, r] of BALLS) { const [a, b] = [cos(spin), sin(spin)], X = x * 1.75, Z = z * 1.75; put(ball, 3, place({x: a * X + b * Z, y: SAUCE + r * .22, z: -b * X + a * Z, spin: spin + x * 9, s: r})); } }
    const k = open * open * (3 - 2 * open), bob = calm ? 0 : sin(t * 1.4) * .035 * k; put(lid, 0, place({x: k * .95, y: .10 + k * 2.42 + bob, z: k * -.35, spin: spin + k * .5, lean: -k * .34}));
    const steam = clamp(open * 1.5) * .95 + (calm ? 0 : .05); if (steam > .01) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.useProgram(S.p); gl.bindVertexArray(fog); gl.uniformMatrix4fv(S.u.uV, false, V); gl.uniform1f(S.u.uT, t); gl.uniform1f(S.u.uS, steam); gl.uniform2f(S.u.uGo, f / asp, f); gl.drawArrays(gl.TRIANGLES, 0, 96); gl.depthMask(true); } gl.bindVertexArray(null); canvas.dataset.open = open.toFixed(2);
  };
  const wake = watch(canvas, draw), lift = x => { to = x; wake(); };
  canvas.addEventListener('pointerdown', e => { if (e.button) return; held = {x: e.clientX, y: e.clientY, from: open, spin, moved: 0, way: null, id: e.pointerId}; idle = false; wake(); });
  addEventListener('pointermove', e => { if (!held || e.pointerId !== held.id) return; const dx = e.clientX - held.x, dy = e.clientY - held.y; held.moved = Math.max(held.moved, Math.hypot(dx, dy)); if (!held.way && held.moved > 7) { held.way = Math.abs(dx) > Math.abs(dy) ? 'turn' : 'lift'; canvas.setPointerCapture?.(held.id); } if (held.way === 'turn') { const s = held.spin + dx / canvas.clientWidth * 4.2; vs = (s - spin) * 14; spin = s; } else if (held.way === 'lift') { open = clamp(held.from - dy / (canvas.clientHeight * .42)); to = open; } wake(); });
  const drop = () => { if (!held) return; const h = held; held = null; if (h.moved < 7) to = open > .5 ? 0 : 1; else if (h.way === 'lift') to = open > h.from ? (open > .18 ? 1 : 0) : (open < .82 ? 0 : 1); wake(); }; addEventListener('pointerup', drop); addEventListener('pointercancel', () => { if (held) { to = Math.round(open); held = null; wake(); } });
  return {lift, wake, get open() { return to > .5; }};
};
