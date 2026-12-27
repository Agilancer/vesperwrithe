// The Siege Bride (src/bosses/bride.js). Her figure is _bride.mjs; her motions _bride_clips.mjs, what comes loose _bride_kit.mjs; the hall she waits in is the ramparts' own
// (tools/art/castle/bridework.mjs, ramparts_7v).
//   boss_procession_37       this file's: she is dressed. sob wake idle walk turn | smash | toss hope back gasp glee sorry | harp go run crash haul free | volleyWind low high lowShot highShot volleyUp |
//                            sink sunk popWind pop bop jam unjam | alight; a move's tell is <move>Wind and <move>Hold. Loose: bq_0..7 bqDown_0..1, spear spearIn, bolt, keg_0..3, stone_0..3,
//                            groom groomFly_0..1, scrap_<0..5>_<0..1>, hoop_0..3 hoopDown, petal_0..5, boom_0..6, puff_0..3
//   boss_procession_37_two   (tools/art/packs/procession_37.mjs) what was under it: bang; the first five rows of the above again, with a 2 to their names; slingWind whirl sling slingUp |
//                            beckon sway one two three (<n>Wind) honour dizzy | death
// She stands on the floor line, her waist over the middle of the picture. Anchors, [ahead, down]: `handN` `handF` her hands, `bq` the bouquet, `bqTip` the foremost of it, `head`, `chest`, `waist`,
// `hpTip` the point of a harpoon she holds, `slEnd` the stone in the stocking, `slit1` `slit2` the loops of her two storeys. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_bride.mjs';
import { clips, STRIDE, RUN } from './_bride_clips.mjs';
import { kit } from './_bride_kit.mjs';
const KEYS = ['handN', 'handF', 'bq', 'bqTip', 'head', 'chest', 'waist', 'hpTip', 'slEnd', 'slit1', 'slit2'], url = new URL('./_bride.mjs', import.meta.url).href;
export async function form(w) {
  const pk = new Pack('procession_37'), C = clips(), L = w ? Object.fromEntries(Object.entries(C.two).map(([n, c]) => [C.one[n] ? n + '2' : n, c])) : C.one; pk.atlas = new Tight(); if (!w) kit(pk);
  await figurePack(pk, 'procession_37', url, L, { ox: OX, oy: OY, keys: KEYS, most: 5, prefix: w ? 'k' : '' }); const K = pk.kinds.procession_37; for (const n of Object.keys(L)) K[n].key = L[n].key;
  K[w ? 'walk2' : 'walk'].stride = STRIDE; void RUN; return pk;
}
export const bake = async () => (await form(0)).bake();
