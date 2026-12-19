// The town's set pieces that the game moves parts of (tools/art/bellmourn.mjs forgeSet, bellSet), baked as a small kit
// library of their own: assets/bellmourn_set/set/<key>.png and assets/bellmourn_set/manifest.json, in the manifest form of
// the area libraries (src/areakit.js: a room names one as 'bellmourn_set:set/<key>').  node tools/art/bellmourn_set.mjs
// (tools/bake.mjs runs it too).
import fs from 'node:fs';
import { forgeSet, bellSet, hatchSet } from './bellmourn.mjs';

export function bakeTownSet(out = 'assets') {
  const dir = `${out}/bellmourn_set`, set = {};
  const put = (k, img, m) => { img.save(`${dir}/set/${k}.png`); set[k] = { w: img.w, h: img.h, at: 'floor', layer: 'back', ...m }; };
  const f = forgeSet(); put('forge_shed', f.img, { title: "Homunculus's workshop: forge, bellows' trestle, anvil, trough, rack (src/town.js SMITHY)", anchor: [0, f.img.h], flames: f.flames, smoke: f.smoke, x0: f.x0 });
  const b = bellSet(); put('bell_frame', b.frame, { title: 'The great bell\'s oak frame, headstock and wheel', anchor: [b.frame.w >> 1, b.frame.h] }); put('great_bell', b.bell, { title: 'The great bell of Bellmourn (swung by src/bells.js)', anchor: [b.bell.w >> 1, b.bell.h] });
  const h = hatchSet(); put('floor_crack', h.floor_crack, { title: 'A crack across the porch flags', at: 'top', layer: 'mid', anchor: [32, 0] }); put('coal_hatch', h.coal_hatch, { title: 'The coal hatch, flush with the setts', at: 'top', layer: 'mid', anchor: [48, 0] }); put('hatch_under', h.hatch_under, { title: 'The coal hatch seen from the cellar under it', at: 'top', layer: 'mid', anchor: [48, 0] });
  fs.writeFileSync(`${dir}/manifest.json`, JSON.stringify({ note: 'Bellmourn\'s moving set pieces (tools/art/bellmourn_set.mjs).', groups: { set } }, null, 1));
  return set;
}
if (import.meta.url === `file://${process.argv[1]}`) { const s = bakeTownSet(); for (const [k, m] of Object.entries(s)) console.log('bellmourn_set', k, m.w, 'x', m.h); }
