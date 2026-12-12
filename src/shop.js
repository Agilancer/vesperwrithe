// The librarian's trade: what he keeps on his shelves, what anything is worth, and the buying and selling.
// Whatever he is sold goes onto his shelf (save.shelf), so nothing is lost for good: it can be bought back.
import { G, WEAPONS, storeSave } from './state.js';
import { ITEM, kindOf, ownList } from './gear.js';
import { owns, grant, equip } from './magic.js';

// what he always keeps: books of spells, a few quiet things, a pistol off a pilgrim who did not need it, and the draught
export const STOCK = ['draught', 'ember', 'frostshard', 'vesperlight', 'gust', 'hailfall', 'benediction', 'sapphire', 'scholar', 'mourning', 'hareboots', 'grimoire', 'owl', 'moth', 'flintlock'];
export const MAX_DRAUGHTS = 9;
const r5 = (v) => Math.max(5, Math.round(v / 5) * 5);
const n = (v) => (typeof v === 'number' ? v : 0);

// one price list for the whole castle, worked out from what a thing does
export function worth(id) {
  if (id === 'draught') return 40;
  const it = ITEM(id), k = kindOf(id); if (!it) return 0;
  if (k === 'weapon') return r5(40 + it.atk * 14);
  if (k === 'spell') return r5(30 + it.mp * 6 + (it.kind === 'ward' || it.kind === 'haste' ? 60 : it.pow * 4));
  if (k === 'fam') return r5(80 + (it.pow || 8) * 10 + (it.mend || it.gold || it.regen || it.stun ? 60 : 0));
  return r5(30 + n(it.def) * 22 + (n(it.str) + n(it.con) + n(it.int) + n(it.lck)) * 20 + n(it.speed) * 200 + n(it.jump) * 200 + n(it.regen) * 10
    + n(it.leech) * 30 + n(it.gold) * 1.6 + n(it.xp) * 3 + n(it.thorns) * 15 + n(it.firm) + n(it.mend) * 10);
}
export const buyPrice = (id) => worth(id);
export const sellPrice = (id) => (id === 'draught' ? 15 : r5(worth(id) * 0.4));

// what is on his shelves now: the draught, then his stock and whatever he has been sold, less what Straker already has
export function forSale() {
  const s = G.save, out = [];
  for (const id of [...STOCK, ...(s.shelf || [])]) if (!out.includes(id) && (id === 'draught' || (ITEM(id) && !owns(id)))) out.push(id);
  return out;
}
// what Straker could sell him: everything he carries but the weapon in his hand, and his draughts
export function toSell() {
  const s = G.save, out = s.vials > 0 ? ['draught'] : [];
  for (const id of [...s.weapons, ...s.items, ...s.spells, ...s.fams]) if (id !== s.equip) out.push(id);
  return out;
}
export const worn = (id) => { const s = G.save; return id === s.equip || Object.values(s.eq).includes(id); };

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
  if (id === s.equip) return 'inhand';
  const list = s[ownList(id)]; list.splice(list.indexOf(id), 1);
  for (const k of Object.keys(s.eq)) if (s.eq[k] === id) equip(k, null);
  s.gold += sellPrice(id); s.shelf = [...(s.shelf || []).filter((x) => x !== id), id]; storeSave(); return 'ok';
}
export const isWeapon = (id) => !!WEAPONS[id];
