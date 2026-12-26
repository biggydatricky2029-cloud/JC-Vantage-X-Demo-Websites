// The Crêpe Suzette, lit at the table. The room goes dark, flames run over the sauce in the photograph, and they burn themselves out.
// flames.webp marks where the sauce is. Each point looks down to see whether anything is burning beneath it, and how high.
import {calm} from './kit.js';
import {program} from '../gl.js';
const LONG = 9400, {min, max, sin, random} = Math, ease = k => k * k * (3 - 2 * k), step = (a, b, x) => ease(min(1, max(0, (x - a) / (b - a))));

const FS = `#version 300 es
precision highp float;out vec4 q;uniform sampler2D e,z;uniform vec2 R;uniform float t,tall,heat,spread;
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture(z,(i+f+.5)/256.).r;}
float fbm(vec2 p){return n(p)*.52+n(p*2.07+17.)*.29+n(p*4.3+41.)*.19;}
float sauce(vec2 r){vec2 u=(r-.228)/.544;return u.x<0.||u.y<0.||u.x>1.||u.y>1.?0.:texture(e,u).r;}
void main(){vec2 uv=gl_FragCoord.xy/R,r=vec2(uv.x*1.2-.1,1.-uv.y*1.26);float B=0.,O=0.,core=0.;
 // Nine sheets of flame, from the back of the bowl to the front. Each stands on the sauce along its own line.
 for(int j=0;j<9;j++){float d=float(j),base=.408+.0275*d+.010*(n(vec2(r.x*9.+d*5.,d))-.5),h=base-r.y;if(h<-.012||h>tall*1.25)continue;h=max(h,0.);
  float w=(fbm(vec2(r.x*4.6+d*7.3,r.y*3.4+t*1.45))-.5)*h*1.15+(n(vec2(r.x*17.+d*3.1,r.y*10.+t*3.9))-.5)*h*.22,x=r.x+w;
  float s=max(sauce(vec2(x,base)),max(sauce(vec2(x-.022,base)),sauce(vec2(x+.022,base)))*.8);s*=smoothstep(0.,.16,spread-distance(vec2(x,base)*vec2(1.,1.5),vec2(.30,.80)));if(s<.01)continue;
  float life=.30+1.05*pow(n(vec2(x*7.5+d*4.7,t*1.15+d*2.3)),1.5),H=tall*life*heat*(.35+.65*s)+.004,k=h/H,m=fbm(vec2(x*15.+d*11.,r.y*7.5+t*3.3+d));
  float f=1.-k+(m-.52)*1.7*smoothstep(.02,.45,k),v=smoothstep(.02,.62,f)*s*smoothstep(-.012,.006,base-r.y)*smoothstep(.018,.075,H)*(1.-smoothstep(tall*.82,tall*1.22,h));
  B+=v*exp(-h*15.)*smoothstep(.0,.05,h)*(.55+.7*m);O+=v*smoothstep(.10,.50,k+h*2.2)*(.5+.8*m);core+=smoothstep(.45,1.05,f)*s*smoothstep(.06,.22,h)*m*smoothstep(.03,.10,H);}
 // A thin blue veil slides over the sauce itself, and it's the last thing to go
 float y=r.y+.014,sway=(n(vec2(r.x*8.,r.y*11.+t*1.3))-.5)*.03,lick=smoothstep(.40,.86,fbm(vec2((r.x+sway)*10.,r.y*15.+t*1.5))+.12*n(vec2(t*2.1,3.))),veil=0.;for(int i=0;i<4;i++)veil+=sauce(vec2(r.x+sway,y+.012*float(i)))*(1.-.2*float(i));veil*=.3*lick*smoothstep(0.,.16,spread-distance(r*vec2(1.,1.5),vec2(.30,.80)))*smoothstep(.02,.35,heat);
 vec3 c=vec3(.06,.24,1.)*(B*.26+veil*.62)+vec3(.30,.18,.80)*(B*.08+veil*.16)+vec3(1.,.40,.07)*O*.40+vec3(1.,.70,.26)*O*O*.13+vec3(1.,.80,.42)*core*.15;
 q=vec4(1.-exp(-c*1.42),1.);}`;

