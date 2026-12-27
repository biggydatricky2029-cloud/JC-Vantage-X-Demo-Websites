// Home: the light in the room follows the clock in Austin, until someone moves the sun
import {$, D, austin, hour, openNow, phone, ready} from '../kit/kit.js';
import {dress, lettering} from './glass.js';
import {room} from './room.js';
const canvas = $('#room'), h1 = $('.hero h1'), bar = $('.sun input'), told = $('.sun output'), min = austin().min, start = Math.min(1170, Math.max(400, min));
await Promise.race([Promise.all([document.fonts.load('100px Galada'), document.fonts.load('700 30px Rosario')]), new Promise(r => setTimeout(r, 2500))]);
const S = room(canvas, dress('habana'), {hour: min, sign: () => phone() ? null : lettering(h1)});
if (S) { document.documentElement.dataset.painted = ''; bar.value = start; told.textContent = hour(min); bar.addEventListener('input', () => { S.at(+bar.value); told.textContent = hour(+bar.value); bar.setAttribute('aria-valuetext', hour(+bar.value)); }); } else { canvas.remove(); $('.sun').remove(); }
ready();
