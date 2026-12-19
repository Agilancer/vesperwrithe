// The standing garrison of a room laid out by hand (src/areas/). A design names the foes that hold its set pieces; this
// fills the rest of the room behind them, so that no stretch of it is walked unopposed: more of the room's own kinds
// (and, where it has too few of its own, the area's rank and file) stood on the room's real floors and ledges, in knots
// of one to three with air between the knots, the bowmen and casters on the short high ledges, the fliers over the open
// floor, the things that hang under a vault. Nothing is stood in the safe pocket of a doorway or a hatch, by a font, a
// wayring, a townsman or a machine, on a chest, in water, or on top of a foe the design placed. Seeded by the room's
// id: the same garrison every visit, in the game, the checkers and the room editor alike (it is part of what the room's
// code builds, so an edit made in the editor lies over it like any other list).
// Pure data, like the rooms: node reads it too.
import { TILE, T } from './rooms.js';
import { KINDS } from './foes/index.js';

export const DENSITY = 2.7;          // foes to a screen (640 x 360) of room, the design's own counted in
const POCKET = 8, POCKET_UP = 6;     // tiles kept clear along the floor from a doorway, and rows over and under it
// an area's rank and file, for a room whose design names fewer than two kinds that can be stood anywhere
const RANK = {
  cloister: ['squire', 'crow', 'bonearcher'], undercroft: ['rat', 'grub', 'hound'], chapel: ['flagellant', 'chatterskull', 'chorister'], stacks: ['inkblot', 'scribe', 'folio'],
  lab: ['gremlin', 'quicksilver', 'imp'], barbican: ['redspear', 'knifeman', 'redsword'], chainmarket: ['watchman', 'snatcher', 'bravo'], cinder: ['burnt', 'pitchlobber', 'knifeman'],
  rookeries: ['knifeman', 'snatcher', 'bravo'], barracks: ['redspear', 'redsword', 'redbow'], boneyards: ['boneguard', 'bonewitch', 'necromancer'], wharf: ['drowned', 'sluiceguard', 'dockhook'],
  tanners: ['watchman', 'plaguedead', 'bloodacolyte'],
};
const RANGED = /bow|archer|lobber|adept|magus|mage|witch|acolyte|necromancer|scribe|alchemist|cantor|augur|weaver|javelin|spit|bubbler|chorister/;
const QUIET = ['save', 'warp', 'npc', 'folk', 'mech', 'relic', 'vessel'];   // what a foe is not stood beside
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const way = (K) => (!K ? null : K.spawn === 'place' ? null : K.spawn === 'earth' ? 'earth' : K.spawn === 'ceiling' ? 'ceiling' : K.fly || K.spawn === 'air' || K.spawn === 'wave' ? 'air' : 'ground');
const big = (K) => K.hp >= 40 || K.armour || (K.rare || 0) >= 0.4;

