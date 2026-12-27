// The rest of the Bell Diver (painted by tools/art/bosses/procession_38.mjs): who has been looking out of him, and the end of it.
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_procession_38_two'.includes(filter)) return []; const m = await import(new URL('../bosses/procession_38.mjs', import.meta.url)), b = (await m.form(1)).bake(); return [{ name: 'boss_procession_38_two', atlas: b.atlas, meta: b.meta }];
}
