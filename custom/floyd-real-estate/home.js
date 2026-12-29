import {$, D, ready} from '../kit/kit.js';
import {walk} from '../kit/walk/walk.js';
import {lens} from './lens.js';
lens($('[data-lens]'));
// The house is built when you're about to reach it, or when you ask for it
const root = $('[data-walk]'); let w = null; const start = () => w ??= walk(root, D.walk, {rise: false});
new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, {rootMargin: '500px 0px'}).observe(root);
$('[data-in]').addEventListener('click', async e => { e.preventDefault(); root.scrollIntoView({block: 'center', behavior: 'instant'}); (await start())?.enter(0); });
ready();
