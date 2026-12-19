// Walks the Gallowswood (src/woods.js) the way the hero moves and checks its routes and branches:  node tools/check_woods.mjs
//  1. with no relic at all he gets from Bellmourn's gate (woods_0, west) to Phobos's (woods_end, east), and back;
//  2. each of the wood's hidden things falls only to its relic: the high bough (Spire Leap or Bat Wing), the chest on the
//     Blackbrook's bed (Tidebreath), the sett (the Low Road), the crypt behind the grate (Mist Form), the lookout's perch
//     (the Raven Step); and every chest, vessel, save and warp stone falls to him once he has them all.
//  3. every bough has a trunk and remains a one-way platform after the room is built.
// The model is tools/check_castle.mjs's: a stand is a column with floor under it and four rows of headroom; from a stand
// he walks, steps onto a slope, drops off an edge or down through a ledge, and jumps up to 4 rows and 6 columns across
// (8 rows with the Raven Step, 17 with the Spire Leap). On top of that: deep water kills him without the Tidebreath (a
// ford's `wade` shallows do not); with it he walks the bed and swims up out of it. With the Low Road he slides through
// two rows of headroom; with Mist Form the grates open.
import { ROOMS, T, flightAt } from '../src/rooms.js';
import { CW, CH, DX, DY } from '../src/castle.js';
import { WOODS_ROOMS, WOODS_SECRETS, WEST, EAST } from '../src/woods.js';

const floorT = (t) => t === T.SOLID || t === T.PLAT || t === T.UP || t === T.DOWN;
function model(r, have) {
  r.at(0, 0); const W = r.w, H = r.h;
  const open = new Set(); if (have.has('mist')) for (const b of r.bars) if (b.needs === 'mist') for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) open.add(y * W + x);
  const at = (x, y) => (y >= H || y < 0 ? T.AIR : open.has(y * W + x) ? T.AIR : r.at(x, y));
  const pass = (x, y) => at(x, y) !== T.SOLID;
  const deepL = (x, y) => r.liquids.find((l) => l.kind === 'water' && !l.wade && x >= l.x0 && x <= l.x1 && y >= l.y0 && y <= l.y1);
  const tide = have.has('tide');
  const deadly = (x, y) => !tide && !!deepL(x, y - 1);
  const stand = (x, y) => x >= 0 && x < W && y >= 1 && y <= H - 1 && floorT(at(x, y)) && pass(x, y - 1) && pass(x, y - 2) && pass(x, y - 3) && (y < 4 || pass(x, y - 4)) && !deadly(x, y);
  const climbs = (x, y, d) => { const t = at(x, y); return (t === T.UP ? 1 : t === T.DOWN ? -1 : 0) === d && flightAt(r, x, y) === 'bridge'; };   // a bridge flight that climbs the way he walks (src/rooms.js)
  const low = (x, y) => have.has('slide') && x >= 0 && x < W && y >= 1 && y <= H - 1 && floorT(at(x, y)) && pass(x, y - 1) && pass(x, y - 2) && !deadly(x, y);
  const free = (x0, x1, y0, y1) => { for (let y = Math.max(0, y0); y <= y1; y++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) if (!pass(x, y)) return false; return true; };
  // where a fall down column x from row y ends: a stand, -1 into deep water (he is put back), H out of the bottom
  const drop = (x, y) => { for (let yy = y; yy < H; yy++) { if (!tide && deepL(x, yy)) return -1; if (!pass(x, yy) && !floorT(at(x, yy))) return -1; if (stand(x, yy)) return yy; } return H; };
  const base = have.has('leap') || have.has('wing') ? 17 : have.has('raven') ? 8 : 4;
  const reach = (starts) => {
    const seen = new Set(), q = [], fell = new Set();
    const push = (a, b) => { const k = a + ',' + b; if (b >= 0 && !seen.has(k)) { seen.add(k); q.push([a, b]); } };
    for (const [x, y] of starts) if (stand(x, y) || low(x, y)) push(x, y);
    while (q.length) {
      const [x, y] = q.pop(), full = stand(x, y);
      for (const d of [-1, 1]) {
        const nx = x + d; if (nx < 0 || nx >= W) continue;
        if (full && climbs(nx, y - 1, d)) { if (stand(nx, y - 1)) push(nx, y - 1); continue; }   // walked into the foot of a bridge flight: up it, never past it
        if (stand(nx, y) || (low(nx, y) && (low(x, y)))) push(nx, y);
        else if (full && stand(nx, y - 1) && (at(nx, y - 1) === T.UP || at(nx, y - 1) === T.DOWN || at(x, y) === T.UP || at(x, y) === T.DOWN)) push(nx, y - 1);
        else if (pass(nx, y - 1) && pass(nx, y - 2) && (full ? pass(nx, y - 3) : true)) { const f = drop(nx, y + (at(nx, y) === T.PLAT ? 1 : 0)); if (f === H) fell.add(nx); else if (f >= 0) push(nx, f); }
      }
      if (at(x, y) === T.PLAT) { const f = drop(x, y + 1); if (f === H) fell.add(x); else if (f >= 0) push(x, f); }
      if (!full) continue;
      // in deep water with the Tidebreath he swims up to its top and jumps from there
      const l = tide && deepL(x, y - 1), up = l ? Math.max(base, y - l.y0 + 4) : base;
      for (let ty = y - up; ty <= y + 6; ty++) for (let tx = x - 6; tx <= x + 6; tx++) {
        if ((tx === x && ty === y) || !stand(tx, ty)) continue;
        if (ty < y) { if (free(x, x, ty - 4, y - 1) && free(x, tx, ty - 4, ty - 1)) push(tx, ty); }
        else if (free(x, tx, y - 4, y - 1) && free(tx, tx, y - 4, ty - 1)) push(tx, ty);
      }
    }
    return { seen, fell, up: (x, y) => (stand(x, y) && y <= base && free(x, x, 0, y - 1)) };
  };
  return { stand, drop, reach };
}

