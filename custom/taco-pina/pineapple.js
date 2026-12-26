// A pineapple drawn live in WebGL. It turns, comes apart in nine slices, and lights up like the neon sign in the restaurant.
// No libraries. The skin, the flesh and the glow are all worked out in the shader.
export const SLICES = 9;
const H = 1.9, TAU = Math.PI * 2;

const SHARED = `
const float TAU = 6.2831853; const float H = 1.9;
float prof(float v) { float t = (v * 2. - 1.) * .95; return .72 * pow(1. - pow(abs(t), 2.6), .4545) * (1. - .07 * t); }
// Two families of spirals cross, and every crossing makes one diamond
vec4 cell(vec2 uv) { vec2 ab = vec2(13. * uv.x + 7. * uv.y, 13. * uv.x - 7. * uv.y); return vec4(fract(ab) - .5, floor(ab)); }
float lump(vec2 uv) {
  vec2 q = cell(uv).xy; float d = max(abs(q.x), abs(q.y)) * 2., up = (q.x - q.y) * .7071, side = (q.x + q.y) * .7071;
  float thorn = (1. - smoothstep(.0, .12, abs(side) + max(0., up) * .28)) * smoothstep(-.3, -.08, up) * (1. - smoothstep(.1, .34, up));
  return 1. - smoothstep(.3, 1., d) + thorn * .55;
}
vec3 skin(vec2 uv, float rho) { float r = (prof(uv.y) + .062 * lump(uv)) * rho, a = uv.x * TAU; return vec3(r * cos(a), (uv.y - .5) * H, r * sin(a)); }
mat3 turn(float a, vec2 tilt) {
  float c = cos(a), s = sin(a), cx = cos(tilt.x), sx = sin(tilt.x), cz = cos(tilt.y), sz = sin(tilt.y);
  return mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx) * mat3(cz, sz, 0., -sz, cz, 0., 0., 0., 1.) * mat3(c, 0., -s, 0., 1., 0., s, 0., c);
}`;
const VERT = `#version 300 es
precision highp float; precision highp int;
in vec4 aA; in vec4 aB; in vec3 aN;
uniform mat4 uVP; uniform vec4 uS[9]; uniform float uRot, uScale; uniform vec2 uTilt; uniform vec3 uMove;
out vec2 vUV; out float vRho; out vec3 vN, vW; flat out int vKind, vSlice;
${SHARED}
void main() {
  vKind = int(aA.x + .5); vSlice = int(aB.w + .5); vUV = aA.yz; vRho = aA.w; vec4 s = uS[vSlice];
  vec3 p = vKind < 2 ? skin(aA.yz, aA.w) : aB.xyz; mat3 spin = turn(uRot + s.w, vec2(0.)), lean = turn(0., uTilt);
  p = lean * (spin * p + s.xyz); vN = lean * spin * aN; vW = p; gl_Position = uVP * vec4(p * uScale + uMove, 1.);
}`;
const FRAG = `#version 300 es
precision highp float; precision highp int;
in vec2 vUV; in float vRho; in vec3 vN, vW; flat in int vKind, vSlice;
uniform vec4 uS[9]; uniform float uRot, uNeon, uGlow, uOpen; uniform int uHot; uniform vec2 uTilt; uniform vec3 uSun, uSunC, uSky, uRim, uEye;
out vec4 frag;
${SHARED}
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
vec3 tube(vec3 c, float d) { return c * (exp(-d * 7.) * .75 + smoothstep(.34, .05, d) * 1.1) + vec3(1., .96, .92) * smoothstep(.1, .0, d) * .85; }
void main() {
  vec3 n = normalize(vN), v = normalize(uEye - vW), alb, neon = vec3(0.); float shine = .25, dark = 1.;
  // The sign on the wall runs from pink through orange to yellow
  float g = clamp(.5 + (vW.x - vW.y) * .46, 0., 1.); vec3 sign = mix(mix(vec3(1., .12, .5), vec3(1., .3, .12), smoothstep(.12, .55, g)), vec3(1., .78, .12), smoothstep(.5, .95, g));
  if (vKind == 0) {
    vec2 e = vec2(.0009, .0022); mat3 m = turn(uRot + uS[vSlice].w, vec2(0.)); m = turn(0., uTilt) * m;
    n = normalize(m * cross(skin(vUV + vec2(0., e.y), 1.) - skin(vUV - vec2(0., e.y), 1.), skin(vUV + vec2(e.x, 0.), 1.) - skin(vUV - vec2(e.x, 0.), 1.)));
    vec4 c = cell(vUV); float d = max(abs(c.x), abs(c.y)) * 2., pil = 1. - smoothstep(.3, 1., d), up = (c.x - c.y) * .7071, side = (c.x + c.y) * .7071, r = hash(vec2(c.z - c.w, mod(c.z, 13.)));
    alb = mix(vec3(.78, .43, .05), vec3(1., .74, .16), pil) * (.88 + r * .24);
    alb = mix(alb, vec3(.5, .6, .12) * (.8 + r * .4), smoothstep(.42, 1.05, vUV.y + (r - .5) * .22) * .62);
    alb = mix(alb, vec3(.24, .2, .04), smoothstep(.8, .97, d));
    float th = (1. - smoothstep(.0, .1, abs(side) + max(0., up) * .3)) * smoothstep(-.26, -.1, up) * (1. - smoothstep(.12, .32, up)); alb = mix(alb, mix(vec3(.5, .3, .1), vec3(.96, .82, .5), smoothstep(-.1, .28, up)), th * .9);
    dark = mix(.5, 1., pil); shine = .5 * pil; neon = tube(sign, 1. - d);
  } else if (vKind == 1) {
    float a = vUV.x * TAU, fib = noise(vec2(cos(a), sin(a)) * 17. + vRho * 1.4), fine = noise(vec2(a * 34., vRho * 3.));
    alb = mix(vec3(1., .9, .42), vec3(1., .74, .13), smoothstep(.15, .95, vRho)); alb *= .9 + .14 * fib + .1 * (fine - .5);
    float eyes = smoothstep(.62, 1., cos(a * 13. + float(vSlice) * 1.7)) * smoothstep(.56, .7, vRho) * (1. - smoothstep(.76, .92, vRho)); alb = mix(alb, vec3(.96, .6, .08), eyes * .55);
    float core = 1. - smoothstep(.2, .235, vRho); alb = mix(alb, vec3(1., .95, .66) * (.93 + .07 * fine), core); alb = mix(alb, vec3(.95, .68, .16), smoothstep(.022, .0, abs(vRho - .23)) * .7);
    alb = mix(alb, vec3(.56, .36, .06), smoothstep(.945, .985, vRho)); shine = .55; dark = mix(.35, 1., smoothstep(0., .3, uOpen)); neon = sign * (smoothstep(.1, .0, abs(vRho - .95)) + .35 * smoothstep(.06, .0, abs(vRho - .23)));
  } else if (vKind == 2) {
    if (!gl_FrontFacing) n = -n; float x = abs(vUV.x), s = vUV.y;
    alb = mix(vec3(.06, .3, .13), vec3(.4, .66, .2), smoothstep(.0, 1., s) * .75 + vRho * .2); alb = mix(alb, vec3(.76, .86, .42), smoothstep(.72, 1., x) * .5); alb *= .86 + .14 * sin(vUV.x * 26.);
    dark = mix(.42, 1., smoothstep(.0, .34, s)); shine = .4; neon = tube(vec3(.12, 1., .34), min(1. - x, (1. - s) * 1.6)) * 1.05;
  } else {
    float b = step(.5, fract(vUV.y * 7. + vUV.x * 1.)); alb = mix(vec3(1.), vec3(.93, .15, .42), b); shine = .5; neon = vec3(1.02, .99, .95);
  }
  float dif = max(dot(n, uSun), 0.), wrap = max((dot(n, uSun) + .45) / 1.45, 0.), sky = .5 + .5 * n.y, rim = pow(1. - max(dot(n, v), 0.), 3.); vec3 h = normalize(uSun + v);
  vec3 day = alb * dark * (uSky * (.45 + .55 * sky) + uSunC * (dif * .75 + wrap * .3)) + uSunC * pow(max(dot(n, h), 0.), 42.) * shine + uRim * rim * .75 * dark;
  if (vKind == 1) day = alb * dark * (.6 + .36 * dif) + uSunC * pow(max(dot(n, h), 0.), 42.) * .1 + uRim * rim * .12;
  if (uHot == vSlice) day *= 1.16;
  vec3 night = alb * dark * (vec3(.05, .055, .16) + uSky * .1) + vec3(.35, .4, .9) * rim * .16 + neon * uGlow; vec3 col = mix(day, night, uNeon);
  col = col / (1. + max(vec3(0.), col - .82) * .55); frag = vec4(col, 1.);
}`;

