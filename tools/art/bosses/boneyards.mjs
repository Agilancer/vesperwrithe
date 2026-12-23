// The Row Warden, lord of the Bone Yards (src/bosses/boneyards.js, src/phobos.js). The figure is _warden.mjs, his motions
// _warden_clips.mjs, his graves and what is in them _warden_kit.mjs; the yard is the room's own (tools/art/phobos/wardensyard.mjs).
// He has two bodies and an atlas for each, so that the second need not be held before it is wanted:
//   boss_boneyards        this file's: the sexton in his hood, and the loose pieces
//   boss_boneyards_bone   what is under the hood (baked by tools/art/packs/boneyards.mjs), asked for as he nears half his life
//   anims   both: idle walk chop slap fling call sink dig caught climb; the first smash; the second under, burst and death. With
//           each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long spade does not fill the
//           atlas with nothing), and anchors: `eye` `face` `crown` `chest` `hip` `blade` `tip` `lamp` `handN` `handF` `footN` `footF`.
//           `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_warden.mjs';
import { CLIPS, CLIPS2, STEP } from './_warden_clips.mjs';
import { kit } from './_warden_kit.mjs';

const KEYS = ['eye', 'face', 'crown', 'chest', 'hip', 'blade', 'tip', 'lamp', 'handN', 'handF', 'footN', 'footF'], url = new URL('./_warden.mjs', import.meta.url).href;
export async function form(bone) {
  const pk = new Pack('boneyards'), L = bone ? CLIPS2 : CLIPS; pk.atlas = new Tight(); await figurePack(pk, 'boneyards', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 });
  const K = pk.kinds.boneyards; for (const n of Object.keys(L)) K[n].key = L[n].key; K.walk.stride = STEP * 12; if (!bone) kit(pk); return pk;
}
export const bake = async () => (await form(false)).bake();
