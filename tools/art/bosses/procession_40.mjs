// Maestro Malrec (src/bosses/malrec.js). The king he works is _puppet.mjs, he himself _malrec.mjs; their motions _malrec_clips.mjs, what comes loose _malrec_kit.mjs; the theatre is
// tools/art/castle/theatre.mjs, the east end of mirrors_5o.
//   boss_procession_40       this file's: the king. listen wake idle walk turn | highWind highHold high | lowWind lowHold low | tangle untangle | hoist hung fly splat | fall flop heap haul | sail | part | ghost bare | cut.
//                            Loose: hands_0..4 hands_go, pl_0..1 bulge_0..4 feet_0..2 poke_0..1, wave_0..2 swan, head_0..7 hang_0..2, moon moonA moonB bag_0..2, eye, light lightMask
//   boss_procession_40_two   (tools/art/packs/procession_40.mjs) the Maestro: drop land take | idle walk turn | yoWind yoHold yo yoOut yoBack | dogWind dogHold dog dogOut | round wrap wound unwind |
//                            harpUp play retune hark | barWind barHold bar bowBack bowed unbow wag | moon moonThrow tumble flat getup | tie work workHi workLo yank dragged | death;
//                            and the king without his head, `d_` before the names of what he can still do
// Both stand on the floor line. Anchors, [ahead, down]: the king's `crown` `temple` `head` `peg` (his neck), `hN` `hF` his hands, `knN` `knF` `ftN` `ftF`, `back` `chest`, `tip` of his sword; the Maestro's
// `hN` `hF` his palms, `fN` `fF` the ends of his first fingers, `head` `crown` `chest` `waist`, `bar` `barA` `barB`. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import * as P from './_puppet.mjs';
import * as M from './_malrec.mjs';
import { king, doll, man, STRIDE, STRIDE2 } from './_malrec_clips.mjs';
import { kit } from './_malrec_kit.mjs';
const url = (f) => new URL(f, import.meta.url).href;
export async function form(w) {
  const pk = new Pack('procession_40'); pk.atlas = new Tight(); const set = async (f, m, L, prefix) => { await figurePack(pk, 'procession_40', url(f), L, { ox: m.OX, oy: m.OY, keys: m.KEYS, most: 4, prefix }); for (const n of Object.keys(L)) pk.kinds.procession_40[n].key = L[n].key; };
  if (!w) { kit(pk); await set('./_puppet.mjs', P, king(), ''); pk.kinds.procession_40.walk.stride = STRIDE; } else { await set('./_malrec.mjs', M, man(), 'm'); await set('./_puppet.mjs', P, doll(), ''); pk.kinds.procession_40.walk.stride = STRIDE2; } return pk;
}
export const bake = async () => (await form(0)).bake();
