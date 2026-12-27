// Reads a restaurant's menu from Toast: today's prices, what's out of stock, and each dish's own address on the restaurant's Toast ordering page.
// This runs on the server only: the restaurant's key is read from the host's settings and never reaches a browser.
// Toast's read-only "Standard API access" is enough, with the scopes menus:read and stock:read. https://doc.toasttab.com/doc/devguide/devApiAccessCredentials.html
const HOST = 'https://ws-api.toasttab.com', FRESH = 60e3, memory = new Map();
export class Trouble extends Error { constructor(kind, detail = '', status = 502) { super(detail || kind); this.kind = kind; this.status = status; } }

const ask = async (url, more = {}) => {
  let r, j; try { r = await fetch(url, {...more, signal: AbortSignal.timeout(8000)}); j = await r.json().catch(() => ({})); } catch { throw new Trouble('away', 'Toast didn’t answer.'); }
  if (!r.ok) throw new Trouble(r.status === 401 ? 'key' : r.status === 403 ? 'scope' : r.status === 404 ? 'place' : r.status >= 500 ? 'away' : 'toast', `${r.status} ${j.message ?? j.code ?? ''}`.trim(), r.status); return j;
};
// Remembers an answer for a while. If Toast is away or busy, the last good one still counts. If the key stops working, it doesn't.
const STOP = new Set(['key', 'scope', 'place']), keep = async (name, ms, get) => { const had = memory.get(name); if (had && Date.now() - had.at < ms) return had.value; try { const value = await get(had?.value); memory.set(name, {at: Date.now(), value}); return value; } catch (e) { if (had && !STOP.has(e.kind)) return had.value; throw e; } };

/* ---- The connection ---- */
// The key is two parts, <SHOP>_TOAST_ID and <SHOP>_TOAST_SECRET. Without them there's no Toast, and the website uses its own menu.
const link = async shop => {
  const env = n => process.env[`${shop.env}_TOAST_${n}`]?.trim(), id = env('ID'), secret = env('SECRET'); if (!id || !secret) return null; const host = (env('HOST') ?? HOST).replace(/\/+$/, ''), place = env('RESTAURANT') ?? shop.place, name = `${shop.env} token ${id.slice(-6)}`, had = memory.get(name);
  const token = had && Date.now() < had.until ? had.value : await (async () => { const {token: t} = await ask(`${host}/authentication/v1/authentication/login`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({clientId: id, clientSecret: secret, userAccessType: 'TOAST_MACHINE_CLIENT'})}); if (!t?.accessToken) throw new Trouble('key', 'Toast sent no token.'); memory.set(name, {value: t.accessToken, until: Date.now() + Math.max(60, (t.expiresIn ?? 3600) - 120) * 1000}); return t.accessToken; })();
  return {get: path => ask(host + path, {headers: {Authorization: `Bearer ${token}`, 'Toast-Restaurant-External-ID': place}}).catch(e => { if (e.kind === 'key') memory.delete(name); throw e; })};
};

