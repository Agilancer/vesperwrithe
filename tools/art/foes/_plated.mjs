// Kinds painted on the garrison's plate rig (tools/art/foes/_plate.mjs; one file each, `PLATE.<id> = kind()`) in a family
// the Phobos rig bakes (tools/art/foes/_phobos.mjs: the lords, the city's dead, the soldiery, the cutpurses, the magi).
// They bake into that family's atlas through the garrison's bakeFamily, and their clips are put in the family's form:
// events are objects ({ tell: 1 }, { shake: 1 }...), a missile's point is `rel` (the frame option `rel: [x, y]`), the
// walk's pace is `speed` (root motion `adv` may be used to plant the feet, but is not kept), and there is no `pt`.
import { bakeFamily } from './_garrison.mjs';

// the family's own defs, without the kinds now painted on the plate rig
export const unplated = (DEFS, PLATE) => Object.fromEntries(Object.entries(DEFS).filter(([id]) => !PLATE[id]));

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
