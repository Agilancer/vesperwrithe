// The Cathedral Hound (src/bosses/hound.js). The figure is _hound.mjs, his motions _hound_clips.mjs, what comes off him _hound_kit.mjs; the nave he waits in is the
// room's own (tools/art/castle/chapel.mjs, chapel_15).
//   boss_procession_18       this file's, the chapel whole: idle walk turn bite scrape crouch crouchHold leap land shakeWind shakeHold shake shaken hurt reel curl uncurl howl
//                            tollWind tollHold toll tollEnd shineWind shine shineEnd yelp dash lie chew rise; and the loose pieces: bell_0..7 bell_lie fray_<lean><way> fray_l<lean><way> (longer) fray_s<way> stub_0..1 steeple_0..5 slate_0..3 glass_*
//   boss_procession_18_two   (tools/art/packs/procession_18.mjs) the chapel broken: the first line of those again, and break crashWind crashHold crash pick stickWind stickHold
//                            stick lowWind lowHold low carry trot jam let death
// With each frame: `more`, the names of the pieces drawn with it, and anchors, [ahead, down] from the middle of his feet: `head` `mouth` `bell` (and in the first atlas `crown`, the rope just over it, `ring`, where it is tied, and `throat`, the edge of his collar over that as it is seen, or nothing) `rose` `tower` `roofA` `roofB`, and
// `tip`, the point of the steeple in his jaws. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_hound.mjs';
import { clips, STEP } from './_hound_clips.mjs';
import { kit } from './_hound_kit.mjs';
const KEYS = ['head', 'mouth', 'bell', 'rose', 'tower', 'roofA', 'roofB', 'tip'], ROPE = ['crown', 'ring', 'throat'], url = new URL('./_hound.mjs', import.meta.url).href;
export async function form(w) {
  const pk = new Pack('procession_18'), L = clips()[w ? 'two' : 'one']; pk.atlas = new Tight(); if (!w) kit(pk);
  await figurePack(pk, 'procession_18', url, L, { ox: OX, oy: OY, keys: w ? KEYS : [...KEYS, ...ROPE], most: 5, prefix: w ? 'w' : '' }); const K = pk.kinds.procession_18; for (const n of Object.keys(L)) K[n].key = L[n].key;
  for (const n of ['walk', 'trot']) if (K[n]) K[n].stride = STEP;
  return pk;
}
export const bake = async () => (await form(0)).bake();
