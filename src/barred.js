// The ways he has met and could not pass, kept on his map (the owner's list, 24 December 2026): a low gap, a grate, a flooded lock, a floor that
// wants breaking, a prize too high to reach. A lock is set on the map where he saw it. It is shut while he has nothing that opens it, and stands
// open, in gold, from the moment he has: then it is a place to go back to. It is gone once he has been through (or has had what lay behind).
//
// Nothing here is laid down by hand. What bars a room is read from the room: its gate (`r.gate`, NEEDS in src/castle.js; a gatehouse of Phobos by
// its own flag, `r.ph`), the barriers built into it (`r.bars`), a black seal, a cracked floor (`r.crack`), and WOODS_SECRETS for the woods' prizes.
// A false wall says nothing for itself: he has seen a dead end and no more. Its lock is kept, and comes up on the map the day he finds the Reading Glass.
//
// save.barred = { room: [cell x, cell y, side] }: the screen of the room the lock is drawn on, and the side of the barrier he was on (-1, 1; 0 not known).
import { G, clamp } from './state.js';
import { ROOMS, TILE } from './rooms.js';
import { NEEDS } from './castle.js';
import { WOODS_SECRETS } from './woods.js';
import { sfx } from './audio.js';
import { teach } from './magic.js';

const PRIZE = { woods_1: 'woods_vessel_elm', woods_2: 'woods_2:arms', woods_sett: 'woods_vessel_sett', woods_crypt: 'woods_vessel_crypt', woods_lookout: 'woods_lookout:arms' };
const HIGHER = { raven: ['raven', 'leap', 'wing'], kick: ['kick', 'leap', 'wing'] };   // what a second jump does, a greater one does too: for a prize, never for a gatehouse
// what bars this room, by name alone (no need for it to have been laid out): any one of these opens it; null, nothing does
function needsOf(r) {
  if (WOODS_SECRETS[r.id]) { const k = WOODS_SECRETS[r.id]; return HIGHER[k] || NEEDS[k]; }
  if (r.gate && r.gate !== 'none') return r.ph ? [r.ph] : NEEDS[r.gate] || null;
  const b = (r.bars || []).find((q) => q.needs); if (b) return [b.needs];
  const s = (r.ents || []).find((e) => e.type === 'seal' && e.needs); if (s) return [s.needs];
  return r.crack ? ['dive'] : null;
}
const has = (k, s) => (typeof k === 'function' ? !!k(s) : !!s.abil[k]);
export const passable = (r, s = G.save) => { const n = needsOf(r); return !n || n.some((k) => has(k, s)); };
const unseen = (r) => r.gate === 'fake' || (!(r.gate && r.gate !== 'none') && (r.bars || []).some((b) => b.needs && b.kind === 'fake'));
const won = (r, s) => (PRIZE[r.id] ? s.opened.includes(PRIZE[r.id]) : r.kind === 'secret' && s.opened.some((o) => o === r.id || o.startsWith(r.id + ':')));
const prized = (r) => r.kind === 'secret' || !!PRIZE[r.id];

// where in the room he is in the barrier stands, in pixels
function placeOf(r) {
  const W = r.w * TILE, H = r.h * TILE;
  if (PRIZE[r.id]) { const e = (r.ents || []).find((q) => q.id === PRIZE[r.id] || (q.type === 'chest' && r.id + ':' + q.item === PRIZE[r.id])); return e ? [e.x, e.y] : [W / 2, H / 2]; }
  if (r.crack) return [((r.crack.x0 + r.crack.x1 + 1) * TILE) / 2, r.crack.y0 * TILE];
  const b = (r.bars || []).find((q) => q.needs); if (b) return [((b.x0 + b.x1 + 1) * TILE) / 2, (b.y1 + 1) * TILE];
  const s = (r.ents || []).find((e) => e.type === 'seal' && e.needs); if (s) return [s.x, s.y];
  if (r.kind === 'secret' && r.gate !== 'high') return [r.side === 'W' ? 10 * TILE : W - 10 * TILE, H - 3 * TILE];
  return [W / 2, H / 2];
}
const upright = (r) => r.kind === 'vest' && r.mapH > 1;   // a shaft: he is over it or under it
const cellAt = (r, x, y) => [r.mapX + clamp(Math.floor(x / ((r.w * TILE) / r.mapW)), 0, r.mapW - 1), r.mapY + clamp(Math.floor((y - 8) / ((r.h * TILE) / r.mapH)), 0, r.mapH - 1)];

