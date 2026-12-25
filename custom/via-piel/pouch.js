// The Vía Piel pouch in 3D: pearly foil, sealed edges, a zip line, and the logo printed in gold that catches the light.
import {program, grid, mul, pose, lens, EYE} from './patch.js';
import {LOGO, INK} from './logo.js';

const SHARED = `
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fold(vec2 p) { float n = noise(p) * 2. - 1.; return 1. - abs(n); }
float puff(vec2 q, float side) {
  vec2 a = abs(q); float b = smoothstep(0., .5, .93 - a.x) * smoothstep(0., .42, q.y + .9) * smoothstep(0., .34, .56 - q.y), body = smoothstep(.98, .8, a.x) * smoothstep(-.96, -.76, q.y) * smoothstep(.62, .46, q.y);
  float w = fold(vec2(q.x * 1.4 + side * 7., q.y * 4.2 + q.x * 1.1)) * .5 + fold(vec2(q.x * 4.6 - q.y * 2., q.y * 1.6 + side * 3.)) * .3 + fold(q * 7.3 + side) * .2; w = pow(w, 3.) * .034 * body;
  float zip = exp(-pow((q.y - .655) / .011, 2.)) * .02 + exp(-pow((q.y - .7) / .011, 2.)) * .014, seal = (step(.93, a.x) + step(q.y, -.88) + step(.9, q.y)) * sin(q.y * 170.) * .0018;
  return b * .3 + w + zip * smoothstep(1., .94, a.x) + seal + .012;
}`;
// Creases are worked out once per side and kept in a texture: slope in red and green, height in blue
const FULL = `#version 300 es
in vec2 aQ; out vec2 vQ; void main() { vQ = aQ; gl_Position = vec4(aQ, 0., 1.); }`;
const CREASE = `#version 300 es
precision highp float; precision highp int; in vec2 vQ; out vec4 frag; uniform float uSide;
${SHARED}
void main() { vec2 e = vec2(.0045, 0.); frag = vec4(-(puff(vQ + e, uSide) - puff(vQ - e, uSide)) / (2. * .0045 * 2.12) * .25 + .5, -(puff(vQ + e.yx, uSide) - puff(vQ - e.yx, uSide)) / (2. * .0045 * 1.86) * .25 + .5, puff(vQ, uSide) * 2., 1.); }`;
const VERT = `#version 300 es
precision highp float; precision highp int; in vec2 aP; uniform mat4 uVP, uM; uniform float uSide; uniform sampler2D uC; out vec2 vQ; out vec3 vW;
void main() { vQ = aP; vec3 p = vec3(aP * vec2(2.12, 1.86), textureLod(uC, aP * .5 + .5, 0.).b * .5 * uSide); vec4 w = uM * vec4(p, 1.); vW = w.xyz; gl_Position = uVP * w; }`;
const FRAG = `#version 300 es
precision highp float; precision highp int; in vec2 vQ; in vec3 vW; out vec4 frag; uniform float uSide, uAlpha, uCool, uExpose; uniform mat4 uM; uniform vec3 uEye, uKey; uniform sampler2D uT, uC;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 studio(vec3 r) { float win = smoothstep(.38, .56, r.y) * smoothstep(1., .85, r.y) * smoothstep(.7, .45, abs(r.x + .12)), strip = smoothstep(.16, .05, abs(r.x - .66)) * smoothstep(.9, .5, abs(r.y - .1)), cold = smoothstep(.35, .08, abs(r.x + .8)) * smoothstep(1., .2, abs(r.y)); return vec3(1., .95, .88) * (win * 3.4 + strip * 5.) + vec3(.4, .75, 1.) * cold * 2.6 * uCool + vec3(.1, .09, .12) + vec3(.3, .27, .24) * smoothstep(-.4, 1., r.y); }
void main() {
  vec2 q = vQ, a = abs(q); float nick = max(0., .028 - abs(q.y - .79)) * 1.1; if (a.x > 1. - nick) discard;
  vec3 n = normalize(vec3((texture(uC, q * .5 + .5).rg - .5) * 4., 1.)); n.z *= uSide; n = normalize(mat3(uM) * n);
  vec3 v = normalize(uEye - vW), L = normalize(uKey), h = normalize(L + v); if (dot(n, v) < 0.) n = normalize(n - 1.02 * dot(n, v) * v); float nv = max(dot(n, v), 0.), dif = max(dot(n, L), 0.), wrap = max((dot(n, L) + .6) / 1.6, 0.), fres = pow(1. - nv, 5.); vec3 sky = studio(reflect(-v, n));
  vec3 base = vec3(.86, .85, .85) * (.985 + .03 * hash(floor(q * 420.))); vec3 col = base * (dif * .52 * vec3(1., .97, .93) + wrap * .3 + .13) + sky * (.055 + fres * .5) + vec3(1., .97, .92) * pow(max(dot(n, h), 0.), 24.) * .13;
  vec2 uv = vec2(q.x * uSide, -q.y) * .5 + .5; vec4 ink = texture(uT, uv); vec3 k = pow(ink.rgb / max(ink.a, .001), vec3(2.2)); float metal = smoothstep(.15, .45, max(k.r, max(k.g, k.b)) - min(k.r, min(k.g, k.b)));
  vec3 flat_ = k * (dif * .7 + wrap * .35 + .14) + sky * .03, foil = k * (dif * .5 + wrap * .3 + .12) + k * sky * .55 + vec3(1., .85, .5) * pow(max(dot(n, h), 0.), 40.) * .5; col = mix(col, mix(flat_, foil, metal), ink.a);
  col *= uExpose; float m = max(col.r, max(col.g, col.b)); col /= 1. + m * .2; vec2 fw = fwidth(q); float edge = smoothstep(0., fw.x * 1.5, 1. - nick - a.x) * smoothstep(0., fw.y * 1.5, 1. - a.y); frag = vec4(pow(clamp(col, 0., 1.), vec3(1. / 2.2)), 1.) * edge * uAlpha;
}`;