/* ---- The menu ---- */
const DROP = new Set(['the', 'a', 'ala', 'la', 'el', 'de', 'and', 'with', 'of', 'style', 'y', 'con']);
// “Taco Birria” and “Birria tacos” are the same thing
export const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’*]/g, '').replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w && !DROP.has(w)).map(w => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w).sort().join(' ');
const online = v => !v || v.includes('TOAST_ONLINE_ORDERING'), morning = n => /breakfast|desayuno/i.test(n ?? '');
// Every dish on every menu, by plain name. One dish can be on several menus, and two dishes can share a name.
const shelf = data => {
  const all = new Map(), take = (i, open, early) => { const k = plain(i.name); if (!all.has(k)) all.set(k, []); all.get(k).push({name: i.name, guid: i.guid, price: typeof i.price === 'number' && i.price > 0 ? Math.round(i.price * 100) : null, online: open && online(i.visibility), early}); };
  const group = (g, open, early, deep = 0) => { const on = open && online(g.visibility), am = early || morning(g.name); (g.menuItems ?? []).forEach(i => take(i, on, am)); if (deep < 8) (g.menuGroups ?? []).forEach(x => group(x, on, am, deep + 1)); };
  for (const m of data.menus ?? []) for (const g of m.menuGroups ?? []) group(g, online(m.visibility), morning(m.name));
  // The one guests can order online first, then the one with a price
  const rank = i => (i.online ? 2 : 0) + (i.price !== null ? 1 : 0); for (const l of all.values()) l.sort((a, b) => rank(b) - rank(a)); return all;
};
// Matches the website's dishes to Toast's. A dish that isn't there keeps its own price, and its button opens the ordering page itself.
const match = (shop, all, gone) => {
  const ids = new Set([...all.values()].flat().map(i => i.guid)), sure = Object.values(shop.links).some(l => ids.has(l.slice(-36))), used = new Set(), found = new Map(), dishes = {}, missing = [];
  // Toast's own way of writing a dish's address. Only trusted when an address we already know agrees with it.
  const url = i => sure && i.online ? `${shop.page}/item-${i.name.toLowerCase().replace(/[^a-z0-9 -]/g, '').trim().replace(/[ -]+/g, '-')}_${i.guid}` : null, one = i => ({toast: i.name, price: i.price, out: gone.has(i.guid), off: !i.online, link: url(i)});
  const take = (names, early, strict) => { for (const n of names) { const i = all.get(plain(n))?.find(x => !used.has(x.guid) && (!strict || x.early === early)); if (i) { used.add(i.guid); return i; } } return null; };
  // Tacos are usually in Toast one filling at a time: “Taco Birria”, “Taco Steak”
  const fillings = o => o.fillings.map(f => [f.name, take([f.name, ...(f.also ?? [])].map(n => `Taco ${n}`), false, false)]).filter(x => x[1]);
  // Breakfast is matched with breakfast, and exact names come first, so a loose match can't take somebody else's dish
  for (const strict of [true, false]) for (const names of [o => [o.name], o => o.also ?? []]) for (const o of shop.offers) if (!found.has(o)) { const i = take(names(o), !!o.early, strict); if (i) found.set(o, i); }
  for (const o of shop.offers) {
    const each = o.fillings ? fillings(o) : []; if (each.length) { const list = Object.fromEntries(each.map(([n, i]) => [n, one(i)])), l = Object.values(list), prices = l.map(x => x.price).filter(p => p !== null); dishes[o.key] = {toast: each.map(([, i]) => i.name).join(', '), price: prices.length ? Math.min(...prices) : null, out: l.every(x => x.out), off: l.every(x => x.off), link: null, fillings: list}; continue; }
    const i = found.get(o); if (i) dishes[o.key] = one(i); else missing.push(o.name);
  } return {dishes, missing, exact: sure};
};

export const menu = async shop => {
  const t = await link(shop); if (!t) return null;
  // Toast asks for the whole menu to be fetched only when it has changed
  const book = await keep(`${shop.env} menu`, FRESH, async had => { const {lastUpdated} = await t.get('/menus/v2/metadata'); if (had && had.at === lastUpdated) return had; const data = await t.get('/menus/v2/menus'); return {at: lastUpdated, all: shelf(data)}; });
  // If the stock list can't be had, everything counts as in stock. That's Toast's own advice.
  const gone = await keep(`${shop.env} stock`, FRESH, async () => new Set((await t.get('/stock/v1/inventory?status=OUT_OF_STOCK')).map(x => x.guid))).catch(e => { console.error('stock', e.kind, e.message); return new Set(); });
  return match(shop, book.all, gone);
};
// What a browser gets to see
export const shown = m => { const slim = ({price, out, off, link: l, fillings: f}) => ({price, out, off, link: l, ...(f ? {fillings: Object.fromEntries(Object.entries(f).map(([k, x]) => [k, slim(x)]))} : {})}); return {on: true, dishes: Object.fromEntries(Object.entries(m.dishes).map(([k, d]) => [k, slim(d)]))}; };
