// The Castle Keep's scenery: 50 hand-scale props (floor, wall and hung from the vault). Helpers: _scenery_kit.mjs.
import { ITEMS as A } from './_scenery_a.mjs';
import { ITEMS as B } from './_scenery_b.mjs';
import { ITEMS as C } from './_scenery_c.mjs';
import { ITEMS as D } from './_scenery_d.mjs';
import { ITEMS as E5 } from './_scenery_e.mjs';
import * as R2 from './_scenery_r2.mjs';
// round-2 repaints replace the painter of the same key (beast_corbel has its own painter)
const SWAP = { wall_torch: R2.wallTorch, cresset: R2.cresset, gargoyle_corbel: R2.gargoyleCorbel, beast_corbel: R2.beastCorbel, pennon_staff: R2.pennonStaff, falcon_perch: R2.falconPerch, smoked_meats: R2.smokedMeats, dog_wheel: R2.dogWheel };
const TITLE = { cresset: 'Iron cresset basket on a wall arm', gargoyle_corbel: 'Crouched gargoyle corbel', beast_corbel: 'Lion-head corbel boss', pennon_staff: 'House pennon on a wall staff', falcon_perch: 'Falcon on a cloth-wrapped perch post', dog_wheel: 'Turnspit drum' };
export const ITEMS = [...A, ...B, ...C, ...D, ...E5].map((it) => (SWAP[it.k] ? { ...it, paint: SWAP[it.k], title: TITLE[it.k] || it.title } : it));
