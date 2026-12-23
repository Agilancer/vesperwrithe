// The Lantern Provost, lord of the Tanners' Steps (src/bosses/tanners.js, src/phobos.js). The figure is _provost.mjs, his motions
// _provost_clips.mjs, the loose pieces _provost_kit.mjs; the yard he keeps is the room's own (tools/art/phobos/provostyard.mjs).
//   boss_tanners         this file's: the officer: idle walk turn chop reap drag hook beam shut limed reel intro
//   boss_tanners_blue    the same man when the woad has been over him, asked for as he nears half his life: idle walk turn chop reap
//                        hook couch rush drive rattle wring reel doused death
//   boss_tanners_loose   the vat and the man who pushes it, what comes out of it, his hat, lantern and bill as they fall (tools/art/packs/tanners.mjs)
//   With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long bill does not fill the
//           atlas with nothing), and anchors: `eye` `crown` `face` `neck` `tip` `blade` `hook` `butt` `footN` `footF` `hip` `chest` `handN` `handF`
//           and, while he has it, `lamp`. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_provost.mjs';
import { CLIPS, CLIPS2, STEP, RSTEP } from './_provost_clips.mjs';
import { kit } from './_provost_kit.mjs';

const KEYS = ['eye', 'crown', 'face', 'neck', 'tip', 'blade', 'hook', 'butt', 'footN', 'footF', 'hip', 'chest', 'handN', 'handF', 'lamp'], url = new URL('./_provost.mjs', import.meta.url).href;
// w: 0 the officer, 1 the blue man, 2 the loose pieces
export async function form(w) {
  const pk = new Pack('tanners'), L = [CLIPS, CLIPS2][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'tanners', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.tanners; for (const n of Object.keys(L)) K[n].key = L[n].key; K.walk.stride = STEP * L.walk.d.length; if (K.rush) K.rush.stride = RSTEP * L.rush.d.length; return pk;
}
export const bake = async () => (await form(0)).bake();
