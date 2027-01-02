// The gold corners (the owner's list, 24 December 2026): what a room is worth crossing well for. Two kinds, each a corner of the room's own square on his maps (save.corners[room], a bit each).
//   1  CLEAN    every foe of the room felled since he came in, and not a blow taken meanwhile. Any room with two foes or more. While it can still be had, the corner
//               map's own upper left corner is ruled in iron; struck, it goes red and out; won, it is gold.
//   2  ALOFT    from one winged post to the other with his feet never on the room's floor between them: over what stands in it, its ledges, whatever rides (POSTS in
//               src/featrooms.js; made by tools/check_feats.mjs --write, which goes over each with his own body). A road that only a leap down makes goes one way: it starts from the post that glints.
// What counts as the floor (floorOf): all he can come to from the room's doors with no leap at all: the ground behind what stands on it, flights and galleries, the pits. What he must jump to is not it.
// Each corner pays a purse; every tenth, a little life and mana for good (TENTH).
import { G } from './state.js';
import { TILE, T } from './rooms.js';
import { roomLv } from './castle.js';
import { ART, need, draw } from './assets.js';
import { sfx } from './audio.js';
import { number, motes } from './fx.js';
import { teach } from './magic.js';
import { POSTS } from './featrooms.js';

export const CLEAN = 1, ALOFT = 2, TENTH = { life: 3, mana: 2 };
const NEAR = 20;   // px either side of a post that are still its foot
export const cornersOf = (id, s = G.save) => ((s && s.corners) || {})[id] || 0;
export const cornerCount = (s = G.save) => Object.values((s && s.corners) || {}).reduce((n, v) => n + (v & 1) + ((v >> 1) & 1), 0);
export const hasPosts = (id) => !!POSTS[id];

// the tiles of a room that are its floor, as a set of x + y * w. Pure: tools/check_feats.mjs reads it too. over: ledges laid by a gin (never floor)
export function floorOf(r, posts, over = null, dry = false) {   // dry: without the pits
  const W = r.w, H = r.h, S = (x, y) => (x < 0 || x >= W || y < 0 ? T.SOLID : y >= H ? T.AIR : r.at(x, y)), sl = (t) => t === T.UP || t === T.DOWN, rock = (x, y) => S(x, y) === T.SOLID;
  const top = (x, y) => S(x, y) !== T.AIR && !(over && over.has(x + y * W)) && !rock(x, y - 1), out = new Set(), q = [];
  const put = (x, y) => { const n = x + y * W; if (!out.has(n)) { out.add(n); q.push([x, y]); } };
  for (const d of r.doors || []) { const X = Math.max(1, Math.min(W - 2, Math.floor((d.x + d.w / 2) / TILE))), Y = Math.floor((d.y + d.h) / TILE); for (const x of [X, X - 1, X + 1, X - 2, X + 2]) if (top(x, Y)) { put(x, Y); break; } }
  for (const [x, y] of posts) if (top(x, y)) put(x, y);
  // a long level at a post's own height is the floor too, whatever lies between: sixteen tiles of plain walking is no crossing
  for (const y of new Set(posts.map((p) => p[1]))) for (let x = 0, n = 0; x <= W; x++) { if (x < W && top(x, y)) { n++; continue; } if (n > 16) for (let i = x - n; i < x; i++) put(i, y); n = 0; }
  while (q.length) { const [x, y] = q.pop(); for (const d of [-1, 1]) { let on = false; for (const e of [0, -1, 1]) { const X = x + d, Y = y + e; if (X < 0 || X >= W || !top(X, Y) || (e && !sl(S(X, Y)) && !sl(S(x, y)))) continue; put(X, Y); on = true; }
    if (S(x, y) === T.SOLID) for (let X = x + d; X >= 0 && X < W && rock(X, y); X += d) if (top(X, y)) { put(X, y); break; }   // the same ground goes on behind whatever stands on it
    if (!on && !dry && !rock(x + d, y - 1)) for (let Y = y; Y < H; Y++) if (S(x + d, Y) !== T.AIR && S(x + d, Y) !== T.PLAT) { if (top(x + d, Y)) put(x + d, Y); break; } } }   // and the pit he falls into
  return out;
}

