// The rest of the Slough Hermit (painted by tools/art/bosses/wharf.mjs), an atlas each: it in the tide bell, asked for as it nears half
// its life; and it out of its house, with the loose pieces of the fight.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_wharf_bell', 1], ['boss_wharf_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/wharf.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
