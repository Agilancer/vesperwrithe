// The rest of the Cathedral Hound (painted by tools/art/bosses/procession_18.mjs): his second half, with the chapel broken, and his end.
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_procession_18_two'.includes(filter)) return []; const m = await import(new URL('../bosses/procession_18.mjs', import.meta.url)), b = (await m.form(1)).bake(); return [{ name: 'boss_procession_18_two', atlas: b.atlas, meta: b.meta }];
}
