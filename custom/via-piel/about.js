// About: a lotus that breathes with you, answers you can search, and the contact form.
import {$, $$, still, clamp, ease} from './app.js';

/* ---- One breath: in for 4 seconds, hold for 2, out for 6 ---- */
const lotus = $('.lotus'), btn = $('#breathe'), word = $('.breath'); let from = 0, on = false; const open = v => lotus.style.setProperty('--open', v.toFixed(3));
const breathe = t => { if (!on) return; const s = (t - from) / 1000; if (s < 4) { open(ease(s / 4)); word.textContent = 'Breathe in'; } else if (s < 6) { open(1); word.textContent = 'Hold'; } else if (s < 12) { open(1 - ease((s - 6) / 6)); word.textContent = 'And out'; } else { on = false; open(0); btn.setAttribute('aria-pressed', 'false'); word.textContent = 'Nice.'; return; } requestAnimationFrame(breathe); };
btn.addEventListener('click', () => { on = !on; btn.setAttribute('aria-pressed', String(on)); if (!on) { open(0); word.textContent = ''; return; } from = performance.now(); requestAnimationFrame(breathe); });
if (!still) addEventListener('pointermove', e => { if (on || e.pointerType !== 'mouse') return; const r = lotus.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); open(clamp(1 - d / 620) * .5); }, {passive: true});

/* ---- Search the answers ---- */
const seek = $('.seek input'), hits = $('.hits'), all = $$('.qs details').map(d => ({d, q: $('summary', d), a: $('p', d)})).map(x => ({...x, qt: x.q.textContent, at: x.a.textContent})), groups = $$('.qg'), SAME = {shipping: 'ship', delivery: 'shipping', deliver: 'shipping', refund: 'return', returns: 'return', money: 'return', size: 'big', sizes: 'big', color: 'gold', colour: 'gold', ingredients: 'what’s in', ingredient: 'what’s in', sensitive: 'irritated', rash: 'irritated', allergy: 'latex', allergic: 'latex', overseas: 'outside', international: 'outside', canada: 'outside', europe: 'outside', hours: 'hours', expired: 'faded', store: 'store', bulk: 'wholesale', broken: 'damaged'};
const mark = (el, text, keys) => { const low = text.toLowerCase(), cuts = []; keys.forEach(k => { for (let i = low.indexOf(k); i >= 0; i = low.indexOf(k, i + k.length)) cuts.push([i, i + k.length]); }); cuts.sort((a, b) => a[0] - b[0]); const out = []; let at = 0; cuts.forEach(([a, b]) => { if (a < at) return; const m = document.createElement('mark'); m.textContent = text.slice(a, b); out.push(text.slice(at, a), m); at = b; }); el.replaceChildren(...out, text.slice(at)); };
const LITTLE = new Set('a an the is it i my do does can to of for in on and or you your how what when where with will be this that are me have has long much'.split(' '));
const search = () => {
  const words = seek.value.toLowerCase().replace(/'/g, '’').split(/[^a-z0-9’]+/).filter(w => w.length > 1 && !LITTLE.has(w)), keys = words.map(w => [w, SAME[w]].filter(Boolean)); let n = 0, first = null;
  all.forEach(x => { const t = (x.qt + ' ' + x.at).toLowerCase(), hit = !keys.length || keys.every(k => k.some(w => t.includes(w))); x.d.hidden = !hit; if (hit) { n++; first ??= x; } mark(x.q, x.qt, hit ? keys.flat() : []); mark(x.a, x.at, hit ? keys.flat() : []); }); groups.forEach(g => { g.hidden = !$('details:not([hidden])', g); }); all.forEach(x => { x.d.open = !!keys.length && x === first; });
  hits.textContent = !keys.length ? '' : n ? `${n} ${n === 1 ? 'answer' : 'answers'}` : 'Nothing on that yet. Ask us below and a person will answer.';
};
seek.addEventListener('input', search);

/* ---- Contact form: checks what you typed, sends nothing ---- */
const form = $('#msg'), said = $('.said'); try { const q = sessionStorage.getItem('via-piel-ask'); if (q) { form.elements.message.value = q; sessionStorage.removeItem('via-piel-ask'); } } catch { /* Starts empty. */ }
form.addEventListener('submit', e => { e.preventDefault(); const bad = [...form.elements].find(x => x.required && !x.checkValidity()); $$('[aria-invalid]', form).forEach(x => x.removeAttribute('aria-invalid')); if (bad) { bad.setAttribute('aria-invalid', 'true'); bad.focus(); said.textContent = bad.name === 'email' ? 'Check your email address so we can write back.' : bad.name === 'name' ? 'Tell us your name.' : 'What would you like to ask?'; return; } said.textContent = `Thanks, ${form.elements.name.value.trim().split(' ')[0]}. This is a demo, so nothing was sent. On the real site it goes straight to info@viapiel.com.`; form.reset(); });
document.documentElement.dataset.ready = '';
