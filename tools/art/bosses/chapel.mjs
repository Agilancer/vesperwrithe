// The Hollow Abbess (src/bosses/chapel.js). The figure is _abbess.mjs, what hangs on her is worked out by _abbess_cloth.mjs, her motions are
// _abbess_clips.mjs, the loose pieces _abbess_kit.mjs; the apse she keeps is the room's own (tools/art/castle/chapel.mjs).
//   boss_chapel         this file's: the porcelain face: pray wake hover drift turn flinch sweepUp sweepHold sweep wringUp wringHold wring fanUp fan rise
//                       hang plunge land stuck pull guard guardBreak call conduct callEnd burn smother crack
//   boss_chapel_hollow  the bell in the hood: all of those from hover to smother with a 2 to their names, tollUp tollHold toll reel bellDown bellBack
//                       bellGo bellRet bellIn, and her end: death
//   boss_chapel_loose   the sisters, the votives, the fire on her, the face in pieces, the bell, the toll, the crozier with nobody at it
//   (the last two by tools/art/packs/chapel.mjs). With each frame: `more`, the names of the pieces drawn with it, and anchors, [ahead, down] from the
//   middle of her hem: `head` `hood` `crown` `face` `eye` `waist` `chest` `hand` `handF` `hem`, with the bell in the hood `bell`, and while she holds it
//   `crook` `top` `lip` `foot` of the crozier. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_abbess.mjs';
import { CLIPS, CLIPS2 } from './_abbess_clips.mjs';
import { kit } from './_abbess_kit.mjs';

const KEYS = ['head', 'hood', 'crown', 'face', 'eye', 'waist', 'chest', 'hand', 'handF', 'hem', 'bell', 'crook', 'top', 'lip', 'foot'], url = new URL('./_abbess.mjs', import.meta.url).href;
// w: 0 with her face, 1 without it, 2 the loose pieces
export async function form(w) {
  const pk = new Pack('chapel'), L = [CLIPS, CLIPS2][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'chapel', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.chapel; for (const n of Object.keys(L)) K[n].key = L[n].key;
  return pk;
}
export const bake = async () => (await form(0)).bake();
