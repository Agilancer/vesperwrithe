// Walks the City State of Phobos the way the hero moves:  node tools/check_phobos.mjs
// 1. Every room of the city, tile by tile: from every way in, every other way out can be reached (he jumps 4 tiles;
//    he has no Raven Step yet, it lies in the castle hall beyond the city).
// 2. The order of play: from the Gate of Phobos with nothing, walk everywhere he can; a lord whose room he reaches
//    falls, and what the lord kept (a key, a seal, a lever) is his; go again. Every room but the secrets must fall in
//    the end, the Castle Gate must open, and the road beyond it must be reached.
// 3. With every relic of the castle his as well (coming back), every vessel and every secret of the city is reached.
import { readFileSync } from 'node:fs';
import { ROOMS, T, TILE, flightAt } from '../src/rooms.js';
import { AREA, NEEDS, ABILITIES, CW, CH } from '../src/castle.js';
import { onRail } from '../src/raillaw.js';
import { ginsOf } from '../src/gindefs.js';
import { ropeY } from '../src/fairlaw.js';
import { TUMBLES } from '../src/areas/carnival.js';
import { DISTRICTS, EXTRAS, LORDS_NEEDED } from '../src/phobos.js';

const floorT = (t) => t === T.SOLID || t === T.PLAT || t === T.UP || t === T.DOWN;
const passT = (t) => t !== T.SOLID;
// what he rides across the open: a barge or a raft is floor to him all along its way (it comes back for him); the Hanging Gardens' beds are floor to him, and he walks one out: as far as it swings, less a tile (tools/check_rides.mjs rides each with his own body)
const beds = (r) => { if (!(r.gins || []).some((g) => g.k === 'bed' || g.raft) && r.area !== 'sunken' && r.area !== 'mines' && r.area !== 'carnival' && r.area !== 'inverted') return null; const S = new Set(), run = (a, b, y) => { for (let x = Math.floor(a); x < b; x++) S.add(x + ',' + y); };
  if (r.area === 'sunken') for (const g of r.gins || []) { if (g.k === 'punt') run(g.x, g.x + g.w, g.y0); if (g.k === 'wheel') run(g.x - g.r, g.x + g.r, Math.round(g.y)); if (g.k === 'scale') { run(g.x, g.x + g.w, g.y); run(g.x2, g.x2 + g.w, g.y2); run(g.x2, g.x2 + g.w, g.y2 - 3); run(g.x, g.x + g.w, g.y - 3); } if (g.k === 'dbell' && g.ride) run(g.x0 - 2, g.x1 + 2, Math.round(g.y - 4.5)); if (g.k === 'stream' && g.vy < 0) for (let y = Math.max(1, g.y0); y <= g.y1; y += 3) run(g.x0, g.x1 + 1, y); }   // (what floats, turns and rises in the Drowned Quarter; whether he has the breath for it is tools/check_tide.mjs's)
  if (r.area === 'mines') for (const g of ginsOf(r)) { if (g.k === 'cart') g.R.forEach((L) => { for (let s = 0; s <= L.len; s += 8) { const o = onRail(L, s); run(o.x / TILE - 1.4, o.x / TILE + 1.4, Math.floor(o.y / TILE)); } }); if (g.k === 'man') for (let y = g.y; y >= g.y - 8 * (g.n - 1); y -= 3) run(g.x, g.x + 2 * g.w + g.gap, y); if (g.k === 'wheel') for (let a = -g.r + 2; a <= g.r - 2; a += 2) { const h = Math.sqrt(g.r * g.r - a * a); run(g.x - h, g.x + h, Math.round(g.y + a)); } if (g.k === 'swing') run(g.x - 8, g.x + 8, Math.round(g.y + g.len) - 1); if (g.k === 'lift' && !g.stops) for (let y = Math.max(g.y, g.y + g.dy); y >= Math.min(g.y, g.y + g.dy); y -= 3) run(g.x, g.x + g.w, Math.round(y)); if (g.k === 'rot') run(g.x, g.x + g.w, g.y); }   // (what he rides in the Whispering Mines; each is ridden with his own body by tools/check_mines.mjs)
  // the fair's: a rope, a round of horses, a bar and the great wheel over its top are floor to him; so is what a tumble crosses (each is ridden and leapt with his own body by tools/check_fair.mjs)
  if (r.area === 'carnival') { for (const g of ginsOf(r)) { if (g.k === 'rope') for (let x = g.x0; x < g.x1; x++) run(x, x + 1, Math.round(ropeY(g, x * TILE + 8) / TILE)); if (g.k === 'horses') run(g.x - g.reach - 1, g.x + g.reach + 1, Math.round(g.y)); if (g.k === 'swing') run(g.x - 9, g.x + 9, g.y + g.len);
      if (g.k === 'wheel') for (let a = -90; a <= 80; a += 4) { const q = (a * Math.PI) / 180; run(g.x + g.r * Math.sin(q) - 2, g.x + g.r * Math.sin(q) + 2, Math.round(g.y - g.r * Math.cos(q))); } if (g.k === 'slab') run(g.x, g.x + g.w, g.y); if (g.k === 'bounce') for (let y = g.y - 3; y > g.y - 12; y -= 3) run(g.x - 1, g.x + 1, y); }
    for (const [x0, x1, y] of TUMBLES[r.id] || []) { const m = (x0 + x1) / 2; run(Math.min(x0 + 5, m), Math.max(x1 - 5, m) + 1, y); } }
  // the reflection's: what floats is floor to him from its chain's end to the floor under it (he rides it up), and a lamp that stands on its chain is, as far over as it will lean (each ridden with his own body by tools/check_turn.mjs)
  if (r.area === 'inverted') for (const g of ginsOf(r)) { if (g.k === 'loose') for (let y = g.y2; y >= g.y; y -= 2) run(g.x, g.x + g.w, y); if (g.k === 'loose') run(g.x, g.x + g.w, g.y); if (g.k === 'stander') for (let a = -g.arc; a <= g.arc; a += 3) { const q = (a * Math.PI) / 180; run(g.x + g.len * Math.sin(q) - 2, g.x + g.len * Math.sin(q) + 3, Math.round(g.y - g.len * Math.cos(q))); } if (g.k === 'wheel') for (let a = 0; a < 360; a += 6) { const q = (a * Math.PI) / 180; run(g.x + g.r * Math.sin(q) - 1.5, g.x + g.r * Math.sin(q) + 1.5, Math.round(g.y - g.r * Math.cos(q))); } if (g.k === 'pane') run(g.x, g.x + g.w, g.y); if (g.k === 'draught') for (let y = g.y0; y <= g.y1; y += 3) run(g.x, g.x + g.w, y); }
  for (const g of r.gins || []) if (g.raft) for (let x = Math.min(g.x, g.x + (g.dx || 0)); x < Math.max(g.x, g.x + (g.dx || 0)) + g.w; x++) S.add(Math.floor(x) + ',' + Math.round(g.y)); for (const g of ginsOf(r)) if (g.k === 'bed') { const [a, b] = [g.lo, g.hi].map((v) => Math.max(0, Math.floor(v / TILE))); for (let x = g.x - a; x < g.x + g.w + b; x++) S.add(Math.floor(x) + ',' + Math.round(g.y)); } return S; };
