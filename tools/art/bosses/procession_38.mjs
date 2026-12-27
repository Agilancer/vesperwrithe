// The Bell Diver (src/bosses/diver.js). His figure is _diver.mjs; his motions _diver_clips.mjs, what comes loose _diver_kit.mjs; the landing he works at is the aqueduct's own
// (tools/art/castle/aqueduct.mjs, aqueduct_2w).
//   boss_procession_38       this file's: the man. listen wake idle walk turn | anchor tug free | bell knock toll | ram jerk sat getup | ring | puffUp float flop whizz splat flat rise; a move's tell is
//                            <move>Wind and <move>Hold. Loose: crab_0..3 crabPeep_0..1 crabOver_0..1, cup cup_l cup_r cupFly_0..3 cupDown tip_0..2, up_0..6, bub_0..3 glass_0..3 chime_0..3, ink_0..6
//   boss_procession_38_two   (tools/art/packs/procession_38.mjs) who has been looking out of him: out; idle2 walk2 turn2 ring2; low high | clap rung hatOn | drainWind drain stuck drainOut | ink heap bare
//                            crawl boo dress | death
// He stands on the floor line, his hips over the middle of the picture. Anchors, [ahead, down]: `handN` `handF` his hands, `crown` where his rope is made fast, `hose` where his air goes in, `glass`,
// `chest`, `head`, `anRing` `anFoot` `anA` `anB` the anchor's ring, crown and flukes, `bell` the lip of the bell he carries, `bellC` of the other, `tip0`..`tip3` the ends of its arms. `key`: the
// pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY, KEYS } from './_diver.mjs';
import { clips, STRIDE } from './_diver_clips.mjs';
import { kit } from './_diver_kit.mjs';
const url = new URL('./_diver.mjs', import.meta.url).href;
export async function form(w) {
  const pk = new Pack('procession_38'), C = clips(), L = w ? Object.fromEntries(Object.entries(C.two).map(([n, c]) => [C.one[n] ? n + '2' : n, c])) : C.one; pk.atlas = new Tight(); if (!w) kit(pk);
  await figurePack(pk, 'procession_38', url, L, { ox: OX, oy: OY, keys: KEYS, most: 5, prefix: w ? 'k' : '' }); const K = pk.kinds.procession_38; for (const n of Object.keys(L)) K[n].key = L[n].key;
  K[w ? 'walk2' : 'walk'].stride = STRIDE; return pk;
}
export const bake = async () => (await form(0)).bake();
