// The rest of the Last Archivist (painted by tools/art/bosses/stacks.mjs), an atlas each: him with the Ledger torn, and his end; and the loose pieces of
// the fight.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_stacks_torn', 1], ['boss_stacks_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/stacks.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
