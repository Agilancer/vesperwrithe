// The Last Procession (src/bosses/procession.js). The figures are _cortege.mjs (six bearers and the bier) and _king.mjs (who is in it); their motions _cortege_clips.mjs, what
// comes loose _cortege_kit.mjs; the vault they never reach is the room's own (tools/art/castle/ossuary.mjs, ossuary_3v).
//   boss_procession_19       this file's: the men, m0 the tall one, m1 the short one, m2 the old one, m3 those on the far side of it, each hold walk dip stoop rush heave lift stand
//                            run kneel fold, and the first three fall lie up push pin mop; d0 d1 d2 the same three standing by the wall in the dark: stand kneel run fold.
//                            The bier: bier0..6 (its tilt), sway0 sway2, bang, arm, wheel0..2, up0..11 (stood on end, and over), plain bare bareup baredn shut0..4 (candles lit) bwheel0..2.
//                            Loose: censer_0..15 lid_0..7 lid_flat crown_0..3 sceptre_0..3 sceptre_flat pall_0..2 (in the air) pall_hung (over the end of the chest) coal_* wax_*
//   boss_procession_19_two   (tools/art/packs/procession_19.mjs) the king: idle walk turn smiteWind smiteHold smite lowWind lowHold low guard unguard reel bidWind bidHold bid
//                            call layWind layHold lay sleep wake rise death
// Every man stands at the middle of his picture on the floor line. The bier's poles are `POLE` (50) above it (`arm`: 40), so it is drawn lower by the difference; stood on end it
// goes round the butts of its poles, which are at the middle of the picture on the floor. Anchors, [ahead, down]: `hook` where the censer hangs, `wick0`..`3`, `crown`, `top`,
// `palm`, `ramN`; of a man `head` `hand`; of the king `head` `mace` `handN` `handF` `chest` `crown`. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_cortege.mjs';
import { clips, STRIDE } from './_cortege_clips.mjs';
import { kit } from './_cortege_kit.mjs';
const KEYS = ['head', 'hand', 'hook', 'wick0', 'wick1', 'wick2', 'wick3', 'crown', 'top', 'palm', 'ramN', 'mace', 'handN', 'handF', 'chest'], url = new URL('./_king.mjs', import.meta.url).href;
export async function form(w) {
  const pk = new Pack('procession_19'), L = clips()[w ? 'two' : 'one']; pk.atlas = new Tight(); if (!w) kit(pk);
  await figurePack(pk, 'procession_19', url, L, { ox: OX, oy: OY, keys: KEYS, most: 5, prefix: w ? 'k' : '' }); const K = pk.kinds.procession_19; for (const n of Object.keys(L)) K[n].key = L[n].key;
  if (w) K.walk.stride = STRIDE; return pk;
}
export const bake = async () => (await form(0)).bake();
