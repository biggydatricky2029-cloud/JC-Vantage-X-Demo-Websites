// Home: the storm. Tap anywhere over the water and it strikes there.
import {$, phone, ready} from '../kit/kit.js';
import {storm} from './storm.js';
const canvas = $('#storm'), root = document.documentElement; let S = null;
try { S = storm(canvas, {horizon: phone() ? .185 : .215, place: (a, s) => s ? [.62, .125, 1.95, 1.95 * a * .32] : [.705, .150, .645, .645 * a * .32], from: phone() ? [.15, .85] : [.40, .95], still: phone() ? [.40, .80] : [.60, .92], flash: f => root.style.setProperty('--f', f.toFixed(2))}); } catch (e) { console.warn(e.message); }
if (S) $('.hero').addEventListener('click', e => { if (!e.target.closest('a,button')) S.at(e); }); else { canvas.remove(); $('.note b').remove(); }
ready();