// every way in and out of a room: links, and the seams to the lands either side
function ways(r) {
  const out = [];
  for (const l of r.links) {
    const f = l.j * CH + l.f, c0 = l.i * CW, c1 = c0 + CW - 1;
    if (l.dir === 'W') out.push({ l, to: l.to, dir: 'W', ins: () => [[1, f]], out: (S) => S.seen.has('1,' + f) || S.seen.has('2,' + f) });
    else if (l.dir === 'E') out.push({ l, to: l.to, dir: 'E', ins: () => [[r.w - 2, f]], out: (S) => S.seen.has(r.w - 2 + ',' + f) || S.seen.has(r.w - 3 + ',' + f) });
    // a hatch up: he jumps out of the top of the cell; he comes in from it falling
    else if (l.dir === 'N') out.push({ l, to: l.to, dir: 'N', ins: (M) => { const s = []; for (let x = c0 + 2; x <= c1 - 2; x++) { const y = M.drop(x, 0); if (y >= 0 && y < r.h) s.push([x, y]); } return s; }, out: (S) => [...S.seen].some((k) => { const [x, y] = k.split(',').map(Number); return x >= c0 && x <= c1 && S.up(x, y); }) });
    // a hatch down: he falls out of the bottom; he comes in from it at the top of a jump, onto whatever is lowest
    else out.push({ l, to: l.to, dir: 'S', ins: (M) => { const s = []; for (let x = c0; x <= c1; x++) for (let y = r.h - 2; y < r.h; y++) if (M.stand(x, y)) s.push([x, y]); return s; }, out: (S) => [...S.fell].some((x) => x >= c0 && x <= c1) });
  }
  if (r.id === 'woods_0') out.push({ to: WEST, dir: 'W', seam: true, ins: () => [[1, 20]], out: (S) => S.seen.has('1,20') || S.seen.has('2,20') });
  if (r.id === 'woods_end') out.push({ to: EAST, dir: 'E', seam: true, ins: () => [[r.w - 2, 20]], out: (S) => S.seen.has(r.w - 2 + ',20') || S.seen.has(r.w - 3 + ',20') });
  return out;
}

// walk the whole wood with a set of relics from one end; what rooms, ways and things he gets to
function walk(have, from, came = WEST) {
  const got = new Set(), rooms = new Set(), done = new Set(), exits = new Set();
  const things = (r, S) => { for (const e of r.ents) if (['chest', 'vessel', 'save', 'warp'].includes(e.type)) { const x = Math.floor(e.x / 16), y = Math.round(e.y / 16); if (S.seen.has(x + ',' + y) || S.seen.has(x - 1 + ',' + y) || S.seen.has(x + 1 + ',' + y)) got.add(e.id || r.id + ':' + e.type); } };
  const W0 = ways(ROOMS[from]), q = [[from, W0.findIndex((w) => w.to === came)]];
  while (q.length) {
    const [id, wi] = q.pop(), k = id + '<' + wi; if (done.has(k)) continue; done.add(k);
    const r = ROOMS[id]; rooms.add(id);
    const M = model(r, have), ws = ways(r), w = ws[wi];
    const S = M.reach(w.ins(M)); things(r, S);
    for (const b of ws) if (b !== w && b.out(S)) {
      if (b.seam) { exits.add(b.to); continue; }
      // the way into the next room: its link back to this one, from the neighbouring cell
      const t = ROOMS[b.to], tw = ways(t), cx = r.mapX + b.l.i + DX[b.l.dir], cy = r.mapY + b.l.j + DY[b.l.dir];
      const j = tw.findIndex((x) => x.l && x.to === id && t.mapX + x.l.i === cx && t.mapY + x.l.j === cy);
      if (j < 0) console.log('FAIL no way back from', b.to, 'to', id); else q.push([b.to, j]);
    }
  }
  return { got, rooms, exits };
}

