// The Chimera (src/bosses/menagerie.js). The figure is _chimera.mjs, its motions _chimera_clips.mjs, its fire and smoke _chimera_kit.mjs; the pit it is kept in
// is the room's own (tools/art/castle/menagerie.mjs).
//   boss_menagerie       this file's, what it does from the first: idle walk turn crouch crouchHold leap land rake breathWind breathHold breath sweep tailWind
//                        tailHold tailLo tailHi hurt; and the loose pieces: fire_0..15 (and each with a b after it: the other flicker) gout_0..5 patch_0..3
//                        throat_0..3 mf_0..3 mg_0..3 mr_0..3 smoke_0..3
//   boss_menagerie_two   (tools/art/packs/menagerie.mjs) overWind overHold over tangle untangle choke choked rise roar flare paw run skid slam dazed death
// With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long tail does not fill the atlas with nothing), and anchors,
// [ahead, down] from the middle of its feet: `mouth` and `eye` the lion's, `gm` the goat's mouth and `gd` which way that points (in hundredths), `gn` where the
// goat's neck leaves its back, `sh` the viper's mouth, `st` its root and `sa` `sb` two places between them, `pawN` `pawF`, `ma` `mb` `mc` `md` four places along the top of the mane.
// `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight, paintAll } from './_figure.mjs';
import { OX, OY } from './_chimera.mjs';
import { clips, STEP, RUNS, Z6 } from './_chimera_clips.mjs';
import { kit } from './_chimera_kit.mjs';

const KEYS = ['mouth', 'eye', 'gm', 'gd', 'gn', 'sh', 'st', 'sa', 'sb', 'pawN', 'pawF', 'ma', 'mb', 'mc', 'md'], url = new URL('./_chimera.mjs', import.meta.url).href;
const TWO = ['overWind', 'overHold', 'over', 'tangle', 'untangle', 'choke', 'choked', 'rise', 'roar', 'flare', 'paw', 'run', 'skid', 'slam', 'dazed', 'death'];
// w: 0 what it does from the first, with the loose pieces; 1 the rest
export async function form(w) {
  const pk = new Pack('menagerie'), L = Object.fromEntries(Object.entries(clips()).filter(([n]) => TWO.includes(n) === !!w)); pk.atlas = new Tight(); if (!w) kit(pk);
  await figurePack(pk, 'menagerie', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.menagerie; for (const n of Object.keys(L)) K[n].key = L[n].key;
  for (const [n, s] of [['walk', STEP], ['run', RUNS]]) if (K[n]) K[n].stride = s;   // said here, for strideOf (src/assets.js) reads soles off a picture's FIRST piece alone
  return pk;
}
export const bake = async () => (await form(0)).bake();
// as the hunters find one, in a room before this one's (tools/art/packs/castlefolk.mjs): down, all three heads of it
export async function slain() { const [r] = await paintAll(url, [Z6]); return { img: r.layers.body, ox: OX, oy: OY }; }
