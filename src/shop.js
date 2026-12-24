// The librarian's trade: what he keeps on his shelves, what anything is worth, and the buying and selling.
// Whatever he is sold goes onto his shelf (save.shelf), so nothing is lost for good: it can be bought back.
import { G, WEAPONS, DRAUGHT, storeSave } from './state.js';
import { ITEM, kindOf, ownList, ALL_IDS } from './gear.js';
import { owns, grant, equip, tierOf, tierAt } from './magic.js';
import { roomLv } from './castle.js';
import { TYPES } from './arms.js';
import { VENDORS } from './vendors.js';
import { chartWorth, chartsSold } from './charts.js';
export { tierOf, tierAt };

// what he always keeps: books of spells, a few quiet things, a pistol off a pilgrim who did not need it, and the draught
export const STOCK = ['draught', 'ember', 'frostshard', 'vesperlight', 'gust', 'hailfall', 'benediction', 'sapphire', 'scholar', 'mourning', 'hareboots', 'grimoire', 'owl', 'moth', 'flintlock'];
export const MAX_DRAUGHTS = DRAUGHT.most;
const r5 = (v) => Math.max(5, Math.round(v / 5) * 5);
const n = (v) => (typeof v === 'number' ? v : 0);

// one price list for the whole castle, worked out from what a thing does (and, for the arms and the harness, how deep
// in the castle it belongs)
const SPECIAL_WORTH = (w) => (w.el ? 40 : 0) + n(w.crit) * 4 + n(w.drain) * 40 + (w.slow ? 30 : 0) + n(w.stun) * 2 + n(w.knock) * 8 + (w.pierce ? 60 : 0) + n(w.mana) * 40 + n(w.leech) * 20 + n(w.gold) * 1.5 + n(w.xp) * 2 + (n(w.lck) + n(w.str) + n(w.def)) * 20;
export function worth(id) {
  if (id === 'draught') return r5(40 + lvReached() * 8 + lvReached() ** 2 * 0.5);   // (a swallow gives back a share of his life, so it is dearer the deeper he has been)
  const it = ITEM(id), k = kindOf(id); if (!it) return 0;
  if (k === 'chart') return chartWorth(id);
  if (k === 'weapon') return r5(40 + it.atk * 14 + SPECIAL_WORTH(it) + n(it.tier) * 12);
  if (k === 'spell') return r5(30 + it.mp * 6 + (it.kind === 'ward' || it.kind === 'haste' ? 60 : it.pow * 4));
  if (k === 'fam') return r5(80 + (it.pow || 8) * 10 + (it.mend || it.gold || it.regen || it.stun ? 60 : 0));
  return r5(30 + n(it.def) * 22 + (n(it.str) + n(it.con) + n(it.int) + n(it.lck)) * 20 + n(it.speed) * 200 + n(it.jump) * 200 + n(it.regen) * 10
    + n(it.leech) * 30 + n(it.gold) * 1.6 + n(it.xp) * 3 + n(it.thorns) * 15 + n(it.firm) + n(it.mend) * 10 + n(it.atk) * 25 + n(it.crit) * 8 + n(it.quick) * 8 + n(it.tier) * 10 + (it.set ? 40 : 0));
}
// what he earns in a place grows tenfold from the woods to the spire, so arms and harness are priced by the depth they come from: about one good piece an area,
// at the gate as at the end. (What he sells fetches a share of the plain worth.)
export const buyPrice = (id) => { const it = id !== 'draught' && ITEM(id), t = it ? n(it.tier) : 0; return t ? r5(worth(id) * (1 + (t * t) / 140)) : worth(id); };
export const sellPrice = (id) => (id === 'draught' ? r5(worth(id) * 0.4) : r5(worth(id) * 0.4));

// how deep Lord Straker has been: the highest foe level of any room he has stood in (save.deep, kept by src/player.js),
// as a depth tier of the arms and harness (src/magic.js tierAt)
export const lvReached = () => Math.max(G.save.deep || 0, G.room ? roomLv(G.room) : 0);
export const depthReached = () => tierAt(lvReached());
// what he has found further in, he stocks: a few arms and pieces of harness of each depth down to one past the deepest
// Lord Straker has seen (the same few every time; never the relics, which only the castle's masters let fall)
const BY_TIER = []; for (const id of ALL_IDS) { const it = ITEM(id); if (!it || it.rare || it.legacy || it.tier === undefined) continue; (BY_TIER[it.tier] = BY_TIER[it.tier] || []).push(id); }
const hashId = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
for (const list of BY_TIER) if (list) list.sort((a, b) => hashId('shelf' + a) - hashId('shelf' + b));
export function deepStock() { const out = [], d = Math.min(17, depthReached() + 1); for (let t = 0; t <= d; t++) { const l = BY_TIER[t] || []; let w = 0, h = 0; for (const id of l) { if (WEAPONS[id] ? w++ < 3 : h++ < 2) out.push(id); } } return out.reverse(); }
// what is on his shelves now: the draught, then the deepest stock first, his standing stock and whatever he has been
// sold, less what Lord Straker already has
export function forSale(who) {
  if (VENDORS[who]) return vendorForSale(who);
  const s = G.save, out = [];
  for (const id of ['draught', ...chartsSold('librarian', lvReached()), ...deepStock(), ...STOCK, ...(s.shelf || [])]) if (!out.includes(id) && (id === 'draught' || (ITEM(id) && !owns(id)))) out.push(id);
  return out;
}
// what Lord Straker could sell him: everything he carries except the two equipped weapons
export function toSell() {
  const s = G.save, out = s.vials > 0 ? ['draught'] : [];
  for (const id of [...s.weapons, ...s.items, ...s.spells, ...s.fams]) if (id !== s.equip && id !== s.equip2) out.push(id);
  return out;
}
export const worn = (id) => { const s = G.save; return id === s.equip || id === s.equip2 || Object.values(s.eq).includes(id); };

