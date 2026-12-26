// Small WebGL2 helpers shared by the custom sites. No libraries.
export const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
// Turn around x, then y, then z, scale, and move
export const pose = ({x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sy = 1}) => {
  const [a, b, c, d, e, f] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
  const m = mul(mul([1, 0, 0, 0, 0, a, b, 0, 0, -b, a, 0, 0, 0, 0, 1], [c, 0, -d, 0, 0, 1, 0, 0, d, 0, c, 0, 0, 0, 0, 1]), [e, f, 0, 0, -f, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  for (let i = 0; i < 12; i++) m[i] *= i > 3 && i < 8 ? s * sy : s; m[12] = x; m[13] = y; m[14] = z; return m;
};
// A camera looking down z from `eye` units away. At z = 0 it sees 2 * eye * tan(fov / 2) units from top to bottom.
export const EYE = 9, SEE = 2 * EYE * Math.tan(.25);
export const lens = (aspect, eye = EYE, fov = .5) => { const f = 1 / Math.tan(fov / 2), n = 1, far = eye * 3; return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, -(far + n) / (far - n), -1, 0, 0, eye * (far + n) / (far - n) - 2 * far * n / (far - n), eye]); };

export const context = canvas => canvas.getContext('webgl2', {antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance'});
export const program = (gl, vert, frag) => {
  const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } return {p, u};
};
// attrs: [[name, size]…] packed into one buffer. step 1 means one set per copy.
export const buffer = (gl, p, data, attrs, step = 0, use = gl.STATIC_DRAW) => { const b = gl.createBuffer(), stride = attrs.reduce((n, [, s]) => n + s, 0) * 4; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, use); let at = 0; for (const [name, size] of attrs) { const l = gl.getAttribLocation(p, name); if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, at); if (step) gl.vertexAttribDivisor(l, step); } at += size * 4; } return b; };
export const indexes = (gl, idx) => { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); return idx.length; };

// A flat grid from -1 to 1
export const grid = (nx, ny) => { const v = new Float32Array((nx + 1) * (ny + 1) * 2), i = new Uint32Array(nx * ny * 6); let k = 0; for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) { v[k++] = x / nx * 2 - 1; v[k++] = y / ny * 2 - 1; } k = 0; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = y * (nx + 1) + x; i.set([a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1], k); k += 6; } return [v, i]; };
// A cube with subdivided faces: position and face normal. Shaders round it into any lump of food.
export const cube = n => { const v = [], idx = []; for (let f = 0; f < 6; f++) { const ax = f >> 1, s = f & 1 ? 1 : -1, base = v.length / 6; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const p = [0, 0, 0], q = [0, 0, 0]; p[ax] = s; p[(ax + 1) % 3] = (i / n * 2 - 1) * s; p[(ax + 2) % 3] = j / n * 2 - 1; q[ax] = s; v.push(...p, ...q); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = base + j * (n + 1) + i; idx.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } } return [new Float32Array(v), new Uint16Array(idx)]; };

// The same "random" numbers every time, so a scene always looks the way it was checked
export const dice = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const rgb = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
export const NOISE = `
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return s; }`;

/* Food pieces: many copies of one lump, each stretched, rounded, bent, bumped and colored its own way.
   Each copy: iP (where it lands, delay), iQ (turn), iS (size, taper), iC (color, seed), iF (roundness, bend, bumps, shine). vT is the spot before the whole scene is turned. */
export const PIECE_V = `#version 300 es
precision highp float; precision highp int;
in vec3 aP, aN; in vec4 iP, iQ, iS, iC, iF; uniform mat4 uVP, uM; uniform float uIn, uOut, uFall; out vec3 vW, vN, vC, vL, vT; out vec2 vK;
vec3 qrot(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
vec3 lump(vec3 p) {
  vec3 s = mix(p, normalize(p) * 1.22, iF.x); s *= 1. + iF.z * (sin(s.x * 4.3 + iC.w * 40.) * sin(s.y * 5.1 + iC.w * 17.) * sin(s.z * 4.7 + iC.w * 29.) + .5 * sin(s.x * 9.7 + iC.w * 11.) * sin(s.z * 8.3)); s *= iS.xyz; s.yz *= 1. - iS.w * (s.x / max(iS.x, .001) * .5 + .5);
  float k = iF.y / max(iS.x, .001); if (abs(k) > .01) { float a = s.x * k, r = 1. / k - s.y; s.x = sin(a) * r; s.y = 1. / k - cos(a) * r; } return s;
}
void main() {
  vec3 t1 = aN.yzx, t2 = cross(aN, t1); vec3 p = lump(aP), n = normalize(cross(lump(aP + t1 * .02) - p, lump(aP + t2 * .02) - p));
  float t = uIn - iP.w, T = uFall, sd = iC.w; vec4 q = iQ; vec3 at = iP.xyz; float big = step(0., t);
  float air = clamp(1. - t / T, 0., 1.), down = max(t - T, 0.); at.y += 4.6 * (1. - (1. - air) * (1. - air)) * step(.0001, air) + .16 * abs(sin(down * 10.)) * exp(-down * 7.);
  float w = air * (3. + sd * 5.); q = normalize(vec4(q.xyz * cos(w) + vec3(sin(w), sin(w * .7), cos(w * .3) * sin(w)) * q.w * .6, q.w * cos(w)));
  if (uOut > 0.) { float o = max(uOut - h1(sd * 7.) * .12, 0.); at += vec3((h1(sd) - .5) * 5., 6.5 + h1(sd + 3.) * 3., (h1(sd + 5.) - .3) * 4.) * o - vec3(0., 9. * o * o, 0.); q = normalize(q + vec4(sin(o * 9. + sd), cos(o * 7.), sin(o * 5.), 0.) * o); big *= 1. - smoothstep(.45, .7, uOut); }
  vT = qrot(q, p) * big + at; vec4 W = uM * vec4(vT, 1.); vW = W.xyz; vN = normalize(mat3(uM) * qrot(q, n)); vC = iC.rgb; vL = p / max(iS.xyz, .001); vK = vec2(iF.w, sd); gl_Position = uVP * W;
}`;
// A unit quaternion turned by a around x, b around y and c around z
export const quat = (a, b, c) => { const [x, y, z] = [a / 2, b / 2, c / 2], [sx, cx, sy, cy, sz, cz] = [Math.sin(x), Math.cos(x), Math.sin(y), Math.cos(y), Math.sin(z), Math.cos(z)]; return [sx * cy * cz + cx * sy * sz, cx * sy * cz - sx * cy * sz, cx * cy * sz + sx * sy * cz, cx * cy * cz - sx * sy * sz]; };
