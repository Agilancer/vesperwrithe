// Velscour's four larger bodies, an atlas each (painted by tools/art/bosses/spire.mjs, which says which is which), asked for one
// at a time as he grows.
export async function bakePack({ filter } = {}) {
  if (filter && !filter.includes('spire') && !'boss_spire_larger boss_spire_still boss_spire_four boss_spire_all'.includes(filter)) return [];
  const m = await import(new URL('../bosses/spire.mjs', import.meta.url)), out = [];
  for (const k of m.REST) { const name = 'boss_spire' + k; if (filter && !name.includes(filter) && filter !== 'spire') continue; const b = (await m.form(k)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); }
  return out;
}
