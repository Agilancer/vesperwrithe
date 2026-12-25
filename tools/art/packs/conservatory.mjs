// The rest of Mother Nettle (painted by tools/art/bosses/conservatory.mjs): her arms, her shears, the vine and all that grows.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_conservatory_arms', 1]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/conservatory.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