/* Everything below makes the mesh: skin, cut faces, leaves and a straw */
function build() {
  const vert = [], idx = []; let n = 0; const add = (k, u, v, rho, x, y, z, s, nx = 0, ny = 1, nz = 0) => { vert.push(k, u, v, rho, x, y, z, s, nx, ny, nz); return n++; }, quad = (a, b, c, d) => idx.push(a, b, c, b, d, c);
  const AROUND = 182, UP = 13;
  for (let s = 0; s < SLICES; s++) {
    const v0 = s / SLICES, v1 = (s + 1) / SLICES, rows = [];
    for (let j = 0; j <= UP; j++) rows.push(Array.from({length: AROUND + 1}, (_, i) => add(0, i / AROUND, v0 + (v1 - v0) * j / UP, 1, 0, 0, 0, s)));
    for (let j = 0; j < UP; j++) for (let i = 0; i < AROUND; i++) quad(rows[j][i], rows[j][i + 1], rows[j + 1][i], rows[j + 1][i + 1]);
    for (const [v, ny] of [[v0, -1], [v1, 1]]) { const ring = [0, .24, .6, .94, 1].map(rho => Array.from({length: AROUND + 1}, (_, i) => add(1, i / AROUND, v, rho, 0, 0, 0, s, 0, ny, 0))); for (let j = 0; j < 4; j++) for (let i = 0; i < AROUND; i++) quad(ring[j][i], ring[j][i + 1], ring[j + 1][i], ring[j + 1][i + 1]); }
  }
  const rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); }, mix = (a, b, t) => a + (b - a) * t, LEAVES = 52, SEG = 11, top = SLICES - 1;
  for (let i = 0; i < LEAVES; i++) {
    const t = i / (LEAVES - 1), a = i * 2.39996 + rnd(i) * .3, ca = Math.cos(a), sa = Math.sin(a), len = mix(.56, 1.12, t ** .75) * (.88 + rnd(i + 50) * .24), e0 = mix(.75, 1.52, t ** .8), e1 = mix(-.35, 1.34, t ** .9), w = mix(.115, .085, t); let r = mix(.33, .03, t), y = H / 2 - .07 + t * .12; const rows = [];
    for (let j = 0; j <= SEG; j++) {
      const s = j / SEG, e = mix(e0, e1, s ** 1.5), wide = w * Math.min(1, .55 + s * 2.4) * (1 - s ** 2.4) ** .8, cy = Math.cos(e), sy = Math.sin(e), row = [];
      // Each leaf is a shallow gutter: the edges sit a little higher than the middle
      for (const x of [-1, -.5, 0, .5, 1]) { const lift = wide * .42 * x * x, rr = r - sy * lift, nn = [-sy * ca - sa * x * .7, cy, -sy * sa + ca * x * .7]; row.push(add(2, x, s, rnd(i + 9), rr * ca - sa * wide * x, y + cy * lift, rr * sa + ca * wide * x, top, ...nn)); }
      rows.push(row); r += Math.cos(e) * len / SEG; y += Math.sin(e) * len / SEG;
    }
    for (let j = 0; j < SEG; j++) for (let k = 0; k < 4; k++) quad(rows[j][k], rows[j][k + 1], rows[j + 1][k], rows[j + 1][k + 1]);
  }
  // Straw
  const dir = [.6, .78, .18], base = [.3, .62, .24], l = Math.hypot(...dir), D = dir.map(x => x / l), P = [D[1], -D[0], 0], pl = Math.hypot(...P); P.forEach((x, i) => { P[i] = x / pl; }); const Q = [D[1] * P[2] - D[2] * P[1], D[2] * P[0] - D[0] * P[2], D[0] * P[1] - D[1] * P[0]], rows = [];
  for (let j = 0; j <= 12; j++) rows.push(Array.from({length: 17}, (_, i) => { const a = i / 16 * TAU, nn = [0, 1, 2].map(k => P[k] * Math.cos(a) + Q[k] * Math.sin(a)), p = [0, 1, 2].map(k => base[k] + D[k] * j / 12 * 1.12 + nn[k] * .048); return add(3, i / 16, j / 12, 0, ...p, top, ...nn); }));
  for (let j = 0; j < 12; j++) for (let i = 0; i < 16; i++) quad(rows[j][i], rows[j][i + 1], rows[j + 1][i], rows[j + 1][i + 1]);
  return [new Float32Array(vert), new Uint32Array(idx)];
}

