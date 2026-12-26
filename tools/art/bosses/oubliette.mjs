// The Gaoler, lord of the Oubliette (src/bosses/oubliette.js). The figure is _gaoler.mjs, his motions _gaoler_clips.mjs, the loose pieces _gaoler_kit.mjs.
//   boss_oubliette         this file's, the first half of him: idle walk turn heft whirl slam hook reel_in cages grab fling lock letgo guard reel jam snag flat rise smash asleep intro
//   boss_oubliette_hot     from half his life: the same moves with the iron about his fire red and his eyes white with it, and furnace death
//   boss_oubliette_loose   the lantern, the chain, the hook, the cages, the oil, the coals, the keys, the rat (tools/art/packs/oubliette.mjs)
//   With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long arm does not fill the atlas with nothing), and anchors:
//   `gr` the heart of his fire, `head` `eye` `mouth` `crown` `chest` `hip` `hump`, `handN` `handF`, `tip` (the hook), `lamp` (the candle on his back), `top` (of that cage).
//   `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_gaoler.mjs';
import { CLIPS, CLIPS2 } from './_gaoler_clips.mjs';
import { kit } from './_gaoler_kit.mjs';

const KEYS = ['gr', 'head', 'eye', 'mouth', 'crown', 'chest', 'hip', 'hump', 'handN', 'handF', 'tip', 'lamp', 'top'], url = new URL('./_gaoler.mjs', import.meta.url).href;
// w: 0 the first half of him, 1 the second, 2 the loose pieces
export async function form(w) {
  const pk = new Pack('oubliette'), L = [CLIPS, CLIPS2][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'oubliette', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.oubliette; for (const n of Object.keys(L)) K[n].key = L[n].key; return pk;
}
export const bake = async () => (await form(0)).bake();
