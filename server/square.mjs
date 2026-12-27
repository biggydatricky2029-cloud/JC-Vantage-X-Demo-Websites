// Talks to Square for a restaurant's website. It reads the menu, makes a checkout page for an order, and says whether an order was paid.
// This runs on the server only: the restaurant's key is read from the host's settings and never reaches a browser.
// Square's reference: https://developer.squareup.com/reference/square
import {randomUUID} from 'node:crypto';

const VERSION = '2026-12-16', LIVE = 'https://connect.squareup.com', TEST = 'https://connect.squareupsandbox.com', FRESH = 60e3, memory = new Map();
export class Trouble extends Error { constructor(kind, detail = '', status = 502) { super(detail || kind); this.kind = kind; this.status = status; } }

const call = async (link, path, body) => {
  let r, j; try { r = await fetch(link.base + path, {method: body ? 'POST' : 'GET', headers: {'Square-Version': VERSION, Authorization: `Bearer ${link.key}`, 'Content-Type': 'application/json'}, body: body && JSON.stringify(body), signal: AbortSignal.timeout(9000)}); j = await r.json(); } catch { throw new Trouble('away', 'Square didn’t answer.'); }
  if (!r.ok) { const e = j.errors?.[0] ?? {}; throw new Trouble(r.status === 401 || r.status === 403 ? 'key' : 'square', [e.code, e.field, e.detail].filter(Boolean).join(': '), r.status); } return j;
};
// Remembers an answer for a while. If a new one can't be had, the last good one still counts.
const keep = async (name, ms, get) => { const had = memory.get(name); if (had && Date.now() - had.at < ms) return had.value; try { const value = await get(); memory.set(name, {at: Date.now(), value}); return value; } catch (e) { if (had && e.kind === 'away') return had.value; throw e; } };
export const forget = () => memory.clear();

/* ---- The connection ---- */
// The key goes in <SHOP>_SQUARE_TOKEN. A test key works too: the site notices and says so. No key, no Square.
export const open = shop => {
  const env = n => process.env[`${shop.env}_SQUARE_${n}`]?.trim(), key = env('TOKEN'); if (!key) return null;
  return keep(`${shop.env} link ${key.slice(-6)}`, 6e5, async () => {
    const own = env('BASE'), mode = env('MODE')?.toLowerCase(), tries = own ? [own] : mode === 'live' ? [LIVE] : mode === 'test' ? [TEST] : [LIVE, TEST]; let found, last;
    for (const base of tries) { try { found = {base, list: (await call({base, key}, '/v2/locations')).locations ?? []}; break; } catch (e) { last = e; if (e.status !== 401) throw e; } } if (!found) throw last;
    const want = env('LOCATION'), on = found.list.filter(l => l.status === 'ACTIVE'), place = want ? found.list.find(l => l.id === want) : on.find(l => shop.place.test(`${l.name} ${l.business_name ?? ''} ${l.address?.address_line_1 ?? ''}`)) ?? on[0]; if (!place) throw new Trouble('place', 'No open location in this Square account.');
    return {base: found.base, key, test: found.base === TEST || mode === 'test', place: {id: place.id, name: place.name}};
  });
};

/* ---- The menu ---- */
const DROP = new Set(['the', 'a', 'la', 'el', 'de', 'and', 'with', 'of', 'style', 'y', 'con']);
// “Taco Birria” and “Birria tacos” are the same thing
export const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w && !DROP.has(w)).map(w => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w).sort().join(' ');
const here = (o, id) => !o.is_deleted && (o.present_at_all_locations !== false || o.present_at_location_ids?.includes(id)) && !o.absent_at_location_ids?.includes(id);
const gone = v => !!v?.sold_out && !(v.sold_out_valid_until && Date.parse(v.sold_out_valid_until) <= Date.now());

