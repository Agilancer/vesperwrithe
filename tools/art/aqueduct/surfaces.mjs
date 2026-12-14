// aqueduct: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). Parts A to D are the first pass; part E (_surfaces_e.mjs) holds the
// round-two rebuilds, which replace the earlier piece of the same slot (REPL: old key -> new item, same key where the construction stayed).
import { settle } from './_surfaces_kit.mjs';
import { PART_A } from './_surfaces_a.mjs';
import { PART_B } from './_surfaces_b.mjs';
import { PART_C } from './_surfaces_c.mjs';
import { CEIL, STAIRS } from './_surfaces_d.mjs';
import { ITEMS_E as E } from './_surfaces_e.mjs';
const REPL = { channel_brick_herringbone: 'channel_brick_stretcher', slime_cobbles: 'slime_setts', mossy_rubble: 'coursed_rubble_through', weep_streaks: 'weep_throughslabs',
  lime_render_cracked: 'opus_incertum_lime', ripple_lit_ashlar: 'segmental_ripple', slimed_weed_stone: 'slime_film_sill', bell_medallion: 'sluice_wheel_medallion', iron_grille_dark: 'iron_grille_lock',
  lime_travertine: 'lime_travertine', lime_stalactite_crust: 'lime_stalactite_crust', rusted_grating_water: 'rusted_grating_water', stair_weir_cascade: 'stair_weir_cascade', barnacle_stone: 'barnacle_stone', tufa_pitted: 'tufa_pitted' };
const roll = (i) => ({ ...i, paint() { return i.noRoll ? i.paint() : settle(i.paint()); } });
export const ITEMS = [...PART_A, ...PART_B, ...PART_C, ...CEIL, ...STAIRS].map((i) => (REPL[i.k] ? E[REPL[i.k]] : i)).map(roll);
