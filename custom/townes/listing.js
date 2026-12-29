// One listing: its photos, the lamp or the walk when there is one, and the rooms you can slide across
import {$, $$, D, ready} from '../kit/kit.js';
const box = $('.box'), im = $('img', box), cap = $('figcaption span', box), all = $$('[data-shot]'); let at = 0;
const show = i => { at = (i + all.length) % all.length; const t = $('img', all[at]); im.src = t.getAttribute('src'); im.alt = t.alt; cap.textContent = `${t.alt} (${at + 1} of ${all.length})`; };
all.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); })); $('.b-prev').addEventListener('click', () => show(at - 1)); $('.b-next').addEventListener('click', () => show(at + 1)); box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
$$('.pair').forEach(p => { const r = $('input', p), set = () => p.style.setProperty('--x', `${r.value}%`); r.addEventListener('input', set); set(); });
if ($('[data-lamp]')) (await import('./lamp.js')).lamp($('[data-lamp]'));
if (D.walk) { const {walk} = await import('../kit/walk/walk.js'), root = $('[data-walk]'), peek = on => { root.classList.toggle('modeled', on); (on ? $('.in2') : $('.veil .in')).focus({preventScroll: true}); }; $('.peek').addEventListener('click', () => peek(true)); $('.unpeek').addEventListener('click', () => peek(false)); await walk(root, D.walk, {rise: false}); }
ready();