// (a way barred with planks is taken as drawn: that he can come to the side it is drawn from is tools/check_mines.mjs's)
function check(r, from) {
  const W = r.w, H = r.h, B = beds(r), bars = (r.gins || []).filter((g) => g.k === 'drawbar'), at = (x, y) => (y >= H ? T.AIR : y < 0 ? T.AIR : bars.some((g) => g.x === x && y < g.y && y >= g.y - 5) ? T.AIR : B && B.has(x + ',' + y) && r.at(x, y) === T.AIR ? T.PLAT : r.at(x, y));
  const stand = (x, y) => x >= 0 && x < W && y >= 1 && y <= H - 1 && floorT(at(x, y)) && passT(at(x, y - 1)) && passT(at(x, y - 2)) && passT(at(x, y - 3)) && (y < 4 || passT(at(x, y - 4)));
  const climbs = (x, y, d) => { const t = at(x, y); return (t === T.UP ? 1 : t === T.DOWN ? -1 : 0) === d && flightAt(r, x, y) === 'bridge'; };   // a bridge flight that climbs the way he walks (src/rooms.js)
  const free = (x0, x1, y0, y1) => { for (let y = Math.max(0, y0); y <= y1; y++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) if (!passT(at(x, y))) return false; return true; };
  const drop = (x, y) => { for (let yy = Math.max(1, y); yy < H; yy++) if (stand(x, yy)) return yy; return -1; };
  const wet = new Set(); for (const q of r.liquids || []) if (!q.wade && q.look !== 'sunk') for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) wet.add(x + ',' + y);
  const [up, over] = r.area === 'inverted' ? [7, 8] : [4, 6];   // (nobody comes to the Inverted Keep without the Raven Step: it opens when the journey has been to its end)
  const reach = (sx, sy) => {
    const seen = new Set([sx + ',' + sy]), q = [[sx, sy]];
    while (q.length) {
      const [x, y] = q.pop(), push = (a, b) => { const k = a + ',' + b; if (b >= 0 && !seen.has(k) && !wet.has(a + ',' + (b - 1))) { seen.add(k); q.push([a, b]); } };
      for (const d of [-1, 1]) {
        const nx = x + d; if (nx < 0 || nx >= W) continue;
        if (climbs(nx, y - 1, d)) { if (stand(nx, y - 1)) push(nx, y - 1); continue; }   // walked into the foot of a bridge flight: up it, never past it
        if (stand(nx, y)) push(nx, y);
        else if (stand(nx, y - 1) && (at(nx, y - 1) === T.UP || at(nx, y - 1) === T.DOWN || at(x, y) === T.UP || at(x, y) === T.DOWN)) push(nx, y - 1);
        else if (passT(at(nx, y - 1)) && passT(at(nx, y - 2)) && passT(at(nx, y - 3))) { const f = drop(nx, y + (at(nx, y) === T.PLAT ? 1 : 0)); if (f >= 0) push(nx, f); }
      }
      if (at(x, y) === T.PLAT) { const f = drop(x, y + 1); if (f >= 0) push(x, f); }
      for (let ty = y - up; ty <= y + 6; ty++) for (let tx = x - over; tx <= x + over; tx++) {
        if ((tx === x && ty === y) || !stand(tx, ty)) continue;
        if (ty < y) { if (free(x, x, ty - 4, y - 1) && free(x, tx, ty - 4, ty - 1)) push(tx, ty); }
        else if (free(x, tx, y - 4, y - 1) && free(tx, tx, y - 4, ty - 1)) push(tx, ty);
      }
    }
    return seen;
  };
  if (from) return reach(...from);
  const ways = [];
  for (const l of r.links) {
    const f = l.j * CH + l.f, hx = l.i * CW + l.hx;
    if (l.dir === 'W') ways.push({ l, in: [1, f], out: (S) => S.has('1,' + f) || S.has('2,' + f) || S.has('3,' + f) || S.has('4,' + f) });
    else if (l.dir === 'E') ways.push({ l, in: [W - 2, f], out: (S) => S.has(W - 2 + ',' + f) || S.has(W - 3 + ',' + f) || S.has(W - 4 + ',' + f) || S.has(W - 5 + ',' + f) });
    else if (l.dir === 'N') ways.push({ l, in: [hx + 2, drop(hx + 2, 2)], out: (S) => { for (let x = hx; x <= hx + 5; x++) for (let y = 0; y <= 2; y++) if (S.has(x + ',' + y) && free(x, x, 0, y - 1)) return true; return false; } });
    else ways.push({ l, in: [hx + 2, H - 2], out: (S) => { for (let x = hx; x <= hx + 5; x++) if (S.has(x + ',' + (H - 2))) return true; return false; } });
  }
  const bad = [];
  for (const a of ways) { if (a.in[1] < 0) { bad.push(a.l.dir + ' lands nowhere'); continue; } const S = reach(...a.in); for (const b of ways) if (b !== a && !(b.l.drop && b.l.dir === 'N') && !(b.l.apart && !a.l.apart) && !(r.gins || []).some((g) => g.k === 'cannon') && !b.out(S)) bad.push(a.l.dir + a.l.i + ',' + a.l.j + ' -> ' + b.l.dir + b.l.i + ',' + b.l.j); }
  // what lies in the room (a relic, a vessel, a chest, a stone) must be reachable from its first way in
  if (ways.length && ways[0].in[1] >= 0) { const S = new Set(); for (const w of ways) if (w.in[1] >= 0 && (w === ways[0] || w.l.apart)) for (const k of reach(...w.in)) S.add(k);
    for (const e of r.ents) if (['relic', 'vessel', 'chest', 'save', 'warp'].includes(e.type) && !(r.kind === 'secret') && !e.far) { const x = Math.floor(e.x / TILE), y = Math.round(e.y / TILE); let ok = false; for (let dx = -2; dx <= 2; dx++) if (S.has(x + dx + ',' + y)) ok = true; if (!ok) bad.push(e.type + ' at ' + x + ',' + y + ' out of reach'); } }
  return bad;
}
const rooms = [...DISTRICTS, ...EXTRAS].flatMap((D) => AREA[D.id].rooms);
let n = 0, fails = 0;
// a shut gate stops him: with its leaf down there is no way round it or over it inside its own room, and no stair runs through it
let gates = 0; for (const r of rooms) { r.at(0, 0); for (const b of r.bars || []) { if (b.y1 - b.y0 < 4) continue; gates++; const inB = (x, y) => x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1, cut = [];
  for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) if (r.at(x, y) === T.UP || r.at(x, y) === T.DOWN) cut.push(x + ',' + y); if (cut.length) { fails++; console.log(r.id, 'a stair runs through its gate at', cut.join(' ')); }
  const shut = Object.create(r); shut.at = (x, y) => (inB(x, y) ? T.SOLID : r.at(x, y)); const f = b.y1 + 1, S = check(shut, [b.x0 - 2, f]); if (S.has(b.x1 + 2 + ',' + f) || check(shut, [b.x1 + 2, f]).has(b.x0 - 2 + ',' + f)) { fails++; console.log(r.id, 'its gate', b.look || b.kind, 'can be got past while it is shut'); } } }
