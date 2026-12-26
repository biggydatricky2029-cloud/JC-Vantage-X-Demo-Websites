// An egg fried on top of a mountain. The yolk is the sunrise, and it runs down the rock when you poke it.
import {NOISE, buffer, context, program} from '../gl.js';

const V = '#version 300 es\nin vec2 aP; void main() { gl_Position = vec4(aP, 0., 1.); }';
const F = `#version 300 es
precision highp float; precision highp int; out vec4 frag; uniform vec2 uAt, uWob; uniform float uUnit, uTime, uFall, uSpread, uSq, uRun, uGrow, uDay;
${NOISE}
float smin(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
// The summit is at (0, .645). Everything is measured in mountain heights.
float top(float x) { float a = abs(x); return .645 - 1.02 * pow(a, .9) + ((noise(vec2(x * 8. + 3., 1.)) - .5) * .09 + (noise(vec2(x * 23., 5.)) - .5) * .034) * smoothstep(.05, .26, a); }
float white(vec2 p) { vec2 q = p - vec2(0., .63); float th = atan(q.x, -q.y), r = length(q * vec2(1., .9)), R = (.318 + .018 * sin(th * 2. + 1.1) + .03 * sin(th * 5. + .4) + .021 * sin(th * 8. - 1.2) + .01 * sin(th * 13. + 2.)) * uSpread, crown = .674 - 4.5 * p.x * p.x, roof = -smin(-(top(p.x) + .03), -crown, .05); return smin(R - r, (roof - p.y) * .66, .035); }
vec2 heart() { return vec2(0., .67 + uFall) + uWob; }
// Where the yolk runs to: across, down to, how thick, how fast
const vec4 DRIP[6] = vec4[6](vec4(-.27, .285, .02, 1.7), vec4(-.165, .14, .029, 1.35), vec4(-.05, .245, .021, 2.4), vec4(.045, .06, .033, 1.05), vec4(.15, .21, .024, 1.9), vec4(.255, .3, .019, 1.5));
float yolk(vec2 p) {
  float r = .13 * uGrow * (1. - .2 * smoothstep(0., .5, uRun)); vec2 c = heart(), q = p - c; q = vec2(q.x / (1.07 + uSq), q.y / (.93 - uSq)); float d = length(q) - r;
  if (uRun > .001) for (int i = 0; i < 6; i++) { vec4 k = DRIP[i]; float g = clamp(uRun * k.w - float(i % 3) * .06, 0., 1.); g = 1. - (1. - g) * (1. - g); if (g < .002) continue; vec2 a = c + vec2(k.x * .24, -.03), b = mix(a, k.xy, g), pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.), w = .008 * sin(h * 13. + float(i) * 2.) * h; d = smin(d, length(pa - ba * h + vec2(w, 0.)) - mix(mix(.062, k.z * .86, smoothstep(0., .62, h)), k.z * 1.3, smoothstep(.74, 1., h)) * min(1., g * 5.), .075); }
  return d;
}
float domeW(vec2 p) { float d = white(p); return d <= 0. ? 0. : .034 * (1. - exp(-d / .016)) + .011 * fbm(p * 11.) * smoothstep(0., .06, d); }
float domeY(vec2 p) { float d = -yolk(p); if (d <= 0.) return 0.; float k = 1. - min(d / .118, 1.); return sqrt(1. - k * k) * .118; }
void main() {
  vec2 p = (gl_FragCoord.xy - uAt) / uUnit; float px = 1.4 / uUnit, e = .0032; vec2 c = heart(); vec3 rgb = vec3(0.); float a = 0.;
  // Sunlight behind everything
  float far = length(p - c), ang = atan(p.y - c.y, p.x - c.x), ray = .5 + .5 * sin(ang * 13. + uTime * .16) * sin(ang * 7. - uTime * .11), sun = uDay * uGrow; float glow = (exp(-far * 5.2) * 1.05 + exp(-far * 2.1) * .28 + ray * exp(-far * 3.4) * .34) * sun; rgb = vec3(1., .83, .42) * glow; a = min(glow * .8, 1.);
  // The mountain: one side in the light, one in the shade, and snow caught on every ledge
  float t = top(p.x), rock = smoothstep(0., px, t - p.y); if (rock > 0.) {
    float fold = .055 * sin(p.y * 15. + 1.) + .1 * (noise(vec2(p.y * 9., 3.)) - .5) - .05 * (.645 - p.y), side = smoothstep(-.004, .004, p.x - fold), crag = fbm(p * vec2(11., 7.) + 4.); vec3 lit = mix(vec3(.2, .075, .2), vec3(.86, .29, .16), uDay), dim = mix(vec3(.045, .022, .12), vec3(.17, .05, .19), uDay), stone = mix(lit, dim, side) * (.72 + crag * .56);
    float band = (p.y + p.x * mix(-.2, .26, side)) * 25. + noise(p * 7.) * 1.4, ledge = smoothstep(.62, .74, fract(band)) * smoothstep(.98, .9, fract(band)) * smoothstep(.36, .56, noise(vec2(p.x * 15., floor(band) * 3.7))); stone = mix(stone, mix(vec3(.3, .3, .55), mix(vec3(1., .86, .74), vec3(.52, .47, .74), side), uDay), ledge * .82);
    stone += vec3(1., .5, .12) * exp(-far * 6.5) * .5 * sun; rgb = mix(rgb, stone, rock); a = mix(a, 1., rock); }
  // Egg white
  float w = white(p), on = smoothstep(0., px, w); if (on > 0. && uSpread > .01) {
    float h = domeW(p); vec3 n = normalize(vec3(-(domeW(p + vec2(e, 0.)) - h) / e, -(domeW(p + vec2(0., e)) - h) / e, 1.05)), L = normalize(vec3(-.5, .75, .6)); float d = max(dot(n, L), 0.), s = pow(max(dot(n, normalize(L + vec3(0., 0., 1.))), 0.), 60.); vec3 col = mix(vec3(.6, .66, .82), vec3(1.), .3 + .75 * d) * mix(vec3(.5, .52, .85), vec3(1., .985, .95), uDay);
    float crisp = smoothstep(.026, .002, w) * smoothstep(.3, .62, fbm(p * 26.)) * smoothstep(.6, .45, p.y); col = mix(col, vec3(.78, .43, .13), crisp * .8); float near = yolk(p); col = mix(col, vec3(1., .62, .16), smoothstep(.075, 0., near) * .5 * uGrow); col *= 1. - .34 * smoothstep(.03, 0., near - .002) * step(0., near) * step(p.y, c.y); col += vec3(1.) * s * .55; rgb = mix(rgb, col, on); a = mix(a, 1., on); }
  // A raw egg on its way down
  if (uFall > .004) { vec2 q = p - c; float th = atan(q.y, q.x), r = .165 + .016 * sin(th * 3. + uTime * 9.) + .012 * sin(th * 4. - uTime * 7.) - length(q * vec2(1.1, .86) + vec2(0., .02)), m = smoothstep(0., px, r); vec3 col = mix(vec3(.78, .84, 1.), vec3(1.), smoothstep(0., .05, r)); rgb = mix(rgb, col, m * .86); a = mix(a, 1., m * .86); }
  // The yolk
  float y = yolk(p), ym = smoothstep(px * .5, -px * .5, y); if (ym > 0.) {
    float h = domeY(p); vec3 n = normalize(vec3(-(domeY(p + vec2(e, 0.)) - domeY(p - vec2(e, 0.))) / (2. * e), -(domeY(p + vec2(0., e)) - domeY(p - vec2(0., e))) / (2. * e), 1.)), L = normalize(vec3(-.5, .72, .66)); float d = dot(n, L), rim = 1. - n.z; vec3 col = mix(vec3(.95, .24, .0), vec3(1., .66, .03), smoothstep(-.35, .8, d)); col = mix(col, vec3(1., .8, .2), smoothstep(.55, 1., d) * .55) + vec3(1., .33, .02) * pow(rim, 2.) * .35;
    vec3 hv = normalize(L + vec3(0., 0., 1.)); col += vec3(1., .97, .86) * (pow(max(dot(n, hv), 0.), 190.) * 1.1 + pow(max(dot(n, hv), 0.), 24.) * .14); vec3 r = reflect(vec3(0., 0., -1.), n); col += vec3(1., .95, .8) * smoothstep(.5, .57, r.y) * smoothstep(.82, .74, r.y) * smoothstep(.42, .34, abs(r.x + .12)) * smoothstep(.015, .035, abs(r.x + .12)) * .42; rgb = mix(rgb, col, ym); a = mix(a, 1., ym); }
  frag = vec4(pow(max(rgb, 0.), vec3(1. / 2.2)), 1.) * vec4(vec3(1.), 1.); float k = clamp(a, 0., 1.); frag = vec4(frag.rgb * mix(k, 1., rock) , k);
}`;

export function makeEgg(canvas) {
  const gl = context(canvas); if (!gl) return null; const {p, u} = program(gl, V, F), va = gl.createVertexArray(); gl.bindVertexArray(va); buffer(gl, p, new Float32Array([-1, -1, 3, -1, -1, 3]), [['aP', 2]]); gl.useProgram(p); gl.disable(gl.DEPTH_TEST); let H = 1, r = 1;
  return {
    gl, resize(w, h, q) { H = h; r = q; canvas.width = Math.round(w * q); canvas.height = Math.round(h * q); },
    // s: x and base in pixels from the left and the bottom, unit in pixels, then how far the egg is into each thing it does
    draw(s, t) { gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(u.uAt, s.x * r, s.base * r); gl.uniform1f(u.uUnit, s.unit * r); gl.uniform2f(u.uWob, ...s.wob); for (const [k, v] of [['uTime', t], ['uFall', s.fall], ['uSpread', s.spread], ['uSq', s.sq], ['uRun', s.run], ['uGrow', s.grow], ['uDay', s.day]]) gl.uniform1f(u[k], v); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    // The middle of the yolk, in pixels from the top left, and its radius
    heart: s => [s.x, H - s.base - .67 * s.unit, .13 * s.unit]
  };
}
