// Today's prices, and what's sold out, from the restaurant's Square account. ?check=1 also says how each dish was matched, for setting up.
import {menu, shown} from '../../server/square.mjs';
import {reply} from '../../server/web.mjs';
import shop from '../../server/taco-pina.mjs';
export default async (req, res) => {
  if (req.method !== 'GET') return reply(res, 405, {trouble: 'method'}); const check = new URL(req.url, 'http://x').searchParams.has('check');
  try { const m = await menu(shop); if (!m) return reply(res, 200, {on: false}, check ? 'no-store' : 'public, max-age=0, s-maxage=20'); return reply(res, 200, check ? {...shown(m), place: m.place, missing: m.missing, square: Object.fromEntries(Object.entries(m.dishes).map(([k, d]) => [k, d.square]))} : shown(m), check ? 'no-store' : 'public, max-age=0, s-maxage=60, stale-while-revalidate=300'); }
  catch (e) { console.error('menu', e.kind, e.status, e.message); return reply(res, 200, {on: false, trouble: e.kind ?? 'square'}, 'no-store'); }
};
