// The rest of the Sexton (painted by tools/art/bosses/road.mjs), an atlas each: down in the ground, the bell and the ropes; and how he
// gets up and how he goes, with the loose pieces of the fight.
export async function bakePack({ filter } = {}) {
  const out = []; for (const [name, w] of [['boss_road_pit', 1], ['boss_road_loose', 2]]) { if (filter && !name.includes(filter)) continue; const m = await import(new URL('../bosses/road.mjs', import.meta.url)), b = (await m.form(w)).bake(); out.push({ name, atlas: b.atlas, meta: b.meta }); } return out;
}
