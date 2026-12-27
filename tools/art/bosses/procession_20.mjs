// The Throne Without a King (src/bosses/throne.js). The chair is _throne.mjs, who is put in it _sitter.mjs; their motions _throne_clips.mjs, what comes loose _throne_kit.mjs;
// the room it waits in is the spire's own (tools/art/castle/thronework.mjs, spire_9n).
//   boss_procession_20       this file's: nobody in it. chair idle walk turn wake | grasp seize | draw near far toFar toNear sheath | hoop hoopIdle catch stoop | leap up drop crush sat
//                            getup | tiltUp tilt stamp over lie right; a move's tell is <move>Wind and <move>Hold. Loose: ring_0..7 tum_<0..2>_<0..3> cr_0..4 (crowns),
//                            run wave_0..1 spill_0..1 hem roll_<0..2>_<0..3> (the carpet) wisp_0..3 gust_0..5 (dust)
//   boss_procession_20_two   (tools/art/packs/procession_20.mjs) somebody in it: pull idle2 walk2 turn2 | bite carpet yank cough kneel | leapWind2 .. getup2 tiltUp2 tilt2 stamp2 over2 | lose lost |
//                            death; and the kings when they are let go of: sh_rise sh_doff sh_bow sh_go sh_flee
// It stands on the floor line, the middle of its seat over the middle of the picture. Anchors, [ahead, down]: `handN` `handF` its hands, `seat` the cushion, `head` where a king's head has
// been, `top`, `tip` the sword's point, `lip` the fore edge of the seat, `ghead` the king's own, `postN` `postF` the top of what is on a post. seizeN is what goes by in front of a man who sits in it. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_throne.mjs';
import { clips, STRIDE } from './_throne_clips.mjs';
import { kit } from './_throne_kit.mjs';
const KEYS = ['handN', 'handF', 'seat', 'head', 'top', 'tip', 'lip', 'ghead', 'postN', 'postF'], url = new URL('./_sitter.mjs', import.meta.url).href;
export async function form(w) {
  const pk = new Pack('procession_20'), L = clips()[w ? 'two' : 'one']; pk.atlas = new Tight(); if (!w) kit(pk);
  await figurePack(pk, 'procession_20', url, L, { ox: OX, oy: OY, keys: KEYS, most: 5, prefix: w ? 'k' : '' }); const K = pk.kinds.procession_20; for (const n of Object.keys(L)) K[n].key = L[n].key;
  K[w ? 'walk2' : 'walk'].stride = STRIDE; return pk;
}
export const bake = async () => (await form(0)).bake();
