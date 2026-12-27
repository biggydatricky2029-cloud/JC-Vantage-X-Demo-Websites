// Leave a review: the neon pineapple lights up as you write. Then the words are copied, and Google opens, where they'll be read.
import {$, $$, D, clamp, ready} from './kit.js';
const f = $('#rate'), text = f.elements.text, oops = $('.oops', f), said = $('[role=status]', f), wall = $('#wall'), eyes = $$('.eyes path').sort((a, b) => a.dataset.d - b.dataset.d);
const glow = () => { const k = clamp(text.value.trim().length / 140), n = Math.ceil(k * eyes.length); eyes.forEach((e, i) => e.classList.toggle('on', i < n)); wall.style.setProperty('--lit', k.toFixed(2)); }; text.addEventListener('input', () => { oops.textContent = said.textContent = ''; glow(); }); glow();
f.addEventListener('submit', e => { e.preventDefault(); const t = text.value.trim(); if (!t) { oops.textContent = 'Write a few words first.'; text.focus(); return; } const copied = navigator.clipboard?.writeText(t) ?? Promise.reject(); window.open(D.google, '_blank', 'noopener'); copied.then(() => { said.textContent = 'Copied. On Google, tap “Write a review”, then paste.'; }, () => { text.select(); said.textContent = 'Google is open in a new tab. Copy your words from here, then paste them there.'; }); });
ready();
