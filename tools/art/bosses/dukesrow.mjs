// Duke Ormolu, lord of Dukes' Row (src/bosses/dukesrow.js, src/phobos.js). The figure is _ormolu.mjs, his motions _ormolu_clips.mjs, the
// loose pieces _ormolu_kit.mjs; the garden he keeps is the room's own (tools/art/phobos/ormolugarden.mjs).
//   boss_dukesrow         this file's: his grace, wigged, the shears whole: idle walk storm turn mow top toph whistle purse chop snuff
//                         sneeze fit spent up bump reel
//   boss_dukesrow_bald    what is under the wig, asked for as he nears half his life: a blade in each fist: idle walk turn lunge reap hurl
//                         wait stomp pick clash bump reel
//   boss_dukesrow_fall    how he is found, his snuff without the wig, how he loses it, and how he goes: intro snuff sneeze fit spent up rage death
//   boss_dukesrow_loose   his hounds, the wig when one of them has it, a blade by itself, his chair and cup, his money, the cloud he
//                         sneezes (tools/art/packs/dukesrow.mjs)
//   With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that long blades do not fill the atlas with
//           nothing), and anchors: `crown` `face` `mouth` `neck` `head` `hip` `chest` `belly` `handN` `handF` `footN` `footF` and, while he
//           has them, `tipP` `tipQ` `hinge` `top` of the shears, `tipN` `tipF` `boltN` `boltF` of the two blades. `key`: the pictures the
//           fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_ormolu.mjs';
import { CLIPS, CLIPS2, CLIPS3 } from './_ormolu_clips.mjs';
import { kit } from './_ormolu_kit.mjs';

const KEYS = ['crown', 'face', 'mouth', 'neck', 'head', 'hip', 'chest', 'belly', 'handN', 'handF', 'footN', 'footF', 'tipP', 'tipQ', 'hinge', 'top', 'tipN', 'tipF', 'boltN', 'boltF'], url = new URL('./_ormolu.mjs', import.meta.url).href;
// w: 0 his grace, 1 without his wig, 2 the loose pieces, 3 the wig's going and his own
export async function form(w) {
  const pk = new Pack('dukesrow'), L = [CLIPS, CLIPS2, null, CLIPS3][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'dukesrow', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.dukesrow; for (const n of Object.keys(L)) K[n].key = L[n].key; return pk;
}
export const bake = async () => (await form(0)).bake();
