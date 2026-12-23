// The Sexton of the Vesper Road (src/bosses/road.js). The figure is _sexton.mjs, his motions _sexton_clips.mjs, the loose pieces
// _sexton_kit.mjs; the yard he keeps is the room's own (tools/art/castle/road.mjs).
//   boss_road         this file's: on his feet, and the spade in all its uses: idle walk turn hurt chopUp chopHold chopDown chopStuck
//                     stuckHurt chopBack chopStab sweepUp sweepHold sweep flingDig fling jab hopCrouch hopAir hopLand brace braceBell braceBreak
//   boss_road_pit     down in the ground and up out of it, the bell, and the ropes: roar toll pitfall pitCrash inGrave graveHurt climbOut
//                     chokeUp choke chokeHurt digOut sink erupt whirl strain reel boot pay slack mount ride brake
//   boss_road_loose   how he gets up and how he goes (rise death), and all that is not him: his mound and the hat on its spade, graves,
//                     spoil, the running hump, clods and bones, the coffin, lights (tools/art/packs/road.mjs)
//   With each frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long haft does not fill the atlas with
//           nothing), and anchors, [ahead, down] from his feet: `head` `eye` `mouth` `crown` `neck` `hip` `chest` `hand` `handF` `footN` `footF` and,
//           while he has them, `tip` `blade` `crutch` of the spade, `hat` `wick` `wick2` `wick3`, `bell`. `key`: the pictures the fight counts
//           from, by name.
import { Pack } from './_phobos.mjs';
import { figurePack, Tight } from './_figure.mjs';
import { OX, OY } from './_sexton.mjs';
import { CLIPS, CLIPS2, CLIPS3 } from './_sexton_clips.mjs';
import { kit } from './_sexton_kit.mjs';

const KEYS = ['head', 'eye', 'mouth', 'crown', 'neck', 'hip', 'chest', 'hand', 'handF', 'footN', 'footF', 'tip', 'blade', 'crutch', 'hat', 'wick', 'wick2', 'wick3', 'bell'], url = new URL('./_sexton.mjs', import.meta.url).href;
// w: 0 on his feet, 1 in the ground and on the ropes, 2 getting up, going, and the loose pieces
export async function form(w) {
  const pk = new Pack('road'), L = [CLIPS, CLIPS2, CLIPS3][w]; pk.atlas = new Tight(); if (w === 2) kit(pk);
  await figurePack(pk, 'road', url, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.road; for (const n of Object.keys(L)) K[n].key = L[n].key; return pk;
}
export const bake = async () => (await form(0)).bake();