// Everything for sale at this location, by plain name: {name, variations: [{id, name, price, out}], lists: [{id, name, min, max, options: [{id, name, price}]}]}
const shelf = (objects, place) => {
  const lists = new Map(objects.filter(o => o.type === 'MODIFIER_LIST' && here(o, place)).map(o => [o.id, o])), all = new Map();
  for (const o of objects) {
    const d = o.item_data; if (o.type !== 'ITEM' || !here(o, place) || d.is_archived) continue;
    const variations = (d.variations ?? []).filter(v => here(v, place) && v.item_variation_data?.sellable !== false).map(v => { const x = v.item_variation_data, at = x.location_overrides?.find(l => l.location_id === place), price = (at?.price_money ?? x.price_money)?.amount; return {id: v.id, name: x.name ?? '', price: (at?.pricing_type ?? x.pricing_type) === 'VARIABLE_PRICING' || price === undefined ? null : Number(price), out: gone(at)}; }).filter(v => v.price !== null); if (!variations.length) continue;
    const asks = (d.modifier_list_info ?? []).filter(i => i.enabled !== false && lists.has(i.modifier_list_id)).map(i => { const l = lists.get(i.modifier_list_id), m = l.modifier_list_data, set = (a, b) => a !== undefined && a !== null && a >= 0 ? Number(a) : b !== undefined && b !== null && b >= 0 ? Number(b) : null, one = m.selection_type === 'SINGLE', options = (m.modifiers ?? []).filter(x => here(x, place) && !x.modifier_data?.hidden_online).map(x => { const y = x.modifier_data, at = y.location_overrides?.find(q => q.location_id === place); return {id: x.id, name: y.name ?? '', price: Number((at?.price_money ?? y.price_money)?.amount ?? 0), out: !!at?.sold_out, on: !!y.on_by_default}; }).filter(x => !x.out); return {id: l.id, name: m.name ?? '', min: set(i.min_selected_modifiers, m.min_selected_modifiers) ?? 0, max: set(i.max_selected_modifiers, m.max_selected_modifiers) || (one ? 1 : options.length), options}; }).filter(l => l.options.length && l.options.length >= l.min);
    const item = {name: d.name, variations, lists: asks}, k = plain(d.name); if (!all.has(k)) all.set(k, item);
  } return all;
};

// Matches the website's dishes to what's in Square. A dish that isn't there, or has no price there, stays on the menu but can't be ordered online.
const match = (offers, all) => {
  const dishes = {}, missing = [], used = new Set(), take = names => { for (const n of names) { const i = all.get(plain(n)); if (i && !used.has(i)) { used.add(i); return i; } } return null; };
  // The exact names first, so a loose one can't take somebody else's dish
  const direct = new Map(offers.map(o => [o, take([o.name])]));
  for (const o of offers) {
    const item = direct.get(o) ?? take(o.also ?? []), asks = (o.asks ?? []).map(a => ({...a, options: a.options.map(x => ({...x}))})), groups = [];
    if (item) {
      const same = (a, names) => a.options.some(x => names.includes(plain(x.name)));
      if (item.variations.length > 1) { const base = Math.min(...item.variations.map(v => v.price)), mine = asks.find(a => same(a, item.variations.map(v => plain(v.name)))); groups.push({name: mine?.name ?? 'Choose one', min: 1, max: 1, options: item.variations.map(v => ({name: v.name, price: v.price - base, out: v.out, v: v.id}))}); if (mine) asks.splice(asks.indexOf(mine), 1); }
      for (const l of item.lists) { const mine = asks.find(a => same(a, l.options.map(x => plain(x.name)))); groups.push({name: mine?.name ?? l.name, min: l.min || (mine?.min ?? 0), max: l.max, options: l.options.map(x => ({name: x.name, price: x.price, m: x.id}))}); if (mine) asks.splice(asks.indexOf(mine), 1); }
      groups.push(...asks.map(notes).filter(Boolean)); dishes[o.key] = {square: item.name, price: Math.min(...item.variations.map(v => v.price)), out: item.variations.every(v => v.out), v: item.variations[0].id, asks: groups}; continue;
    }
    // Tacos may be in Square one filling at a time: “Taco Birria”, “Taco Steak”
    const lead = o.each && asks.find(a => a.name === o.each), split = lead ? lead.options.map(x => [x, take([`${o.name} ${x.name}`, ...(x.also ?? []).map(n => `${o.name} ${n}`)])]).filter(x => x[1]) : [];
    if (split.length) { const base = Math.min(...split.map(([, i]) => i.variations[0].price)); dishes[o.key] = {square: split.map(([, i]) => i.name).join(', '), price: base, out: split.every(([, i]) => i.variations[0].out), v: split[0][1].variations[0].id, asks: [{...lead, options: split.map(([x, i]) => ({name: x.name, price: i.variations[0].price - base, out: i.variations[0].out, v: i.variations[0].id}))}, ...asks.filter(a => a !== lead).map(notes).filter(Boolean)]}; continue; }
    missing.push(o.name);
  } return {dishes, missing};
};
// A choice Square doesn't know about is written on the ticket instead. It can't change the price that way, so those options go.
const notes = a => { const options = a.options.filter(x => !x.price).map(({name}) => ({name})); return options.length > (a.min ? 1 : 0) ? {name: a.name, min: a.min, max: a.max, options, note: true} : null; };

