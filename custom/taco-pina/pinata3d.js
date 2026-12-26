// A pineapple piñata on a rope. Every strip of crepe paper is its own piece, so hits tear some off and the last one sets them all free.
import {EYE, NOISE, SEE, buffer, context, dice, grid, indexes, lens, pose, program, rgb} from '../gl.js';

const H = 1.95, ROWS = 30, HITS = 5;
const PROF = `float prof(float v) { float t = (v * 2. - 1.) * .95; return .74 * pow(max(0., 1. - pow(abs(t), 2.5)), .46) * (1. - .08 * t); }`;
const prof = v => { const t = (v * 2 - 1) * .95; return .74 * Math.max(0, 1 - Math.abs(t) ** 2.5) ** .46 * (1 - .08 * t); };
// iA: around, up, kind (0 skin, 1 leaf), seed. iB: color, when it tore off. iF: which way it flies, how fast it spins.
const STRIP_V = `#version 300 es
precision highp float; precision highp int; in vec2 aP; in vec4 iA, iB, iF; uniform mat4 uVP, uM; uniform float uTime, uBlow; uniform vec3 uSway; out vec3 vN, vC, vW; out vec2 vU; out float vShade;
${PROF}
vec3 spin(vec3 p, float a, float b) { float c = cos(a), s = sin(a), d = cos(b), e = sin(b); p.yz = mat2(c, s, -s, c) * p.yz; p.xy = mat2(d, e, -e, d) * p.xy; return p; }
vec3 place(vec2 q) {
  float t = q.y * .5 + .5, a = iA.x, sd = iA.w; vec3 out_ = vec3(cos(a), 0., sin(a)), side = vec3(-sin(a), 0., cos(a));
  if (iA.z > .5) { // Crown: long leaves that arch over
    float l = .62 + .5 * fract(sd * 7.3), lean = .22 + iA.y * 1.05, k = t * t; return vec3(0., ${(H / 2 - .04).toFixed(3)}, 0.) + out_ * (.1 + l * t * sin(lean) + k * .26 * iA.y) + vec3(0., l * t * cos(lean) - k * .34 * iA.y, 0.) + side * q.x * .085 * (1. - k * .92) + out_ * sin(uTime * 2.2 + sd * 20.) * .018 * t + uSway * -.12 * k; }
  float r = prof(iA.y), len = .17 + .05 * fract(sd * 5.1), curl = t * t, w = .5 * 6.2832 * r / 62. * 1.5; float wind = sin(uTime * 3. + a * 3. + iA.y * 9. + sd * 6.) * .014 + clamp(dot(uSway, out_) * -.03, -.06, .2), v2 = iA.y - len * t / ${H};
  // Each strip follows the curve of the fruit down, then flicks out at the end
  return vec3(0., (v2 - .5) * ${H} + curl * .03, 0.) + out_ * (max(prof(v2), r * .84) + .014 + curl * (.075 + .05 * fract(sd * 3.7) + wind)) + side * q.x * w * (1. - .12 * t);
}
void main() {
  vec3 p = place(aP), n = cross(place(aP + vec2(.05, 0.)) - p, place(aP + vec2(0., .05)) - p); float age = iB.w > 0. ? max(uTime - iB.w, 0.) : 0.; vec4 W;
  if (age > 0.) { vec3 mid_ = place(vec2(0.)), q = spin(p - mid_, age * iF.w * 5., age * iF.w * 3.1) * (1. + .25 * uBlow); n = spin(n, age * iF.w * 5., age * iF.w * 3.1); float drag = 1. - exp(-age * 1.9); vec3 fly = iF.xyz * drag / 1.9 * (1. + uBlow * 1.4); fly.y -= 1.35 * (age - drag / 1.9) ; fly.x += sin(age * 4. + iA.w * 9.) * .12 * age; W = uM * vec4(mid_, 1.); W.xyz += fly + mat3(uM) * q; } else W = uM * vec4(p, 1.);
  vW = W.xyz; vN = normalize(mat3(uM) * n); vC = iB.rgb; vU = aP; vShade = iA.z > .5 ? .65 + .35 * (aP.y * .5 + .5) : .58 + .42 * smoothstep(-1., .7, aP.y); if (age > 0.) vShade = 1.; gl_Position = uVP * W;
}`;
const STRIP_F = `#version 300 es
precision highp float; in vec3 vN, vC, vW; in vec2 vU; in float vShade; out vec4 frag;
void main() { vec3 v = normalize(vec3(0., 0., ${EYE}.) - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; vec3 L = normalize(vec3(-.5, .75, .8)), L2 = normalize(vec3(.8, -.2, .5)); float pleat = .93 + .07 * sin(vU.x * 14.), d = max(dot(n, L), 0.), w = dot(n, L) * .5 + .5, back = max(dot(-n, L), 0.); vec3 c = vC * pleat * vShade * (d * vec3(1.15, 1.05, .92) + w * .5 + .16 + back * .35) + vC * max(dot(n, L2), 0.) * vec3(1., .35, .6) * .35; frag = vec4(pow(c / (1. + max(c.r, max(c.g, c.b)) * .1), vec3(1. / 2.2)), 1.); }`;
// Under the paper there's a papier-mâché shell, so there are no gaps
const CORE_V = `#version 300 es
precision highp float; in vec2 aP; uniform mat4 uVP, uM; out vec3 vN, vW; out vec2 vU;
${PROF}
vec3 at(vec2 q) { float a = q.x * 3.14159265, v = q.y * .5 + .5; float r = prof(v) * .985; return vec3(cos(a) * r, (v - .5) * ${H}, sin(a) * r); }
void main() { vec2 q = aP; vec3 p = at(q); vec4 W = uM * vec4(p, 1.); vN = normalize(mat3(uM) * cross(at(q + vec2(0., .01)) - p, at(q + vec2(.01, 0.)) - p)); vW = W.xyz; vU = q; gl_Position = uVP * W; }`;
const CORE_F = `#version 300 es
precision highp float; in vec3 vN, vW; in vec2 vU; out vec4 frag; uniform float uHurt;
${NOISE}
void main() { vec3 n = normalize(vN); float d = max(dot(n, normalize(vec3(-.5, .75, .8))), 0.), crack = smoothstep(.02 + uHurt * .035, .0, abs(fbm(vU * vec2(5., 3.) + 2.) - .5)) * step(.05, uHurt); vec3 c = mix(vec3(.55, .3, .09), vec3(.72, .5, .26), fbm(vU * 14.)); c = mix(c, vec3(.03, .01, .0), crack * min(1., uHurt)); frag = vec4(pow(c * (d * .8 + .3), vec3(1. / 2.2)), 1.); }`;

