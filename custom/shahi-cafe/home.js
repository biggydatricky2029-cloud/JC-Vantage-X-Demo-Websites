// Home: the pot simmers in its niche and the lamp follows the pointer. The tehari note knows what day it is in Austin.
import {$, austin, phone, ready} from '../kit/kit.js';
import {deg} from './deg.js';
const canvas = $('#deg'), {day} = austin(); try { const T = deg(canvas, {view: a => !phone() ? a < 1.05 ? {x: .5, y: .31, tall: Math.max(5.2, 4.1 / a)} : {x: .715, y: .45, tall: Math.max(3.75, 6.7 / a)} : {x: .5, y: .45, tall: Math.max(3.4, 3.0 / a)}}); if (T) $('.hero').addEventListener('pointermove', T.light, {passive: true}); else canvas.remove(); } catch (e) { console.warn(e.message); canvas.remove(); }
$('.day').textContent = day === 5 || day === 6 || day === 0 ? `It’s ${['Sunday', '', '', '', '', 'Friday', 'Saturday'][day]}. Good day to ask.` : `It’s ${['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'][day]}, so give it ${5 - day === 1 ? 'one more day' : `${['', '', 'two', 'three', 'four'][5 - day]} more days`}.`; ready();