let fails = 0;
const fail = (m) => { fails++; console.log('FAIL', m); };
const none = new Set(), all = new Set(['leap', 'wing', 'raven', 'tide', 'slide', 'mist']);
// 1. no relics: west to east, and east to west
const a = walk(none, 'woods_0');
if (!a.exits.has(EAST)) fail('with no relic he cannot get from woods_0 to woods_end and out east');
const back = walk(none, 'woods_end', EAST);
if (!back.exits.has(WEST)) fail('with no relic he cannot get back from woods_end to woods_0 and out west');
console.log(`no relic: ${a.rooms.size} rooms walked west to east, ${back.rooms.size} east to west; out east ${a.exits.has(EAST)}, out west ${back.exits.has(WEST)}`);
console.log('  rooms not reached with no relic:', WOODS_ROOMS.filter((r) => !a.rooms.has(r.id)).map((r) => r.id).join(' ') || '(none)');
// 2. each hidden thing wants its relic
const thing = { woods_1: 'woods_vessel_elm', woods_2: 'woods_2:arms', woods_sett: 'woods_vessel_sett', woods_crypt: 'woods_vessel_crypt', woods_lookout: 'woods_lookout:arms' };
const RELIC = { high: ['leap', 'wing'], tide: ['tide'], slide: ['slide'], grate: ['mist'], raven: ['raven', 'leap', 'wing'] };   // the perch wants a second jump, or anything that goes higher
for (const [room, gate] of Object.entries(WOODS_SECRETS)) {
  const id = thing[room], need = RELIC[gate];
  const without = new Set([...all].filter((x) => !need.includes(x)));
  if (walk(without, 'woods_0').got.has(id)) fail(`${id} (${room}) falls to him without ${need.join(' or ')}`);
  for (const n of need) if (!walk(new Set([n]), 'woods_0').got.has(id)) fail(`${id} (${room}) does not fall to ${n} alone`);
}
// 3. with everything, every thing in the wood
const z = walk(all, 'woods_0'), ids = WOODS_ROOMS.flatMap((r) => (r.at(0, 0), r.ents.filter((e) => ['chest', 'vessel', 'save', 'warp'].includes(e.type)).map((e) => e.id || r.id + ':' + e.type)));
const missed = ids.filter((x) => !z.got.has(x)); if (missed.length) fail('out of reach even with every relic: ' + missed.join(' '));
if (z.rooms.size !== WOODS_ROOMS.length) fail('rooms never reached: ' + WOODS_ROOMS.filter((r) => !z.rooms.has(r.id)).map((r) => r.id).join(' '));
const noneGot = ids.filter((x) => a.got.has(x));
console.log(`with no relic: ${noneGot.length} of ${ids.length} things (${ids.filter((x) => !a.got.has(x)).join(', ')} wait for relics)`);
// 4. Check the final collision grid too: the stair pass can replace the platform without changing r.boughs.
for (const r of WOODS_ROOMS) {
  r.at(0, 0);
  if (r.newFlights?.length) fail(`${r.id}: added stairs in the woods`);
  for (const [a, b, y] of r.boughs) {
    if (!r.trunks.some(([x, top, g]) => x >= a - 1 && x <= b + 1 && y < g && y >= top)) fail(`${r.id}: the bough at columns ${a}..${b}, row ${y} hangs in the air (no trunk carries it)`);
    for (let x = a; x <= b; x++) {
      if (r.at(x, y) !== T.PLAT) { fail(`${r.id}: missing branch platform at ${x},${y}`); break; }
    }
  }
}
console.log(fails ? fails + ' problems' : 'the Gallowswood is whole: crossable with nothing, every secret behind its relic');
process.exit(fails ? 1 : 0);
