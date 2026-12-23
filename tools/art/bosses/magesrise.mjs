// The Wardwright, lord of the Mages' Rise (src/bosses/magesrise.js, src/phobos.js). The figure is _wright.mjs, his motions
// _wright_clips.mjs, the loose pieces _wright_kit.mjs; the floor he draws on is the room's own (tools/art/phobos/wrightsfloor.mjs).
//   boss_magesrise         this file's: the Magister, masked: idle glide turn snip setup stride stick round rule cell ward burst broken
//                          spent up reel intro
//   boss_magesrise_eye     the old man under it, asked for as he nears half his life: the same, and eye crack death
//   boss_magesrise_loose   the ward-stones, the fire of what he draws, his hood, face, chain and compasses as they fall
//                          (tools/art/packs/magesrise.mjs)
//   With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that long compasses do not fill the atlas with
//           nothing), and anchors: `eye` `crown` `face` `neck` `head` `hip` `chest` `handN` `handF` `hem` and, while he has them, `tipP`
//           `tipQ` `hinge` `gem` `top` of the compasses. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_wright.mjs';
import { CLIPS, CLIPS2 } from './_wright_clips.mjs';
import { kit } from './_wright_kit.mjs';

const KEYS = ['eye', 'crown', 'face', 'neck', 'head', 'hip', 'chest', 'handN', 'handF', 'hem', 'tipP', 'tipQ', 'hinge', 'gem', 'top'], url = new URL('./_wright.mjs', import.meta.url).href;
// w: 0 the Magister, 1 the old man, 2 the loose pieces
export async function form(w) {
  const pk = new Pack('magesrise'), L = [CLIPS, CLIPS2][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'magesrise', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.magesrise; for (const n of Object.keys(L)) K[n].key = L[n].key; return pk;
}
export const bake = async () => (await form(0)).bake();