// Printed labels. The wording follows the product pages and policies on viapiel.com.
const HUE = {cool: '#5d9fc4', xl: '#ec6d25', std: '#e0a02b'}, SUB = {cool: 'COOL', xl: 'XL', std: ''}, NOTE = {cool: '10 patches', xl: '5 extra-large patches', std: '10 patches'};
const wrap = (g, text, x, y, w, lh) => { let line = ''; for (const s of text.split(' ')) { if (g.measureText(line + s).width > w) { g.fillText(line.trim(), x, y); y += lh; line = ''; } line += s + ' '; } g.fillText(line.trim(), x, y); return y + lh; };
export const label = (kind, back) => {
  const c = document.createElement('canvas'); c.width = 1140; c.height = 1000; const g = c.getContext('2d'), logo = (x, y, k) => { g.save(); g.translate(x, y); g.scale(k, k); for (const n of ['yellow', 'gold', 'orange']) { g.fillStyle = INK[n]; g.fill(new Path2D(LOGO[n]), 'evenodd'); } g.restore(); };
  if (!back) { const k = .74, w = 680 * k; logo(570 - w / 2, 262, k); g.fillStyle = INK.word; g.save(); const s = SUB[kind] ? .37 : .43, ww = 720 * s, extra = SUB[kind] ? 26 + (kind === 'xl' ? 78 : 158) : 0; g.translate(570 - (ww + extra) / 2, 722 - 586 * s); g.scale(s, s); g.fill(new Path2D(LOGO.word), 'evenodd'); g.restore(); if (SUB[kind]) { g.fillStyle = HUE[kind]; g.font = '600 60px Anybody'; g.fontVariationSettings = '"wdth" 90'; g.textBaseline = 'top'; g.fillText(SUB[kind], 570 - (ww + extra) / 2 + ww + 22, 717); }
    g.fillStyle = '#4b4956'; g.font = '500 25px "Instrument Sans"'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(`Nano-curcumin and menthol. ${NOTE[kind]}.`, 570, 806); g.fillStyle = HUE[kind]; g.beginPath(); g.roundRect(884, 262, 176, 50, [25, 0, 0, 25]); if (kind !== 'std') { g.fill(); g.fillStyle = '#fff'; g.font = '700 24px "Instrument Sans"'; g.fillText(kind === 'xl' ? 'Larger size' : 'Cooling', 974, 275); }
  } else { let y = 268; g.fillStyle = '#35333f'; g.textBaseline = 'top'; for (const [h, x] of [['How to wear it', 'Peel off the clear film and press the golden side onto clean, dry skin. Wear it for up to 12 hours, then peel it off slowly.'], ['What’s inside', 'Nano-encapsulated curcumin, menthol, adhesive matrix. No parabens, artificial fragrance or dyes.'], ['Good to know', 'For external use only, on intact skin. Keep away from eyes and out of reach of children. Stop using it if your skin gets irritated. Store somewhere cool, dry and out of the sun.']]) { g.font = '700 29px "Instrument Sans"'; g.fillText(h, 120, y); g.font = '400 27px "Instrument Sans"'; y = wrap(g, x, 120, y + 40, 890, 37) + 22; } g.font = '400 21px "Instrument Sans"'; wrap(g, 'A cosmetic wellness product. Not intended to diagnose, treat, cure or prevent any disease. Via Piel LLC, viapiel.com', 120, y + 6, 640, 28); logo(890, 770, .19); }
  return c;
};

