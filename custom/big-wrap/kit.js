// Small things every part of the page uses
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const make = (tag, props = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in el && typeof v !== 'string' ? el[k] = v : el.setAttribute(k, v); el.append(...kids.filter(x => x || x === 0)); return el; };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ease = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2, money = n => `$${n % 1 ? n.toFixed(2) : n}`;
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const data = JSON.parse($('#data').textContent);
// A canvas that keeps itself sharp. paint(ctx, width, height) draws in CSS pixels.
export const stage = (canvas, paint, most = 2) => { const c = canvas.getContext('2d'); let w = 0, h = 0, due = 0; const now = () => { due = 0; if (!w) return; const d = canvas.width / w; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); paint(c, w, h); }, ask = () => { due ||= requestAnimationFrame(now); }; new ResizeObserver(() => { const r = canvas.getBoundingClientRect(), a = canvas.clientWidth, b = canvas.clientHeight; if (!a || !r) return; w = a; h = b; const d = Math.min(most, devicePixelRatio || 1); canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); now(); }).observe(canvas); return {ask, now, get w() { return w; }, get h() { return h; }}; };
// Runs step(progress) for a while. Calling the returned function stops it.
export const run = (ms, step, done) => { if (calm || !ms) { step(1); done?.(); return () => {}; } let on = true; const t0 = performance.now(), tick = t => { if (!on) return; const k = clamp((t - t0) / ms); step(k); if (k < 1) requestAnimationFrame(tick); else done?.(); }; requestAnimationFrame(tick); return () => { on = false; }; };
export const store = {get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } }};
