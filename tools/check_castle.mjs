// Walks every generated room the way the hero can move and reports any doorway or hatch that cannot be reached from
// the others:  node tools/check_castle.mjs
// A stand is a tile column with floor under it and four tiles of headroom (he is 54 px tall). From a stand he can walk,
// step onto a slope, drop off an edge, and jump up to 4 tiles (8 with the Raven Step) and some 6 tiles across. With the
// relics he holds when he first comes to the area (SPHERES), he also slides through a gap two rows high (the Slide) and
// swings from ring to ring (the Briar Grapple: src/player.js, a ring 30 to 190 px over his feet within 120 px across).
import { ROOMS, T, flightAt } from '../src/rooms.js';
import { AREAS, NEEDS, SPHERES, CW, CH } from '../src/castle.js';

const floorT = (t) => t === T.SOLID || t === T.PLAT || t === T.UP || t === T.DOWN;
const passT = (t) => t !== T.SOLID;
function check(r, raven, held = new Set()) {
  const W = r.w, H = r.h, at = (x, y) => (y >= H ? T.AIR : r.at(x, y));
  const stand = (x, y) => x >= 0 && x < W && y >= 1 && y <= H - 1 && floorT(at(x, y)) && passT(at(x, y - 1)) && passT(at(x, y - 2)) && passT(at(x, y - 3)) && (y < 4 || passT(at(x, y - 4)));
  const low = (x, y) => x >= 0 && x < W && floorT(at(x, y)) && passT(at(x, y - 1)) && passT(at(x, y - 2));   // a slide's way: two rows over a floor
  at(0, 0);   // built now, if it was not, so its rings are there
  const kicks = (r.spawns || []).filter((s) => s.kind === 'livingstair').map((s) => ({ x: (s.x - 8) / 16, y: s.y / 16, face: s.face || 1 }));   // the Living Stair: up it, a leap as it kicks, and he comes down as much as fourteen tiles over its foot, past its top
  const rings = held.has('grapple') ? r.rings || [] : [];
  // a ring he can take from a jump off a stand, and the rings he can take on from one (hauled to 60 px under it, flung on)
  const takes = (x, y) => rings.filter((g) => Math.abs(g.x - (x * 16 + 8)) < 120 && g.y < y * 16 - 30 && g.y > y * 16 - 70 - 190);
  const onward = (g) => rings.filter((h) => h !== g && Math.abs(h.x - g.x) < 120 && h.y < g.y + 30 && h.y > g.y - 130);
  const climbs = (x, y, d) => { const t = at(x, y); return (t === T.UP ? 1 : t === T.DOWN ? -1 : 0) === d && flightAt(r, x, y) === 'bridge'; };   // a bridge flight that climbs the way he walks (src/rooms.js)
  const free = (x0, x1, y0, y1) => { for (let y = Math.max(0, y0); y <= y1; y++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) if (!passT(at(x, y))) return false; return true; };
  const drop = (x, y) => { for (let yy = y; yy < H; yy++) if (stand(x, yy)) return yy; return -1; };
  const up = raven ? 8 : 4;
  const reach = (sx, sy) => {
    const seen = new Set([sx + ',' + sy]), q = [[sx, sy]];
    while (q.length) {
      const [x, y] = q.pop(), push = (a, b) => { const k = a + ',' + b; if (b >= 0 && !seen.has(k)) { seen.add(k); q.push([a, b]); } };
      for (const d of [-1, 1]) {
        const nx = x + d; if (nx < 0 || nx >= W) continue;
        if (climbs(nx, y - 1, d)) { if (stand(nx, y - 1)) push(nx, y - 1); continue; }   // walked into the foot of a bridge flight: up it, never past it
        if (stand(nx, y)) push(nx, y);
        else if (stand(nx, y - 1) && (at(nx, y - 1) === T.UP || at(nx, y - 1) === T.DOWN || at(x, y) === T.UP || at(x, y) === T.DOWN)) push(nx, y - 1);
        else if (passT(at(nx, y - 1)) && passT(at(nx, y - 2)) && passT(at(nx, y - 3))) { const f = drop(nx, y + (at(nx, y) === T.PLAT ? 1 : 0)); if (f >= 0) push(nx, f); }
      }
      if (at(x, y) === T.PLAT) { const f = drop(x, y + 1); if (f >= 0) push(x, f); }   // down through a ledge
      if (held.has('slide')) for (const d of [-1, 1]) for (let k = 1; k <= 24; k++) { const nx = x + d * k; if (!low(nx, y)) break; if (stand(nx, y)) { if (k > 1) push(nx, y); break; } }   // under a low gap
      for (const f of kicks) if (y === Math.round(f.y) && Math.abs(x - f.x) < 8) { const d = f.face || 1; for (let ty = y - 14; ty < y; ty++) for (let tx = f.x; Math.abs(tx - f.x) <= 12; tx -= d) if (stand(tx, ty) && free(tx, tx, ty - 4, ty - 1)) push(tx, ty); }
      if (rings.length) {   // from ring to ring, and down off the last: flung on at least four tiles, he lands below his hand
        const gs = new Set(takes(x, y)), q2 = [...gs];
        while (q2.length) for (const h of onward(q2.pop())) if (!gs.has(h)) { gs.add(h); q2.push(h); }
        for (const g of gs) for (let ty = Math.ceil((g.y + 16) / 16); ty < H; ty++) for (let tx = 0; tx < W; tx++) { const dx = Math.abs(tx * 16 + 8 - g.x); if (dx >= 64 && dx <= 240 && stand(tx, ty)) push(tx, ty); }
      }
      for (let ty = y - up; ty <= y + 6; ty++) for (let tx = x - 6; tx <= x + 6; tx++) {
        if ((tx === x && ty === y) || !stand(tx, ty)) continue;
        if (ty < y) { if (free(x, x, ty - 4, y - 1) && free(x, tx, ty - 4, ty - 1)) push(tx, ty); }
        else if (free(x, tx, y - 4, y - 1) && free(tx, tx, y - 4, ty - 1)) push(tx, ty);
      }
    }
    return seen;
  };
  // every way in and out of the room: where he arrives, and how to tell he can leave by it
  const ways = [];
  for (const l of r.links) {
    const f = l.j * CH + l.f, hx = l.i * CW + l.hx;
    if (l.dir === 'W') ways.push({ l, in: [1, f], out: (S) => S.has('1,' + f) || S.has('2,' + f) });
    else if (l.dir === 'E') ways.push({ l, in: [W - 2, f], out: (S) => S.has(W - 2 + ',' + f) || S.has(W - 3 + ',' + f) });
    else if (l.dir === 'N') ways.push({ l, in: [hx + 2, drop(hx + 2, 2)], out: (S) => { for (let x = hx; x <= hx + 5; x++) for (let y = 0; y <= (raven ? 6 : 2); y++) if (S.has(x + ',' + y) && free(x, x, 0, y - 1)) return true; return false; } });
    else ways.push({ l, in: [hx + 2, H - 2], out: (S) => { for (let x = hx; x <= hx + 5; x++) if (S.has(x + ',' + (H - 2))) return true; return false; } });
  }
  const bad = [];
  if (process.env.DEBUG === r.id) for (const a of ways) { const S = reach(...a.in); console.log(a.l.dir + a.l.j, a.in, [...S].join(' ')); }
  // a room laid out by hand: every chest, relic, vessel, font and wayring in it can be walked to from its first way in
  if (r.kit && ways.length && ways[0].in[1] >= 0) { const S = reach(...ways[0].in); for (const e of r.ents) if (['chest', 'relic', 'vessel', 'save', 'warp'].includes(e.type) && !e.far) { const x = Math.floor(e.x / 16), y = Math.round(e.y / 16); if (![x - 1, x, x + 1].some((q) => S.has(q + ',' + y))) bad.push(e.type + ' at ' + x + ',' + y + ' out of reach'); } }
  for (const a of ways) { if (a.in[1] < 0) { bad.push(a.l.dir + ' lands nowhere'); continue; } const S = reach(...a.in); for (const b of ways) if (b !== a && !(b.l.drop && b.l.dir === 'N') && !b.out(S)) bad.push(a.l.dir + a.l.i + ',' + a.l.j + ' -> ' + b.l.dir + b.l.i + ',' + b.l.j); }
  return bad;
}
let n = 0, fails = 0;
for (const A of AREAS) for (const r of A.rooms) {
  if (r.kind === 'secret' || (r.kind === 'vest' && !(r.pass && r.gate !== 'slide'))) continue;   // their gates are meant to stop him (a passage's barred gate is a thing, not tiles)
  const held = new Set(Object.keys(SPHERES.abil).filter((a) => SPHERES.abil[a] <= (SPHERES.area[A.id] ?? -1)));   // what he holds when he first comes in
  n++; const bad = check(r, A.k >= 5 || !!r.pass, held);
  if (bad.length) { fails++; if (fails <= 25) console.log(r.id, r.kind, r.cw + 'x' + r.ch, (r.cellKind || []).join(','), bad.slice(0, 4).join(' | ')); }
}
console.log(n, 'rooms checked,', fails, 'with a way he cannot reach');

