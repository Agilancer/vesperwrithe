// The rest of the Gaoler (painted by tools/art/bosses/oubliette.mjs), an atlas each: the second half of him, asked for as he nears half his
// life; and the loose pieces of the fight, his lantern and the cages of the place among them.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_oubliette_hot', 1], ['boss_oubliette_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/oubliette.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
