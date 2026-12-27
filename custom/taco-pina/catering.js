// Plan an event: the answers become an email to the restaurant, ready to send
import {$, D, aspen, still, ready} from './kit.js';

const f = $('#event'), oops = $('.oops', f), out = $('#wrote'), pre = $('pre', out), v = k => f.elements[k].value.trim(); let text = '';
f.elements.date.min = aspen().date.toISOString().slice(0, 10); f.addEventListener('input', () => { oops.textContent = ''; });
f.addEventListener('submit', e => {
  e.preventDefault(); const bad = !(+v('guests') > 0) ? ['guests', 'Roughly how many guests?'] : !v('name') ? ['name', 'We’ll need your name.'] : !/(\S@\S+\.\S)|(\d.*){7,}/.test(v('reach')) ? ['reach', 'Leave a phone number or an email so we can reach you.'] : null; if (bad) { oops.textContent = bad[1]; f.elements[bad[0]].focus(); return; }
  const day = v('date') ? new Date(`${v('date')}T12:00:00Z`).toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC'}) : 'Not sure yet';
  text = [`Hello Taco Piña,`, '', `I’m planning an event and would like a quote.`, '', `Where: ${v('where')}`, `Menu: ${v('bar')}`, `Guests: ${v('guests')}`, `Date: ${day}`, ...(v('more') ? ['', v('more')] : []), '', v('name'), v('reach')].join('\n'); pre.textContent = text; f.hidden = true; out.hidden = false; out.focus({preventScroll: true}); out.scrollIntoView({block: 'nearest', behavior: still ? 'auto' : 'smooth'});
  const a = document.createElement('a'); a.href = `mailto:${D.email}?subject=${encodeURIComponent(`Catering for ${v('guests')}, ${day}`)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`; a.click();
});
$('#copy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy the message'; }, 1800); } catch { const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); } });
$('#edit').addEventListener('click', () => { out.hidden = true; f.hidden = false; f.elements.guests.focus(); }); ready();