export const menu = async shop => {
  const link = await open(shop); if (!link) return null;
  return keep(`${shop.env} menu ${link.place.id}`, FRESH, async () => {
    const objects = []; let cursor = ''; for (let i = 0; i < 12; i++) { const j = await call(link, `/v2/catalog/list?types=ITEM,MODIFIER_LIST${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`); objects.push(...(j.objects ?? [])); cursor = j.cursor; if (!cursor) break; }
    const all = shelf(objects, link.place.id), stop = all.get(plain(shop.pause));
    return {test: link.test, place: link.place.name, paused: !!stop && stop.variations.every(v => v.out), ...match(shop.offers, all)};
  });
};
// What a browser gets to see: names and prices, no Square ids
export const shown = m => ({on: true, test: m.test, paused: m.paused, dishes: Object.fromEntries(Object.entries(m.dishes).map(([k, d]) => [k, {price: d.price, out: d.out, asks: d.asks.map(({name, min, max, options}) => ({name, min, max, options: options.map(({name: n, price = 0, out = false}) => ({name: n, price, out}))}))}]))});

/* ---- An order ---- */
const text = (v, most) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, most) : '';
const no = say => { throw new Trouble('order', say, 400); };

// cart: {lines: [{dish, picks: {group: [option]}, qty, note}], name, pickup: 'soon' or {date, min}, id}. Prices never come from the browser.
export const checkout = async (shop, cart, home) => {
  const link = await open(shop); if (!link) throw new Trouble('off', '', 503); const m = await menu(shop); if (m.paused) throw new Trouble('paused', '', 409);
  const lines = Array.isArray(cart?.lines) ? cart.lines : [], name = text(cart?.name, 60); if (!lines.length || lines.length > 40) no('There’s nothing in this order.'); if (!name) no('We need a name for the order.');
  const kinds = new Set(), line_items = lines.map(l => {
    const o = shop.offers.find(x => x.key === l?.dish), d = o && m.dishes[o.key]; if (!d) throw new Trouble('gone', o?.name ?? 'That dish', 409); if (d.out) throw new Trouble('gone', o.name, 409);
    const qty = Math.floor(l.qty); if (!(qty >= 1 && qty <= 50)) no('That’s an odd number of dishes.'); kinds.add(o.when); const picks = l.picks && typeof l.picks === 'object' ? l.picks : {}, modifiers = [], said = []; let v = d.v;
    for (const a of d.asks) { const chose = (Array.isArray(picks[a.name]) ? picks[a.name] : []).map(p => a.options.find(x => x.name === p)).filter(Boolean), list = [...new Set(chose)]; if (list.some(x => x.out)) throw new Trouble('gone', `${o.name}, ${list.find(x => x.out).name}`, 409); if (list.length < a.min || list.length > a.max) no(`${o.name}: ${a.name.toLowerCase()}?`); if (a.note) { if (list.length) said.push(list.map(x => x.name).join(', ')); } else for (const x of list) if (x.v) v = x.v; else modifiers.push({catalog_object_id: x.m, quantity: '1'}); }
    const note = [...said, text(l.note, 200)].filter(Boolean).join('. '); return {catalog_object_id: v, quantity: String(qty), ...(modifiers.length ? {modifiers} : {}), ...(note ? {note} : {})};
  });
  const {soon, at} = shop.ready([...kinds], cart.pickup); if (!soon && !at) throw new Trouble('time', '', 409);
  const j = await call(link, '/v2/online-checkout/payment-links', {
    idempotency_key: /^[\w-]{16,64}$/.test(cart.id ?? '') ? cart.id : randomUUID(),
    order: {location_id: link.place.id, source: {name: shop.source}, ticket_name: name.slice(0, 30), line_items, pricing_options: {auto_apply_taxes: true, auto_apply_discounts: true}, fulfillments: [{type: 'PICKUP', state: 'PROPOSED', pickup_details: {...(soon ? {schedule_type: 'ASAP'} : {schedule_type: 'SCHEDULED', pickup_at: at.toISOString()}), prep_time_duration: `PT${shop.prep}M`, recipient: {display_name: name}}}]},
    // Bank transfers take days to clear, and the food is ready in minutes
    checkout_options: {allow_tipping: true, redirect_url: `${home}?thanks`, merchant_support_email: shop.email, ask_for_shipping_address: false, accepted_payment_methods: {bank_account: false}},
    payment_note: `Website pickup for ${name}`
  });
  const p = j.payment_link; if (!p?.url) throw new Trouble('square', 'Square sent no checkout page.'); return {url: p.url, order: p.order_id, total: j.related_resources?.orders?.[0]?.total_money?.amount ?? null, test: link.test};
};

// Was it paid? Square moves an order out of DRAFT once the money is in.
export const paid = async (shop, id) => { const link = await open(shop); if (!link) throw new Trouble('off', '', 503); if (!/^[\w-]{10,64}$/.test(id ?? '')) no('Which order?'); const {order: o} = await call(link, `/v2/orders/${id}`), p = o.fulfillments?.[0]?.pickup_details; return {paid: ['OPEN', 'COMPLETED'].includes(o.state) && !(o.net_amount_due_money?.amount > 0), ready: p?.pickup_at ?? null, total: o.total_money?.amount ?? null}; };
