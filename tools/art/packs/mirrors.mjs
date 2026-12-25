// The rest of the Reflection (painted by tools/art/bosses/mirrors.mjs): the Long Man, who is what is left of him when every glass in the gallery is cracked.
export async function bakePack({ filter } = {}) {
  if (filter && !'boss_mirrors_long'.includes(filter)) return []; const m = await import(new URL('../bosses/mirrors.mjs', import.meta.url)), b = (await m.form(1)).bake(); return [{ name: 'boss_mirrors_long', atlas: b.atlas, meta: b.meta }];
}
