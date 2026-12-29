// Every page: the pages list on phones, and things that ease in as you reach them
import {$, $$, calm, ready} from '../kit/kit.js';
if (!calm && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('here'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}); $$('main > section:not(.walk):not(.over):not(.lead), main > ul').forEach(s => { s.classList.add('come'); io.observe(s); }); }
// Before and after: the line follows the slider under it
$$('[data-ba] input').forEach(i => { const f = i.closest('[data-ba]'), go = () => f.style.setProperty('--x', i.value + '%'); i.addEventListener('input', go); go(); });
if (!$('script[type=module][src*="/pine-and-paul/"]:not([src$="main.js"])')) ready();
