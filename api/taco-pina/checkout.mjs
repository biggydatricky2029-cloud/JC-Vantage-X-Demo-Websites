// Turns an order into a Square checkout page, and answers with its address
import {checkout} from '../../server/square.mjs';
import {host, oops, ours, read, reply} from '../../server/web.mjs';
import shop from '../../server/taco-pina.mjs';
// A brake on anyone hammering the button. Each copy of this server keeps its own count, so it's a speed bump, not a wall.
const seen = new Map(), busy = ip => { const now = Date.now(), l = (seen.get(ip) ?? []).filter(t => now - t < 6e4); l.push(now); seen.set(ip, l); if (seen.size > 500) seen.clear(); return l.length > 12; };
export default async (req, res) => {
  if (req.method !== 'POST') return reply(res, 405, {trouble: 'method'}); if (!ours(req)) return reply(res, 403, {trouble: 'origin'}); if (busy(String(req.headers['x-forwarded-for'] ?? '').split(',')[0])) return reply(res, 429, {trouble: 'busy'});
  try { const cart = await read(req), h = host(req); return reply(res, 200, await checkout(shop, cart, `${/^(localhost|127\.)/.test(h) ? 'http' : 'https'}://${h}/sites/taco-pina/order/`)); } catch (e) { return oops(res, e, 'checkout'); }
};
