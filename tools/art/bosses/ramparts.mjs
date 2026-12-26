// The Rampart Wyvern, lord of the Outer Ramparts (src/bosses/ramparts.js). The figure is _wyvern.mjs, its saddle-cloth _wyvern_rag.mjs, its motions _wyvern_clips.mjs, what burns _wyvern_kit.mjs.
//   boss_ramparts        this file's, what it does on the stones: stand walk step turn strike rake tail land leap roar sleep wake crash down rise hurt gale die dead
//   boss_ramparts_air    what it does in the air: hover fly climb wheel about cry dive talons inhale breath hang pour choke fall reel
//   boss_ramparts_loose  its talons along the paving and fast in it: skim stuck; over the wall, in two halves (F the head, the neck, the breast and the arms above the crowns, and the hooks on them; B the rest, which the
//                        wall is drawn before): loomB loomF, slipB slipF as one hand is struck off it, slip2B slip2F as the other is. And fire on the stones and the hoardings, its shadow, its light behind the wall, hot stones, smoke (both: tools/art/packs/ramparts.mjs)
//   With each frame: `more`, the names of the pieces drawn with it, and anchors: `head` `mouth` `eye` `breast` `back` `hip` `seat` `throat` `tail` `barb` `wristN` `wristF` `footN` `footF`.
//   `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_wyvern.mjs';
import { clips } from './_wyvern_clips.mjs';
import { kit } from './_wyvern_kit.mjs';

const KEYS = ['head', 'mouth', 'eye', 'breast', 'back', 'hip', 'throat', 'barb', 'wristN', 'wristF', 'footN', 'footF'], url = new URL('./_wyvern.mjs', import.meta.url).href;
// w: 0 on the stones, 1 in the air, 2 the third sheet, with the loose pieces
export async function form(w) {
  const pk = new Pack('ramparts'); pk.atlas = new Tight(); if (w === 2) kit(pk); const L = clips(w);
  await figurePack(pk, 'ramparts', url, L, { ox: OX, oy: OY, keys: KEYS, most: 8 }); const K = pk.kinds.ramparts; for (const n of Object.keys(L)) K[n].key = L[n].key; return pk;
}
export const bake = async () => (await form(0)).bake();
