// The rest of the Homunculus Choir (painted by tools/art/bosses/lab.mjs), an atlas each: the vessel with its glass cracked, and its end; and its legs with
// the loose pieces of the fight.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_lab_cracked', 1], ['boss_lab_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/lab.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
