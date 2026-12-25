// The Vía Piel patch, drawn live in WebGL: a flexible golden sheet with a clear film you can peel off.
// Units are inches, so the standard patch (3.25 x 2.125) and the XL (5 x 3) are in true proportion.
const VERT = `#version 300 es
precision highp float; precision highp int;
in vec2 aP;
uniform mat4 uVP, uM; uniform vec2 uSize; uniform float uTime, uFlex, uFlexY, uWave, uPeel, uFly, uLift; uniform int uKind;
out vec3 vW, vN; out vec2 vS; out float vCurl;
const float R = .3;
vec3 bendy(vec3 p) {
  float w = uWave * (sin(p.x * 1.7 + uTime * 1.1) * cos(p.y * 1.9 - uTime * .8) + .5 * sin(p.x * 3.1 - p.y * 2.3 + uTime * 1.7)); p.z += w;
  if (abs(uFlex) > .001) { float r = 1. / uFlex + p.z, a = p.x * uFlex; p.x = sin(a) * r; p.z = cos(a) * r - 1. / uFlex; }
  if (abs(uFlexY) > .001) { float r = 1. / uFlexY + p.z, a = p.y * uFlexY; p.y = sin(a) * r; p.z = cos(a) * r - 1. / uFlexY; }
  return p;
}
vec2 roll() { return normalize(vec2(-uSize.x, uSize.y * 1.25)); }
vec3 shape(vec2 q, out float curl) {
  vec3 p = vec3(q, 0.); curl = 0.;
  if (uKind == 1) {
    // The film rolls up around a cylinder that travels from the bottom right corner to the top left
    vec2 c = vec2(uSize.x, -uSize.y), u = roll(); float len = dot(vec2(-uSize.x, uSize.y) - c, u), t = uPeel * (len + 3.1416 * R), s = dot(q - c, u), k = t - s;
    if (k > 0.) { float a = k / R, along = a < 3.1416 ? t - R * sin(a) : t + (k - 3.1416 * R), z = a < 3.1416 ? R * (1. - cos(a)) : 2. * R + (k - 3.1416 * R) * .12; p.xy = q + u * (along - s); p.z = z; curl = min(a, 3.1416); }
    p.z += .03 + uLift; p = bendy(p); p += uFly * vec3(-2.6, 1.9, 2.4) + vec3(0., 0., uFly * uFly * 2.); return p;
  }
  p.z += uLift; return bendy(p);
}
void main() {
  // The film's mesh is lined up with the roll, so its rounded edge stays smooth
  vec2 q = aP * uSize; if (uKind == 1) { vec2 u = roll(), w = vec2(-u.y, u.x); q = u * aP.x * dot(abs(u), uSize) + w * aP.y * dot(abs(w), uSize); } float c, d; vec3 p = shape(q, c), px = shape(q + vec2(.004, 0.), d), py = shape(q + vec2(0., .004), d);
  mat3 m = mat3(uM); vN = normalize(m * cross(px - p, py - p)); vec4 w = uM * vec4(p, 1.); vW = w.xyz; vS = q; vCurl = c; gl_Position = uVP * w;
}`;
const FRAG = `#version 300 es
precision highp float; precision highp int;
in vec3 vW, vN; in vec2 vS; in float vCurl; out vec4 frag;
uniform vec2 uSize, uSpot; uniform float uTime, uFade, uGlow, uCool, uAlpha, uSpotOn, uExpose, uGloss, uBody; uniform int uKind; uniform vec3 uEye, uKey;
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
// A photo studio: a big window light above, a tall strip on the right, and a cold one behind on the left
vec3 studio(vec3 r) {
  float win = smoothstep(.42, .5, r.y) * smoothstep(.98, .9, r.y) * smoothstep(.62, .54, abs(r.x + .12)) * (1. - .85 * smoothstep(.022, .01, abs(r.x + .12))), strip = smoothstep(.085, .06, abs(r.x - .7)) * smoothstep(.8, .6, abs(r.y - .1)), cold = smoothstep(.2, .08, abs(r.x + .84)) * smoothstep(.9, .3, abs(r.y));
  return vec3(1., .94, .84) * (win * 5.5 + strip * 8.) + vec3(.36, .72, 1.) * cold * 5. * uCool + vec3(.05, .045, .07) + vec3(.16, .13, .1) * smoothstep(-.2, 1., r.y);
}
vec3 finish(vec3 c) { c *= uExpose; float m = max(c.r, max(c.g, c.b)); c *= 1. / (1. + m * .24); return pow(clamp(c + max(m - 1.6, 0.) * .12, 0., 1.), vec3(1. / 2.2)); }
void main() {
  float d = box(vS, uSize, .27), aa = fwidth(d); if (d > aa) discard; float edge = smoothstep(aa, -aa, d);
  vec3 v = normalize(uEye - vW), n = normalize(vN); bool front = dot(n, v) > 0.; if (!front) n = -n; float nv = max(dot(n, v), 0.), fres = pow(1. - nv, 5.);
  if (uKind == 1) {
    // Clear film: mostly reflections, with a bright cut edge and a hint of rainbow where it curls
    float f = .05 + .95 * fres, curl = smoothstep(.1, 1.3, vCurl), rim = smoothstep(-.035, -.008, d); vec3 s = studio(reflect(-v, n)), rain = .5 + .5 * cos(6.283 * (nv * 1.7 + vec3(0., .33, .67)));
    vec3 c = s * (f * .7 + curl * .035) + rain * curl * (.035 + s * .02) + vec3(.85, .93, 1.) * (rim * .32 + curl * .045 + uBody); float a = clamp(max(c.r, max(c.g, c.b)) + .02 + curl * .05, 0., .93);
    frag = vec4(min(pow(c, vec3(1. / 2.2)) * pow(a, .55), vec3(a)), a) * edge * uAlpha; return;
  }
  float tex = fwidth(vS.x) * 20.; vec2 g = vS * 20.; float weave = (.5 + .5 * sin(g.x * 6.283)) * (.5 + .5 * sin(g.y * 6.283)) * smoothstep(.7, .25, tex), cloud = noise(vS * 1.5 + 4.) * .55 + noise(vS * vec2(3.2, 5.)) * .3 + noise(vS * 13.) * .15;
  vec3 L = normalize(uKey), h = normalize(L + v), r = reflect(-v, n); float dif = max(dot(n, L), 0.), wrap = max((dot(n, L) + .5) / 1.5, 0.), lip = smoothstep(-.1, 0., d); vec3 col;
  if (!front || uKind == 2) {
    // The outside of the patch: soft white fabric
    vec3 a = vec3(.86, .83, .79) * (.9 + weave * .16) * (.96 + cloud * .06); col = a * (dif * .75 * vec3(1., .95, .88) + wrap * .3 + .14 + .1 * n.y) + studio(r) * (.012 + fres * .2) + vec3(.36, .72, 1.) * pow(1. - nv, 2.5) * .25 * uCool; col *= 1. - lip * .28;
  } else {
    // Gold gel: light goes in, bounces off the white fabric and comes back out. The longer the path, the deeper the amber.
    float path = .52 + cloud * .95 + smoothstep(-.42, 0., d) * .75 + (1. - nv) * 1.1 - weave * .16; vec3 T = exp(-vec3(.09, .56, 4.2) * path); T = mix(T, vec3(1.22, .98, .56) * (.95 + .07 * cloud), uFade);
    float beam = exp(-dot(vS - uSpot, vS - uSpot) * .9) * uSpotOn; col = T * (dif * .72 * vec3(1., .96, .9) + wrap * .16 + .05 + uGlow * .3 + beam * 1.05) + T * T * beam * .5;
    vec3 sky = studio(r); col += mix(sky, sky * vec3(1., .8, .42), .55 * (1. - fres)) * (.03 + .97 * fres) * .85 * uGloss + vec3(1., .94, .8) * (pow(max(dot(n, h), 0.), 60.) * .22 + pow(max(dot(n, h), 0.), 500.) * .9);
    vec2 id = floor(vS * 40.), q = fract(vS * 40.) - .5; float k = hash(id), tw = pow(.5 + .5 * sin(uTime * (1. + k * 2.4) + k * 60. + dot(v.xy, vec2(9., 7.)) * 6.), 16.); col += vec3(1., .8, .36) * step(.84, k) * tw * smoothstep(.26, .02, length(q + (vec2(hash(id + 3.), hash(id + 7.)) - .5) * .5)) * 2.2 * (1. - uFade) * smoothstep(1.5, .3, tex * 2.);
    col += vec3(.36, .72, 1.) * pow(1. - nv, 3.) * .42 * uCool; col += T * smoothstep(-.035, -.006, d) * .4;
  }
  frag = vec4(finish(col), 1.) * edge * uAlpha;
}`;
const DUST_V = `#version 300 es
precision highp float; in vec4 aD; uniform mat4 uVP, uM; uniform vec2 uSize; uniform float uTime, uDust, uPx; out float vA;
void main() { float life = fract(aD.w + uTime * (.05 + aD.z * .05)); vec3 p = vec3((aD.xy * 2. - 1.) * uSize, .1 + life * (1.6 + aD.z * 2.)); p.xy += vec2(sin(uTime * .7 + aD.w * 40.), cos(uTime * .6 + aD.z * 30.)) * .35 * life; p.y += life * life * 1.3; vec4 w = uM * vec4(p, 1.); gl_Position = uVP * w; gl_PointSize = uPx * (.6 + aD.z * 1.6) / gl_Position.w; vA = uDust * smoothstep(0., .12, life) * (1. - life); }`;
const DUST_F = `#version 300 es
precision highp float; in float vA; out vec4 frag; void main() { float r = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., r); a = a * a * vA; frag = vec4(vec3(1., .72, .18) * a, a * .35); }`;