// ---- the order of play, room by room: from the road, with the Raven Step (it lies in the hall, his before the castle), walk everywhere he can; take
// every relic he reaches; go again. Every room, relic and vessel must fall to him in the end, and the spheres must match
// the ones castle.js worked out from the areas.
const TILE = 16, have = new Set(['raven']), vessels = new Set(), seenArea = {}, order = [];
const ok = (g) => !NEEDS[g].length || NEEDS[g].some((x) => have.has(x));
const doorNeeds = (r, d) => { const s = r.ents.find((e) => e.type === 'seal' && e.needs && Math.abs(e.x - d.x) < 4 * TILE && e.y >= d.y && e.y <= d.y + d.h + TILE); return s ? s.needs : null; };
function flood() {
  const seen = new Set(['road']), q = ['road'];
  while (q.length) {
    const r = ROOMS[q.pop()];
    if (r.gen && r.kind === 'vest' && r.gate && !ok(r.gate)) continue;   // he can stand in it, not pass it
    const outs = r.gen ? r.links.map((l) => l.to) : r.doors.filter((d) => { const nd = doorNeeds(r, d); return !nd || have.has(nd); }).map((d) => d.to);
    for (const t of outs) if (ROOMS[t] && !seen.has(t)) { seen.add(t); q.push(t); }
  }
  return seen;
}
let reached = new Set(), sphere = 0, pfail = 0;
for (; sphere < 40; sphere++) {
  reached = flood(); const gain = [], newAreas = [];
  for (const id of reached) {
    const r = ROOMS[id], a = r.area || id;
    if (r.gen && r.kind !== 'vest' && !(a in seenArea)) { seenArea[a] = sphere; newAreas.push(a); }   // standing in a gate is not being in the area
    if (!r.gen) for (const e of r.ents) if (e.type === 'relic' && e.abil && !have.has(e.abil)) gain.push(e.abil);
    if (r.kind === 'relic' && r.gives) { if (r.gives === 'life' || r.gives === 'mana') vessels.add(r.id); else if (!have.has(r.gives)) gain.push(r.gives); }
    if (r.kind === 'secret' && ok(r.gate)) vessels.add(r.id);
  }
  order.push(`  sphere ${sphere}: ${newAreas.join(', ') || '(no new area)'}${gain.length ? '  ->  ' + [...new Set(gain)].join(', ') : ''}`);
  if (!gain.length) break; for (const g of gain) have.add(g);
}
console.log('order of play (each relic opens the next sphere):\n' + order.join('\n'));
const gen = AREAS.flatMap((A) => A.rooms), missed = gen.filter((r) => !reached.has(r.id));
if (missed.length) { pfail++; console.log('rooms he never reaches:', missed.length, missed.slice(0, 8).map((r) => r.id + ':' + r.kind).join(' ')); }
const allV = gen.filter((r) => (r.kind === 'relic' && (r.gives === 'life' || r.gives === 'mana')) || r.kind === 'secret');
if (vessels.size !== allV.length) { pfail++; console.log('vessels out of reach:', allV.filter((r) => !vessels.has(r.id)).map((r) => r.id + ':' + r.gate).join(' ')); }
for (const A of AREAS) if (seenArea[A.id] !== SPHERES.area[A.id]) { pfail++; console.log(`sphere of ${A.id}: rooms say ${seenArea[A.id]}, castle.js says ${SPHERES.area[A.id]}`); }
const per = {}; for (const a in seenArea) per[seenArea[a]] = (per[seenArea[a]] || 0) + 1;
console.log(`${Object.keys(seenArea).length} areas, ${have.size} relics, ${vessels.size} vessels; areas opening per sphere: ${Object.values(per).join(' ')}${pfail ? '' : ' (all reachable)'}`);
process.exit(fails || pfail ? 1 : 0);