export function garrison(r) {
  if (!r.kit || r.kind !== 'room' || r.noGarrison || !r.spawns) return 0;
  const W = r.w, H = r.h, at = (x, y) => r.at(x, y), R = rng(hash(r.id + ':garrison'));
  const ents = r.ents || [], sentries = ents.filter((e) => e.type === 'foe');
  if (ents.some((e) => e.type === 'boss')) return 0;
  const screens = (W * H) / 900;
  if (screens < 1.3 && ents.some((e) => e.type === 'save' || e.type === 'warp')) return 0;   // a closet with a font or a wayring is a rest
  // ---- where a thing can stand: a floor or a ledge with three clear rows over it, out of the water
  const wet = (x, y) => (r.liquids || []).some((l) => x >= l.x0 && x <= l.x1 && y >= l.y0 - 1 && y <= l.y1 + 1);
  const stand = (x, y) => x > 0 && x < W - 1 && y >= 4 && y < H && (at(x, y) === T.SOLID || at(x, y) === T.PLAT) && at(x, y - 1) === T.AIR && at(x, y - 2) === T.AIR && at(x, y - 3) === T.AIR && at(x, y - 4) !== T.SOLID && !wet(x, y);
  // ---- what is kept clear
  const doors = (r.doors || []).map((d) => [Math.round(d.x / TILE), Math.round((d.y + d.h) / TILE)]);
  const hatches = (r.links || []).filter((l) => l.dir === 'N' || l.dir === 'S').map((l) => [l.i * 40 + l.hx + 2.5, l.dir]);
  const things = ents.filter((e) => QUIET.includes(e.type)).map((e) => [e.x / TILE, e.y / TILE]);
  const small = ents.filter((e) => e.type === 'chest' || e.type === 'sign' || e.type === 'seal').map((e) => [e.x / TILE, e.y / TILE]);
  const lords = sentries.filter((e) => KINDS[e.kind] && KINDS[e.kind].hp >= 40).map((e) => [e.x / TILE, e.y / TILE]);
  const held = [...r.spawns, ...sentries].map((e) => [e.x / TILE, e.y / TILE]);   // every foe's place, the design's and ours
  const clear = (x, y) => {
    for (const [dx, dy] of doors) if (Math.abs(x - dx) < POCKET && Math.abs(y - dy) <= POCKET_UP) return false;
    for (const [hx, dir] of hatches) if (Math.abs(x - hx) < 8 && (dir === 'N' ? y < 25 : y > H - 9)) return false;
    for (const [tx, ty] of things) if (Math.abs(x - tx) < 11 && Math.abs(y - ty) <= 6) return false;
    for (const [tx, ty] of small) if (Math.abs(x - tx) < 2.5 && Math.abs(y - ty) <= 3) return false;
    for (const [tx, ty] of lords) if (Math.abs(x - tx) < 8 && Math.abs(y - ty) <= 5) return false;
    for (const b of r.bars || []) if (x >= b.x0 - 3 && x <= b.x1 + 3 && y >= b.y0 - 1 && y <= b.y1 + 2) return false;
    return true;
  };
  // every run of standing room, cut where it must be kept clear
  const runs = [];
  for (let y = 4; y < H; y++) for (let x = 1, a = -1; x <= W - 1; x++) {
    const ok = x < W - 1 && stand(x, y) && clear(x, y);
    if (ok && a < 0) a = x; else if (!ok && a >= 0) { if (x - a >= 3) runs.push({ y, a, b: x - 1 }); a = -1; }
  }
  if (!runs.length) return 0;
  const room = runs.reduce((s, q) => s + q.b - q.a + 1, 0), lowest = Math.max(...runs.map((q) => q.y));
  // ---- how many, and of what
  const have = r.spawns.length + sentries.length, want = Math.min(Math.round(DENSITY * screens * (r.scen ? 0.6 : 1)), Math.floor(room / 5));
  let n = want - have; if (n <= 0) return 0;
  const own = {}; for (const s of r.spawns) if (way(KINDS[s.kind]) && way(KINDS[s.kind]) !== 'earth') own[s.kind] = (own[s.kind] || 0) + 3;
  const earthRows = {}; for (const s of r.spawns) if (way(KINDS[s.kind]) === 'earth') (earthRows[s.kind] = earthRows[s.kind] || new Set()).add(Math.round(s.y / TILE));
  for (const k of Object.keys(earthRows)) own[k] = 3;
  if (Object.keys(own).filter((k) => !big(KINDS[k])).length < 2) for (const k of RANK[r.area] || []) if (KINDS[k] && !own[k]) own[k] = 1.5;
  const kinds = Object.keys(own); if (!kinds.length) return 0;
  let bigs = Math.max(0, Math.floor(screens / 3) - r.spawns.filter((s) => KINDS[s.kind] && big(KINDS[s.kind])).length);
  const pick = (ok) => { const c = kinds.filter((k) => ok(k, KINDS[k])); let tot = c.reduce((s, k) => s + own[k], 0), v = R() * tot; for (const k of c) { v -= own[k]; if (v <= 0) return k; } return c[c.length - 1] || null; };
  const far = (x, y) => { let d = 1e9; for (const [hx, hy] of held) d = Math.min(d, Math.abs(x - hx) + 2.5 * Math.abs(y - hy)); return d; };
  const put = (kind, x, y, o) => { r.spawns.push({ kind, x: Math.round(x * TILE) + 8, y: y * TILE, ...o }); n--; };
  const open = (x, y0, y1) => { for (let y = y0; y <= y1; y++) if (at(x, y) !== T.AIR || at(x - 1, y) !== T.AIR || at(x + 1, y) !== T.AIR) return false; return true; };
  // one foe at a column of a run: the kind that suits the ground, stood as its kind stands
  const stood = (q, x) => {
    if (far(x, q.y) < 3.2) return false;
    const len = q.b - q.a + 1, perch = len <= 7 && q.y < lowest;
    const k = pick((id, K) => {
      const w = way(K);
      if (w === 'earth') return !!earthRows[id] && earthRows[id].has(q.y);
      if (big(K)) return bigs > 0 && len >= 10 && w === 'ground';
      if (w === 'ceiling') { for (let s = q.y - 5; s >= Math.max(1, q.y - 15); s--) if (at(x, s) === T.SOLID) return at(x, s + 1) === T.AIR; return false; }
      if (w === 'air') return open(x, q.y - 7, q.y - 4);
      return perch ? true : len >= 4;
    }); if (!k) return false;
    const K = KINDS[k], w = way(K); let kind = k;
    if (perch && w === 'ground' && !RANGED.test(k)) { const b = pick((id, Kk) => RANGED.test(id) && way(Kk) === 'ground' && !big(Kk)); if (b && R() < 0.75) kind = b; }   // a bowman takes the ledge
    const w2 = way(KINDS[kind]);
    if (w2 === 'ceiling') { let s = q.y - 5; while (at(x, s) !== T.SOLID) s--; put(kind, x, s + 1); held.push([x, q.y - 6]); }
    else if (w2 === 'air') { put(kind, x, q.y - 4 - Math.floor(R() * 2)); held.push([x, q.y - 4]); }
    else { put(kind, x, q.y, w2 === 'earth' ? {} : undefined); held.push([x, q.y]); if (big(KINDS[kind])) bigs--; }
    return true;
  };
  // ---- knots: the widest gap in the room is held next, by one to three
  for (let guard = 0; n > 0 && guard < 80; guard++) {
    let best = null, bs = 0;
    for (const q of runs) for (let x = q.a + 1; x <= q.b - 1; x++) { const s = Math.min(far(x, q.y), 40) * (0.75 + 0.5 * R()); if (s > bs) { bs = s; best = [q, x]; } }
    if (!best || bs < 5) break;
    const [q, x] = best; if (!stood(q, x)) { held.push([x, q.y]); continue; }   // nothing of this room's suits it: leave it empty and look elsewhere
    const more = Math.min(n, R() < 0.35 ? 0 : R() < 0.7 ? 1 : 2);
    for (let i = 0, side = R() < 0.5 ? -1 : 1; i < more; i++, side = -side) { const nx = x + side * (3 + Math.floor(R() * 3)) * (i ? 1 : 1); if (nx > q.a && nx < q.b) stood(q, nx); }
  }
  r.garrison = r.spawns.length + sentries.length - have;
  return r.garrison;
}
