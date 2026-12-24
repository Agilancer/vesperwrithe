// Every door of the game against the room it hangs in:  node tools/check_doors.mjs [-v] [<fault> ...]
// A leaf is hinged on the room-side face of its post and opens INTO the room, coming to rest flat on the back wall
// from its hinge to hinge + dir * D (src/doorkinds.js). So, for every doorway that holds one:
//   size      a door stands a head over a 64 px man: at least 72 high, and 28 to 40 wide
//   solid     nothing built (wall, ledge, stair) stands in the box the leaf sweeps
//   floor     there is floor under the whole of the open leaf: no door hangs out over a drop
//   thing     nothing set down (a candle, a chest, a stone, a shrine...) stands where the leaf comes to rest
//   prop      no piece of a designed room's furniture (its scenery and extras) stands on the floor there either
//   crown     no crown is cut through by a ceiling: a doorway has its tall one, its low one (LOW in tools/art/doors/frames.mjs) or its lintel alone
//   lamp      no light painted into a room (assets/whole.json) hangs against a doorway's crown or stands where its leaf comes to rest
//   pair      one door is one thing: the same kind seen from both of its rooms, a leaf on both sides or on neither
// and the baked leaves themselves (assets/art.json, against their painters in tools/art/doors/), for every kind and size hung:
//   baked     its pictures, its relief, its hinge plates and its doorway are in the atlas and are what the painter paints today
//   hole      nothing the painter laid came out with no colour (a sum of his gone wrong), so no wall shows through where there is a door
//   hinge     what it hangs by is on the hinge's side of the skin (u = 0, the jamb): two barrels at least, each beside its plate
//   hand      what it is opened by is on the other side, at the free edge
//   handed    a leaf that bears the V or words has a second skin for the other end of a room, so neither is ever read backwards
//   lean      a gate cut to half an arch springs from its jamb and is tall where the two leaves would meet
// It must report 0 faults. -v lists every fault; naming faults lists only those. See them with tools/door_sheets.mjs.
import fs from 'node:fs';
const R = new URL('../', import.meta.url).pathname;
await import(R + 'src/castle.js'); await import(R + 'src/woods.js'); await import(R + 'src/phobos.js'); await import(R + 'src/town.js');
const { ROOMS, TILE, T } = await import(R + 'src/rooms.js'), { leafOf, headroom, crownOf, standOf, GEN } = await import(R + 'src/doorkinds.js');
const args = process.argv.slice(2), verbose = args.includes('-v'), only = args.filter((a) => a !== '-v');
const faults = {}, add = (k, s) => { (faults[k] = faults[k] || []).push(s); };
const mans = {}, man = (a) => { if (!(a in mans)) { try { mans[a] = JSON.parse(fs.readFileSync(`${R}assets/${a}/manifest.json`)).groups; } catch { mans[a] = null; } } return mans[a]; };
const metaOf = (ref, area) => { const i = ref.indexOf(':'), a = i < 0 ? area : ref.slice(0, i), [g, k] = (i < 0 ? ref : ref.slice(i + 1)).split('/'), m = man(a); return m && m[g] ? m[g][k] : null; };
const STANDS = new Set(['candle', 'chest', 'relic', 'save', 'warp', 'shrine', 'npc', 'sign', 'font', 'stone', 'vessel', 'lever', 'winch', 'hearth']);
const WHOLE = JSON.parse(fs.readFileSync(`${R}assets/whole.json`)), WIDE = { 1: 8, 2: 9, 3: 3, 7: 3 };   // (half as wide as the thing that burns: a lantern, a torch or a bowl, a stub, a candle; a torch hangs 30 px down from its flame)
const FRAMED = JSON.parse(fs.readFileSync(`${R}assets/art.json`)).atlases.door.frames, { max } = Math;
let leaves = 0, doors = 0;
for (const r of Object.values(ROOMS)) { if (r.gen && r.at) r.at(0, 0); }
for (const r of Object.values(ROOMS)) for (const d of r.doors) {
  doors++; const l = leafOf(r, d), tag = `${r.id} -> ${d.to}`, to = ROOMS[d.to];
  if (to) { const back = to.doors.filter((b) => b.to === r.id), lb = back.map((b) => leafOf(to, b)).filter(Boolean);
    if (back.length && !!l !== !!lb.length && !(back.length > 1)) add('pair', `${tag}: a leaf on one side only`);
    else if (l && lb.length && !lb.some((k) => k.kind === l.kind)) add('pair', `${tag}: ${l.kind} here, ${lb[0].kind} there`); }
  if (!l) continue; leaves++;
  if (l.frame) { const head = headroom(r, l), pic = FRAMED[crownOf({ ...l, head }, FRAMED)], foot = l.top + l.H, top = pic ? foot - pic.oy : l.top;
    if (pic && head > top + 1 && head < l.top - 9) add('crown', `${tag}: ${head - top} px are cut off its crown`);
    if (pic && WHOLE[r.id]) { const W = r.w * TILE, a0 = Math.min(l.hinge, l.hinge + l.dir * l.D), a1 = max(l.hinge, l.hinge + l.dir * l.D);
      for (const q of WHOLE[r.id].lights || []) { const w = WIDE[q.lamp] || 6, x = l.dir > 0 ? q.x : W - q.x; if ((x - w < (l.dir > 0 ? l.hinge : W - l.hinge) - standOf(l.frame) + pic.w && q.y > max(top, head) - 12 && q.y < l.top + 12) || (q.x + w > a0 && q.x - w < a1 && q.y > l.top - (q.lamp === 2 ? 30 : 8) && q.y < foot)) add('lamp', `${tag}: a light at ${q.x},${q.y}`); } } }
  const bot = l.top + l.H, x0 = Math.min(l.hinge, l.hinge + l.dir * l.D), x1 = Math.max(l.hinge, l.hinge + l.dir * l.D), c0 = Math.floor(x0 / TILE), c1 = Math.floor((x1 - 1) / TILE);
  if (l.H < 72 || l.D < 28 || l.D > 40) add('size', `${tag}: ${l.D} x ${l.H}`);
  if (bot !== d.y + d.h) add('size', `${tag}: the leaf's foot (${bot}) is not on the doorway's floor (${d.y + d.h})`);
  const fy = Math.floor(bot / TILE), hit = [], gap = [];
  for (let tx = c0; tx <= c1; tx++) { if (r.at(tx, fy) === T.AIR) gap.push(tx);
    for (let ty = Math.floor(l.top / TILE); ty < fy; ty++) if (r.at(tx, ty) !== T.AIR) hit.push(`${tx},${ty}`); }
  if (hit.length) add('solid', `${tag}: tiles ${hit.join(' ')}`);
  if (gap.length) add('floor', `${tag}: no floor under columns ${gap.join(' ')}`);
  for (const e of r.ents) if (STANDS.has(e.type) && e.x > x0 - 8 && e.x < x1 + 8 && e.y > l.top && e.y <= bot + 4) add('thing', `${tag}: ${e.type}${e.kind ? ' ' + e.kind : ''} at ${e.x},${e.y} (the leaf rests on ${x0}..${x1})`);
  for (const p of r.props || []) { if (p.at === 'top' || p.layer === 'front' || !/(^|:)(scenery|extras)\//.test(p.ref)) continue; const m = metaOf(p.ref, r.theme); if (!m) continue;
    const a = m.anchor || [m.w >> 1, m.h], px0 = Math.round(p.x - (p.flip ? m.w - a[0] : a[0])), py0 = Math.round(p.y - a[1]);
    if (Math.abs(py0 + m.h - bot) > 3 || py0 + m.h - 12 < l.top) continue;                 // only what stands on the door's own floor
    const lap = Math.min(px0 + m.w, x1) - Math.max(px0, x0); if (lap > 6) add('prop', `${tag}: ${p.ref} at ${p.x},${p.y} (${px0}..${px0 + m.w}) laps the leaf's rest ${x0}..${x1} by ${lap}`); }
}
// ---- the leaves as they are baked
{ const { leafOf: paint, packed } = await import(R + 'tools/art/door.mjs'), { LEAVES } = await import(R + 'tools/art/doors/leaves.mjs'), { leafKey } = await import(R + 'src/doorkinds.js'), A = JSON.parse(fs.readFileSync(`${R}assets/art.json`)).atlases.door, F = A.frames, seen = new Map();
  for (const r of Object.values(ROOMS)) for (const d of r.doors) { const l = leafOf(r, d); if (!l) continue; const k = leafKey(l); if (l.frame && !F[`frame_${l.frame}_${l.H}`]) add('baked', `${r.id} -> ${d.to}: no doorway ${l.frame} for a leaf ${l.H} tall`); const o = seen.get(k) || { l, dirs: new Set() }; o.dirs.add(l.dir); seen.set(k, o); }
  for (const [k, { l, dirs }] of seen) { const { D, H } = l, P = paint(l.kind, D, H), h = P.h, at = (u, y) => (h[y * D + u] || 0) - 3, most = (u0, u1, y0, y1) => { let m = -9; for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) for (let u = u0; u < u1; u++) m = Math.max(m, at(u, y)); return m; };
    for (const f of ['face_0', 'face_1', 'face_2', 'edge_0', 'edge_1', 'edge_2', 'shut', 'pins']) if (!F[`${k}_${f}`]) add('baked', `${k}: no ${f}`); if (A.models[k] !== packed(h, D, H)) add('baked', `${k}: its relief is not what its painter makes (node tools/bake_doors.mjs)`);
    if (P.lost) add('hole', `${k}: ${P.lost} px of it came out with no colour`);
    const pins = P.P.pins, lock = P.P.lock; if (pins.length < 2) add('hinge', `${k}: ${pins.length} hinges`); for (const p of pins) if (most(0, 3, p.y, p.y + p.h) < 1) add('hinge', `${k}: no barrel at the jamb beside the plate at ${p.y}`);
    if (!lock) add('hand', `${k}: nothing to open it by`); else if (most(D - 10, D, lock.y - 8, lock.y + 9) < 1) add('hand', `${k}: nothing stands at the free edge by the lock at ${lock.y}`);
    if (LEAVES[l.kind].mark && dirs.has(-1) && !F[`${k}~_face_2`]) add('handed', `${k}: one skin only`);
    if (l.kind === 'gate') { const top = (u) => { let y = 0; while (y < H && !h[y * D + u]) y++; return y; }; if (top(1) <= top(D - 3) + 10) add('lean', `${k}: its head is at ${top(1)} by the hinge and ${top(D - 3)} at the free edge`); } }
}
const n = Object.values(faults).reduce((s, v) => s + v.length, 0);
console.log(`${doors} doorways, ${leaves} leaves (a generated one is ${GEN.D} x ${GEN.H}); ${n} faults` + (n ? ': ' + Object.entries(faults).map(([k, v]) => `${k} ${v.length}`).join(', ') : ''));
for (const [k, v] of Object.entries(faults)) if (verbose || only.includes(k)) console.log(`\n== ${k}\n` + v.join('\n'));
process.exit(n ? 1 : 0);
