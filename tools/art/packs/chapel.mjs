// The rest of the Hollow Abbess (painted by tools/art/bosses/chapel.mjs), an atlas each: her with the bell for a face, and her end; and the loose pieces of
// the fight.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_chapel_hollow', 1], ['boss_chapel_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/chapel.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
