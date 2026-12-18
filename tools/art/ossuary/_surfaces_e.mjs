// The Ossuary Catacombs' surfaces, part E: the family alternates (the directive: a main wall's second key on the SAME course grid
// and edge rows, differing in its macro state). Each shares its mate's edge band pixel for pixel, so the two butt and alternate.
//  os_tufa_pick_b    128  the main wall spalled and patched: a shell of the face come away along the bedding, a walled-up opening
//  os_bone_ends_b    128  the bone wall broken open and rebuilt: a run of its facing fallen to the rubble core, a patch re-laid in grey bone
import { tufaPick, boneWall } from './_surfaces_a.mjs';

export const ITEMS = [
  { k: 'os_tufa_pick_b', title: 'Pick-cut tufa, spalled and patched: the main wall\'s alternate on the same benches', kind: 'wall', paint() { return tufaPick(1); } },
  { k: 'os_bone_ends_b', title: 'Bone walling broken open and rebuilt: the main bone wall\'s alternate on the same courses', kind: 'wall', paint() { return boneWall(1); } },
];
