// Where a scene of the castle's (src/castlescenes.js, src/scenes/) may be played, room by room:
//   node tools/scene_spots.mjs [<area> ...]     each room: * he cannot get to the area's lord without it, its size, what is in it, the rooms it opens on,
//                                               and its stages: x0-x1@row, flat open floor (tiles) with nothing built or set down on it but what is named
// A stage wants nine tiles either side of its middle, six rows of air, no scenario in the room, and to be out of a lord's arena.
const { loadWorld } = await import('./lore_spots.mjs'), W = await loadWorld(), { ROOMS, T, TILE } = W, only = process.argv.slice(2);
const { GOODS } = await import('../src/encounters/goods.js'), lid = (r, x, y) => (GOODS[r.id] || []).some(([a, b, Y]) => y === Y && x >= a && x <= b);   // (they stand before a table, not under it)
export const HEAD = 6;
const wet = (r, x, y) => (r.liquids || []).some((q) => x >= q.x0 && x <= q.x1 && y - 1 >= q.y0 && y - 1 <= q.y1);   // (under water, or in the fire)
export function stages(r, most = 16) {
  if (r.gen && r.at) r.at(0, 0); const out = [];
  for (let y = HEAD; y < r.h; y++) { let a = -1; for (let x = 1; x < r.w; x++) { let ok = x < r.w - 1 && r.at(x, y) === T.SOLID && !wet(r, x, y); for (let d = 1; ok && d <= HEAD; d++) if (r.at(x, y - d) !== T.AIR && !lid(r, x, y - d)) ok = false; if (ok && a < 0) a = x; if (!ok && a >= 0) { if (x - a >= most) out.push([a, x - 1, y]); a = -1; } } }
  return out;
}
export const areaOf = (r) => r.area || r.id.split('_')[0];
// the rooms of an area he must pass through between its way in and its lord
export function musts(id) {
  const rs = Object.values(ROOMS).filter((r) => areaOf(r) === id), boss = rs.find((r) => r.kind === 'boss'), vest = rs.find((r) => r.kind === 'vest' && r.vestOf === id) || rs.find((r) => r.kind === 'vest'), out = new Set(); if (!boss || !vest) return out;
  const reach = (without) => { const q = [vest.id], seen = new Set(q); while (q.length) { const r = ROOMS[q.shift()]; for (const l of [...(r.links || []), ...(r.doors || [])]) if (l.to !== without && ROOMS[l.to] && !seen.has(l.to)) { seen.add(l.to); q.push(l.to); } } return seen.has(boss.id); };
  for (const r of rs) if (r !== boss && r !== vest && !reach(r.id)) out.add(r.id); out.add(vest.id); out.add(boss.id); return out;
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const { SCENARIOS } = await import('../src/scenario.js').catch(() => ({})); void SCENARIOS;
  const areas = [...new Set(Object.values(ROOMS).map(areaOf))].filter((a) => !only.length || only.includes(a));
  for (const a of areas) { const M = musts(a); for (const r of Object.values(ROOMS).filter((q) => areaOf(q) === a)) {
    const st = stages(r), things = (r.ents || []).filter((e) => !['candle', 'foe', 'prop'].includes(e.type)).map((e) => e.type + '@' + Math.round(e.x / TILE) + ',' + Math.round(e.y / TILE)), to = [...new Set([...(r.links || []), ...(r.doors || [])].map((l) => l.to))];
    console.log(`${M.has(r.id) ? '*' : ' '} ${r.id} ${r.w}x${r.h} ${r.kind || ''}${r.scen ? ' SCEN' : ''}${r.dark ? ' dark' : ''} > ${to.join(' ')} | ${things.join(' ')}\n      ${st.map(([p, q, y]) => `${p}-${q}@${y}`).join(' ')}`); } }
}
