// Vargan the Crownless (src/bosses/alpha.js). The figure is _vargan.mjs, his mantle and his chain _vargan_cloth.mjs, his motions _vargan_clips.mjs, the man he
// is when it is over _vargan_man.mjs, the loose pieces _vargan_kit.mjs; the den he keeps is the room's own (tools/art/castle/menagerie.mjs).
//   boss_alpha        this file's, the crown on him and the mantle whole: idle walk turn run rend crush maul uppercut rush howl yelp hackles hurt mount
//                     climb perch leap impact jumped wrestle throw fall flat downed getup spring
//   boss_alpha_two    the same with the crown off and the mantle in rags (every name with a 2 after it), and frenzy, cling2
//   boss_alpha_end    crownless (he takes it off), stoop and squeeze (it lies on the floor, and he cannot leave it there), death; and the loose pieces:
//                     crown_down crown_rock crown_spin_0..7 crown_roll_0..5 tuft_0..7 cape_0..10 gouge seal_0..2
//   (the last two by tools/art/packs/alpha.mjs). With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long tail
//   does not fill the atlas with nothing), and anchors, [ahead, down] from his feet: `head` `eye` `mouth` `jaw` `crown` `neck` `nape` `hip` `chest` `hand`
//   `handF` `claw` `clawF` `footN` `footF` `tail`. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_vargan.mjs';
import { clips, STEP, RUNS } from './_vargan_clips.mjs';
import { kit } from './_vargan_kit.mjs';

const KEYS = ['head', 'eye', 'mouth', 'jaw', 'crown', 'neck', 'nape', 'hip', 'chest', 'hand', 'handF', 'claw', 'clawF', 'footN', 'footF', 'tail'], url = new URL('./_vargan.mjs', import.meta.url).href, END = ['crownless', 'stoop', 'squeeze', 'death'];
// w: 0 with the crown, 1 without it, 2 the turns of the tale and the loose pieces
export async function form(w) {
  const pk = new Pack('alpha'), A = clips(w ? 1 : 0), L = Object.fromEntries(Object.entries(A).filter(([n]) => !w || END.includes(n) === (w === 2))); pk.atlas = new Tight(); if (w === 2) kit(pk, A.crownless.p[A.crownless.key.off - 1].cl);
  await figurePack(pk, 'alpha', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.alpha; for (const n of Object.keys(L)) K[n].key = L[n].key;
  for (const [n, s] of [['walk', STEP], ['walk2', STEP], ['run', RUNS], ['run2', RUNS]]) if (K[n]) K[n].stride = s;   // said here, for strideOf (src/assets.js) reads soles off a picture's FIRST piece alone
  return pk;
}
export const bake = async () => (await form(0)).bake();