// each returns what happened: 'ok', or why not
export function buy(id) {
  const s = G.save, price = buyPrice(id);
  if (id === 'draught') { if (s.vials >= MAX_DRAUGHTS) return 'full'; if (s.gold < price) return 'poor'; s.gold -= price; s.vials++; storeSave(); return 'ok'; }
  if (!ITEM(id) || owns(id)) return 'owned';
  if (s.gold < price) return 'poor';
  s.gold -= price; grant(id, true); s.shelf = (s.shelf || []).filter((x) => x !== id); storeSave(); return 'ok';
}
export function sell(id) {
  const s = G.save;
  if (id === 'draught') { if (s.vials < 1) return 'none'; s.vials--; s.gold += sellPrice(id); storeSave(); return 'ok'; }
  if (!ITEM(id) || !owns(id)) return 'none';
  if (id === s.equip || id === s.equip2) return 'inhand';
  const list = s[ownList(id)]; list.splice(list.indexOf(id), 1);
  for (const k of Object.keys(s.eq)) if (s.eq[k] === id) equip(k, null);
  s.gold += sellPrice(id); s.shelf = [...(s.shelf || []).filter((x) => x !== id), id]; storeSave(); return 'ok';
}
export const isWeapon = (id) => !!WEAPONS[id];

// ---- for any shop's shelves (the town's vendors among them): what there is of a kind, shallowest first
//   itemsBy({ kind, type, tierMin, tierMax, rare, unowned, where }) -> ids, by depth tier, then price
//   kind     'weapon' 'helm' 'armour' 'scarf' 'boots' 'ring' 'amulet' 'spell' 'fam', or a list of them (all if left out)
//   type     a weapon's kind (src/arms.js TYPE_IDS: 'sword' 'sabre' 'katana' 'rapier' 'estoc' 'dagger' 'knife' 'mace'
//            'morningstar' 'hammer' 'axe' 'greatsword' 'greataxe' 'greathammer' 'spear' 'halberd' 'whip' 'chain' 'throw'
//            'pistol' 'crossbow' 'fist' 'rod' 'bow'), or a list of them
//   tierMin, tierMax   depth tiers 0-17 (tierOf(id) gives a thing's; tierAt(lv) turns a foe level into one)
//   rare     false (the default) leaves out the relics only bosses let fall; true gives only them; 'any' both
//   unowned  true leaves out what Lord Straker has;  where(it, id)  any further test (it.el, it.set, it.crit ...)
// Prices are buyPrice(id) and sellPrice(id); buy(id) and sell(id) make the trade, and a bought thing is only put on
// if its place on him is empty (src/magic.js grant).
const asList = (v) => (v === undefined ? null : Array.isArray(v) ? v : [v]);
export function itemsBy(o = {}) {
  const kinds = asList(o.kind), types = asList(o.type), lo = o.tierMin ?? 0, hi = o.tierMax ?? 99, rare = o.rare ?? false, out = [];
  for (const id of ALL_IDS) {
    const it = ITEM(id), k = kindOf(id), t = tierOf(id);
    if (!it || (kinds && !kinds.includes(k)) || (types && !(k === 'weapon' && types.includes(it.type))) || t < lo || t > hi) continue;
    if (it.oath || (rare !== 'any' && !!it.rare !== !!rare)) continue;
    if ((o.unowned && owns(id)) || (o.where && !o.where(it, id))) continue;
    out.push(id);
  }
  return out.sort((a, b) => tierOf(a) - tierOf(b) || worth(a) - worth(b) || (a < b ? -1 : 1));
}
export const WEAPON_TYPES = Object.keys(TYPES);


// ---- the stalls of Bellmourn (src/vendors.js): each stock line gives its n, spread from the cheapest to the dearest of
// what itemsBy finds for it that Lord Straker does not have; then whatever he has sold that is of the stall's trade
const lineHas = (l, id) => { const k = kindOf(id), ks = asList(l.kind), ts = asList(l.type); return (!ks || ks.includes(k)) && (!ts || (k === 'weapon' && ts.includes(ITEM(id).type))); };
export function vendorStock(who) {
  const V = VENDORS[who], out = []; if (!V) return out;
  for (const l of V.stock) { const ids = itemsBy({ ...l, unowned: true }), n = Math.min(l.n, ids.length);
    for (let i = 0; i < n; i++) { const id = ids[n === 1 ? 0 : Math.round((i * (ids.length - 1)) / (n - 1))]; if (!out.includes(id)) out.push(id); } }
  return out;
}
function vendorForSale(who) {
  const V = VENDORS[who], s = G.save, out = V.draught ? ['draught'] : [];
  for (const id of chartsSold(who, lvReached())) if (!owns(id)) out.push(id);   // Malakor's charts of the wood and the city (src/charts.js)
  for (const id of vendorStock(who)) out.push(id);
  for (const id of s.shelf || []) if (!out.includes(id) && ITEM(id) && !owns(id) && V.stock.some((l) => lineHas(l, id))) out.push(id);
  return out;
}
