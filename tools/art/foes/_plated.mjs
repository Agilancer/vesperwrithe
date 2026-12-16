// Kinds painted on the garrison's plate rig (tools/art/foes/_plate.mjs; one file each, `PLATE.<id> = kind()`) in a family
// the Phobos rig bakes (tools/art/foes/_phobos.mjs: the lords, the city's dead, the soldiery, the cutpurses, the magi).
// They bake into that family's atlas through the garrison's bakeFamily, and their clips are put in the family's form:
// events are objects ({ tell: 1 }, { shake: 1 }...), a missile's point is `rel` (the frame option `rel: [x, y]`), the
// walk's pace is `speed` (root motion `adv` may be used to plant the feet, but is not kept), and there is no `pt`.
import { bakeFamily } from './_garrison.mjs';

// the family's own defs, without the kinds now painted on the plate rig; one that still throws the family's own missile
// (`shots`) keeps only that, in its place, so the missile bakes as it always has and the kinds keep their order
export const unplated = (DEFS, PLATE) => Object.fromEntries(Object.entries(DEFS).flatMap(([id, K]) => (!PLATE[id] ? [[id, K]] : K.shots ? [[id, { ...K, anims: () => ({}) }]] : [])));

export function bakePlated(prefix, PLATE, atlas, meta) {
  if (!Object.keys(PLATE).length) return;
  const r = bakeFamily(prefix, PLATE, atlas);
  for (const [id, clips] of Object.entries(r.meta.kinds)) {
    const anims = PLATE[id].anims();
    for (const [name, m] of Object.entries(clips)) {
      delete m.pt; delete m.adv; if (!m.speed) delete m.speed;
      anims[name].frames.forEach((fr, i) => { if (fr.rel) (m.rel || (m.rel = {}))[i] = fr.rel; });
    }
    meta.kinds[id] = clips;
  }
}

// A family that keeps its clips in its own form (the elements' frost, deep and demons: `hit` as a frame or a list of
// frames, one `box`, `at` the points a missile or a splash leaves from): a plate-rig kind's clip gives that form itself,
// `meta: { ... }` beside its frames, and it is copied as it stands; the garrison's own fields (hit, ev, pt, adv, speed)
// are dropped, so the clip carries only its frames, their durations, whether it loops, and what `meta` says. A kind's
// finishing-pass setting (`meta.kinds[id]._polish`, set by its `extra` as the garrison's kinds do) is kept.
export function bakePlatedAs(prefix, PLATE, atlas, meta) {
  if (!Object.keys(PLATE).length) return;
  const r = bakeFamily(prefix, PLATE, atlas);
  for (const [id, clips] of Object.entries(r.meta.kinds)) {
    const anims = PLATE[id].anims(), out = (meta.kinds[id] = {});
    for (const [name, m] of Object.entries(clips)) if (name.startsWith('_')) out[name] = m; else out[name] = { frames: m.frames, dur: m.dur, loop: m.loop, ...(anims[name].meta || {}) };
  }
}
