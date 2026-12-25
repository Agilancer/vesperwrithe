// The Forge Tyrant, lord of the Foundry (src/bosses/foundry.js). The figure is _tyrant.mjs, his motions _tyrant_clips.mjs, the loose
// pieces _tyrant_kit.mjs; the great furnace whose face he wears is the room's own (tools/art/castle/foundry.mjs).
//   boss_foundry         this file's, the first half of him: idle walk turn blow reach stuck tear sweep breath forge guard reel asleep intro
//   boss_foundry_hot     from half his life: the same moves with the fangs out of his fire and his iron white, and three roar death
//   boss_foundry_loose   his breath, the iron he works, the blades, the molten iron, the sledge he drops, fangs, sparks
//                        (tools/art/packs/foundry.mjs)
//   With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long sledge does not fill the atlas with
//   nothing), and anchors: `gr` the heart of his fire, `sill` the lip under it, `head` `eye` `mouth` `crown` `chest` `hip` `lung`, `handN`
//   `handF`, and of the sledge `top` (the middle of its head), `face`, `butt`. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_tyrant.mjs';
import { CLIPS, CLIPS2 } from './_tyrant_clips.mjs';
import { kit } from './_tyrant_kit.mjs';

const KEYS = ['gr', 'sill', 'head', 'eye', 'mouth', 'crown', 'chest', 'hip', 'lung', 'handN', 'handF', 'top', 'face', 'butt'], url = new URL('./_tyrant.mjs', import.meta.url).href;
// w: 0 the first half of him, 1 the second, 2 the loose pieces
export async function form(w) {
  const pk = new Pack('foundry'), L = [CLIPS, CLIPS2][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'foundry', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.foundry; for (const n of Object.keys(L)) K[n].key = L[n].key; return pk;
}
export const bake = async () => (await form(0)).bake();
