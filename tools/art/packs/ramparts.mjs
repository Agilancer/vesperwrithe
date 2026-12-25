// The rest of the Rampart Wyvern (painted by tools/art/bosses/ramparts.mjs), an atlas each: all it does in the air; and its climb over the wall, its talons fast in the paving, and what burns, falls and glows about it.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_ramparts_air', 1], ['boss_ramparts_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/ramparts.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
