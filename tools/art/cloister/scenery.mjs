// The Marble Cloister's scenery: 50 hand-scale props. Roster (key: what):
// A floor garden: herm_pillar, garden_bench, rose_arch, tool_lean, barrow, bee_skep, pot_stack, pricket_stand(flames), holy_stoup, stone_lectern, amphora_stand, putto_plinth, heron_statue
// B floor 2: cypress_tub, lemon_tub, watering_can, sleeping_hound, pruning_ladder, lawn_roller, column_drums, prie_dieu, rose_standard
// C wall: mask_fountain, trefoil_tablet, candle_arm(flame), pitch_torch(flame), lantern_bracket(flame), rose_trellis_wall, espalier_pear, grave_slab, shield_relief, bell_pull, corbel_head, gardener_pegs, wall_dial
// D ceil: hang_lantern(flame), globe_lamp(flame), censer, wind_chimes, wisteria_raceme, rose_swag, hang_basket, swallow_nest, cobweb, hung_handbell
// E front (<=40): petal_drift, spilled_pot, mushroom_ring, ivy_runner, shard_heap
import { ITEMS as A } from './_scenery_a.mjs';
import { ITEMS as B } from './_scenery_b.mjs';
import { ITEMS as C } from './_scenery_c.mjs';
import { ITEMS as D } from './_scenery_d.mjs';
import { ITEMS as E5 } from './_scenery_e.mjs';
import { ITEMS as F } from './_scenery_f.mjs';
import * as R2 from './_scenery_r2.mjs';
const SWAP = { brazier: R2.brazier, olive_tub: R2.oliveTub, sleeping_hound: R2.sleepingHound, garden_bench: R2.gardenBench, votive_slab: R2.votiveSlab2, candle_arm: R2.candleArm, key_board: R2.keyBoard, pricket_stand: R2.pricketStand, stone_lectern: R2.stoneLectern, prie_dieu: R2.prieDieu, globe_lamp: R2.globeLamp, monk_statue: R2.monkStatue, wisteria_raceme: R2.wisteriaRaceme };
export const ITEMS = [...A, ...B, ...C, ...D, ...E5, ...F].map((it) => (SWAP[it.k] ? { ...it, paint: SWAP[it.k] } : it));
