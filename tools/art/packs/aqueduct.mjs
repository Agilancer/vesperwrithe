// The rest of the Sluice Leviathan (painted by tools/art/bosses/aqueduct.mjs): its body, ring by ring, and the water it throws about.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_aqueduct_body', 1]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/aqueduct.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
