// The Reflection (src/bosses/mirrors.js): Lord Straker as a cracked glass has him, and from half life as a bent one does. The first of him is _reflection.mjs, its motions
// _reflection_clips.mjs; the Long Man is _longman.mjs, his _longman_clips.mjs; the glasses he goes in and out of, and what flies, _mirror_kit.mjs. The gallery is the
// room's own (tools/art/castle/mirrors.mjs).
//   boss_mirrors        this file's: idle run jump apex fall land crouch dash slash_stand slash_air slash_crouch (Straker's own, moved as he moves) tilt palm lungeWind lunge
//                       caught hang dive guard gape end; in_* the same man inside a glass, two steps darker; late_* what a glass keeps of a man when he has gone by, his outline;
//                       and the loose pieces: mirror_0..4 ripple_0..5 armHi_0..4 armLo_0..4 palmHi palmLo shard_0..15 slab_0..7_0..15 strewn_0..1
//   boss_mirrors_long   (tools/art/packs/mirrors.mjs) the Long Man: idle walk turn chopWind chop stuck pull highWind high lowWind low stepWind step upWind up reachIn reachHold
//                       reachOut held palm guard rise out death
// With each frame: `more`, the names of the pieces drawn with it, and anchors, [ahead, down] from between his feet: `sc` the knot of his scarf, `hand` `tip` his sabre's,
// `eye`; and the Long Man's `handF` and `head`. `key`: the pictures the fight counts from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import * as ONE from './_reflection.mjs';
import * as TWO from './_longman.mjs';
import { clips as one } from './_reflection_clips.mjs';
import { clips as two, STRIDE } from './_longman_clips.mjs';
import { kit, GLASS } from './_mirror_kit.mjs';

const META = { scarf: ONE.SC, ink: ONE.GL[0], glass: GLASS }, hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
export async function form(w) {
  const pk = new Pack('mirrors'), M = w ? TWO : ONE, L = w ? two() : one(); pk.atlas = new Tight(); if (!w) kit(pk);
  await figurePack(pk, 'mirrors', new URL(w ? './_longman.mjs' : './_reflection.mjs', import.meta.url).href, L, { ox: M.OX, oy: M.OY, keys: w ? ['sc', 'hand', 'handF', 'tip', 'eye', 'head'] : ['sc', 'hand', 'tip', 'eye'], most: w ? 5 : 3 }); const K = pk.kinds.mirrors; for (const n of Object.keys(L)) K[n].key = L[n].key;
  if (w) K.walk.stride = STRIDE; else K._meta = { frames: [], dur: [], ...META, scarf: META.scarf.map(hex), ink: hex(META.ink) };
  return pk;
}
export const bake = async () => (await form(0)).bake();
