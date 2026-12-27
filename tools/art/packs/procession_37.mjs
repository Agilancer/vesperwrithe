// The rest of the Siege Bride (painted by tools/art/bosses/procession_37.mjs): what was under the gown, and her end.
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_procession_37_two'.includes(filter)) return []; const m = await import(new URL('../bosses/procession_37.mjs', import.meta.url)), b = (await m.form(1)).bake(); return [{ name: 'boss_procession_37_two', atlas: b.atlas, meta: b.meta }];
}
