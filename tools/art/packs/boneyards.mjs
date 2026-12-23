// The Row Warden with his hood back (painted by tools/art/bosses/boneyards.mjs): an atlas of its own, asked for as he nears half his life.
export async function bakePack({ filter } = {}) {
  const name = 'boss_boneyards_bone'; if (filter && !name.includes(filter)) return [];
  const m = await import(new URL('../bosses/boneyards.mjs', import.meta.url)), b = (await m.form(true)).bake(); return [{ name, atlas: b.atlas, meta: b.meta }];
}
