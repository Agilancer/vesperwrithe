// The rest of the Unburied Giant (painted by tools/art/bosses/procession_39.mjs): his face, the wall he is behind, and what comes loose.
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_procession_39_two'.includes(filter)) return []; const m = await import(new URL('../bosses/procession_39.mjs', import.meta.url)), b = (await m.form(1)).bake(); return [{ name: 'boss_procession_39_two', atlas: b.atlas, meta: b.meta }];
}