// Soft noise that repeats without a seam
const noise = () => { const N = 256, d = new Uint8Array(N * N); for (let i = 0; i < d.length; i++) d[i] = random() * 256; return d; };
const load = src => new Promise((done, no) => { const i = new Image(); i.onload = () => done(i); i.onerror = no; i.src = src; });
let kit = null; const make = async box => {
  const c = document.createElement('canvas'), dusk = document.createElement('i'), gl = c.getContext('webgl2', {alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true}); if (!gl) return null; c.className = 'fire'; dusk.className = 'dusk'; c.setAttribute('aria-hidden', 'true');
  const map = await load('/photos/mawas-kitchen/flames.webp'), {p, u} = program(gl, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', FS); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const at = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const tex = (n, wrap, put) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); put(); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, k, v); };
  tex(0, gl.CLAMP_TO_EDGE, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, map)); tex(1, gl.REPEAT, () => { gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, noise()); }); gl.uniform1i(u.e, 0); gl.uniform1i(u.z, 1);
  // Flames are soft, so they don't need every pixel
  const frame = ms => { const w = Math.round(min(560, box.clientWidth * 1.2)), h = Math.round(w * 1.05); if (c.width !== w) { c.width = w; c.height = h; } const s = ms / 1000, up = step(250, 1500, ms), out = step(LONG - 3600, LONG - 700, ms); gl.viewport(0, 0, w, h); gl.uniform2f(u.R, w, h); gl.uniform1f(u.t, s + 7); gl.uniform1f(u.spread, step(150, 1700, ms) * 1.7); gl.uniform1f(u.heat, up * (1.16 + .1 * sin(s * 2.3) + .07 * sin(s * 5.1)) * (1 - .93 * out)); gl.uniform1f(u.tall, (.17 + .30 * step(500, 1900, ms)) * (1 - .55 * out)); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  return {c, dusk, frame};
};
// light(x, y) hears where the fire is, so the chocolate can shine in it. Resolves when it's out.
export const burn = async (box, light) => {
  kit ??= await make(box); if (!kit) return false; const {c, dusk, frame} = kit; box.append(c); document.body.append(dusk);
  const aim = () => { const r = box.getBoundingClientRect(); dusk.style.setProperty('--x', `${r.left + r.width / 2}px`); dusk.style.setProperty('--y', `${r.top + r.height * .47}px`); dusk.style.setProperty('--r', `${r.width}px`); }; aim(); addEventListener('scroll', aim, {passive: true}); addEventListener('resize', aim);
  const end = () => { removeEventListener('scroll', aim); removeEventListener('resize', aim); c.remove(); dusk.remove(); light(-.45, -.62); };
  // Someone who prefers less motion gets one still moment of it
  if (calm) { frame(3200); dusk.style.opacity = .96; light(0, -.7); return new Promise(done => { kit.stop = () => { end(); done(true); }; }); }
  const flick = Array.from({length: 74}, (_, i) => ({opacity: i < 5 ? i / 5 : i > 66 ? (73 - i) / 8 : .9 + random() * .1})); dusk.animate(flick, {duration: LONG, fill: 'both'});
  return new Promise(done => { const t0 = performance.now(); let gone = false; kit.stop = () => { gone = true; }; const tick = now => { const ms = now - t0; if (gone || ms > LONG || !c.isConnected) { end(); done(true); return; } frame(ms); const k = step(400, 1400, ms) * (1 - step(LONG - 2200, LONG - 400, ms)), s = ms / 1000; light(-.45 * (1 - k) + k * (.26 * sin(s * 7.3) + .16 * sin(s * 17.1)), -.62 - k * (.12 + .14 * sin(s * 11.7))); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
};
export const out = () => kit?.stop?.(), still = ms => kit?.frame(ms);
