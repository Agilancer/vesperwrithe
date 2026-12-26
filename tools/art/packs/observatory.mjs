// The rest of the Starless Seer (painted by tools/art/bosses/observatory.mjs), an atlas each: the second half of him, asked for as he nears
// half his life; and the loose pieces of the fight, his moons among them.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_observatory_red', 1], ['boss_observatory_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/observatory.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