let F = null;   // the room he is in: { id, t0, down: the places felled, need, hurt, posts, floor, from, live, steps, lit }
function begin() {
  const id = G.roomId, won = cornersOf(id), P = POSTS[id], S = (G.slots || []).filter((s) => !(s.opt && s.opt.boss) && s.wait >= 0);
  F = { id, r: G.room, t0: G.tick, S, down: new Set(), clean: !(won & CLEAN) && S.length >= 2 && G.room.kind !== 'boss' && !G.practice, hurt: 0, got: 0 };
  if (P && !G.practice) { need('posts'); F.posts = [[P[0], P[1]], [P[2], P[3]]]; F.floor = floorOf(G.room, F.posts); F.from = null; F.live = false; F.steps = 0; F.lit = [0, 0]; F.two = !!P[4]; F.done = !!(won & ALOFT); }
  if (F.clean && (G.save.kills || 0) > 3 && !F.posts && !sealed() && !G.msg) teach('clean', 'FELL EVERY FOE IN A ROOM AND TAKE NO BLOW, AND ITS CORNER ON YOUR MAP TURNS TO GOLD.');
}
// a foe of the room has gone down (src/hunt.js fell)
export function placeDown(e) { if (F && e.slot) F.down.add(e.slot); }
export function win(bit, x, y) {
  const s = G.save, id = G.roomId; s.corners = s.corners || {}; if ((s.corners[id] || 0) & bit) return; s.corners[id] = (s.corners[id] || 0) | bit;
  const n = cornerCount(), pay = 15 + 4 * Math.max(1, roomLv(G.room) || 1); s.gold += pay; sfx('get'); number(x, y - 74, bit === CLEAN ? 'NOT A SCRATCH' : 'OFF THE FLOOR', '#ffd84a', true); number(x, y - 60, '+' + pay + ' GOLD', '#f7d868'); motes(x, y - 34, 14, ['#f7d868', '#ffd84a', '#c89232']); F.got = G.tick;
  if (n % 10 === 0) { s.hpMax += TENTH.life; s.mpMax += TENTH.mana; s.hp = Math.min(s.hpMax, s.hp + TENTH.life); s.mp = Math.min(s.mpMax, s.mp + TENTH.mana); (G.gets = G.gets || []).push({ note: [n + ' gold corners:', 'life +' + TENTH.life + ', mana +' + TENTH.mana, 'corner'], t: 0 }); }
  teach('corner', bit === CLEAN ? 'EVERY FOE DOWN AND NOT A SCRATCH ON YOU: THE ROOM HAS A GOLD CORNER ON YOUR MAP. EVERY TENTH MAKES YOU STRONGER.' : 'ACROSS WITH NO FOOT ON THE FLOOR: THE ROOM HAS A GOLD CORNER ON YOUR MAP. EVERY TENTH MAKES YOU STRONGER.');
}
// what is under his feet: the floor, something off it, or nothing
function footing(p) {
  if (!p.onGround) return null; if (p.gin || p.ride) return 'aloft'; const r = G.room, y = Math.floor((p.y + 1) / TILE); let floor = false;
  for (const dx of [0, -5, 5]) { const x = Math.floor((p.x + dx) / TILE); for (const Y of [y, y - 1, y + 1]) { const t = x >= 0 && x < r.w && Y >= 0 && Y < r.h ? r.at(x, Y) : T.AIR; if (t === T.AIR) continue; if (Y !== y && t !== T.UP && t !== T.DOWN) continue; if (F.floor.has(x + Y * r.w)) floor = true; else return 'aloft'; break; } }
  return floor ? 'floor' : 'aloft';   // (on nothing the room has: a thing of its own that bears him)
}
const sealed = () => !!(G.scen && G.scen.phase !== 'done');   // a scenario has the room: its own foes are not here till it is over
export function updateFeats() {
  const p = G.player; if (!p || !G.room) return; if (p.dead) { F = null; return; } if (!F || F.id !== G.roomId || F.r !== G.room || G.slots !== F.list) { const l = G.slots; begin(); F.list = l; }
  if ((G.hurtT ?? -1) >= F.t0 && !F.hurt) F.hurt = G.tick;
  if (F.clean && !F.hurt) { for (const s of F.S) if (s.e && (s.e.dead || s.e.dying || s.e.state === 'death')) F.down.add(s); if (F.S.length && F.S.every((s) => F.down.has(s)) && !sealed()) { F.clean = false; win(CLEAN, p.x, p.y); } }
  if (!F.posts || F.done) return; const f = footing(p); if (!f) { if (F.from !== null && !F.live && p.vy < 0) { F.live = true; F.steps = 0; } return; }
  const at = F.posts.findIndex(([x, y]) => Math.abs(p.x - x * TILE - 8) < NEAR && Math.abs(p.y - y * TILE) < 6);
  if (f === 'aloft') { if (F.live) F.steps++; return; }
  if (at >= 0) { if (F.live && F.steps && F.from !== at) { F.done = true; F.lit = [G.tick, G.tick]; win(ALOFT, p.x, p.y); return; } if (at && !F.two) { if (F.live && F.steps) { sfx('deny'); F.fail = G.tick; } F.from = null; F.live = false; F.end = G.tick; return; }
    if (F.from !== at) { sfx('tick'); F.lit[at] = G.tick; F.lit[1 - at] = 0; F.end = undefined; } F.from = at; F.live = false; F.steps = 0; return; }
  if (F.live && F.steps) { sfx('deny'); F.fail = G.tick; } if (F.from !== null) { F.lit = [0, 0]; F.from = null; F.live = false; }   // his foot on the floor between them
}
// The post itself can be a screen away. Give its bearing in the HUD, using
// the same pair and one-way flag as the crossing test.
export function crossing() {
  if (!F?.posts || F.id !== G.roomId || F.done || sealed() || G.player.dead) return null;
  if (F.from == null) {
    if (G.tick - F.fail < 84) return 'GROUND TOUCHED   TRY AGAIN';
    if (G.tick - F.end < 100) return 'FINISH POST   START AT THE FLASHING WINGS';
    return null;
  }
  const [x, y] = F.posts[1 - F.from], dx = x * TILE + 8 - G.player.x;
  const arrow = Math.abs(dx) > 20 ? (dx > 0 ? '→' : '←') : (y * TILE > G.player.y ? '↓' : '↑');
  return 'STAY OFF THE FLOOR   ' + arrow + '   GOLD WINGS';
}
// the posts, behind him and a little to the side he does not set out to (he would hide it): the one he set out from alight, both once the room is won; till then one that a road starts from glints now and then
export function drawFeats(c, cx, cy) {
  if (!F || F.id !== G.roomId || !F.posts || !ART.atlases.posts) { if (F && F.posts) need('posts'); return; }
  F.posts.forEach(([x, y], i) => { const lit = F.done || F.from === i || (F.from === null && (F.two || !i) && (G.tick + i * 45) % 90 < 9), X = x * TILE + 8 + (i ? 14 : -14) * (F.posts[0][0] < F.posts[1][0] ? 1 : -1) - cx, Y = y * TILE - cy; if (X < -40 || X > G.ww + 40 || Y < -10 || Y > G.wh + 50) return; draw(c, 'posts', lit ? 'post_1' : 'post_0', X, Y); });
}
// how the clean crossing of this room stands, for the corner map: 0 nothing to be had, 1 still to be had, 2 just lost, 3 won; and the crossing off the floor
export function cornerState() {
  if (!F || F.id !== G.roomId) return [0, 0]; const w = cornersOf(F.id);
  return [w & CLEAN ? 3 : F.clean ? (F.hurt ? (G.tick - F.hurt < 40 ? 2 : 0) : sealed() ? 0 : 1) : 0, w & ALOFT ? 3 : F.posts ? (F.live ? 1 : G.tick - (F.fail ?? -99) < 40 ? 2 : 1) : 0];
}
// the places of the clean room he is in that still hold a foe he cannot see, in the map's own cells: told once nobody has been up for two seconds
export function stillUnder() {
  if (!F || !F.clean || F.hurt || sealed()) return []; if (G.enemies.some((e) => !e.dead && !e.dying && e.state !== 'death')) { F.seenT = G.tick; return []; } if (G.tick - Math.max(F.seenT || 0, F.t0) < 120) return [];
  const r = G.room; return F.S.filter((s) => !F.down.has(s)).map((s) => [r.mapX + (s.x / (r.w * TILE)) * r.mapW, r.mapY + (Math.min(s.y - 1, r.h * TILE - 1) / (r.h * TILE)) * r.mapH]);
}
