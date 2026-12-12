// The set pieces of the five arenas of the second Phobos batch (the Bone Yards, the Barracks Ward, the Mages' Rise,
// Dukes' Row, the Castle Approach), each district's own lazy atlas arena_<id>: its night, the Keep over it, its walls
// and buildings. Each boss painter (tools/art/bosses/<id>.mjs) paints its own (bakeArena); src/bosses/<id>.js lays
// them out as feats with { atlas: 'arena_<id>' } and src/world.js paints them on the room's back layer.
const IDS = ['approach', 'barracks', 'boneyards', 'magesrise', 'dukesrow'];
export async function bakePack({ filter = '' } = {}) {
  const out = [];
  for (const id of IDS) {
    if (filter && !('arena_' + id).includes(filter) && !'phobos_arenas'.includes(filter)) continue;
    let m; try { m = await import(new URL(`../bosses/${id}.mjs`, import.meta.url)); } catch (err) { if (err.code === 'ERR_MODULE_NOT_FOUND') continue; throw err; }
    if (m.bakeArena) out.push({ name: 'arena_' + id, atlas: m.bakeArena(), meta: {} });
  }
  return out;
}