export function makePouch(canvas, kinds = ['std', 'cool', 'xl']) {
  const gl = canvas.getContext('webgl2', {antialias: true, alpha: true, premultipliedAlpha: true}); if (!gl) return null; const A = program(gl, VERT, FRAG), [v, idx] = grid(150, 130), tex = {}; let W = 1, H = 1;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); const l = gl.getAttribLocation(A.p, 'aP'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); gl.clearColor(0, 0, 0, 0);
  const crease = [-1, 1].map(side => { const B = program(gl, FULL, CREASE), fine = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'), t = gl.createTexture(), fb = gl.createFramebuffer(), va = gl.createVertexArray(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, fine ? gl.RGBA16F : gl.RGBA8, 1024, 1024, 0, gl.RGBA, fine ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, 1024, 1024); gl.useProgram(B.p); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(B.p, 'aQ'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); gl.uniform1f(B.u.uSide, side); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindVertexArray(null); return t; });
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST);
  const print = () => { for (const k of kinds) for (const b of [0, 1]) { const t = tex[k + b] ??= gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, label(k, b)); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8); } };
  print(); const ready = Promise.all(['600 60px Anybody', '500 25px "Instrument Sans"', '700 25px "Instrument Sans"', '400 25px "Instrument Sans"'].map(f => document.fonts.load(f))).then(print);
  return {gl, ready, resize(w, h, r) { W = w; H = h; canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); }, clear() { gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); },
    draw(s) { gl.useProgram(A.p); const u = A.u, M = pose(s), facing = M[10] >= 0 ? 1 : -1; gl.uniformMatrix4fv(u.uVP, false, lens(W / H, EYE)); gl.uniformMatrix4fv(u.uM, false, M); gl.uniform1i(u.uT, 0); gl.uniform1i(u.uC, 1); gl.uniform3f(u.uEye, 0, 0, EYE); gl.uniform3f(u.uKey, ...(s.key ?? [-.45, .8, .75])); gl.uniform1f(u.uAlpha, s.alpha ?? 1); gl.uniform1f(u.uCool, s.cool ?? .6); gl.uniform1f(u.uExpose, s.expose ?? 1.22); for (const side of [facing, -facing]) { gl.uniform1f(u.uSide, side); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, crease[side < 0 ? 0 : 1]); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[s.kind + (side < 0 ? 1 : 0)]); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0); } }
  };
}
