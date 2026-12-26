// A tower of happy bowls on one canvas. Same porcelain, same faces and same food as bowl.js, as many as you can stack.
import {EYE, SEE, context, lens, pose, rgb} from '../gl.js';
import {inner, kitchen} from './bowl.js';

// How far apart two stacked bowls sit, how far the whole tower tips toward you, and how high food squeezes up under the next bowl. In bowls' own units: a bowl is 1.2 tall and 3 wide.
export const STEP = 1.13, TILT = .3, SQUEEZE = .2, WIDE = 1.52;

export function makeTower(canvas) {
  const gl = context(canvas); if (!gl) return null; const {B, S, I, N, P, bowl, soup, rice, stock} = kitchen(gl), shelf = new Map(), get = name => { if (!shelf.has(name)) shelf.set(name, stock(name)); return shelf.get(name); }; let W = 1, H = 1;
  const tri = ([a, n], k) => { gl.bindVertexArray(a); k ? gl.drawElementsInstanced(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0, k) : gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0); };
  return {
    gl, size: [0, 0], resize(w, h, r) { W = w; H = h; this.size = [w, h]; canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); },
    // Get a dish ready before anyone sees it
    warm(name) { get(name); },
    // view: {x, y} the middle of the picture in bowl units, k how big a bowl is. Each bowl: {name, x, y, rz, ry, sy, under, spill, face}
    draw(view, list, now) {
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const VP = lens(W / H), c = Math.cos(TILT), s = Math.sin(TILT);
      for (const b of list) {
        const up = (b.y - view.y) * view.k, M = pose({x: (b.x - view.x) * view.k, y: up * c, z: up * s, rx: TILT, ry: b.ry ?? 0, rz: b.rz ?? 0, s: view.k, sy: b.sy ?? 1}); if (Math.abs(up * c) > SEE * .5 + view.k * 2.6) continue; // Out of sight
        const {d, food, nood, grain} = get(b.name), F = b.face ?? {}, gone = b.spill > .75, L = M.slice(), lift = b.under ? SQUEEZE : 0; for (let i = 0; i < 3; i++) L[12 + i] += M[4 + i] * lift;
        const use = (p, m, more = {}) => { gl.useProgram(p.p); gl.uniformMatrix4fv(p.u.uVP, false, VP); gl.uniformMatrix4fv(p.u.uM, false, m); for (const k in more) { const v = more[k], l = p.u[k]; if (l === undefined) continue; if (typeof v === 'number') gl.uniform1f(l, v); else gl[`uniform${v.length}f`](l, ...v); } };
        use(B, M, {uTime: now, uBlink: F.blink ?? 0, uFill: gone ? .3 : d.y, uLook: F.look ?? [0, 0], uFace: [F.open ?? .4, F.squint ?? 0, F.love ?? 0, F.heat ?? 0], uGlow: gone ? [0, 0, 0] : d.liq ? rgb(d.liq.a) : [.5, .35, .12]}); tri(bowl); if (gone) continue;
        const spill = b.spill ?? 0; if (d.liq && !spill) { use(S, L, {uY: d.y, uR: inner(d.y) - .004, uTime: now, uJolt: b.jolt ?? 0, uA: rgb(d.liq.a), uB: rgb(d.liq.b), uCream: d.liq.cream ?? 0, uOil: d.liq.oil ?? 0}); tri(soup); }
        const bed = d.rice?.c ?? d.bed ?? (d.noodles && !d.liq ? d.noodles.c : null); if (bed && !spill) { const low = d.rice ? 0 : .07; use(I, L, {uY: d.y - low, uR: inner(d.y - low), uH: d.h, uA: rgb(bed[0]), uB: rgb(bed[1] ?? bed[0])}); tri(rice); }
        if (nood) { use(N, L, {uY: d.y - (d.liq ? .1 : .02), uH: d.h ?? .1, uR: inner(d.y), uGrow: 1, uOut: spill}); tri([nood.a, nood.n], nood.k); }
        use(P, L, {uFall: .4, uIn: 99, uOut: spill}); for (const x of [grain, food]) if (x) { gl.bindVertexArray(x.a); gl.drawElementsInstanced(gl.TRIANGLES, x.n, gl.UNSIGNED_SHORT, 0, x.k); }
      }
    },
    // Where a spot in bowl units lands on the page, in pixels from the middle of the canvas
    spot(view, x, y) { const c = Math.cos(TILT), s = Math.sin(TILT), up = (y - view.y) * view.k, f = EYE / (EYE - up * s) * H / SEE; return [(x - view.x) * view.k * f, -up * c * f]; }
  };
}

// Without 3D, the same tower out of one picture of a bowl
export const flatTower = (canvas, src) => {
  const g = canvas.getContext('2d'), im = new Image(); im.src = src; let W = 1, H = 1, r = 1; const spot = (v, x, y) => [(x - v.x) * v.k * H / SEE, -(y - v.y) * v.k * Math.cos(TILT) * H / SEE];
  return {size: [0, 0], warm() {}, spot, resize(w, h, q) { W = w; H = h; r = q; this.size = [w, h]; canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); }, draw(v, list) { g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); if (!im.complete || !im.naturalWidth) return; const u = v.k * H / SEE, w = u * WIDE * 2, h = w * im.naturalHeight / im.naturalWidth; for (const b of list) { const [x, y] = spot(v, b.x, b.y); g.save(); g.translate(W / 2 + x, H / 2 + y); g.rotate(-(b.rz ?? 0)); g.drawImage(im, -w / 2, -h * .97, w, h); g.restore(); } }};
};
