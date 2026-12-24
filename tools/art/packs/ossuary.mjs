// The rest of the Bone Colossus (painted by tools/art/bosses/ossuary.mjs): its arms and hands, the pall, and what is loose.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_ossuary_arms', 1]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/ossuary.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
