// The Starless Seer, lord of the Frozen Observatory (src/bosses/observatory.js). The figure is _seer.mjs, his cloak _seer_cloth.mjs, his motions
// _seer_clips.mjs, the loose pieces _seer_kit.mjs; the empty slit in the dome he looks up at is the room's own (tools/art/castle/observatory.mjs).
//   boss_observatory        this file's, the first half of him: idle walk back turn high low twirl cast lift aim fire stow call moons flick close fall open rise
//                           guard asleep intro
//   boss_observatory_red    from half his life, the stars in his lining out and his light gone red: the same moves, and take hang burst roar death
//   boss_observatory_loose  the moons, the stars he hangs up and treads on, the black star, shards, the ball, the telescope he drops
//                           (tools/art/packs/observatory.mjs)
//   With each frame: `more`, the names of the pieces drawn with it, and anchors: `head` the middle of the ball, `neck`, `chest`, `hip`, `handN` `handF`,
//   `footN` `footF` the soles, and of the telescope `lens`, `nose` (its thin end) and `grip`. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_seer.mjs';
import { clips } from './_seer_clips.mjs';
import { kit } from './_seer_kit.mjs';

const KEYS = ['head', 'neck', 'chest', 'hip', 'handN', 'handF', 'footN', 'footF', 'lens', 'nose', 'grip'], url = new URL('./_seer.mjs', import.meta.url).href;
// w: 0 the first half of him, 1 the second, 2 the loose pieces
export async function form(w) {
  const pk = new Pack('observatory'); pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; } const L = clips(w);
  await figurePack(pk, 'observatory', url, L, { ox: OX, oy: OY, keys: KEYS, most: 5 }); const K = pk.kinds.observatory; for (const n of Object.keys(L)) K[n].key = L[n].key; return pk;
}
export const bake = async () => (await form(0)).bake();
