// The encounter book: who stands in every room, why, and what moves in it (docs/GAMEPLAY_BIBLE.md, section 4). One file an
// area, one entry a room, each laid over the room once its own code has built it (src/castle.js CastleRoom.build):
//   why    one line: what the room asks of him, and why these foes stand where they stand
//   foes   [[kind, column, row, { more }]]: every foe of the room (left out: the room keeps its own code's). The row is the floor he stands on, the row a
//          flier flies at, or the soffit a hanging one hangs from; more: anything a place may carry (src/enemies.js makeSlots: opt, sp, x0, x1, lv; near: how near he comes, in px, before one that lies under the earth claws up (170); after: only once that lord is dead; opt.tide: 'hi' or 'lo': only while the Drowned Quarter's water is in, or out)
//   gins   what moves by itself (src/gins.js), in tiles
//   grid   (r, K) => {}: the room's tiles changed, before its stairs are planned (K: air solid plat up down, and prop hang pole ent for what is set in it)
//   calm   1: a rest, meant to be quiet
// The first draft of it was made by tools/muster.mjs, which still writes an entry for a room that has none; what is in the book is written by hand.
import { TILE, T } from '../rooms.js';
import * as BOOKS from './all.js';
import { GOODS } from './goods.js';   // the painted goods he can get up on

export const BOOK = Object.assign({}, ...Object.values(BOOKS));
const handsOf = (r) => {
  const K = {
    W: r.w, H: r.h, air: (...a) => (r.air(...a), K), solid: (...a) => (r.solid(...a), K), up: (...a) => (r.up(...a), K), down: (...a) => (r.down(...a), K),
    plat: (x0, x1, y, kind) => { for (let x = x0; x <= x1; x++) if (r.at(x, y) === T.AIR) r.set(x, y, T.PLAT); if (kind && r.pl) r.pl[x0 + ',' + y] = kind; return K; },
    own: (x0, y0, x1, y1) => { r.solid(x0, y0, x1, y1); if (r.bm) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) r.bm[y * r.w + x] = 1; return K; },   // a solid thing the room's own picture has: no masonry is laid over it
    prop: (ref, x, y, o = {}) => ((r.props = r.props || []).push({ ref: ref.includes('/') ? ref : 'scenery/' + ref, x: Math.round(x * TILE), y: Math.round(y * TILE) + (o.dy || 0), ...o }), K), hang: (ref, x, y, o = {}) => K.prop(ref, x, y, { at: 'top', ...o }),
    pole: (x, y0, y1, c) => ((r.poles = r.poles || []).push({ x: Math.round(x * TILE) + 6, y0: y0 * TILE, y1: y1 * TILE, c }), K), ent: (type, x, y, o) => (r.ent(type, x, y, o), K),
  };
  return K;
};
// before the stairs are planned: the room's tiles
export function layGrid(r) { const E = BOOK[r.id], L = GOODS[r.id]; if (L) for (const [x0, x1, y] of L) handsOf(r).plat(x0, x1, y, 'own'); if (E && E.grid) E.grid(r, handsOf(r)); }
let tap = null; export const tapRooms = (f) => { tap = f; };   // (tools/muster.mjs looks at a room as its own code built it)
// after: its foes and its gins. True if the book stands the foes, so that no garrison is filled in behind them
export function encounter(r) {
  if (tap) tap(r); const E = BOOK[r.id]; if (!E) return false;
  if (E.gins) r.gins = E.gins; if (E.calm) r.restful = true; r.why = E.why;
  if (!E.foes) return false;
  r.spawns = E.foes.map(([kind, x, y, more]) => ({ kind, x: Math.round(x * TILE) + 8, y: Math.round(y * TILE), ...more })); r.zones = [];
  if (r.area === 'woods') r.ents = r.ents.filter((e) => e.type !== 'foe');   // (the wood's own code sets its foes among the room's things)
  return true;
}
// the rooms built once and for all as the game loads (the road, the hall, the library, the city's gate): the book is laid over them there
export function bookRoom(r) { layGrid(r); encounter(r); return r; }