// on the road, six times a second: is there a barrier in sight he has not marked; has he passed one he had?
let of = null, open = 0, at = null, here = 0;
export function watchBarred() {
  const s = G.save, r = G.room, p = G.player; if (!s || !r || !r.mapW || !p || p.dead || r.passing || G.tick % 10) return;
  if (!s.barred) { s.barred = {}; for (const id of Object.keys(ROOMS)) catchUp(ROOMS[id], s); }
  if (at !== r.id) { at = r.id; here = 0; } here++;
  if (of !== s) { of = s; open = barredCount(s).open; }
  const n = needsOf(r), B = s.barred;
  if (n && !(r.crack && s.broken && s.broken[r.id])) {
    const [x, y] = placeOf(r), tall = upright(r), side = Math.sign(tall ? p.y - 20 - y : p.x - x) || 1, ok = passable(r, s), m = B[r.id];
    if (!m && !ok && !won(r, s) && here > 3 && (tall || (Math.abs(p.x - x) < 236 && Math.abs(p.y - 30 - y) < 170))) { B[r.id] = [...cellAt(r, x, y), side]; if (!unseen(r)) { G.inkLock = { id: r.id, t: G.tick }; sfx('tick'); } }
    else if (m && prized(r)) { if (won(r, s)) delete B[r.id]; }
    else if (m && ok) { if (!m[2]) m[2] = side; else if (side !== m[2] && Math.abs(tall ? p.y - 20 - y : p.x - x) > (tall ? 40 : 24)) { delete B[r.id]; sfx('ok'); } }
    if (B[r.id] && !ok && !unseen(r) && !G.msg && !G.scen && here > 9) teach('barred', 'NO WAY PAST THIS YET. YOU HAVE MARKED IT ON YOUR MAP.');
  } else if (B[r.id]) delete B[r.id];
  // something he has come by opens ways he has marked: he is told how many
  if (here % 3 === 0) { const c = barredCount(s).open; if (c > open && !G.msg && !G.got) { const k = c - open; G.msg = { text: k === 1 ? 'A WAY YOU MARKED ON YOUR MAP WILL OPEN TO YOU NOW.' : k + ' WAYS YOU MARKED ON YOUR MAP WILL OPEN TO YOU NOW.', t: 0, x: p.x, y: p.y, life: 280 }; open = c; } else if (c < open) open = c; }
}
// a journey begun before there were locks on the map: what he has walked up to and cannot pass, and the closed rooms he has looked into and left
function catchUp(r, s) {
  if (!r.mapW || !(r.gate && r.gate !== 'none') || (won(r, s))) return; let c = null;
  for (let j = 0; j < r.mapH && !c; j++) for (let i = 0; i < r.mapW && !c; i++) if (s.seen[r.mapX + i + ',' + (r.mapY + j)]) c = [r.mapX + i, r.mapY + j];
  if (c && (!passable(r, s) || r.kind === 'secret')) s.barred[r.id] = [...c, 0];
}
// what is drawn: a lock for each, `open` once he has what it wants. land: only the rooms this one takes
export function barredList(s = G.save) {
  const o = []; for (const [id, m] of Object.entries((s && s.barred) || {})) { const r = ROOMS[id]; if (!r || !Array.isArray(m)) continue; const ok = passable(r, s); if (!ok && unseen(r)) continue; o.push({ r, x: m[0], y: m[1], open: ok }); }
  return o;
}
export const barredCount = (s = G.save, takes = null) => { let shut = 0, open = 0; for (const q of barredList(s)) if (!takes || takes(q.r)) q.open ? open++ : shut++; return { shut, open }; };
