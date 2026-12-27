// The menu: a pane and its dish light up together
import {$, $$, phone, ready} from '../kit/kit.js';
const fan = $('.fan'), show = k => { fan.classList.toggle('lit', !!k); for (const x of $$('.pane')) x.classList.toggle('on', x.dataset.pane === k); for (const x of $$('.leaves li')) x.classList.toggle('on', x.dataset.dish === k); };
for (const p of $$('.pane')) { p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(p.dataset.pane); }); p.addEventListener('click', () => { show(p.dataset.pane); if (phone()) $(`[data-dish="${p.dataset.pane}"]`).scrollIntoView({behavior: 'smooth', block: 'center'}); }); }
for (const l of $$('.leaves li')) { l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(l.dataset.dish); }); }
$('.door').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(''); });
ready();