const COLORS = ['#ffcd3c', '#ff9d1c', '#ffcd3c', '#ffb52a', '#d81f69', '#ffcd3c', '#ff8a1c', '#ffcd3c', '#ffb52a', '#2bb3c9'].map(rgb), LEAVES = ['#1f9a4c', '#0f6b3c', '#37c06a', '#158a43'].map(rgb);

export function makePinata(canvas) {
  const gl = context(canvas); if (!gl) return null; const A = program(gl, STRIP_V, STRIP_F), B = program(gl, CORE_V, CORE_F), d = dice(7); let W = 1, HH = 1, unit = 1;
  const data = [], where = []; const add = (a, v, kind, c) => { data.push(a, v, kind, d(), ...c, 0, 0, 0, 0, 1); where.push([a, v, kind]); };
  for (let r = 0; r < ROWS; r++) { const v = .985 - r / ROWS * .97, n = Math.max(10, Math.round(prof(v) / .74 * 62)), c = COLORS[r % COLORS.length]; for (let i = 0; i < n; i++) add((i + (r % 2) * .5) / n * Math.PI * 2, v, 0, c); }
  for (let i = 0; i < 58; i++) add(i * 2.39996, i / 58, 1, LEAVES[i % 4]);
  const strips = new Float32Array(data), fresh = strips.slice(), count = strips.length / 12;
  const va = gl.createVertexArray(); gl.bindVertexArray(va); const [sv, si] = grid(3, 7); buffer(gl, A.p, sv, [['aP', 2]]); const buf = buffer(gl, A.p, strips, [['iA', 4], ['iB', 4], ['iF', 4]], 1, gl.DYNAMIC_DRAW), sn = indexes(gl, si);
  const vb = gl.createVertexArray(); gl.bindVertexArray(vb); const [cv, ci] = grid(48, 40); buffer(gl, B.p, cv, [['aP', 2]]); const cn = indexes(gl, ci); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
  const send = () => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, strips); };
  // Swing: two pendulum angles and a twist, all springy
  const s = {ax: 0, az: 0, vx: 0, vz: 0, turn: 0, vt: 0, squash: 0, hits: 0, blown: 0, drop: 0};
  const tear = (i, now, f, px, py) => { const [a, v] = where[i], o = i * 12; if (strips[o + 7]) return; const sp = .6 + d() * 1.4, x = Math.cos(a + s.turn); strips[o + 7] = now + (px === null ? d() * .07 : .001); strips.set([x * sp * f + (px ?? 0) * 1.5 + (d() - .5) * 2, (v - .4) * 2.2 * f + d() * 2.6 + (py ?? 0), Math.sin(a + s.turn) * sp * f + d() * 2 * f, .5 + d() * 1.6], o + 8); };
  return {
    gl, HITS, state: s, resize(w, h, r) { W = w; HH = h; unit = h / SEE; canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); },
    // x and y: where the stick landed, from -1 to 1 across the piñata. Returns true when it bursts.
    hit(x, y, now, far = 1) {
      if (s.blown) return false; s.hits++; const push = (1.45 + s.hits * .2) * far; s.vz += -(x >= 0 ? 1 : -1) * push * (.7 + Math.abs(x) * .3); s.vx += ((d() - .3) * .8 + .5) * far; s.vz *= far < 1 ? .8 : 1; s.vt += (x > 0 ? -1 : 1) * (3 + d() * 3); s.squash = 1;
      if (s.hits >= HITS) { s.blown = now; for (let i = 0; i < count; i++) tear(i, now, 2.1, null, 1); send(); return true; }
      const face = Math.PI / 2 - s.turn - x * .9, v = .5 + y * .4; let n = 34 + s.hits * 12; where.map(([a, q], i) => [Math.hypot(Math.sin((a - face) / 2) * 2, (q - v) * 2.2) + d() * .35, i]).sort((p, q) => p[0] - q[0]).slice(0, n).forEach(([, i]) => tear(i, now, 1, -Math.sign(x || 1) * -.6, .3)); send(); return false;
    },
    reset(now) { strips.set(fresh); send(); Object.assign(s, {ax: 0, az: .5, vx: 0, vz: 0, vt: 2, squash: 0, hits: 0, blown: 0, drop: now}); },
    draw(o, now, dt) {
      const K = 9.5; s.vz += (-K * Math.sin(s.az) - s.vz * .75) * dt; s.vx += (-K * Math.sin(s.ax) - s.vx * .9) * dt; s.az += s.vz * dt; s.ax += s.vx * dt; s.vt *= Math.exp(-dt * 1.1); s.turn += (s.vt + (o.idle ?? .25)) * dt; s.squash *= Math.exp(-dt * 9); const L = o.rope, k = o.s, fall = s.drop ? Math.max(0, 1 - (now - s.drop) / .7) : 0, topY = SEE / 2 + .3 + fall * fall * 4;
      // The rope is tied off above the screen, and the fruit hangs at the end of it
      const x = o.x + Math.sin(s.az) * L, y = topY - Math.cos(s.az) * Math.cos(s.ax) * L, z = Math.sin(s.ax) * L * .6; this.at = [W / 2 + x * unit, HH / 2 - y * unit, k * unit * .75]; this.tie = [W / 2 + o.x * unit, -20]; this.knot = [W / 2 + (x + Math.sin(s.az) * k * 1.02) * unit * (EYE / (EYE - z)), HH / 2 - (y + Math.cos(s.az) * k * 1.02) * unit];
      const M = pose({x, y, z, rz: s.az * -1 + Math.sin(now * 26) * s.squash * .05, rx: .1 + s.ax * .5, ry: -s.turn, s: k * (1 + s.squash * .06), sy: 1 - s.squash * .1}), VP = lens(W / HH);
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!s.blown) { gl.useProgram(B.p); gl.uniformMatrix4fv(B.u.uVP, false, VP); gl.uniformMatrix4fv(B.u.uM, false, M); gl.uniform1f(B.u.uHurt, s.hits / HITS * 1.2); gl.bindVertexArray(vb); gl.drawElements(gl.TRIANGLES, cn, gl.UNSIGNED_INT, 0); }
      gl.useProgram(A.p); gl.uniformMatrix4fv(A.u.uVP, false, VP); gl.uniformMatrix4fv(A.u.uM, false, M); gl.uniform1f(A.u.uTime, now); gl.uniform1f(A.u.uBlow, s.blown ? 1 : 0); const c = Math.cos(s.turn), n = Math.sin(s.turn), vx = -s.vz * L, vz = s.vx * L; gl.uniform3f(A.u.uSway, vx * c + vz * n, 0, -vx * n + vz * c); gl.bindVertexArray(va); gl.drawElementsInstanced(gl.TRIANGLES, sn, gl.UNSIGNED_INT, 0, count);
    }
  };
}
