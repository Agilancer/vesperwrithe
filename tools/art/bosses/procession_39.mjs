// The Unburied Giant (src/bosses/giant.js). His hand is _giant.mjs, and what it does _giant_clips.mjs; his face is _giant_face.mjs; the wall, and what comes loose, _giant_kit.mjs; the hall he is under
// is the approach's own (tools/art/phobos/giantwork.mjs, in approach.mjs, approach_6).
//   boss_procession_39       his hand. listen wake idle walk turn sink rise | kickWind kickHold kick hop bootOn | gooseUp goose snapWind snapHold snap peckWind peckHold peck chew gooseDown | palmUp patHold
//                            pat patUp lie lieOff | loWind loHold loGo hiWind hiHold hiGo | fistIn fist thumpWind thumpHold thump sprung sting stingOff | gripUp grip count rock scissors paper rockRun
//                            scisRun lose handOff | offer held lift aloft close lower cupOff scoopWind scoop | cover hid flung | death
//   boss_procession_39_two   (tools/art/packs/procession_39.mjs) his looks, `f_<look>` (FACES in _giant_face.mjs), and his eyes alone, eyes_<up 0|1><side 0..4> eyes_half eyes_shut; the one eye peep_*; his
//                            beard under the arch hang_0..2; `bulk` his back; `breach` and `heap` the wall down; `chunks` its stones, with where each was (`home`); crack_0..2; boot_0..7 bootStand mar_0..3 gust_0..4
// He stands on the floor line, the middle of his palm over the middle of the picture; his face and the wall have the middle of the hall there. Anchors, [ahead, down]: `wrist` `palm` `back`, and the ends of
// his fingers, `tipI` `tipM` `tipR` `tipL` `tipT`; `kn` the knuckle he raps with. `under`: his arm, laid behind the hand; `neck`: 1 for a picture where that arm is lit down to the floor; `tuck`: 1 for a picture that is back in the dark. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY, KEYS } from './_giant.mjs';
import * as FC from './_giant_face.mjs';
import { clips, STRIDE } from './_giant_clips.mjs';
import { kit } from './_giant_kit.mjs';
const url = (f) => new URL(f, import.meta.url).href, ID = 'procession_39';
export async function form(w) {
  const pk = new Pack(ID); pk.atlas = new Tight();
  if (w) { const L = {}; for (const [n, p] of Object.entries(FC.FACES)) { const [c, i] = n.split('_'), k = 'f_' + (/^\d$/.test(i || '') || !i ? c : n), q = L[k] || (L[k] = { p: [], d: [], loop: false }); q.p.push(p); q.d.push(c === 'calm' ? 22 : 10); } L.f_calm.loop = true; await figurePack(pk, ID, url('./_giant_face.mjs'), L, { ox: FC.OX, oy: FC.OY, keys: FC.KEYS, most: 5, prefix: '' }); await kit(pk, ID); return pk; }
  const C = clips(), L = { ...C.one, ...C.two }; await figurePack(pk, ID, url('./_giant.mjs'), L, { ox: OX, oy: OY, keys: KEYS, most: 5, prefix: '', under: 'arm' }); const K = pk.kinds[ID]; for (const n of Object.keys(L)) { K[n].key = L[n].key; if (L[n].p.some((p) => p.neck)) K[n].neck = L[n].p.map((p) => (p.neck ? 1 : 0)); if (L[n].p.some((p) => p.tuck)) K[n].tuck = L[n].p.map((p) => (p.tuck ? 1 : 0)); } K.walk.stride = STRIDE; return pk;
}
export const bake = async () => (await form(0)).bake();
