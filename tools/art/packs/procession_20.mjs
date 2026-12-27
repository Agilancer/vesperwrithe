// The rest of the Throne Without a King (painted by tools/art/bosses/procession_20.mjs): with somebody sat in it, and its end.
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_procession_20_two'.includes(filter)) return []; const m = await import(new URL('../bosses/procession_20.mjs', import.meta.url)), b = (await m.form(1)).bake(); return [{ name: 'boss_procession_20_two', atlas: b.atlas, meta: b.meta }];
}
