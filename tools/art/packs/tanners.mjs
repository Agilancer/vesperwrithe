// The Lantern Provost's two lazy atlases that are not his boss pack (tools/art/bosses/tanners.mjs paints all three):
// arena_tanners, the yard of the Dye Works (laid out by src/bosses/tanners.js as feats on the room's back layer), and
// boss_tanners2, the Provost after the Quiet Watch's woad comes down on him (his first atlas would pass 2048 px with
// both phases in it). The yard carries one set piece out of boss_tanners2, so the room has it in before the fight.
export async function bakePack({ filter = '' } = {}) {
  const m = await import(new URL('../bosses/tanners.mjs', import.meta.url)), out = [];
  if (!filter || 'arena_tanners'.includes(filter)) out.push({ name: 'arena_tanners', atlas: m.bakeArena(), meta: {} });
  if (!filter || 'boss_tanners2'.includes(filter)) { const r = m.bakeTwo(); out.push({ name: 'boss_tanners2', atlas: r.atlas, meta: r.meta }); }
  return out;
}
