// The Marble Cloister's large pieces (12). Roster:
// A knight_sarcophagus, tiered_fountain, niche_statue
// B pergola_bench, windlass_well, arcade_bay
// C aviary, stone_pulpit, lily_pool
// D canopy_tomb, calvary_cross, bellcote_shrine
import { ITEMS as A } from './_large_a.mjs';
import { ITEMS as B } from './_large_b.mjs';
import { ITEMS as C } from './_large_c.mjs';
import { ITEMS as D } from './_large_d.mjs';
import * as R2 from './_large_r2.mjs';
const SWAP = { knight_sarcophagus: R2.sarcophagus2, canopy_tomb: R2.canopyTomb, pergola_bench: R2.pergolaBench, windlass_well: R2.windlassWell, lily_pool: R2.lilyPool };
export const ITEMS = [...A, ...B, ...C, ...D].map((it) => (SWAP[it.k] ? { ...it, paint: SWAP[it.k] } : it));
