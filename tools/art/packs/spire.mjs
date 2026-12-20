// Velscour's second lazy atlas, boss_spire_unbound: the Unbound and the Lord's end (tools/art/bosses/spire.mjs paints both
// atlases; the two bodies together would pass 2048 px in one).
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_spire_unbound'.includes(filter) && !filter.includes('spire')) return [];
  const m = await import(new URL('../bosses/spire.mjs', import.meta.url)), r = m.bakeTwo();
  return [{ name: 'boss_spire_unbound', atlas: r.atlas, meta: r.meta }];
}
