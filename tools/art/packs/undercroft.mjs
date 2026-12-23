// The rest of the Larder Butcher (painted by tools/art/bosses/undercroft.mjs), an atlas each: the two cleavers and his end; and the loose pieces of
// the fight.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_undercroft_two', 1], ['boss_undercroft_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/undercroft.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
