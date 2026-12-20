// The City State of Phobos: a tileset for each district (tiles_<district>, lazy), and the city's gates, keys and levers
// (phobos, loaded with the game: a gate is drawn the moment its room is). See tools/art/phobos/.
import { Atlas, Img } from '../px.mjs';
import { checkCloth } from '../cloth.mjs';
import { bakeDistrict } from '../phobos/tiles.mjs';
import { LOOK } from '../phobos/looks.mjs';
import { bakeCity } from '../phobos/gates.mjs';

export function bakePack({ filter = '' } = {}) {
  const out = [];
  for (const id of Object.keys(LOOK)) {
    if (filter && !('tiles_' + id).includes(filter) && !'phobos'.includes(filter)) continue;
    const t = bakeDistrict(id), a = new Atlas(1024);
    for (const it of t.items) if (it.grid) a.items.push({ name: it.name, img: it.img, ox: it.ox, oy: it.oy, meta: {} }); else a.add(it.name, it.img, it.meta);   // grid frames keep their size
    out.push({ name: 'tiles_' + id, atlas: checkCloth(a), meta: t.meta });   // (its flags' cloth and the pictures without it agree)
  }
  const g = bakeCity(); out.push({ name: 'phobos', atlas: g.atlas, meta: g.meta, lazy: false });
  return out;
}
