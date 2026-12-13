// stacks: ledge kinds (see index.mjs, tools/art/plats.mjs). ROSTER, 40 (h = rows from the walking line down; walking row is always quiet oak, stone, iron or brass):
//  A oak, books and brass: shelf_books | lying_folios | reading_desk | card_cabinet | gallery_arcade | numbered_cornice | book_cart_deck | plan_chest | scroll_cubbies | type_case
//  B iron, stone, timber: iron_spandrels | iron_truss_walk | spiral_landing | stone_corbel_course | book_trough_panels | plinth_open_book | collapsed_shelf | reading_bench | window_seat_chest | rolled_paper_rack
//  C workshop and cabinet: book_press | carved_corbels | lectern_row | specimen_cabinet | globe_rack | lead_light_sill | bindery_bench | pegged_rail | leather_top_table | measure_slab
//  D hung on brass chains: hung_shelf | scroll_hanger | map_rollers | orrery_beam | lamp_beam | hung_drawers | iron_lift_floor | brass_grating_deck | ink_tray | quill_rack
import { partA } from './_plats_a.mjs';
import { partB } from './_plats_b.mjs';
import { partC } from './_plats_c.mjs';
import { partD } from './_plats_d.mjs';
import { E } from './_plats_kit.mjs';
export const chain = E.bronze;
export default () => [...partA(), ...partB(), ...partC(), ...partD()];
