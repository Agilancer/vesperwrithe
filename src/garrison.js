// The standing garrison of a room laid out by hand (src/areas/). A design names the foes that hold its set pieces; this
// fills the rest of the room behind them, so that no stretch of it is walked unopposed: more of the room's own kinds
// (and, where it has too few of its own, the area's rank and file) stood on the room's real floors and ledges, in knots
// of one to three with air between the knots, the bowmen and casters on the short high ledges, the fliers over the open
// floor, the things that hang under a vault. Nothing is stood, flown or hung in the safe pocket of a doorway or a hatch
// (a floor hatch he comes up through has a doorway's, along its whole mouth, and the bowmen are kept off its line)
// (nor at the foot or on a landing of the stair that climbs to a hatch), by a font, a wayring, a townsman or a machine,
// in a box the design keeps calm, or, for a flier or a fast foe, within POCKET_FAST of any way in, whatever the room,
// on a chest, in water, on top of a foe the design placed, or close about a big one it named. Seeded by the room's
// id: the same garrison every visit, in the game, the checkers and the room editor alike (it is part of what the room's
// code builds, so an edit made in the editor lies over it like any other list).
// Pure data, like the rooms: node reads it too.
import { TILE, T, ROOMS } from './rooms.js';
import { KINDS } from './foes/index.js';

// the places the fill stood (tools/check_rooms.mjs holds only the design's own to the doorways' safe pocket: the fill keeps
// its own, narrowed in a small room so as to keep the owner's count)
export const FILLED = new WeakSet();
export const DENSITY = 2.7;          // foes to a screen (640 x 360) of room, the design's own counted in
const POCKET = 10, POCKET_SMALL = 9, POCKET_FAST = 14, POCKET_UP = 6;     // tiles kept clear along the floor from a doorway (one a screen wide: SMALL), and rows over and under it
const POCKET_TIGHT = 8;              // a room a screen wide too small for its count outside POCKET_SMALL keeps this much
const POCKET0 = 8, POCKET0_SMALL = 6;   // the pockets each room's count was first worked out with: it keeps that count, stood outside the wider pockets
const STAIR = 8, DEBUT = 12, DEBUT_UP = 8;   // tiles kept clear about the foot and every landing of a hatch's stair; about a kind met for the first time (r.debut), and rows over and under it
// an area's rank and file, for a room whose design names fewer than two kinds that can be stood anywhere
const RANK = {
  cloister: ['squire', 'crow', 'bonearcher'], undercroft: ['rat', 'grub', 'hound'], chapel: ['flagellant', 'chatterskull', 'chorister'], stacks: ['inkblot', 'scribe', 'folio'],
  lab: ['gremlin', 'quicksilver', 'imp'], barbican: ['redspear', 'knifeman', 'redsword'], chainmarket: ['watchman', 'snatcher', 'bravo'], cinder: ['burnt', 'pitchlobber', 'knifeman'],
  rookeries: ['knifeman', 'snatcher', 'bravo'], barracks: ['redspear', 'redsword', 'redbow'], boneyards: ['boneguard', 'bonewitch', 'necromancer'], wharf: ['drowned', 'sluiceguard', 'dockhook'],
  tanners: ['watchman', 'plaguedead', 'bloodacolyte'], gardens: ['moth', 'wasp', 'bramble'], sunken: ['drowned', 'gillwretch', 'sluicecrab'], mines: ['duskbat', 'mole', 'moth'], carnival: ['jester', 'doll', 'burnt'], inverted: ['footman', 'candlepage', 'valet'],
  magesrise: ['risewarden', 'blinker', 'emberadept'],
};
const RANGED = /bow|archer|lobber|adept|magus|mage|witch|acolyte|necromancer|scribe|alchemist|cantor|augur|weaver|javelin|spit|bubbler|chorister/;
const FAST = /hound|wolf|knife|snatch|runner|^rat$|cat$|crow|flitter|bat/;   // what is on him in a second: stood well back from a way in
const QUIET = ['save', 'warp', 'npc', 'folk', 'mech'];   // what a foe is not stood beside (a vessel or a relic may be guarded: three tiles, like a chest)
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const way = (K) => (!K ? null : K.spawn === 'place' ? null : K.spawn === 'earth' ? 'earth' : K.spawn === 'ceiling' ? 'ceiling' : K.fly || K.spawn === 'air' || K.spawn === 'wave' ? 'air' : 'ground');
const big = (K) => K.hp >= 40 || K.armour || (K.rare || 0) >= 0.4;

