// The Long Library's scenery: 80 hand-scale props. Roster (key: what):
// A cases (floor): bookcase_tall, bookcase_glazed, bookcase_narrow, folio_case, pigeonhole_cabinet, low_shelf, display_case, bureau, standing_desk, lectern_oak
// B floor seats and stands: globe_floor, globe_celestial, step_stool, step_ladder, atlas_stand, reading_bench, round_stool, map_bin, ink_cask, waste_basket
// C floor 3: stone_owl, hourglass_frame, gown_stand, candelabra_stand*, lamp_standard*, scholar_brazier*, telescope_tripod, pamphlet_stand, dust_sheet, leather_trunk
// D floor 4: sleeping_cat, sand_bucket, chaise, tripod_table*, bindery_press, sewing_frame, paper_reams, coal_scuttle, bell_post, floor_lantern*
// E wall (20): wall_lamp_arm*, lamp_hook_lantern*, double_sconce*, wall_clock, barometer, ladder_hung, map_rolls_pegs, notice_board, section_plaque, key_cupboard,
//    book_slot, fold_shelf, quill_board, bell_pull_bracket, coat_hooks, scroll_cubbies, niche_head, pointing_hand, wall_candle_shelf*, ledger_rail
// F ceil (10): hang_lamp_brass*, hang_lamp_green*, candle_beam*, hung_globe_lamp*, star_mobile, hung_sign, book_hoist, hung_cobwebs, hung_birdcage, hung_scroll_rack
// G front (<=40): spilled_ink, book_heap_low, open_book_floor, paper_drift, quill_and_ink, scroll_loose, torn_pages, candle_dish*, spectacles_floor, book_stack_low   (* = live flame)
import { ITEMS as A } from './_scenery_a.mjs';
import { ITEMS as B } from './_scenery_b.mjs';
import { ITEMS as C } from './_scenery_c.mjs';
import { ITEMS as D } from './_scenery_d.mjs';
import { ITEMS as E } from './_scenery_e.mjs';
import { ITEMS as F } from './_scenery_f.mjs';
import { ITEMS as G } from './_scenery_g.mjs';
import { ITEMS as H } from './_scenery_h.mjs';
export const ITEMS = [...A, ...B, ...C, ...D, ...E, ...F, ...G, ...H];
