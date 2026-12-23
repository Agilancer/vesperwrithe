// Velscour, the Dark Lord, boss of the Throne Spire (src/bosses/spire.js; the whole job is told in docs/VELSCOUR.md). He has
// five bodies, each bigger than the last, and each has an atlas of its own, so that no more than two are ever held at once:
//   boss_spire          this file's: the first of him, a demon king in his cloak (_vel_lord.mjs), with what goes with all five:
//                       his fire, his night, the black glass, the words he shouts, the throne (_vel_kit.mjs)
//   boss_spire_larger   the beast (_vel_beast.mjs)              boss_spire_still   the mountain with six arms (_vel_mount.mjs)
//   boss_spire_four     four of his heads on one heap (_vel_four.mjs)   boss_spire_all   all of him (_vel_all.mjs)
// The last four are baked by tools/art/packs/spire.mjs. His face, the same in all of them, is _velscour.mjs. The man himself,
// who is small, is the pack velscour_man. (What he was before, _spire_lord.mjs, _spire_unbound.mjs and _spire_kit.mjs, is
// history: nothing bakes it.)
//   node tools/art/bosses/spire.mjs [outDir]   writes contact sheets of all five
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { kit } from './_vel_kit.mjs';
import * as LO from './_vel_lord.mjs'; import * as LC from './_vel_lord_clips.mjs';
import * as BE from './_vel_beast.mjs'; import * as BC from './_vel_beast_clips.mjs';
import * as MO from './_vel_mount.mjs'; import * as MC from './_vel_mount_clips.mjs';
import * as FO from './_vel_four.mjs'; import * as FC from './_vel_four_clips.mjs';
import * as AL from './_vel_all.mjs'; import * as AC from './_vel_all_clips.mjs';

const at = (f) => new URL(f, import.meta.url).href;
const FORMS = {
  '': [LO, LC, './_vel_lord.mjs', ['mouth', 'top', 'eye', 'hF', 'hN', 'gem'], 5],
  _larger: [BE, BC, './_vel_beast.mjs', ['mouth', 'eye', 'top', 'hN', 'hF', 'heart'], 6],
  _still: [MO, MC, './_vel_mount.mjs', ['mouth', 'eye', 'top', 'maw', 'wr', 'tip', 'cup', 'eyeR', 'eyeL'], 6],
  _four: [FO, FC, './_vel_four.mjs', ['mouth', 'eye', 'top', 'nape'], 5],
  _all: [AL, AC, './_vel_all.mjs', ['mouth', 'eye', 'eyeR', 'eyeL', 'top', 'stand', 'tip', 'wr'], 8],
};
export async function form(k) {
  const [M, C, url, keys, most] = FORMS[k], pk = new Pack('spire'); pk.atlas = new Tight(); await figurePack(pk, 'spire', at(url), C.CLIPS, { ox: M.OX, oy: M.OY, keys, most });
  if (k === '') kit(pk); return pk;
}
export const bake = async () => (await form('')).bake();
export const REST = Object.keys(FORMS).slice(1);
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop()) && process.argv[1].includes('bosses')) {
  const out = process.argv[2] || '.'; for (const k of Object.keys(FORMS)) { const pk = await form(k); console.log('boss_spire' + k, pk.sheet(`${out}/spire${k}.png`, 1, 1900)); }
}
