// The Plague Rook, lord of the Rookeries (src/bosses/rookeries.js, src/phobos.js). The figure is _rook.mjs, his motions
// _rook_clips.mjs, his rooks and what comes off him _rook_kit.mjs; the roofs are the room's own (tools/art/phobos/rooksridge.mjs).
// He has two bodies and an atlas for each, so that the second need not be held before it is wanted:
//   boss_rookeries        this file's: the doctor in his coat, and the loose pieces
//   boss_rookeries_wings  what is under it (baked by tools/art/packs/rookeries.mjs), asked for as he nears half his life
//   anims   both: idle walk sweep flock leap land peck heron down; the first tear; the second glide and death. With each frame:
//           `more`, the names of the pieces drawn with it (a pose is cut up so that a long crook does not fill the atlas with
//           nothing), and anchors: `eye` `beak` `crown` `chest` `hook` `point` `footN` `footF` `kneeN`
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_rook.mjs';
import { CLIPS, CLIPS2 } from './_rook_clips.mjs';
import { kit } from './_rook_kit.mjs';

const KEYS = ['eye', 'beak', 'crown', 'chest', 'hook', 'point', 'footN', 'footF', 'kneeN'], url = new URL('./_rook.mjs', import.meta.url).href;
export async function form(wings) {
  const pk = new Pack('rookeries'); pk.atlas = new Tight(); await figurePack(pk, 'rookeries', url, wings ? CLIPS2 : CLIPS, { ox: OX, oy: OY, keys: KEYS, most: wings ? 7 : 6 }); pk.kinds.rookeries.walk.stride = 168; if (!wings) kit(pk); return pk;
}
export const bake = async () => (await form(false)).bake();
