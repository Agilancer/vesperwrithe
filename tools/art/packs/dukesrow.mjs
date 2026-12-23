// The rest of Duke Ormolu (painted by tools/art/bosses/dukesrow.mjs), an atlas each: what is under his wig, asked for as he nears half
// his life; the loose pieces of the fight, his hounds among them; and how he loses it, and how he goes.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_dukesrow_bald', 1], ['boss_dukesrow_loose', 2], ['boss_dukesrow_fall', 3]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/dukesrow.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
