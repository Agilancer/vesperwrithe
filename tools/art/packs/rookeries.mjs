// The Plague Rook with his coat off (painted by tools/art/bosses/rookeries.mjs): an atlas of its own, asked for as he nears half his life.
export async function bakePack({ filter } = {}) {
  const name = 'boss_rookeries_wings'; if (filter && !name.includes(filter)) return [];
  const m = await import(new URL('../bosses/rookeries.mjs', import.meta.url)), b = (await m.form(true)).bake(); return [{ name, atlas: b.atlas, meta: b.meta }];
}
