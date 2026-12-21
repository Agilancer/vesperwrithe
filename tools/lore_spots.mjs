// Where a lore plaque (src/lore.js PLAQUES) may stand, and where each one could go:
//   node tools/lore_spots.mjs [<plaque id> ...]      lists every plaque, whether its place is good, and the good places
//                                                    nearest to it in its room (tile x, floor row y)
// A plaque is a low stone (the relic plinth) on the floor. It stands on three tiles of solid floor with four rows of open
// air over them (no ledge, step or stair), clear of every doorway and the leaf that rests there, clear of what is set
// down in the room (a chest, a candle, a font, a way ring, a trader's beat), and never over a pit, a pool or a portcullis.
// tools/test_lore.mjs uses the same rule (`spotFault`).
const R = new URL('../', import.meta.url).pathname;
export async function loadWorld() {
  globalThis.document = globalThis.document || { createElement: () => ({ getContext: () => ({}) }) };
  globalThis.localStorage = globalThis.localStorage || { getItem: () => null, setItem() {}, removeItem() {} };
  await import(R + 'src/castle.js'); await import(R + 'src/woods.js'); await import(R + 'src/phobos.js'); await import(R + 'src/town.js');
  const { ROOMS, TILE, T } = await import(R + 'src/rooms.js'), { leafOf } = await import(R + 'src/doorkinds.js');
  return { ROOMS, TILE, T, leafOf };
}
// what is wrong with a plaque at tile (x, y) of room r (y: the floor row it stands on), or null
export function spotFault(W, r, x, y) {
  const { TILE, T, leafOf } = W;
  if (r.gen && r.at) r.at(0, 0);
  if (!Number.isInteger(x) || !Number.isInteger(y)) return 'not a tile';
  if (x < 2 || x > r.w - 3 || y < 5 || y >= r.h) return 'outside the room';
  for (let dx = -1; dx <= 1; dx++) {
    if (r.at(x + dx, y) !== T.SOLID) return 'no solid floor under it';
    for (let dy = 1; dy <= 4; dy++) if (r.at(x + dx, y - dy) !== T.AIR) return 'no headroom over it';
  }
  const px = x * TILE + 8, py = y * TILE;
  for (const d of r.doors || []) {
    if (d.y > py + 8 || d.y + d.h < py - 80) continue;
    const gap = px < d.x ? d.x - px : px > d.x + d.w ? px - (d.x + d.w) : 0; if (gap < 80) return 'by a doorway';
    const l = leafOf(r, d); if (l) { const a = Math.min(l.hinge, l.hinge + l.dir * l.D) - 24, b = Math.max(l.hinge, l.hinge + l.dir * l.D) + 24; if (px > a && px < b) return 'where a door rests'; }
  }
  for (const e of r.ents || []) {
    if (Math.abs(e.y - py) > 40) continue; const dx = Math.abs(e.x - px);
    const need = e.type === 'save' ? 104 : e.type === 'warp' ? 120 : e.type === 'folk' ? 72 : e.type === 'npc' ? 48 : e.type === 'foe' || e.type === 'boss' ? 0 : 36;
    if (dx < need) return 'by a ' + e.type;
  }
  for (const q of r.liquids || []) if (x >= q.x0 - 2 && x <= q.x1 + 2 && y >= q.y0 - 1 && y - 4 <= q.y1 + 1) return 'by a pool';
  for (const b of r.bars || []) if (x >= b.x0 - 3 && x <= b.x1 + 3) return 'by a portcullis';
  for (const [a, b] of r.pits || []) if (px > a - 24 && px < b + 24) return 'by a pit';
  if (r.kind === 'boss') return 'in an arena';
  return null;
}
// the good places in a room, nearest first to tile x
export function spotsIn(W, r, near = r.w / 2) {
  if (r.gen && r.at) r.at(0, 0);
  const out = []; for (let y = 5; y < r.h; y++) for (let x = 2; x < r.w - 2; x++) if (!spotFault(W, r, x, y)) out.push([x, y]);
  return out.sort((a, b) => Math.abs(a[0] - near) - Math.abs(b[0] - near) || b[1] - a[1]);
}

if (import.meta.url === 'file://' + process.argv[1]) {
  const W = await loadWorld(), { PLAQUES } = await import(R + 'src/lore.js'), only = process.argv.slice(2);
  for (const q of PLAQUES) {
    if (only.length && !only.includes(q.id)) continue;
    const r = W.ROOMS[q.room]; if (!r) { console.log(q.id.padEnd(16), q.room, 'NO SUCH ROOM'); continue; }
    const f = spotFault(W, r, q.x, q.y), s = spotsIn(W, r, q.x ?? r.w / 2);
    console.log(q.id.padEnd(16), (q.room + ' ' + r.w + 'x' + r.h).padEnd(24), `at ${q.x},${q.y}`.padEnd(10), (f || 'good').padEnd(22), s.slice(0, 8).map((p) => p.join(',')).join('  '));
  }
}
