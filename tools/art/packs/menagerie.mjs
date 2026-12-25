// The rest of the Chimera (painted by tools/art/bosses/menagerie.mjs): what its three heads do to each other, the choking, its second half and its end.
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_menagerie_two'.includes(filter)) return []; const m = await import(new URL('../bosses/menagerie.mjs', import.meta.url)), b = (await m.form(1)).bake(); return [{ name: 'boss_menagerie_two', atlas: b.atlas, meta: b.meta }];
}
