// The Gatewarden's second lazy atlas, boss_hall_bare: from the shield thrown to its end (tools/art/bosses/hall.mjs paints
// both; the two together would pass 2048 px in one).
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_hall_bare'.includes(filter) && !filter.includes('hall')) return [];
  const m = await import(new URL('../bosses/hall.mjs', import.meta.url)), r = m.bakeTwo();
  return [{ name: 'boss_hall_bare', atlas: r.atlas, meta: r.meta }];
}