export function makePineapple(canvas) {
  const gl = canvas.getContext('webgl2', {antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance'}); if (!gl) return null;
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; }, prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog)); gl.useProgram(prog);
  const [vert, idx] = build(); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, vert, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  [['aA', 4, 0], ['aB', 4, 16], ['aN', 3, 32]].forEach(([name, size, at]) => { const l = gl.getAttribLocation(prog, name); if (l < 0) return; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 44, at); });
  const u = {}; for (let i = 0; i < gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(prog, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(prog, n); }
  gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
  const EYE = 9, F = 1 / Math.tan(.2618), off = new Float32Array(SLICES * 4); let W = 1, HH = 1, last = null;
  return {
    resize(w, h, ratio) { W = w; HH = h; canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); },
    // s: {rot, scale, x, y, tilt, lean, slices: [[x, y, z, turn]…], neon, glow, open, hot, sun, sunC, sky, rim}
    draw(s) {
      last = s; gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(u.uVP, false, [F * HH / W, 0, 0, 0, 0, F, 0, 0, 0, 0, -1.25, -1, 0, 0, EYE * 1.25 - 4.5, EYE]); s.slices.forEach((q, i) => off.set(q, i * 4)); gl.uniform4fv(u.uS, off);
      gl.uniform1f(u.uRot, s.rot); gl.uniform1f(u.uScale, s.scale); gl.uniform2f(u.uTilt, s.tilt, s.lean ?? 0); gl.uniform3f(u.uMove, s.x, s.y, 0); gl.uniform1f(u.uNeon, s.neon); gl.uniform1f(u.uGlow, s.glow); gl.uniform1f(u.uOpen, s.open); gl.uniform1i(u.uHot, s.hot ?? -1);
      const l = Math.hypot(...s.sun); gl.uniform3f(u.uSun, ...s.sun.map(x => x / l)); gl.uniform3f(u.uSunC, ...s.sunC); gl.uniform3f(u.uSky, ...s.sky); gl.uniform3f(u.uRim, ...s.rim); gl.uniform3f(u.uEye, -s.x / s.scale, -s.y / s.scale, EYE / s.scale); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0);
    },
    // Where a point on a slice lands on the page, in CSS pixels
    spot(i, side) { const s = last, q = s.slices[i], x0 = q[0] + side * .8, y0 = ((i + .5) / SLICES - .5) * H + q[1], lc = Math.cos(s.lean ?? 0), ls = Math.sin(s.lean ?? 0), x = x0 * lc - y0 * ls, y = x0 * ls + y0 * lc, c = Math.cos(s.tilt), n = Math.sin(s.tilt), X = x * s.scale + s.x, Y = y * c * s.scale + s.y, Z = EYE - y * n * s.scale; return [W / 2 + X * F / Z * HH / 2, HH / 2 - Y * F / Z * HH / 2]; }
  };
}
