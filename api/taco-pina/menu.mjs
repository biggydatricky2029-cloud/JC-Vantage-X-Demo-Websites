// Today's prices, what's sold out, and where to order each dish, from the restaurant's Toast. ?check=1 also says how each dish was matched, for setting up.
import {menu, shown} from '../../server/toast.mjs';
import {reply} from '../../server/web.mjs';
import shop from '../../server/taco-pina.mjs';
export default async (req, res) => {
  if (req.method !== 'GET') return reply(res, 405, {trouble: 'method'}); const check = new URL(req.url, 'http://x').searchParams.has('check');
  try { const m = await menu(shop); if (!m) return reply(res, 200, {on: false}, check ? 'no-store' : 'public, max-age=0, s-maxage=20'); return reply(res, 200, check ? {...shown(m), exact: m.exact, missing: m.missing, toast: Object.fromEntries(Object.entries(m.dishes).map(([k, d]) => [k, d.toast]))} : shown(m), check ? 'no-store' : 'public, max-age=0, s-maxage=60, stale-while-revalidate=300'); }
  // Details go to the host's log, where only the site's owner can read them. Visitors get a short word.
  catch (e) { console.error('menu', e.kind, e.status, e.message); return reply(res, 200, {on: false, trouble: e.kind ?? 'toast'}, 'no-store'); }
};
