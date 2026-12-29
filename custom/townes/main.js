// Every page: the pages list on phones, and things that settle in as you reach them
import {$, $$, calm, ready} from '../kit/kit.js';
if (!calm && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('here'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}); $$('main>section:not(.hero):not(.tour-h):not(.walk):not(.lead):not(.first):not(.acre):not(.record):not(.sketch):not(.her)').forEach(s => { s.classList.add('come'); io.observe(s); }); }
if (!$('script[type=module][src*="/townes/"]:not([src$="main.js"])')) ready();