// The stair up to each hatch in the vault (laid by src/stairs.js, or a room's own): from the flight whose head is at the
// hatch's mouth down, flight by flight, to the floor it stands on. Its foot and each landing between its flights, [x, y]
// in tiles (y the row of the floor stood on): where he comes down out of the hatch, and where he stops on the way up.
function hatchStairs(r) {
  const W = r.w, at = (x, y) => r.at(x, y), slope = (x, y) => at(x, y) === T.UP || at(x, y) === T.DOWN, out = [];
  // the flight a slope tile is part of: its foot (the lowest step) and its head (the highest)
  const flight = (x, y) => { const t = at(x, y), d = t === T.UP ? 1 : -1; let fx = x, fy = y; while (at(fx - d, fy + 1) === t) { fx -= d; fy++; } let hx = x, hy = y; while (at(hx + d, hy - 1) === t) { hx += d; hy--; } return { fx, fy, hx, hy, d }; };
  for (const l of r.links || []) {
    if (l.dir !== 'N') continue;
    const x0 = l.i * 40 + l.hx - 3, x1 = l.i * 40 + l.hx + 8;
    // the highest flight under the mouth
    let f = null; for (let y = 1; y < Math.min(r.h, l.j * 25 + 25) && !f; y++) for (let x = Math.max(1, x0); x <= Math.min(W - 2, x1); x++) if (slope(x, y)) { f = flight(x, y); break; }
    for (let k = 0; f && k < 12; k++) {
      // the floor its foot stands on: a landing if the head of the next flight down is on it, else the stair's foot
      const ly = f.fy + 1; let next = null;
      // (dx 0: a stair laid like src/stairs.js's, each flight's head straight under the foot of the one over it)
      for (let dx = 0; dx <= 12 && !next; dx++) for (const s of [-1, 1]) { const x = f.fx + s * dx; if (x < 1 || x > W - 2) continue; if (slope(x, ly) && (dx === 0 || at(x, ly - 1) === T.AIR)) { const g = flight(x, ly); if (g.hy === ly && g.fy > ly) { next = g; break; } } }
      if (!next) { out.push([f.fx, ly]); break; }
      out.push([(f.fx + next.hx) / 2, ly]); f = next;
    }
  }
  return out;
}

