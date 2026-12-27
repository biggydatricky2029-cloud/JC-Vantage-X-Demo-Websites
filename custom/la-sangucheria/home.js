// Home: a wall of posters, and the black light
import {$, phone, ready} from '../kit/kit.js';
import {lights} from './wall.js';
const canvas = $('#wall'), all = $('#all'), tall = () => phone() || innerWidth / innerHeight < 1; let L = null;
try { L = lights(canvas, tall); } catch (e) { console.warn(e.message); }
if (!L) { canvas.remove(); all.remove(); $('.hero').classList.add('flat'); }
all?.addEventListener('click', () => { const on = !L.lit; L.all(on); all.setAttribute('aria-pressed', on); all.textContent = on ? 'Back to the dark' : 'Light it all up'; });
ready();
