// Home: the screen opens, leans as you move, and goes dark with the evening in Austin. The tiger watches you.
import {$, austin, calm, ready} from '../kit/kit.js';
import {beast} from './beast.js';
const stage = $('.stage'), cat = beast($('.tiger')), {min} = austin();
if (min < 390 || min > 1110) document.documentElement.dataset.night = '';
if (!calm) addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; stage.style.setProperty('--px', ((e.clientX / innerWidth - .5) * -44).toFixed(1) + '%'); stage.style.setProperty('--fold', (Math.abs(e.clientX / innerWidth - .5) * 7).toFixed(2) + 'deg'); }, {passive: true});
// Tap him and he asks for some
$('.tiger').addEventListener('click', async () => { await cat.to(.75, 1.05, 200); await new Promise(r => setTimeout(r, 260)); await cat.to(0, 1, 160); await cat.chew(3); });
const bird = $('.magpie'); bird.addEventListener('click', () => { bird.classList.remove('hop'); void bird.getBoundingClientRect(); bird.classList.add('hop'); });
ready();
