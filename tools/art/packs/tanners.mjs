// The rest of the Lantern Provost (painted by tools/art/bosses/tanners.mjs), an atlas each: him when the woad has been over him, asked
// for as he nears half his life; and the loose pieces of the fight, the vat on its rail among them.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_tanners_blue', 1], ['boss_tanners_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/tanners.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
