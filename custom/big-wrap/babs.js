// Babs: how long it's been, and the wrap names, said out loud by the browser's own voice
import {$, $$, aspen, calm, data, ready} from './kit.js';

{ const o = new Date(data.opened + 'T00:00:00Z'), n = aspen().date, y = n.getUTCFullYear() - o.getUTCFullYear() - (n < new Date(Date.UTC(n.getUTCFullYear(), o.getUTCMonth(), o.getUTCDate())) ? 1 : 0); $('.years').textContent = y; }
const talk = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window; if (!talk) $('.aloud p').textContent = 'Go on. Nobody’s listening.';
let said = 0;
$$('[data-say]').forEach(b => b.addEventListener('click', () => {
  said++; if (!calm) b.animate([{transform: 'none'}, {transform: 'rotate(-5deg) scale(1.22)'}, {transform: 'rotate(4deg) scale(1.12)'}, {transform: 'rotate(-2deg) scale(1.05)'}, {transform: 'none'}], {duration: 620, easing: 'ease-out'});
  if (!talk) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = 'en-US'; u.rate = .88; u.pitch = 1.12; speechSynthesis.speak(u);
}));
window.bigWrap = {get said() { return said; }}; ready();
