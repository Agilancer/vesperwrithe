// The Slough Hermit, lord of the Drowned Wharf (src/bosses/wharf.js, src/phobos.js). The figure is _hermit.mjs, its motions
// _hermit_clips.mjs, the loose pieces _hermit_kit.mjs; the slip it lives in is the room's own (tools/art/phobos/hermitslip.mjs).
// It has two houses and an atlas for each, so that the second need not be held before it is wanted:
//   boss_wharf         this file's: the crab in the barge: idle walk thrust slam grab shut knock open
//   boss_wharf_loose   turning in it and going round with it (turn swing), half out of it and right out of it: peep daze break run turnbare back; and all the loose pieces (tools/art/packs/wharf.mjs)
//   boss_wharf_bell    the crab in the tide bell (the same), asked for as it nears half its life: idle walk turn thrust slam grab don toll
//                      shut knock claws lift daze death
//   With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long claw does not
//           fill the atlas with nothing), and anchors: `eN` `eF` `face` `body` `tipN` `palmN` `biteN` `tipF` `palmF` `biteF`, and `lamp`
//           `stern` `mast` in the barge, `crown` `lip` `belly` in the bell. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_hermit.mjs';
import { CLIPS, CLIPS2, CLIPS3, STEP } from './_hermit_clips.mjs';
import { kit } from './_hermit_kit.mjs';

const BOTH = ['eN', 'eF', 'face', 'body', 'tipN', 'palmN', 'biteN', 'tipF', 'palmF', 'biteF'], url = new URL('./_hermit.mjs', import.meta.url).href;
// w: 0 the barge, 1 the bell, 2 the loose pieces
export async function form(w) {
  const pk = new Pack('wharf'), bell = w === 1, L = [CLIPS, CLIPS2, CLIPS3][w]; pk.atlas = new Tight(); await figurePack(pk, 'wharf', url, L, { ox: OX, oy: OY, keys: [...BOTH, ...(bell ? ['crown', 'lip', 'belly'] : ['lamp', 'stern', 'mast'])], most: 6 });
  const K = pk.kinds.wharf; for (const n of Object.keys(L)) K[n].key = L[n].key; if (K.walk) K.walk.stride = STEP * 8; if (w === 2) kit(pk); return pk;
}
export const bake = async () => (await form(0)).bake();
