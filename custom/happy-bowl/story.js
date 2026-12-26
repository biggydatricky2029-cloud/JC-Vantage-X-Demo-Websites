// Our story: drag the brush to repaint the dining room
import {host} from './host.js';
import {$, clamp, mix, ready} from './kit.js';

const b = $('.brush input'), w = $('.walls'), set = () => w.style.setProperty('--cut', `${mix(4, 104, b.value / 100)}%`); b.addEventListener('input', set); set();
w.addEventListener('pointerdown', e => { const go = q => { const r = w.getBoundingClientRect(); b.value = clamp((q.clientX - r.left) / r.width) * 100; set(); }; go(e); const up = () => { removeEventListener('pointermove', go); }; addEventListener('pointermove', go); addEventListener('pointerup', up, {once: true}); });
host($('.n-story')).serve('Pad Thai'); ready();