console.log(gates, 'gates tried shut');
// he can stand on every step of every stair: a ceiling lower than his head over one stops him there, whatever he could jump to
for (const r of rooms) { const low = []; for (let y = 2; y < r.h; y++) for (let x = 0; x < r.w; x++) { const t = r.at(x, y); if (t !== T.UP && t !== T.DOWN) continue; const d = t === T.UP ? 1 : -1; if (r.at(x + d, y - 1) !== t && r.at(x - d, y + 1) !== t) continue; for (let k = 1; k <= 4 && k <= y; k++) if (r.at(x, y - k) === T.SOLID) { low.push(x + ',' + y); break; } }
  if (low.length) { fails++; console.log(r.id, 'no headroom on its stair at', low.join(' ')); } }
for (const r of rooms) {
  if (r.kind === 'secret' || r.kind === 'vest') continue;   // their gates are meant to stop him (a gatehouse's gate is a thing, not tiles)
  r.at(0, 0); n++; const bad = check(r);
  if (bad.length) { fails++; if (fails <= 25) console.log(r.id, r.kind, r.style, r.cw + 'x' + r.ch, bad.slice(0, 4).join(' | ')); }
}
// every district is one piece: from its first room every other room of it is reached through the district's own rooms
// (a hand-laid plan can drop a link: the Rookeries once lost its way to the Low Road Gate to a stray comment)
for (const D of [...DISTRICTS, ...EXTRAS]) { const rs = AREA[D.id].rooms, ids = new Set(rs.map((r) => r.id)), hub = rs.find((r) => r.hub) || rs[0], seen = new Set([hub.id]), q = [hub];
  while (q.length) for (const l of q.pop().links) if (ids.has(l.to) && !seen.has(l.to)) { seen.add(l.to); q.push(ROOMS[l.to]); }
  const cut = rs.filter((r) => !seen.has(r.id)); if (cut.length) { fails++; console.log(D.id, 'rooms cut off from the rest of the district:', cut.map((r) => r.id).join(' ')); } }
