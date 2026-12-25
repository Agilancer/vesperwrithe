// The rest of Vargan the Crownless (painted by tools/art/bosses/alpha.mjs), an atlas each: him with the crown off; and what happens once in the fight, with
// the loose pieces.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_alpha_two', 1], ['boss_alpha_end', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/alpha.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
