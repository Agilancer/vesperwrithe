// The rest of the Wardwright (painted by tools/art/bosses/magesrise.mjs), an atlas each: the old man under the mask, asked for as he
// nears half his life; and the loose pieces of the fight, his ward-stones among them.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_magesrise_eye', 1], ['boss_magesrise_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/magesrise.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