export const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
export const pose = ({x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1}) => { const [a, b, c, d, e, f] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)]; const X = [1, 0, 0, 0, 0, a, b, 0, 0, -b, a, 0, 0, 0, 0, 1], Y = [c, 0, -d, 0, 0, 1, 0, 0, d, 0, c, 0, 0, 0, 0, 1], Z = [e, f, 0, 0, -f, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], m = mul(mul(X, Y), Z); for (let i = 0; i < 12; i++) m[i] *= s; m[12] = x; m[13] = y; m[14] = z; return m; };
export const lens = (aspect, eye = 9, fov = .5) => { const f = 1 / Math.tan(fov / 2), n = 1, far = eye * 3; return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, -(far + n) / (far - n), -1, 0, 0, eye * (far + n) / (far - n) - 2 * far * n / (far - n), eye]); };
export const program = (gl, v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } return {p, u}; };
export const grid = (nx, ny) => { const v = new Float32Array((nx + 1) * (ny + 1) * 2), i = new Uint32Array(nx * ny * 6); let k = 0; for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) { v[k++] = x / nx * 2 - 1; v[k++] = y / ny * 2 - 1; } k = 0; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = y * (nx + 1) + x; i.set([a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1], k); k += 6; } return [v, i]; };
export const SIZE = {std: [1.625, 1.0625], xl: [2.5, 1.5]}, EYE = 9;

