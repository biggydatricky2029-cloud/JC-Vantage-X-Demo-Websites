// Did the payment go through? Says yes or no, when it's ready, and the total. Nothing about who ordered.
import {paid} from '../../server/square.mjs';
import {oops, reply} from '../../server/web.mjs';
import shop from '../../server/taco-pina.mjs';
export default async (req, res) => { if (req.method !== 'GET') return reply(res, 405, {trouble: 'method'}); try { return reply(res, 200, await paid(shop, new URL(req.url, 'http://x').searchParams.get('id'))); } catch (e) { return oops(res, e, 'order'); } };