export function garrison(r) {
  if (!r.kit || r.kind !== 'room' || r.noGarrison || !r.spawns) return 0;
  const W = r.w, H = r.h, at = (x, y) => r.at(x, y);
  const ents = r.ents || [], sentries = ents.filter((e) => e.type === 'foe');
  if (ents.some((e) => e.type === 'boss')) return 0;
  if (!r.spawns.length && !sentries.length && (r.links || []).some((l) => ROOMS[l.to] && ROOMS[l.to].kind === 'boss')) return 0;   // the approach to a lord, designed with nothing in it, stays calm
  const screens = (W * H) / 900;
  if (screens < 1.3 && ents.some((e) => e.type === 'save' || e.type === 'warp')) return 0;   // a closet with a font or a wayring is a rest
  // ---- where a thing can stand: a floor or a ledge with three clear rows over it, out of the water
  const wet = (x, y) => (r.liquids || []).some((l) => x >= l.x0 && x <= l.x1 && y >= l.y0 - 1 && y <= l.y1 + 1);
  const slope = (x, y) => at(x, y) === T.UP || at(x, y) === T.DOWN;
  const byStair = (x, y) => { for (let dx = -2; dx <= 2; dx++) if (slope(x + dx, y - 1) || slope(x + dx, y)) return true; return false; };   // the foot or the head of a flight: kept clear, he has to be able to step off it
  const stand = (x, y) => x > 0 && x < W - 1 && y >= 4 && y < H && (at(x, y) === T.SOLID || at(x, y) === T.PLAT) && at(x, y - 1) === T.AIR && at(x, y - 2) === T.AIR && at(x, y - 3) === T.AIR && at(x, y - 4) !== T.SOLID && !wet(x, y) && !byStair(x, y);
  // ---- what is kept clear
  const doors = (r.doors || []).map((d) => [Math.round(d.x / TILE), Math.round((d.y + d.h) / TILE)]);
  const hatches = (r.links || []).filter((l) => l.dir === 'N' || l.dir === 'S').map((l) => [l.i * 40 + l.hx + 2.5, l.dir]);
  const mouths = (r.links || []).filter((l) => l.dir === 'S').map((l) => [l.i * 40 + l.hx, l.i * 40 + l.hx + 5, H - 2]);   // [x0, x1, floor row]
  // can a shot from (x, y) (tiles, the floor stood on) reach the middle of a floor hatch's mouth? (nothing solid on the line)
  const seesMouth = (x, y) => mouths.some(([a, b, my]) => { const tx = (a + b) / 2 + 0.5, ty = my - 1.5, sx = x + 0.5, sy = y - 1.5, n = Math.ceil(2 * Math.hypot(tx - sx, ty - sy));
    for (let i = 1; i < n; i++) if (at(Math.floor(sx + ((tx - sx) * i) / n), Math.floor(sy + ((ty - sy) * i) / n)) === T.SOLID) return false; return true; });
  const traps = [];   // a trap flush in a floor inside the room: he comes up or down through it
  for (let y = 4; y < H - 2; y++) for (let x = 1; x < W - 1; x++) if (at(x, y) === T.PLAT && at(x - 1, y) === T.SOLID) { let b = x; while (at(b + 1, y) === T.PLAT) b++; if (at(b + 1, y) === T.SOLID && b - x < 9) traps.push([(x + b) / 2, y]); x = b; }
  // every way in, [x0, x1, row]: a doorway's floor, a hatch's mouth, a trap in a floor. A flier or a fast foe is never
  // stood, flown or hung within POCKET_FAST of one, along the floor or straight through the air: it is on him in half a
  // second. (Only a slow walker may close in on a doorway when a room runs out of floor.)
  const ways = [...doors.map(([x, y]) => [x, x, y]), ...hatches.map(([hx, dir]) => [hx - 2.5, hx + 2.5, dir === 'N' ? 1 : H - 2]), ...traps.map(([x, y]) => [x, x, y])];
  const wayNear = (x, y) => ways.some(([a, b, wy]) => { const dx = Math.max(a - x, x - b, 0), dy = y - wy; return (dx < POCKET_FAST && Math.abs(dy) <= POCKET_UP) || Math.hypot(dx, dy) < POCKET_FAST; });
  const quick = (id, K) => !!K && (!!K.fly || way(K) === 'air' || FAST.test(id));
  const calmAt = (x, y) => (r.calm || []).some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);
  const stairs = hatchStairs(r);   // the foot and the landings of each stair up to a hatch in the vault
  const things = ents.filter((e) => QUIET.includes(e.type)).map((e) => [e.x / TILE, e.y / TILE]);
  const small = ents.filter((e) => e.type === 'chest' || e.type === 'sign' || e.type === 'seal' || e.type === 'relic' || e.type === 'vessel').map((e) => [e.x / TILE, e.y / TILE]);
  // the lords set in the room, and the big foes its design named, are given room: the fill does not crowd them
  const lords = sentries.filter((e) => KINDS[e.kind] && KINDS[e.kind].hp >= 40).map((e) => [e.x / TILE, e.y / TILE]);
  const named = r.spawns.filter((e) => KINDS[e.kind] && big(KINDS[e.kind])).map((e) => [e.x / TILE, e.y / TILE]);
  const held0 = [...r.spawns, ...sentries].map((e) => [e.x / TILE, e.y / TILE]);   // every foe's place the design gave (the fill adds its own)
  // a kind he meets here for the first time (r.debut: a kind or a list of them) is the design's to show him: the fill leaves
  // that kind out, keeps clear about each one the design stood, and keeps the room's count up from the kinds he knows.
  // r.calm: boxes of tiles [x0, y0, x1, y1] the design keeps quiet besides (a corbel he is dropped onto, a sill)
  const debut = [].concat(r.debut || []), intro = [...r.spawns, ...sentries].filter((e) => debut.includes(e.kind)).map((e) => [e.x / TILE, e.y / TILE]);
  // How wide the pockets are. 0: as the room's count was first worked out (it keeps that count); 1: the pockets the fill
  // stands its foes outside of; 2: the same, but the fill may come closer to a big foe the design named; 3: and a room a
  // screen wide that is still short of its count keeps POCKET_TIGHT at its doorways; 4 and 5: as 3, but a floor hatch's
  // mouth keeps only as much as a doorway did at 0, then four tiles; 6: as at 0, four tiles of the mouth kept; 7, the
  // last: as at 0. The doorways are given up last.
  const pocketAt = (lv) => (lv === 0 || lv >= 6 ? (W <= 40 ? POCKET0_SMALL : POCKET0) : W <= 40 ? (lv >= 3 ? POCKET_TIGHT : POCKET_SMALL) : POCKET);
  const mouthAt = (lv) => (lv === 0 || lv === 7 ? 0 : lv <= 3 ? pocketAt(lv) : lv === 4 ? (W <= 40 ? POCKET0_SMALL : POCKET0) : 4);
  const clear = (x, y, lv = 1) => {
    const pocket = pocketAt(lv), mouth = mouthAt(lv);
    for (const [dx, dy] of doors) if (Math.abs(x - dx) < pocket && Math.abs(y - dy) <= POCKET_UP) return false;
    for (const [hx, dir] of hatches) if (Math.abs(x - hx) < 5 && (dir === 'N' ? y < 25 : y > H - 9)) return false;
    // a hatch he comes up through (a floor hatch: 'S') is a way in like a doorway: its whole mouth gets a doorway's pocket
    for (const [a, b, my] of mouths) if (Math.max(a - x, x - b, 0) < mouth && Math.abs(y - my) <= POCKET_UP) return false;
    for (const [tx, ty] of traps) if (Math.abs(x - tx) < 5 && y >= ty - 1 && y <= ty + 12) return false;
    for (const [tx, ty] of things) if (Math.abs(x - tx) < 11 && Math.abs(y - ty) <= 6) return false;
    for (const [tx, ty] of small) if (Math.abs(x - tx) < 2.5 && Math.abs(y - ty) <= 3) return false;
    for (const [tx, ty] of lords) if (Math.abs(x - tx) < 8 && Math.abs(y - ty) <= 5) return false;
    for (const b of r.bars || []) if (x >= b.x0 - 3 && x <= b.x1 + 3 && y >= b.y0 - 1 && y <= b.y1 + 2) return false;
    if (lv > 0 && calmAt(x, y)) return false;   // a box the design keeps calm is kept at every level the foes are stood at
    if (lv === 0 || lv >= 6) return true;
    for (const [sx, sy] of stairs) if (Math.abs(x - sx) < STAIR && Math.abs(y - sy) <= POCKET_UP) return false;
    if (lv < 2) for (const [tx, ty] of named) if (Math.abs(x - tx) < 8 && Math.abs(y - ty) <= 5) return false;
    for (const [tx, ty] of intro) if (Math.abs(x - tx) < DEBUT && Math.abs(y - ty) <= DEBUT_UP) return false;
    return true;
  };
  // every run of standing room, cut where it must be kept clear
  const cut = (lv) => { const out = [];
    for (let y = 4; y < H; y++) for (let x = 1, a = -1; x <= W - 1; x++) {
      const ok = x < W - 1 && stand(x, y) && clear(x, y, lv);
      if (ok && a < 0) a = x; else if (!ok && a >= 0) { if (x - a >= 3) out.push({ y, a, b: x - 1 }); a = -1; }
    }
    return out; };
  const runs0 = cut(0);
  if (!runs0.length) return 0;
  const room = runs0.reduce((s, q) => s + q.b - q.a + 1, 0), lowest = Math.max(...runs0.map((q) => q.y));
  // ---- how many, and of what
  const have = r.spawns.length + sentries.length, want = Math.min(Math.max(3, Math.round(DENSITY * screens * (r.scen ? 0.8 : 1))), Math.floor(room / 4));
  if (want - have <= 0) return 0;
  const own = {}; for (const s of r.spawns) if (way(KINDS[s.kind]) && way(KINDS[s.kind]) !== 'earth' && !debut.includes(s.kind)) own[s.kind] = (own[s.kind] || 0) + 3;
  const earthRows = {}; for (const s of r.spawns) if (way(KINDS[s.kind]) === 'earth') (earthRows[s.kind] = earthRows[s.kind] || new Set()).add(Math.round(s.y / TILE));
  for (const k of Object.keys(earthRows)) own[k] = 3;
  if (Object.keys(own).filter((k) => !big(KINDS[k])).length < 3) for (const k of RANK[r.area] || []) if (KINDS[k] && !own[k] && !debut.includes(k)) own[k] = 2;
  const kinds = Object.keys(own); if (!kinds.length) return 0;
  const slow = [...new Set([...kinds, ...(RANK[r.area] || [])])].filter((k) => KINDS[k] && !debut.includes(k) && way(KINDS[k]) === 'ground' && !quick(k, KINDS[k]) && !big(KINDS[k]));
  // no kind is more than two fifths of a room
  const cap = Math.max(2, Math.ceil(0.4 * Math.max(want, have)));
  const open = (x, y0, y1) => { for (let y = y0; y <= y1; y++) if (at(x, y) !== T.AIR || at(x - 1, y) !== T.AIR || at(x + 1, y) !== T.AIR) return false; return true; };
  // The fill: up to `goal` foes stood on the runs the pockets of level lv leave, in knots; then (from level 1 on, if the
  // knots could not stand them all) one by one into the widest gaps left, a short stretch of floor taken too, and if need
  // be on through the levels. It returns the foes it stood.
  const fill = (lv, goal) => {
    const R = rng(hash(r.id + ':garrison')), out = [], held = held0.map((h) => [...h]);
    const count = {}; for (const e of [...r.spawns, ...sentries]) count[e.kind] = (count[e.kind] || 0) + 1;
    let n = goal, bigs = Math.max(0, Math.floor(screens / 3) - r.spawns.filter((s) => KINDS[s.kind] && big(KINDS[s.kind])).length), L = lv, loose = false;
    const pick = (ok, ks = kinds, wt = (k) => own[k]) => { let c = ks.filter((k) => ok(k, KINDS[k])); const under = c.filter((k) => (count[k] || 0) < cap); if (under.length) c = under; let tot = c.reduce((s, k) => s + wt(k), 0), v = R() * tot; for (const k of c) { v -= wt(k); if (v <= 0) return k; } return c[c.length - 1] || null; };
    const far = (x, y) => { let d = 1e9; for (const [hx, hy] of held) d = Math.min(d, Math.abs(x - hx) + 2.5 * Math.abs(y - hy)); return d; };
    const put = (kind, x, y, o) => { out.push({ kind, x: Math.round(x * TILE) + 8, y: y * TILE, ...o }); count[kind] = (count[kind] || 0) + 1; n--; };
    // a flier or a thing that hangs is where it is, not where the floor under it is: the pockets are measured from there
    // too; and a fast one is kept further off a doorway, whatever it stands, flies or hangs on: as the count is worked
    // out (level 0), off a doorway's floor; wherever it is stood (every level after), off every way in (wayNear)
    const fastNear = (x, y) => doors.some(([dx, dy]) => Math.abs(x - dx) < POCKET_FAST && Math.abs(y - dy) <= POCKET_UP);
    // and a bowman or a caster with a clear line to a floor hatch's mouth is kept as far off it as the fast are
    const shotNear = (x, y) => L > 0 && L < 4 && mouths.some(([a, b, my]) => Math.max(a - x, x - b, 0) < POCKET_FAST && Math.abs(y - my) <= POCKET_FAST) && seesMouth(x, y);
    const near = (x, y) => L > 0 && L < 6 && !clear(x, y, L);
    // one foe at a column of a run: the kind that suits the ground, stood as its kind stands
    const stood = (q, x) => {
      if (far(x, q.y) < 3.2) return false;
      const len = q.b - q.a + 1, perch = len <= 7 && q.y < lowest;
      let barred = false;   // a kind that suits the place but is too quick to stand this near a way in
      const kept = (id, K, ...ys) => { if (L > 0 && quick(id, K) && ys.some((y) => wayNear(x, y))) { barred = true; return true; } return false; };
      const ground = (id) => (RANGED.test(id) && shotNear(x, q.y) ? false : perch ? RANGED.test(id) || len >= 5 : len >= (loose ? 3 : 5));
      let k = pick((id, K) => {
        const w = way(K), fast = FAST.test(id);
        if (w === 'earth') return !!earthRows[id] && earthRows[id].has(q.y) && !kept(id, K, q.y);
        if (big(K)) return bigs > 0 && len >= 10 && w === 'ground' && !kept(id, K, q.y);
        if (w === 'ceiling') { for (let s = q.y - 5; s >= Math.max(1, q.y - 15); s--) if (at(x, s) === T.SOLID) { const hy = s + 1 + Math.ceil(K.h / TILE); return at(x, s + 1) === T.AIR && !near(x, s + 1) && !near(x, hy) && !kept(id, K, s + 1, hy, q.y); } return false; }
        if (w === 'air') return open(x, q.y - 7, q.y - 4) && !near(x, q.y - 4) && !near(x, q.y - 5) && !kept(id, K, q.y - 4, q.y - 5, q.y);
        if (fast && L === 0 && fastNear(x, q.y)) return false;
        if (kept(id, K, q.y)) return false;
        return ground(id);
      });
      // nothing of the room's own that suits the place may stand this near a way in: a slow walker of its own list (or of
      // the area's rank and file) takes it, so the room keeps its count
      if (!k && barred) k = pick((id, K) => way(K) === 'ground' && !quick(id, K) && !big(K) && ground(id), slow, () => 1);
      if (!k) return false;
      const K = KINDS[k], w = way(K); let kind = k;
      if (perch && w === 'ground' && !RANGED.test(k)) { const b = pick((id, Kk) => RANGED.test(id) && way(Kk) === 'ground' && !big(Kk) && !shotNear(x, q.y) && !(L > 0 && quick(id, Kk) && wayNear(x, q.y))); if (b && R() < 0.75) kind = b; }   // a bowman takes the ledge
      const w2 = way(KINDS[kind]);
      if (w2 === 'ceiling') { let s = q.y - 5; while (at(x, s) !== T.SOLID) s--; put(kind, x, s + 1); held.push([x, q.y - 6]); }
      else if (w2 === 'air') { put(kind, x, q.y - 4 - Math.floor(R() * 2)); held.push([x, q.y - 4]); }
      else { put(kind, x, q.y, w2 === 'earth' ? {} : undefined); held.push([x, q.y]); if (big(KINDS[kind])) bigs--; }
      return true;
    };
    // ---- knots: the widest gap in the room is held next, by one to three
    let runs = lv ? cut(lv) : runs0; const tried = [];
    for (let guard = 0; n > 0 && guard < 80; guard++) {
      let best = null, bs = 0;
      for (const q of runs) for (let x = q.a + 1; x <= q.b - 1; x++) { const s = Math.min(far(x, q.y), 40) * (0.75 + 0.5 * R()); if (s > bs) { bs = s; best = [q, x]; } }
      if (!best || bs < 5) break;
      const [q, x] = best; if (!stood(q, x)) { held.push([x, q.y]); tried.push(held.length - 1); continue; }   // nothing of this room's suits it: leave it empty and look elsewhere
      const more = Math.min(n, R() < 0.35 ? 0 : R() < 0.7 ? 1 : 2);
      for (let i = 0, side = R() < 0.5 ? -1 : 1; i < more; i++, side = -side) { const nx = x + side * (3 + Math.floor(R() * 3)) * (i ? 1 : 1); if (nx > q.a && nx < q.b) stood(q, nx); }
    }
    // ---- the room's count is the owner's (HARD, DENSITY): what the knots could not stand goes one by one into the gaps
    if (lv > 0 && n > 0) {
      for (const i of tried.reverse()) held.splice(i, 1);
      loose = true;
      for (; L <= 7 && n > 0; L++) {
        if (L === 3 && W > 40) continue;
        if (L > lv) runs = cut(L);   // 7: a room with no floor left outside its pockets for the count it was given stands the rest where they first stood
        const used = new Set();
        for (let guard = 0; n > 0 && guard < 60; guard++) {
          let best = null, bs = 0;
          for (const q of runs) for (let x = q.a; x <= q.b; x++) { const s = far(x, q.y); if (s > bs && !used.has(x + ',' + q.y)) { bs = s; best = [q, x]; } }
          if (!best || bs < 3.2) break;
          const [q, x] = best; if (!stood(q, x)) used.add(x + ',' + q.y);
        }
      }
    }
    return out;
  };
  // the count is what the room was first given; the wider pockets only move the foes
  const goal = fill(0, want - have).length;
  const filled = fill(1, goal); for (const e of filled) FILLED.add(e); r.spawns.push(...filled);
  r.garrison = r.spawns.length + sentries.length - have;
  return r.garrison;
}