export function makePatch(canvas) {
  const gl = canvas.getContext('webgl2', {antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance'}); if (!gl) return null;
  const A = program(gl, VERT, FRAG), D = program(gl, DUST_V, DUST_F), [v, idx] = grid(190, 130), va = gl.createVertexArray(), vd = gl.createVertexArray(), N = 170, dust = Float32Array.from({length: N * 4}, () => Math.random());
  gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); let l = gl.getAttribLocation(A.p, 'aP'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  gl.bindVertexArray(vd); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, dust, gl.STATIC_DRAW); l = gl.getAttribLocation(D.p, 'aD'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0);
  gl.clearColor(0, 0, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); let W = 1, H = 1, ratio = 1;
  return {
    gl, resize(w, h, r) { W = w; H = h; ratio = r; canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); },
    clear() { gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); },
    // One patch. s: pose fields, size 'std' | 'xl', and the look (peel, fly, fade, flex, glow…)
    draw(s, time) {
      const VP = lens(W / H, EYE), M = pose(s), S = SIZE[s.size ?? 'std'], u = A.u; gl.useProgram(A.p); gl.bindVertexArray(va); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
      gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniformMatrix4fv(u.uM, false, M); gl.uniform2f(u.uSize, ...S); gl.uniform1f(u.uTime, time); gl.uniform3f(u.uEye, 0, 0, EYE); gl.uniform3f(u.uKey, ...(s.key ?? [-.35, .75, .8]));
      const f = (n, x) => gl.uniform1f(u[n], x); f('uFlex', s.flex ?? 0); f('uFlexY', s.flexY ?? 0); f('uWave', s.wave ?? .02); f('uPeel', s.peel ?? 0); f('uFly', 0); f('uLift', 0); f('uFade', s.fade ?? 0); f('uGlow', s.glow ?? 1); f('uCool', s.cool ?? 1); f('uAlpha', s.alpha ?? 1); f('uSpotOn', s.spotOn ?? 0); f('uExpose', s.expose ?? 1); f('uGloss', s.gloss ?? 1); f('uBody', s.body ?? 0); gl.uniform2f(u.uSpot, ...(s.spot ?? [0, 0]));
      const go = k => { gl.uniform1i(u.uKind, k); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0); };
      if (s.layers) { const g = s.layers; f('uLift', -g); go(2); f('uLift', 0); go(0); if (s.film !== false) { gl.depthMask(false); f('uFly', 0); f('uPeel', 0); f('uLift', g); go(1); gl.depthMask(true); } return; }
      f('uLift', -.05); go(2); f('uLift', 0); go(0); if (s.film !== false && (s.fly ?? 0) < 1) { gl.depthMask(false); f('uFly', s.fly ?? 0); f('uAlpha', (s.alpha ?? 1) * (1 - (s.fly ?? 0))); go(1); gl.depthMask(true); }
      if (s.dust > .01) { gl.useProgram(D.p); gl.bindVertexArray(vd); gl.depthMask(false); gl.uniformMatrix4fv(D.u.uVP, false, VP); gl.uniformMatrix4fv(D.u.uM, false, M); gl.uniform2f(D.u.uSize, ...S); gl.uniform1f(D.u.uTime, time); gl.uniform1f(D.u.uDust, s.dust * (s.alpha ?? 1)); gl.uniform1f(D.u.uPx, H * ratio * .1 * (s.s ?? 1)); gl.drawArrays(gl.POINTS, 0, N); gl.depthMask(true); }
    }
  };
}
