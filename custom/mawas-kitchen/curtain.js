// The front page opens on the velvet curtain. Pull it aside, or press the button, and the room is behind it.
// The cloth is worked out for every pixel: how the folds bunch as it gathers, how they catch the light, and how the hem trails behind the rail.
import {$, calm, ready} from './kit.js';
const stage = $('.open'), c = $('canvas', stage), pull = $('.pull'), done = now => { stage.classList.add('drawn'); if (now) stage.classList.add('now'); pull.remove(); setTimeout(() => c.remove(), now ? 0 : 700); try { sessionStorage.setItem('mawas-curtain', '1'); } catch { /* private window */ } };
let been = false; try { been = !!sessionStorage.getItem('mawas-curtain'); } catch { /* private window */ }
const gl = calm || been ? null : c.getContext('webgl2', {alpha: true, premultipliedAlpha: true, antialias: false});
if (!gl) { done(true); ready(); } else {
  const N = 10, VS = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`, FS = `#version 300 es
precision highp float;out vec4 q;uniform vec2 R;uniform float o[${N}],T,D,fade,tall;
float at(float y){float f=clamp(y,0.,1.)*${N - 1}.;int i=int(min(${N - 2}.,floor(f)));return mix(o[i],o[i+1],smoothstep(0.,1.,f-float(i)));}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=vec2(gl_FragCoord.x/R.x,1.-gl_FragCoord.y/R.y);float y=uv.y,op=at(y),end=mix(mix(.505,.44,y),mix(.57,.43,y),tall),W=mix(1.05,end,op),u=uv.x/W,edge=(W-uv.x)*R.x/D;
 if(edge<0.){float s=.62*exp(edge/46.)*(1.-.45*op)*fade;q=vec4(vec3(.10,.03,.0)*s,s);return;}
 float n=mix(15.,7.5,tall),k=mix(.62,1.55,op),pin=exp(-y*16.);
 float ph=u*n*6.2832+1.1*sin(u*8.7+1.3)+.7*sin(u*21.3+4.)+(1.-pin)*(.55*sin(y*2.1+u*6.)+.22*sin(T*.7+y*2.6+u*5.)*y);
 float s1=cos(ph)+.62*cos(2.*ph+.8+y*.6)+.42*cos(3.*ph+2.1-y*1.4),h=sin(ph)+.31*sin(2.*ph+.8+y*.6)+.14*sin(3.*ph+2.1-y*1.4);
 float nap=noise(vec2(u*n*26.,y*5.))*.6+noise(vec2(u*n*90.,y*16.))*.4;
 vec3 N0=normalize(vec3(-s1*k*1.05,.10+.10*sin(ph*.5+y*7.)*(1.-pin),1.));vec3 L=normalize(vec3(.62,.30,.72)),L2=normalize(vec3(-.75,.1,.55));
 float d=max(dot(N0,L),0.),d2=max(dot(N0,L2),0.),rim=pow(1.-N0.z,1.7),ao=smoothstep(-1.45,1.05,h);
 float l=(.10+.66*d+.13*d2)*mix(.42,1.,ao)+.34*rim*ao*(.4+.6*d);l*=.90+.20*nap;l*=mix(1.06,.80,y)*(1.-.35*pin);
 l*=mix(.55,1.,smoothstep(0.,22.,edge))+.35*exp(-pow((edge-26.)/9.,2.));float hem=(1.-y)*R.y/D;l*=mix(.6,1.,smoothstep(0.,14.,hem))*(1.-.22*exp(-pow((hem-30.)/2.4,2.)));
 vec3 a=vec3(.16,.035,.0),b=vec3(.60,.205,.022),m=vec3(.86,.41,.09),w=vec3(1.,.70,.36);vec3 col=l<.34?mix(a,b,l/.34):l<.68?mix(b,m,(l-.34)/.34):mix(m,w,min(1.,(l-.68)/.42));
 float al=smoothstep(0.,1.4,edge)*fade;q=vec4(col*al,al);}`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
  try {
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), uR = U('R'), uo = U('o'), uT = U('T'), uD = U('D'), uf = U('fade'), ut = U('tall'); gl.clearColor(0, 0, 0, 0);
    const x = new Float32Array(N), v = new Float32Array(N); let want = 0, auto = false, held = null, over = false, last = 0, t0 = performance.now(), D = 1;
    const size = () => { D = Math.min(devicePixelRatio || 1, 1.75); c.width = Math.round(c.clientWidth * D); c.height = Math.round(c.clientHeight * D); gl.viewport(0, 0, c.width, c.height); }; size(); addEventListener('resize', size);
    const open = () => { auto = true; stage.classList.add('going'); };
    const frame = t => {
      if (over) return; const dt = Math.min(.034, (t - (last || t)) / 1000 || .016); last = t; const age = (t - t0) / 1000;
      if (auto) want = Math.min(1.04, want + dt * (.34 + 1.05 * Math.sin(Math.min(1, Math.max(0, want)) * Math.PI))); else if (!held && age > .7) want = .085 + .012 * Math.sin(age * 1.3);
      if (!auto && !held && age > 5.200) open();
      // The rail leads and each row below follows the one above it, so the hem trails and swings
      for (let i = 0; i < N; i++) { const lead = i ? x[i - 1] * .55 + want * .45 : want, k = i ? 95 - i * 5 : 150, damp = i ? 12.5 - i * .55 : 22; v[i] += ((lead - x[i]) * k - v[i] * damp) * dt; x[i] += v[i] * dt; }
      const low = Math.min(...x), fade = auto ? 1 - Math.min(1, Math.max(0, (low - .93) / .06)) : 1; gl.uniform2f(uR, c.width, c.height); gl.uniform1fv(uo, x); gl.uniform1f(uT, age); gl.uniform1f(uD, D); gl.uniform1f(uf, fade); gl.uniform1f(ut, c.width < c.height ? 1 : 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (fade <= 0) { over = true; done(); return; } requestAnimationFrame(frame);
    };
    const pos = e => (e.clientX - stage.getBoundingClientRect().left) / stage.clientWidth;
    c.addEventListener('pointerdown', e => { if (auto) return; held = {x: pos(e), w: want, moved: 0}; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (!held) return; const d = held.x - pos(e); held.moved = Math.max(held.moved, Math.abs(d)); want = Math.min(1, Math.max(0, held.w + d * 1.75)); }); const drop = () => { if (!held) return; const go = held.moved < .012 || want > .24; held = null; t0 = performance.now() - 900; if (go) open(); }; c.addEventListener('pointerup', drop); c.addEventListener('pointercancel', drop);
    pull.addEventListener('click', open); addEventListener('wheel', open, {passive: true, once: true}); addEventListener('scroll', () => { if (scrollY > 40) open(); }, {passive: true}); c.addEventListener('webglcontextlost', () => { over = true; done(true); });
    window.mawas = {open, state: () => ({x: [...x], want, over})}; requestAnimationFrame(frame); ready();
  } catch (e) { console.error(e); done(true); ready(); }
}
