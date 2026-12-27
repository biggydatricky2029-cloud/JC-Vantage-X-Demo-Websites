// Home: pull the tab, and the city folds up behind Angie's. Every paper piece knows its own years (street.mjs).
import {$, $$, D, calm, clamp, run, openNow, ready} from '../kit/kit.js';
const pull = $('#year'), tab = $('.tab'), slot = $('.slot'), what = $('.what'), pops = $$('.pop').map(el => ({el, from: +el.dataset.from, to: +el.dataset.to})), world = $('.world'), hero = $('.hero'); let stop = () => {}, year = 0;
const go = y => { slot.style.setProperty('--p', ((y - 1993) / 33).toFixed(4)); const n = Math.floor(y + 1e-6); if (n === year) return; year = n; pull.value = n; tab.dataset.y = n; const m = D.moments.filter(([q]) => q <= n).at(-1); what.textContent = `${m[0]}. ${m[1]}`; pull.setAttribute('aria-valuetext', `${n}. ${m[1]} We’re making tortillas.`); for (const p of pops) p.el.classList.toggle('up', p.from <= n && n < p.to); hero.dataset.year = n; };
const play = () => { stop(); if (calm) { go(2026); return; } go(1993); stop = run(9500, k => go(1993 + 33 * clamp((k - .07) / .93))); };
pull.addEventListener('input', () => { stop(); go(+pull.value); }); pull.addEventListener('pointerdown', () => stop()); $('#again').addEventListener('click', play);
// The book turns a little toward the pointer
if (!calm && matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); world.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * -7}deg`); world.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - .5) * 3}deg`); });
$('.door').textContent = openNow(D.times).on ? 'Open' : 'Closed'; play(); ready();