console.log(n, 'rooms of the city checked,', fails, 'with a way he cannot reach');

// ---- the order of play
const CASTLE = Object.keys(ABILITIES).filter((k) => !k.startsWith('ph_') && k !== 'life' && k !== 'mana');
function play(start) {
  const have = new Set(start), lords = new Set(), order = [];
  const pass = (r) => {
    if (!r.gen) return true;
    if (r.kind === 'vest' && r.ph) return have.has(r.ph);
    if (r.kind === 'secret') return !NEEDS[r.gate].length || NEEDS[r.gate].some((x) => have.has(x));
    if (r.style === 'castlegate') return lords.size >= LORDS_NEEDED;
    return true;
  };
  let seen;
  for (let s = 0; s < 40; s++) {
    seen = new Set(['phobos_gate']); const q = ['phobos_gate'];
    while (q.length) { const r = ROOMS[q.pop()]; if (!pass(r)) continue; const outs = r.gen ? r.links.map((l) => l.to) : r.doors.map((d) => d.to); for (const t of outs) if (ROOMS[t] && !seen.has(t)) { seen.add(t); q.push(t); } }
    const gain = [];
    for (const id of seen) { const r = ROOMS[id]; if (!r.gen || !AREA[r.area] || !AREA[r.area].phobos) continue;
      if (r.kind === 'boss' && !lords.has(r.area)) { lords.add(r.area); gain.push(r.area); }
      if (r.kind === 'relic' && r.gives && !have.has(r.gives)) { have.add(r.gives); gain.push(r.gives); } }
    order.push(`  sphere ${s}: ${gain.join(', ') || '(nothing new)'}`);
    if (!gain.length) break;
  }
  return { seen, have, lords, order };
}
let pfail = 0;
// a font's room has its font, and a wayring's its ring
const bare = rooms.filter((r) => (r.kind === 'save' || r.kind === 'warp') && (r.at(0, 0), !r.ents.some((e) => e.type === r.kind)));
if (bare.length) { pfail++; console.log('rooms without the font or the wayring they are named for:', bare.map((r) => r.id).join(' ')); }
const first = play([]);
console.log('order of play (each lord that falls opens the next):\n' + first.order.join('\n'));
const missed = rooms.filter((r) => r.kind !== 'secret' && !first.seen.has(r.id));
if (missed.length) { pfail++; console.log('rooms he never reaches:', missed.length, missed.slice(0, 10).map((r) => r.id + ':' + r.kind).join(' ')); }
if (!first.seen.has('road')) { pfail++; console.log('the Castle Gate never opens onto the road'); }
console.log(`${first.lords.size} of ${DISTRICTS.length} lords fall, the Castle Gate wants ${LORDS_NEEDED}`);
const back = play([...CASTLE]);
const secrets = rooms.filter((r) => r.kind === 'secret'), shut = secrets.filter((r) => !back.seen.has(r.id));
const vessels = rooms.filter((r) => r.kind === 'secret' && r.prize !== 'arms').length;
if (shut.length) { pfail++; console.log('secrets out of reach even with the castle\'s relics:', shut.map((r) => r.id + ':' + r.gate).join(' ')); }
// the main way must need nothing of the castle's: the first walk reached every room but the secrets without any
// every relic a place keeps has a picture, on its plinth and in the book
{ const A = JSON.parse(readFileSync(new URL('../assets/art.json', import.meta.url), 'utf8')).atlases; for (const r of Object.values(ROOMS)) for (const e of r.ents || []) if (e.type === 'relic' && !['relics', 'props', 'phobos'].some((a) => A[a] && A[a].frames['relic_' + e.abil])) { pfail++; console.log(`${r.id}: the relic ${e.abil} has no picture (tools/art/phobos/gates.mjs)`); } for (const X of EXTRAS) if (X.gives && !A.phobos.frames['relic_' + X.gives]) { pfail++; console.log(`${X.id}: its prize ${X.gives} has no picture (tools/art/phobos/gates.mjs)`); } }
const gated = secrets.map((r) => r.gate); const per = {}; for (const g of gated) per[g] = (per[g] || 0) + 1;
console.log(`${rooms.length} rooms, ${secrets.length} secrets (${vessels} vessels, the rest arms), behind: ${Object.entries(per).map(([g, k]) => g + ' ' + k).join(', ')}${pfail ? '' : ' (all reachable)'}`);
process.exit(fails || pfail ? 1 : 0);
