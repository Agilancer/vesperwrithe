// The Larder Butcher (src/bosses/undercroft.js). The figure is _butcher.mjs, his motions _butcher_clips.mjs, the loose pieces _butcher_kit.mjs; the
// larder he keeps is the room's own (tools/art/castle/undercroft.mjs).
//   boss_undercroft        this file's: the cleaver and the hook: hone wake idle walk turn chopUp chopHold chop chopStuck chopBack hookSwing hookThrow
//                          hookWait hookHaul hookBack gaffSwing gaffThrow gaffWait gaffYank gaffHold caskLift caskBowl caskLob bargeUp barge winded
//                          brained dazed getUp guard guardBreak lunchUp lunch choke
//   boss_undercroft_two    a cleaver in either fist, and his end: berserk idle2 walk2 turn2 chopUp2 chopHold2 flurry2 chopStuck2 chopBack2 bargeUp2 barge2
//                          winded2 throwUp2 throw2 haulUp2 haul2 haulBack2 brained2 dazed2 getUp2 guard2 guardBreak2 death
//   boss_undercroft_loose  all that is not him: what hangs on the rail and what comes off it, hook, casks, cleavers, the heap, his cap
//   (the last two by tools/art/packs/undercroft.mjs). With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long
//   reach does not fill the atlas with nothing), and anchors, [ahead, down] from his feet: `head` `eye` `mouth` `crown` `neck` `hip` `chest` `hand`
//   `handF` `footN` `footF` and, while he has them, `tip` `tipF` `mid` `midF` of a cleaver, `hookF` of the hook, `cask`, `hamF`. `key`: the pictures
//   the fight counts from, by name; `adv`: how far he strides at one.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_butcher.mjs';
import { CLIPS, CLIPS2 } from './_butcher_clips.mjs';
import { kit } from './_butcher_kit.mjs';

const KEYS = ['head', 'eye', 'mouth', 'crown', 'neck', 'hip', 'chest', 'hand', 'handF', 'footN', 'footF', 'tip', 'tipF', 'mid', 'midF', 'hookF', 'cask', 'hamF'], url = new URL('./_butcher.mjs', import.meta.url).href;
// w: 0 with the hook, 1 with the two cleavers, 2 the loose pieces
export async function form(w) {
  const pk = new Pack('undercroft'), L = [CLIPS, CLIPS2][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'undercroft', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.undercroft; for (const n of Object.keys(L)) { K[n].key = L[n].key; if (L[n].adv) K[n].adv = L[n].adv; }
  for (const n of ['walk', 'walk2']) if (K[n]) K[n].stride = 56;   // seven pixels a picture, eight pictures: said here, for strideOf (src/assets.js) reads soles off a picture's FIRST piece alone, and his boots may be in another
  return pk;
}
export const bake = async () => (await form(0)).bake();
