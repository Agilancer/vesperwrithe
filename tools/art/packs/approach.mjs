// The Gate Captain's second lazy atlas, boss_approach_broken: from the blow that breaks his shield to his death
// (tools/art/bosses/approach.mjs paints both; the two together would pass 2048 px in one).
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_approach_broken'.includes(filter) && !filter.includes('approach')) return [];
  const m = await import(new URL('../bosses/approach.mjs', import.meta.url)), r = m.bakeTwo();
  return [{ name: 'boss_approach_broken', atlas: r.atlas, meta: r.meta }];
}
