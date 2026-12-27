// The rest of Maestro Malrec (painted by tools/art/bosses/procession_40.mjs): the man himself, and the king without his head.
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_procession_40_two'.includes(filter)) return []; const m = await import(new URL('../bosses/procession_40.mjs', import.meta.url)), b = (await m.form(1)).bake(); return [{ name: 'boss_procession_40_two', atlas: b.atlas, meta: b.meta }];
}
