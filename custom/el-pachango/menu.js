// Pick a kind of dish and its tiles come forward. On a phone the others step out of the way.
import {$, $$, D, phone, ready} from '../kit/kit.js';
const picks = $$('.picks button'), tiles = $$('.tile'), line = $('.line'), list = $('.tiles');
const show = (k, how) => { picks.forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === k)); list.dataset.pick = k; tiles.forEach(t => { const on = !k || t.dataset.set === k; t.classList.toggle('off', !on); t.classList.toggle('on', !!k && on); }); line.textContent = D.lines[k] ?? ''; if (how === 'user') history.replaceState(null, '', k ? '#' + k : location.pathname); };
picks.forEach(b => b.addEventListener('click', () => show(b.dataset.pick, 'user'))); tiles.forEach(t => t.addEventListener('desk-show', () => show(phone() ? t.dataset.set : '', 'desk')));
const named = () => picks.find(b => b.dataset.pick && '#' + b.dataset.pick === location.hash)?.dataset.pick; addEventListener('hashchange', () => show(named() ?? '', 'link')); show(named() ?? (phone() ? 'mofongo' : ''), 'load'); ready();
