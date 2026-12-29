import {$, D, calm, ready} from '../kit/kit.js';
import {walk} from '../kit/walk/walk.js';
import {lamp} from './lamp.js';
import {draw} from './sketch.js';
lamp($('[data-lamp]'));
// The house is built when you're about to reach it, or when you ask for it
const root = $('[data-walk]'); let w = null; const start = () => w ??= walk(root, D.walk, {rise: false});
new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, {rootMargin: '500px 0px'}).observe(root);
// A small sketch that changes its mind every few seconds
const mini = $('[data-mini]'); mini.innerHTML = '<svg viewBox="0 0 900 540"></svg>'; const pen = draw($('svg', mini)), IDEAS = [{floors: 1, beds: 4, roof: 'gable', walls: 'stone', place: 'oaks', has: ['porch', 'fire']}, {floors: 2, beds: 3, roof: 'flat', walls: 'plain', place: 'lake', has: ['pool']}, {floors: 1, beds: 6, roof: 'hip', walls: 'wood', place: 'hills', has: ['porch', 'shop', 'fence', 'dog']}]; let i = 0, seen = false;
new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { seen = true; pen(IDEAS[0]); if (!calm) setInterval(() => { if (!document.hidden) pen(IDEAS[++i % IDEAS.length]); }, 4600); } }, {threshold: .3}).observe(mini);
ready();
