// The Royal Chapel's scenery: 80 hand-scale props (40 floor, 20 wall, 10 hung from the vault, 10 low front-layer). Roster:
// A floor, oak and brass: nave_pew, pew_end, choir_desk, paschal_stand(flame), tenebrae_hearse(flames), parish_chest, credence_table, funeral_bier(flames), monk_saint
// B floor: cope_stand, pipe_rack, sacristan_ladder, bell_cast, communion_rail, lily_urn, kneeling_angel, raven_perch, glazier_bench, chest_tomb
// C floor: stone_sedile, sermon_hourglass, music_stand, sand_trough(flames), broken_saint, organ_bellows, handbell_frame, processional_cross, vestment_press, bell_clock
// D floor: chandler_rack, bell_hoist, ewer_stand, grave_cross, yew_tub, hand_bier, seven_branch(flames), mourner_statue, oak_steps, yard_lantern(flame)
// H floor: fire_buckets
// E wall: lancet_saint_blue, lancet_lily_red, rose_roundel, aumbry, piscina, brass_memorial, hatchment, veiled_cross, pitch_torch(flame), saint_niche
// F wall: glass_sconce(flame), bell_pull, mass_dial, wall_monument, prayer_board, rope_cleat, achievements, lily_wreath, relic_cabinet, saints_diptych
// G ceil: sanctuary_lamp(flame), oil_cup_chain(flames), bell_ropes, pyx_canopy, glass_lantern(flame), raven_cage, pennant_swag, hung_cross, pendant_boss, hung_dove
// H front (<= 40 px): spilled_hymnals, glass_shards, toppled_candlestick, raven_pair, dead_lilies, pew_fragment, fallen_clapper, prayer_stool, plaster_rubble, dropped_censer
import { ITEMS as A } from './_scenery_a.mjs';
import { ITEMS as B } from './_scenery_b.mjs';
import { ITEMS as C } from './_scenery_c.mjs';
import { ITEMS as D } from './_scenery_d.mjs';
import { ITEMS as E5 } from './_scenery_e.mjs';
import { ITEMS as F } from './_scenery_f.mjs';
import { ITEMS as G5 } from './_scenery_g.mjs';
import { ITEMS as H } from './_scenery_h.mjs';
export const ITEMS = [...A, ...B, ...C, ...D, ...E5, ...F, ...G5, ...H];
