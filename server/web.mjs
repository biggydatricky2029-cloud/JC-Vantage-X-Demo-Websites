// The small things every address under /api needs
import {Trouble} from './square.mjs';
export const reply = (res, status, body, cache = 'no-store') => { res.statusCode = status; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', cache); res.setHeader('X-Robots-Tag', 'noindex'); res.end(JSON.stringify(body)); };
export const read = async req => { if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body; let t = ''; for await (const c of req) { t += c; if (t.length > 3e4) throw new Trouble('order', 'That’s too much.', 413); } return JSON.parse(t || '{}'); };
export const host = req => String(req.headers['x-forwarded-host'] ?? req.headers.host ?? '').split(',')[0].trim();
// Only our own pages may start an order
export const ours = req => { try { return new URL(req.headers.origin).host === host(req); } catch { return false; } };
// Details go to the host's log, where only the site's owner can read them. Visitors get a short word.
export const oops = (res, e, where) => { if (e instanceof SyntaxError) return reply(res, 400, {trouble: 'order'}); const t = e instanceof Trouble ? e : new Trouble('square', String(e?.message ?? e), 500); if (t.kind !== 'order' && t.kind !== 'gone') console.error(where, t.kind, t.status, t.message); return reply(res, t.status === 401 || t.status === 403 || t.status < 400 ? 502 : t.status, {trouble: t.kind, ...(t.kind === 'order' || t.kind === 'gone' ? {what: t.message} : {})}); };
