// General Varkoth's second lazy atlas, boss_barracks_rallied: his second phase and his death (tools/art/bosses/barracks.mjs
// paints both; the two together would pass 2048 px in one).
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_barracks_rallied'.includes(filter) && !filter.includes('barracks')) return [];
  const m = await import(new URL('../bosses/barracks.mjs', import.meta.url)), r = m.bakeTwo();
  return [{ name: 'boss_barracks_rallied', atlas: r.atlas, meta: r.meta }];
}
