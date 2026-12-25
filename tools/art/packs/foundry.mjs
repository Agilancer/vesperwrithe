// The rest of the Forge Tyrant (painted by tools/art/bosses/foundry.mjs), an atlas each: the second half of him, asked for as he nears
// half his life; and the loose pieces of the fight, the breath of his furnace among them.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_foundry_hot', 1], ['boss_foundry_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/foundry.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
